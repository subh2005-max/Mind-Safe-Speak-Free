import { supabaseAdmin } from '../../config/supabase.js';
import { intakeScoringEngine, IntakeResponseItem } from './scoring.engine.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';

export class IntakeService {
  public static async evaluateAndRecord(userId: string, responses: IntakeResponseItem[]) {
    // 1. Calculate score & triage band deterministically
    const { score, band, safetyTriggered } = intakeScoringEngine.calculateScore(responses);
    const evaluatedAt = new Date().toISOString();

    // 2. Store ONLY the triage band and evaluated timestamp.
    // NOTE: Individual answers are intentionally NOT stored in the database for privacy.
    const { data, error } = await supabaseAdmin
      .from('intake_results')
      .insert({
        user_id: userId,
        band,
        score: 0, // Do not persist raw granular score details if not needed; band is authoritative
        evaluated_at: evaluatedAt
      })
      .select('id, band, evaluated_at')
      .single();

    if (error) {
      throw new Error(error.message);
    }

    // 3. If a risk answer was selected on the safety question, trigger crisis flow directly
    if (safetyTriggered) {
      void Promise.resolve(
        supabaseAdmin.from('crisis_events').insert({
          user_id: userId,
          severity: 'critical',
          category: 'self-harm',
          rule_id: 'intake-safety-risk',
          detected_at: evaluatedAt
        })
      ).catch(() => {});

      return {
        crisis: true,
        level: 'high',
        screen: 'crisis',
        message_key: 'crisis_default',
        band,
        suggestedAction: 'connect_support',
        suggestedPath: 'volunteer_and_helpline',
        evaluatedAt: data.evaluated_at,
        crisisResources: CRISIS_RESOURCES
      };
    }

    // 4. Formulate recommended action paths
    let suggestedAction = 'explore_rooms';
    let suggestedPath = 'resources_and_rooms';
    if (band === 'high') {
      suggestedAction = 'connect_support';
      suggestedPath = 'volunteer_and_helpline';
    } else if (band === 'moderate') {
      suggestedAction = 'guided_breathing';
      suggestedPath = 'companion';
    }

    return {
      crisis: false,
      band,
      score,
      suggestedAction,
      suggestedPath,
      evaluatedAt: data.evaluated_at,
      crisisResources: band === 'high' ? CRISIS_RESOURCES : null
    };
  }
}
