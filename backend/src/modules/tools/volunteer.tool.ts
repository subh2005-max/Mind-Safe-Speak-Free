import { ITool } from '../../shared/interfaces/index.js';
import { ToolRegistry } from '../companion/tool.registry.js';

export const volunteerTool: ITool = {
  name: 'offer_volunteer',
  description: 'Offers the option for a student to request a gentle human student peer-supporter.',
  parameters: {
    type: 'object',
    properties: {
      reason: {
        type: 'string',
        description: 'Context for peer support need'
      }
    }
  },
  async execute(params: Record<string, any>) {
    return {
      action: 'OFFER_PEER_SUPPORT',
      requiresConfirmation: true,
      reason: params.reason || 'General support'
    };
  }
};

ToolRegistry.register(volunteerTool);
