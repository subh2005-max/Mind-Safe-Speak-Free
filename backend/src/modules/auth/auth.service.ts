import crypto from 'crypto';
import { supabase, supabaseAdmin } from '../../config/supabase.js';
import { env } from '../../config/env.js';
import { logger } from '../../config/logger.js';
import { isDomainAllowed } from '../../shared/utils/index.js';
import { ValidationError, UnauthorizedError } from '../../shared/errors/index.js';
import { EmailService } from './email.service.js';

interface OtpRecord {
  codeHash: string;
  expiresAt: number;
  attempts: number;
}

const MAX_OTP_ATTEMPTS = 5;
const otpStore = new Map<string, OtpRecord>();

function hashOtp(email: string, code: string): string {
  return crypto.createHash('sha256').update(`${email}:${code}`).digest('hex');
}

function constantTimeMatch(expectedHex: string, actualHex: string): boolean {
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const actualBuf = Buffer.from(actualHex, 'hex');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export class AuthService {
  public static clearOtpStoreForTests(): void {
    otpStore.clear();
  }

  public static async getAllowedDomains(): Promise<string[]> {
    const fallbackDomains = env.ALLOWED_COLLEGE_DOMAINS;
    try {
      const { data, error } = await supabaseAdmin
        .from('allowed_domains')
        .select('domain');

      if (error || !data || data.length === 0) {
        return fallbackDomains;
      }

      const dbDomains = data.map((row: { domain: string }) => row.domain.toLowerCase());
      return Array.from(new Set([...fallbackDomains, ...dbDomains]));
    } catch {
      return fallbackDomains;
    }
  }

  private static async assertEmailAllowed(email: string): Promise<void> {
    if (env.ALLOW_ALL_EMAIL_DOMAINS) {
      return;
    }
    const allowedDomains = await this.getAllowedDomains();
    if (!isDomainAllowed(email, allowedDomains)) {
      throw new ValidationError(
        `Email domain is not in the recognized partner network. Allowed domains include: ${allowedDomains.join(', ')}`
      );
    }
  }

  private static async createSupabaseSession(email: string) {
    try {
      const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
        type: 'magiclink',
        email
      });

      if (linkError || !linkData?.properties?.hashed_token) {
        logger.warn('Could not generate Supabase auth link; continuing without Supabase JWT', {
          error: linkError?.message
        });
        return null;
      }

      const { data: sessionData, error: verifyError } = await supabase.auth.verifyOtp({
        token_hash: linkData.properties.hashed_token,
        type: 'magiclink'
      });

      if (verifyError || !sessionData.session) {
        logger.warn('Could not exchange Supabase magiclink token; continuing without Supabase JWT', {
          error: verifyError?.message
        });
        return null;
      }

      return {
        access_token: sessionData.session.access_token,
        refresh_token: sessionData.session.refresh_token,
        expires_in: sessionData.session.expires_in,
        user: sessionData.user
      };
    } catch (err) {
      logger.warn('Supabase session creation skipped due to error', {
        error: err instanceof Error ? err.message : String(err)
      });
      return null;
    }
  }

  public static async requestEmailVerification(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    await this.assertEmailAllowed(normalizedEmail);

    const code = crypto.randomInt(100000, 1000000).toString();
    const expiresInMinutes = env.OTP_EXPIRY_MINUTES;
    otpStore.set(normalizedEmail, {
      codeHash: hashOtp(normalizedEmail, code),
      expiresAt: Date.now() + expiresInMinutes * 60 * 1000,
      attempts: 0
    });

    const delivery = await EmailService.sendVerificationCodeEmail(
      normalizedEmail,
      code,
      expiresInMinutes
    );

    return {
      message: `Verification code sent to ${normalizedEmail}. Please check your inbox.`,
      sent: delivery.sent,
      email: normalizedEmail,
      provider: delivery.provider,
      expires_in_seconds: expiresInMinutes * 60,
      ...(delivery.previewUrl ? { preview_url: delivery.previewUrl } : {}),
      ...(delivery.provider === 'local-fallback' ? { dev_code: code } : {})
    };
  }

  public static async verifyEmailVerification(email: string, token: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const cleanToken = token.trim();
    await this.assertEmailAllowed(normalizedEmail);

    const record = otpStore.get(normalizedEmail);
    if (!record || Date.now() > record.expiresAt) {
      otpStore.delete(normalizedEmail);
      throw new ValidationError(
        'Verification code has expired or was not requested. Please request a new code.'
      );
    }

    if (record.attempts >= MAX_OTP_ATTEMPTS) {
      otpStore.delete(normalizedEmail);
      throw new ValidationError(
        'Too many invalid attempts. Please request a new verification code.'
      );
    }

    const candidateHash = hashOtp(normalizedEmail, cleanToken);
    if (!constantTimeMatch(record.codeHash, candidateHash)) {
      record.attempts += 1;
      if (record.attempts >= MAX_OTP_ATTEMPTS) {
        otpStore.delete(normalizedEmail);
        throw new ValidationError(
          'Too many invalid attempts. Please request a new verification code.'
        );
      }
      throw new ValidationError('Invalid verification code. Please check your email and try again.');
    }

    otpStore.delete(normalizedEmail);

    const session = await this.createSupabaseSession(normalizedEmail);

    let confirmationSent = false;
    let confirmationPreviewUrl: string | null = null;
    try {
      const confirmationResult = await EmailService.sendVerificationConfirmationEmail(normalizedEmail);
      confirmationSent = confirmationResult.sent;
      confirmationPreviewUrl = confirmationResult.previewUrl;
    } catch (err) {
      logger.error('Failed to send post-verification confirmation email', {
        error: err instanceof Error ? err.message : String(err)
      });
    }

    return {
      verified: true,
      email: normalizedEmail,
      confirmation_email_sent: confirmationSent,
      ...(confirmationPreviewUrl ? { confirmation_preview_url: confirmationPreviewUrl } : {}),
      access_token: session?.access_token ?? null,
      refresh_token: session?.refresh_token ?? null,
      expires_in: session?.expires_in ?? null,
      user: session?.user ?? { email: normalizedEmail }
    };
  }

  public static async verifySession(token: string) {
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data.user) {
      throw new UnauthorizedError('Invalid or expired authentication session');
    }
    return data.user;
  }
}
