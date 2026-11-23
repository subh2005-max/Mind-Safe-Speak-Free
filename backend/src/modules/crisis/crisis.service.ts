import { crisisEngine } from './crisis.engine.js';
import { CRISIS_RESOURCES } from './crisis.resources.js';
import { FIXED_CRISIS_RESPONSES } from './crisis.responses.js';
import { supabaseAdmin } from '../../config/supabase.js';

export class CrisisService {
  public static getResources() {
    return CRISIS_RESOURCES;
  }

  public static evaluateAndLog(userId: string | null, text: string) {
    const result = crisisEngine.evaluate(text);

    if (result.detected) {
      // Log minimum crisis event metadata: NEVER store the crisis message content itself!
      void Promise.resolve(
        supabaseAdmin.from('crisis_events').insert({
          user_id: userId || null,
          severity: result.severity,
          category: result.category,
          detected_at: new Date().toISOString()
        })
      ).catch(() => {});
    }

    return {
      evaluation: result,
      response: result.detected && result.severity !== 'none' ? FIXED_CRISIS_RESPONSES[result.severity] : null,
      resources: result.detected ? CRISIS_RESOURCES : null
    };
  }
}
