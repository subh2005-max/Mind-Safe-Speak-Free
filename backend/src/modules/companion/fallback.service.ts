import { AICompanionProfile, AllowedToolName } from '../../shared/types/index.js';

export class FallbackService {
  public static getFallbackReply(profile: AICompanionProfile = 'mellow'): {
    reply: string;
    suggestedTool?: AllowedToolName;
  } {
    switch (profile) {
      case 'clover':
        return {
          reply: 'I hear you, and I am right here beside you. Sometimes big feelings need a quiet moment to settle. Would it feel soothing to take a gentle breath together?',
          suggestedTool: 'start_breathing'
        };
      case 'juno':
        return {
          reply: 'You have been carrying a heavy weight today. It is okay to set it down for a moment. Let us ground ourselves and find a calm space.',
          suggestedTool: 'start_breathing'
        };
      case 'mellow':
      default:
        return {
          reply: 'I am here with you. It takes real courage to put feelings into words. Take your time, there is no rush at all. Would you like to try a calming breathing exercise together?',
          suggestedTool: 'start_breathing'
        };
    }
  }
}
