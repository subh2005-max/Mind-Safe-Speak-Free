import { supabaseAdmin } from '../../config/supabase.js';
import { env } from '../../config/env.js';
import { isDomainAllowed } from '../../shared/utils/index.js';
import { ValidationError, UnauthorizedError } from '../../shared/errors/index.js';

export class AuthService {
  public static async requestEmailVerification(email: string) {
    if (!isDomainAllowed(email, env.ALLOWED_COLLEGE_DOMAINS)) {
      throw new ValidationError(
        `Email domain is not in the recognized college partner network. Allowed domains include: ${env.ALLOWED_COLLEGE_DOMAINS.join(', ')}`
      );
    }

    // Call Supabase Auth OTP / magic link
    const { data, error } = await supabaseAdmin.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${env.FRONTEND_URL}/onboarding`
      }
    });

    if (error) {
      throw new ValidationError(error.message);
    }

    return {
      message: 'Verification email sent. Please check your college inbox.',
      sent: true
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
