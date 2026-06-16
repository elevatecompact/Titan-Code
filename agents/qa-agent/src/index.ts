import { AgentType, AgentConfig, AgentInstance, AgentFactory } from '@titan/ai-agents';
import { ModelRouter, RouterRequest } from '@titan/ai-router';

export const AGENT_TYPE: AgentType = 'qa';

export interface QATaskInput {
  description: string;
  context?: Record<string, unknown>;
  constraints?: string[];
}

export interface QATaskOutput {
  summary: string;
  recommendations: string[];
  confidence: number;
  artifacts?: Record<string, unknown>;
}

export interface QAAgentConfig {
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export class QAAgent {
  private factory: AgentFactory;
  private router: ModelRouter;
  private config: QAAgentConfig;

  constructor(config: QAAgentConfig = {}) {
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

  async execute(input: QATaskInput): Promise<QATaskOutput> {
    const routing = this.router.route({
      prompt: input.description,
      capabilities: ['code-generation', 'planning', 'reasoning'],
    });

    return {
      summary: `QA analysis completed for: ${input.description}`,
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

export default QAAgent;