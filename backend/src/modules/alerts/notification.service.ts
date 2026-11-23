import { logger } from '../../config/logger.js';

export class NotificationService {
  public static async dispatchSimulatedAlert(alertId: string, details: Record<string, any>) {
    // In this stage, we stage alerts without triggering real external SMS/dispatch.
    logger.info('Simulated volunteer alert recorded', { alertId, urgency: details.urgency });
    return { staged: true, alertId };
  }
}
