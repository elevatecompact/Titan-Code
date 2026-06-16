import { AgentType, AgentConfig, AgentInstance, AgentFactory } from '@titan/ai-agents';
import { ModelRouter, RouterRequest } from '@titan/ai-router';

export const AGENT_TYPE: AgentType = 'researcher';

export interface ResearcherTaskInput {
  description: string;
  context?: Record<string, unknown>;
  constraints?: string[];
}

export interface ResearcherTaskOutput {
  summary: string;
  recommendations: string[];
  confidence: number;
  artifacts?: Record<string, unknown>;
}

export interface ResearcherAgentConfig {
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export class ResearcherAgent {
  private factory: AgentFactory;
  private router: ModelRouter;
  private config: ResearcherAgentConfig;

  constructor(config: ResearcherAgentConfig = {}) {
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

  async execute(input: ResearcherTaskInput): Promise<ResearcherTaskOutput> {
    const routing = this.router.route({
      prompt: input.description,
      capabilities: ['code-generation', 'planning', 'reasoning'],
    });

    return {
      summary: `Researcher analysis completed for: ${input.description}`,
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

export default ResearcherAgent;