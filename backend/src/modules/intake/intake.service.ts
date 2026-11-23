import { supabaseAdmin } from '../../config/supabase.js';
import { intakeScoringEngine, IntakeResponseItem } from './scoring.engine.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';

export class IntakeService {
  public static async evaluateAndRecord(userId: string, responses: IntakeResponseItem[]) {
    // 1. Calculate score & triage band deterministically
    const { score, band } = intakeScoringEngine.calculateScore(responses);

    // 2. Store ONLY the triage band and evaluated timestamp.
    // NOTE: Individual answers are intentionally NOT stored in the database for privacy.
    const { data, error } = await supabaseAdmin
      .from('intake_results')
      .insert({
        user_id: userId,
        band,
        score,
        evaluated_at: new Date().toISOString()
      })
      .select('id, band, score, evaluated_at')
      .single();

    if (error) {
      throw new Error(error.message);
    }

    // 3. Formulate recommended action paths
    let suggestedAction = 'explore_rooms';
    if (band === 'high') {
      suggestedAction = 'connect_support';
    } else if (band === 'moderate') {
      suggestedAction = 'guided_breathing';
    }

    return {
      band,
      score,
      suggestedAction,
      evaluatedAt: data.evaluated_at,
      crisisResources: band === 'high' ? CRISIS_RESOURCES : null
    };
  }
}
