import { crisisEngine } from './crisis.engine.js';
import { CRISIS_RESOURCES } from './crisis.resources.js';
import { FIXED_CRISIS_RESPONSES } from './crisis.responses.js';
import { supabaseAdmin } from '../../config/supabase.js';
import { NotificationService } from '../alerts/notification.service.js';
import { logger } from '../../config/logger.js';

export class CrisisService {
  public static getResources() {
    return CRISIS_RESOURCES;
  }

  public static logCrisisEvent(userId: string | null, severity: string, category: string, ruleId?: string) {
    // Log minimum crisis event metadata: NEVER store the triggering message text!
    void Promise.resolve(
      supabaseAdmin.from('crisis_events').insert({
        user_id: userId || null,
        severity,
        category,
        rule_id: ruleId || null,
        detected_at: new Date().toISOString()
      })
    ).catch(() => {});
  }

  public static evaluateAndLog(userId: string | null, text: string) {
    const result = crisisEngine.evaluate(text);

    if (result.detected) {
      this.logCrisisEvent(userId, result.severity, result.category || 'self-harm', result.ruleId);
    }

    return {
      evaluation: result,
      response: result.detected && result.severity !== 'none' ? FIXED_CRISIS_RESPONSES[result.severity] : null,
      resources: result.detected ? CRISIS_RESOURCES : null
    };
  }

  /**
   * POST /v1/crisis/alert
   * Design Doc: Confirmed volunteer alert request; location is optional and stored
   * ONLY when the user has explicitly consented (consent_location === true).
   */
  public static async createCrisisAlert(
    userId: string,
    input: {
      confirmed: true;
      consent_location: boolean;
      lat?: number;
      lng?: number;
    }
  ) {
    const hasConsentedLocation =
      input.consent_location === true &&
      typeof input.lat === 'number' &&
      typeof input.lng === 'number';

    const insertPayload = {
      user_id: userId,
      status: 'pending',
      consent_location: hasConsentedLocation,
      lat: hasConsentedLocation ? input.lat : null,
      lng: hasConsentedLocation ? input.lng : null,
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabaseAdmin
      .from('crisis_alerts')
      .insert(insertPayload)
      .select('id, status, consent_location, created_at')
      .single();

    if (error) {
      throw new Error(error.message);
    }

    // Never log location coordinates in server logs
    logger.info('Confirmed crisis volunteer alert created', {
      alertId: data.id,
      userId,
      consentLocation: hasConsentedLocation
    });

    await NotificationService.dispatchSimulatedAlert(data.id, { urgency: 'high' });

    return {
      alert_id: data.id,
      status: data.status,
      consent_location: data.consent_location,
      created_at: data.created_at,
      helplines: CRISIS_RESOURCES.helplines
    };
  }
}
