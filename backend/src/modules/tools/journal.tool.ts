import { ITool } from '../../shared/interfaces/index.js';
import { ToolRegistry } from '../companion/tool.registry.js';

export const journalTool: ITool = {
  name: 'open_journal',
  description: 'Suggests opening the private, client-side emotional reflection journal.',
  parameters: {
    type: 'object',
    properties: {
      suggestedPrompt: {
        type: 'string',
        description: 'An optional gentle reflection prompt'
      }
    }
  },
  async execute(params: Record<string, any>) {
    return {
      action: 'NAVIGATE_TOOL',
      target: '/journal',
      prompt: params.suggestedPrompt || 'What is weighing on my heart right now?'
    };
  }
};

ToolRegistry.register(journalTool);
