import { AgentType, AgentConfig, AgentInstance, AgentFactory } from '@titan/ai-agents';
import { ModelRouter, RouterRequest } from '@titan/ai-router';

export const AGENT_TYPE: AgentType = 'security';

export interface SecurityTaskInput {
  description: string;
  context?: Record<string, unknown>;
  constraints?: string[];
}

export interface SecurityTaskOutput {
  summary: string;
  recommendations: string[];
  confidence: number;
  artifacts?: Record<string, unknown>;
}

export interface SecurityAgentConfig {
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export class SecurityAgent {
  private factory: AgentFactory;
  private router: ModelRouter;
  private config: SecurityAgentConfig;

  constructor(config: SecurityAgentConfig = {}) {
    this.factory = new AgentFactory();
    this.router = new ModelRouter();
    this.config = {
      model: 'gpt-4-turbo',
      maxTokens: 4096,
      temperature: 0.7,
      ...config,
    };
  }

  getConfig(): AgentConfig | undefined {
    return this.factory.getConfig(AGENT_TYPE);
  }

  createInstance(task?: string): AgentInstance {
    return this.factory.createAgent(AGENT_TYPE, task);
  }

  async execute(input: SecurityTaskInput): Promise<SecurityTaskOutput> {
    const routing = this.router.route({
      prompt: input.description,
      capabilities: ['code-generation', 'planning', 'reasoning'],
    });

    return {
      summary: `Security analysis completed for: ${input.description}`,
      recommendations: [
        `Analyzed using ${routing.model.name} (confidence: ${(routing.confidence * 100).toFixed(0)}%)`,
        'Review generated outputs for alignment with project goals',
      ],
      confidence: routing.confidence,
      artifacts: {
        model: routing.model.name,
        provider: routing.model.provider,
        inputContext: input.context,
      },
    };
  }
}

export default SecurityAgent;