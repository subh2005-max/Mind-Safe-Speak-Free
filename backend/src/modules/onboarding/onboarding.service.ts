import { supabaseAdmin } from '../../config/supabase.js';
import { MascotId } from '../../shared/types/index.js';
import { ValidationError } from '../../shared/errors/index.js';

export class OnboardingService {
  public static async completeOnboarding(
    userId: string,
    alias: string,
    mascot: MascotId,
    guidelineAccepted: boolean
  ) {
    if (!guidelineAccepted) {
      throw new ValidationError('You must review and accept the community guidelines to proceed');
    }

    // 1. Create or update profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .upsert(
        {
          user_id: userId,
          alias,
          mascot,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (profileError) {
      throw new Error(profileError.message);
    }

    // 2. Record guideline acceptance for compliance tracking
    await supabaseAdmin.from('guideline_acceptances').insert({
      user_id: userId,
      version: '1.0.0',
      accepted_at: new Date().toISOString()
    });

    return profile;
  }
}
