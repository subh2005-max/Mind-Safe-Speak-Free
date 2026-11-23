import { ITool } from '../../shared/interfaces/index.js';
import { ToolRegistry } from '../companion/tool.registry.js';

export const breathingTool: ITool = {
  name: 'start_breathing',
  description: 'Suggests opening the interactive calming box breathing or 5-4-3-2-1 grounding exercise.',
  parameters: {
    type: 'object',
    properties: {
      technique: {
        type: 'string',
        enum: ['box_breathing', 'grounding_54321', 'belly_breathing'],
        description: 'Specific grounding activity recommended'
      }
    }
  },
  async execute(params: Record<string, any>) {
    return {
      action: 'NAVIGATE_TOOL',
      target: '/activities',
      technique: params.technique || 'box_breathing'
    };
  }
};

ToolRegistry.register(breathingTool);
