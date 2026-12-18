import crypto from 'crypto';
import nodemailer, { Transporter } from 'nodemailer';
import { env } from '../../config/env.js';
import { logger } from '../../config/logger.js';
import { sanitizeHtml } from '../../shared/utils/index.js';

export type EmailProvider = 'smtp' | 'ethereal' | 'local-fallback' | 'test';

export interface EmailSendResult {
  sent: boolean;
  provider: EmailProvider;
  messageId?: string;
  previewUrl: string | null;
}

interface TransportContext {
  transporter: Transporter;
  provider: EmailProvider;
  fromAddress: string;
  senderEmail: string;
}

let cachedEtherealAccount: { user: string; pass: string } | null = null;

function resolveSmtpHost(): string {
  if (env.SMTP_HOST.trim()) {
    return env.SMTP_HOST.trim();
  }
  const user = env.SMTP_USER.trim().toLowerCase();
  if (user.endsWith('@gmail.com') || user.endsWith('@googlemail.com')) {
    return 'smtp.gmail.com';
  }
  if (user.endsWith('@outlook.com') || user.endsWith('@hotmail.com') || user.endsWith('@live.com')) {
    return 'smtp-mail.outlook.com';
  }
  if (user.endsWith('@yahoo.com')) {
    return 'smtp.mail.yahoo.com';
  }
  return '';
}

function resolveFromAddress(smtpUser?: string): string {
  const configuredFrom = env.SMTP_FROM?.trim();
  if (configuredFrom && !configuredFrom.includes('no-reply@mindsafe.local')) {
    return configuredFrom;
  }
  if (smtpUser) {
    return `"Mind Safe Speak Free" <${smtpUser}>`;
  }
  return configuredFrom || 'Mind Safe Speak Free <no-reply@mindsafe.local>';
}

function extractEmailAddress(address: string): string {
  const match = address.match(/<([^>]+)>/);
  return (match ? match[1] : address).trim();
}

function buildMessageId(senderEmail: string): string {
  const domain = senderEmail.split('@')[1] || 'mindsafe.local';
  return `<${crypto.randomUUID()}@${domain}>`;
}

async function getTransportContext(): Promise<TransportContext> {
  if (env.NODE_ENV === 'test') {
    const fromAddress = resolveFromAddress();
    return {
      transporter: nodemailer.createTransport({ jsonTransport: true }),
      provider: 'test',
      fromAddress,
      senderEmail: extractEmailAddress(fromAddress)
    };
  }

  const smtpUser = env.SMTP_USER.trim();
  const smtpPass = env.SMTP_PASS.trim();
  const smtpHost = resolveSmtpHost();

  if (smtpHost && smtpUser && smtpPass) {
    const normalizedPass =
      smtpHost === 'smtp.gmail.com' ? smtpPass.replace(/\s+/g, '') : smtpPass;
    const fromAddress = resolveFromAddress(smtpUser);
    return {
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: {
          user: smtpUser,
          pass: normalizedPass
        }
      }),
      provider: 'smtp',
      fromAddress,
      senderEmail: smtpUser
    };
  }

  if (smtpHost && !smtpUser) {
    const fromAddress = resolveFromAddress();
    return {
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE
      }),
      provider: 'smtp',
      fromAddress,
      senderEmail: extractEmailAddress(fromAddress)
    };
  }

  // No real SMTP configured yet: try Nodemailer Ethereal test inbox in dev
  try {
    if (!cachedEtherealAccount) {
      cachedEtherealAccount = await nodemailer.createTestAccount();
    }
    return {
      transporter: nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: cachedEtherealAccount.user,
          pass: cachedEtherealAccount.pass
        }
      }),
      provider: 'ethereal',
      fromAddress: `"Mind Safe Speak Free" <${cachedEtherealAccount.user}>`,
      senderEmail: cachedEtherealAccount.user
    };
  } catch (err) {
    logger.warn('Could not initialize Ethereal test inbox; using local dev fallback transport', {
      error: err instanceof Error ? err.message : String(err)
    });
    const fromAddress = resolveFromAddress();
    return {
      transporter: nodemailer.createTransport({ jsonTransport: true }),
      provider: 'local-fallback',
      fromAddress,
      senderEmail: extractEmailAddress(fromAddress)
    };
  }
}

export class EmailService {
  /**
   * Sends the 6-digit verification passcode email to any valid email address.
   */
  public static async sendVerificationCodeEmail(
    email: string,
    code: string,
    expiresInMinutes: number
  ): Promise<EmailSendResult> {
    const { transporter, provider, fromAddress, senderEmail } = await getTransportContext();
    const safeEmail = sanitizeHtml(email);
    const safeCode = sanitizeHtml(code);

    const subject = 'Mind Safe Speak Free — Your verification code';
    const text = [
      'Mind Safe Speak Free — Email Verification',
      '',
      `Your 6-digit verification code is: ${code}`,
      `This code will expire in ${expiresInMinutes} minutes.`,
      '',
      `Requested for: ${email}`,
      'Privacy note: Your email address is kept private and is never shown to other members.',
      '',
      'If you did not request this code, you can safely ignore this message.'
    ].join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>Mind Safe Speak Free Verification Code</title>
</head>
<body style="margin:0;padding:0;background-color:#0b1120;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0b1120" style="background-color:#0b1120;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#121b33" style="max-width:480px;background-color:#121b33;border:1px solid #26324d;border-radius:20px;padding:32px;">
          <tr>
            <td>
              <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;color:#ffffff;">Mind Safe Speak Free</h1>
              <p style="margin:0 0 24px;font-size:13px;color:#fcd34d;">Speak freely. Stay anonymous. Be heard.</p>
              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#cbd5e1;">
                Hello, use the verification code below to confirm <strong style="color:#ffffff;">${safeEmail}</strong>:
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;">
                <tr>
                  <td align="center" bgcolor="#1e293b" style="background-color:#1e293b;border:1px solid #b45309;border-radius:14px;padding:18px;">
                    <span style="font-size:32px;font-weight:800;letter-spacing:8px;color:#fbbf24;font-family:monospace;">${safeCode}</span>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 20px;font-size:13px;line-height:1.5;color:#94a3b8;">
                This code expires in <strong style="color:#e2e8f0;">${expiresInMinutes} minutes</strong>.
              </p>
              <hr style="border:none;border-top:1px solid #26324d;margin:20px 0;" />
              <p style="margin:0;font-size:12px;line-height:1.5;color:#94a3b8;">
                <strong style="color:#e2e8f0;">Privacy Reassurance:</strong> Your real email is never shown to other members. You receive an anonymous identity before entering community rooms.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      replyTo: senderEmail,
      to: email,
      subject,
      text,
      html,
      messageId: buildMessageId(senderEmail),
      headers: {
        'X-Entity-Ref-ID': crypto.randomUUID()
      }
    });

    const previewUrl =
      provider === 'ethereal' ? nodemailer.getTestMessageUrl(info) || null : null;

    logger.info('Verification code email processed', {
      provider,
      messageId: info.messageId,
      previewUrl: previewUrl || undefined
    });

    return {
      sent: true,
      provider,
      messageId: info.messageId,
      previewUrl
    };
  }

  /**
   * Sends a confirmation email after the user successfully verifies their email ID.
   */
  public static async sendVerificationConfirmationEmail(
    email: string
  ): Promise<EmailSendResult> {
    const { transporter, provider, fromAddress, senderEmail } = await getTransportContext();
    const safeEmail = sanitizeHtml(email);
    const verifiedAt = new Date().toUTCString();

    const subject = 'Mind Safe Speak Free — Email verification confirmed';
    const text = [
      'Mind Safe Speak Free — Email Verification Confirmed',
      '',
      `Your email address (${email}) has been verified.`,
      `Verified on: ${verifiedAt}`,
      '',
      'Your real email address stays private and is never visible to other community members.',
      'You can now choose your companion, set your anonymous alias, and enter the sanctuary.',
      '',
      'Warmly,',
      'Mind Safe Speak Free'
    ].join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>Email Verified — Mind Safe Speak Free</title>
</head>
<body style="margin:0;padding:0;background-color:#0b1120;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0b1120" style="background-color:#0b1120;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#121b33" style="max-width:480px;background-color:#121b33;border:1px solid #26324d;border-radius:20px;padding:32px;">
          <tr>
            <td>
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#064e3b;color:#6ee7b7;font-size:12px;font-weight:700;margin-bottom:14px;">
                Email Verified
              </span>
              <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#ffffff;">Welcome to Mind Safe Speak Free</h1>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#cbd5e1;">
                This is a confirmation that your email address <strong style="color:#ffffff;">${safeEmail}</strong> has been verified.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td bgcolor="#1c2642" style="background-color:#1c2642;border:1px solid #2d3b5e;border-radius:14px;padding:16px;font-size:13px;color:#cbd5e1;line-height:1.6;">
                    <div><strong style="color:#fbbf24;">Status:</strong> Verified</div>
                    <div><strong style="color:#fbbf24;">Verified at:</strong> ${sanitizeHtml(verifiedAt)}</div>
                    <div><strong style="color:#fbbf24;">Privacy:</strong> Your email remains hidden from other members.</div>
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.5;color:#94a3b8;">
                You can now choose your companion, set your anonymous alias, and join our supportive community rooms.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      replyTo: senderEmail,
      to: email,
      subject,
      text,
      html,
      messageId: buildMessageId(senderEmail),
      headers: {
        'X-Entity-Ref-ID': crypto.randomUUID()
      }
    });

    const previewUrl =
      provider === 'ethereal' ? nodemailer.getTestMessageUrl(info) || null : null;

    logger.info('Verification confirmation email processed', {
      provider,
      messageId: info.messageId,
      previewUrl: previewUrl || undefined
    });

    return {
      sent: true,
      provider,
      messageId: info.messageId,
      previewUrl
    };
  }
}
