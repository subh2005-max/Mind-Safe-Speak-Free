import { AllowedToolName } from '../../shared/types/index.js';
import { ITool } from '../../shared/interfaces/index.js';

export class ToolRegistry {
  private static tools: Map<AllowedToolName, ITool> = new Map();

  public static register(tool: ITool): void {
    this.tools.set(tool.name, tool);
  }

  public static get(name: AllowedToolName): ITool | undefined {
    return this.tools.get(name);
  }

  public static getAll(): ITool[] {
    return Array.from(this.tools.values());
  }

  public static isAllowedTool(name: string): name is AllowedToolName {
    return ['start_breathing', 'open_journal', 'suggest_room', 'offer_volunteer'].includes(name);
  }
}
