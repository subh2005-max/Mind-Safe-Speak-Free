import { supabaseAdmin } from '../../config/supabase.js';
import { MascotId } from '../../shared/types/index.js';
import { ValidationError } from '../../shared/errors/index.js';

export class OnboardingService {
  public static async completeOnboarding(
    userId: string,
    alias: string,
    mascot: MascotId,
    guidelineAccepted: boolean,
    avatarKey = 'otter',
    companionKey: 'mellow' | 'clover' | 'juno' = 'mellow'
  ) {
    if (!guidelineAccepted) {
      throw new ValidationError('You must review and accept the community guidelines to proceed');
    }

    const acceptedAt = new Date().toISOString();

    // Record acceptance first so a failure cannot mark the profile as eligible for room access.
    const { error: acceptanceError } = await supabaseAdmin.from('guideline_acceptances').upsert({
      user_id: userId,
      version: '1.0.0',
      accepted_at: acceptedAt
    }, { onConflict: 'user_id,version' });

    if (acceptanceError) {
      throw new Error(`Could not record community guideline acceptance: ${acceptanceError.message}`);
    }

    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .upsert(
        {
          user_id: userId,
          alias,
          mascot,
          avatar_key: avatarKey,
          companion_key: companionKey,
          guidelines_accepted_at: acceptedAt,
          updated_at: acceptedAt
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (profileError) {
      throw new Error(`Could not save onboarding profile: ${profileError.message}`);
    }

    return profile;
  }
}
