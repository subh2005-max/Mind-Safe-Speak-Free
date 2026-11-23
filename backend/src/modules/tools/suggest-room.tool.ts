import { ITool } from '../../shared/interfaces/index.js';
import { ToolRegistry } from '../companion/tool.registry.js';

export const suggestRoomTool: ITool = {
  name: 'suggest_room',
  description: 'Suggests joining an anonymous peer community room matching the student mood.',
  parameters: {
    type: 'object',
    properties: {
      roomId: {
        type: 'string',
        enum: ['calm-waves', 'study-lamp', 'campfire-night', 'quiet-forest']
      }
    },
    required: ['roomId']
  },
  async execute(params: Record<string, any>) {
    return {
      action: 'NAVIGATE_ROOM',
      roomId: params.roomId || 'calm-waves'
    };
  }
};

ToolRegistry.register(suggestRoomTool);
