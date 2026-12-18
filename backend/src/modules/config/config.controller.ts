import { Request, Response } from 'express';
import {
  VERIFIED_HELPLINES,
  RULESET_VERSIONS,
  FEATURE_FLAGS
} from '../../shared/constants/index.js';

export class ConfigController {
  public static getConfig(req: Request, res: Response): void {
    res.status(200).json({
      status: 'success',
      data: {
        helplines: VERIFIED_HELPLINES,
        helplines_notice:
          'Prototype helpline list — numbers and crisis wording must be verified by a counsellor before any student release. The client keeps a bundled fallback copy.',
        ruleset_versions: RULESET_VERSIONS,
        feature_flags: FEATURE_FLAGS
      },
      request_id: req.requestId
    });
  }
}
