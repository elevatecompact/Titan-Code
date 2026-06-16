export type ModelProvider = 'openai' | 'anthropic' | 'google' | 'mistral' | 'meta' | 'local';

export type ModelCapability =
  | 'code-generation'
  | 'code-review'
  | 'architecture'
  | 'security-analysis'
  | 'debugging'
  | 'explanation'
  | 'planning'
  | 'research'
  | 'creative'
  | 'reasoning';

export interface ModelConfig {
  provider: ModelProvider;
  name: string;
  apiEndpoint?: string;
  capabilities: ModelCapability[];
  maxTokens: number;
  costPerToken: number;
  latencyMs: number;
}

export interface RouterRequest {
  prompt: string;
  capabilities: ModelCapability[];
  maxCost?: number;
  maxLatency?: number;
  context?: Record<string, unknown>;
}

export interface RouterResponse {
  model: ModelConfig;
  request: RouterRequest;
  confidence: number;
}

export class ModelRouter {
  private models: ModelConfig[] = defaultModels;

  register(model: ModelConfig): void {
    this.models.push(model);
  }

  route(request: RouterRequest): RouterResponse {
    const candidates = this.models
      .filter((m) => request.capabilities.every((c) => m.capabilities.includes(c)))
      .filter((m) => !request.maxCost || m.costPerToken <= request.maxCost)
      .filter((m) => !request.maxLatency || m.latencyMs <= request.maxLatency)
      .sort((a, b) => {
        const scoreA = this.scoreModel(a, request);
        const scoreB = this.scoreModel(b, request);
        return scoreB - scoreA;
      });

    const selected = candidates[0] || this.models[0];
    return {
      model: selected,
      request,
      confidence: candidates.length > 0 ? 0.85 : 0.5,
    };
  }

  private scoreModel(model: ModelConfig, request: RouterRequest): number {
    let score = 0;
    const capabilityMatch = request.capabilities.filter((c) =>
      model.capabilities.includes(c),
    ).length;
    score += capabilityMatch * 10;
    score += (1 - model.costPerToken / 100) * 5;
    score += (1 - model.latencyMs / 5000) * 3;
    return score;
  }
}

const defaultModels: ModelConfig[] = [
  {
    provider: 'openai',
    name: 'gpt-4-turbo',
    capabilities: [
      'code-generation', 'code-review', 'architecture', 'debugging',
      'explanation', 'planning', 'reasoning',
    ],
    maxTokens: 128000,
    costPerToken: 0.01,
    latencyMs: 1500,
  },
  {
    provider: 'anthropic',
    name: 'claude-opus-4',
    capabilities: [
      'code-generation', 'architecture', 'security-analysis',
      'reasoning', 'planning', 'research',
    ],
    maxTokens: 200000,
    costPerToken: 0.015,
    latencyMs: 2000,
  },
  {
    provider: 'google',
    name: 'gemini-2.0-pro',
    capabilities: [
      'code-generation', 'code-review', 'explanation',
      'research', 'reasoning',
    ],
    maxTokens: 1000000,
    costPerToken: 0.005,
    latencyMs: 1000,
  },
  {
    provider: 'openai',
    name: 'gpt-4o-mini',
    capabilities: [
      'code-generation', 'explanation', 'debugging',
    ],
    maxTokens: 128000,
    costPerToken: 0.002,
    latencyMs: 800,
  },
  {
    provider: 'local',
    name: 'llama-3-70b',
    capabilities: [
      'code-generation', 'code-review', 'explanation',
      'debugging',
    ],
    maxTokens: 32000,
    costPerToken: 0.001,
    latencyMs: 3000,
  },
  {
    provider: 'mistral',
    name: 'mistral-large',
    capabilities: [
      'code-generation', 'code-review', 'reasoning', 'debugging',
    ],
    maxTokens: 32000,
    costPerToken: 0.004,
    latencyMs: 1200,
  },
];
