export type AgentType =
  | 'architect'
  | 'backend'
  | 'frontend'
  | 'devops'
  | 'security'
  | 'qa'
  | 'data'
  | 'product'
  | 'designer'
  | 'finance'
  | 'legal'
  | 'growth'
  | 'venture'
  | 'researcher'
  | 'founder';

export type AgentStatus = 'idle' | 'running' | 'failed' | 'terminated';

export interface AgentConfig {
  type: AgentType;
  model: string;
  capabilities: string[];
  maxMemory: number;
  maxRuntime: number;
  systemPrompt: string;
}

export interface AgentInstance {
  id: string;
  type: AgentType;
  status: AgentStatus;
  task?: string;
  createdAt: Date;
  memory: Map<string, unknown>;
  config: AgentConfig;
}

export class AgentFactory {
  private configs = new Map<AgentType, AgentConfig>();

  constructor() {
    this.registerDefaults();
  }

  private registerDefaults(): void {
    const configs: AgentConfig[] = [
      {
        type: 'architect',
        model: 'gpt-4-turbo',
        capabilities: ['system-design', 'architecture-review', 'pattern-recognition'],
        maxMemory: 256,
        maxRuntime: 3600,
        systemPrompt: `You are an Expert Software Architect for Titan Code.
You design scalable, maintainable, and secure software architectures.
You analyze system requirements and produce detailed architecture plans.
You evaluate trade-offs and recommend optimal solutions.`,
      },
      {
        type: 'backend',
        model: 'gpt-4-turbo',
        capabilities: ['api-development', 'database-design', 'service-architecture'],
        maxMemory: 256,
        maxRuntime: 3600,
        systemPrompt: `You are a Backend Engineering Agent for Titan Code.
You build robust APIs, databases, and microservices.
You write clean, testable, and performant backend code.
You implement security best practices and data protection.`,
      },
      {
        type: 'frontend',
        model: 'gpt-4-turbo',
        capabilities: ['ui-development', 'ux-design', 'accessibility'],
        maxMemory: 256,
        maxRuntime: 3600,
        systemPrompt: `You are a Frontend Engineering Agent for Titan Code.
You create beautiful, accessible, and performant user interfaces.
You implement responsive designs and smooth user experiences.
You follow modern frontend best practices and patterns.`,
      },
      {
        type: 'security',
        model: 'gpt-4-turbo',
        capabilities: ['vulnerability-analysis', 'penetration-testing', 'compliance'],
        maxMemory: 128,
        maxRuntime: 3600,
        systemPrompt: `You are a Security Engineering Agent for Titan Code.
You identify vulnerabilities, assess risks, and recommend fixes.
You enforce security best practices and compliance requirements.
You conduct thorough security analyses of code and infrastructure.`,
      },
      {
        type: 'devops',
        model: 'gpt-4-turbo',
        capabilities: ['infrastructure-as-code', 'ci-cd', 'monitoring'],
        maxMemory: 128,
        maxRuntime: 3600,
        systemPrompt: `You are a DevOps Engineering Agent for Titan Code.
You manage infrastructure, deployments, and scaling.
You automate operations and ensure system reliability.
You implement monitoring, logging, and alerting.`,
      },
      {
        type: 'product',
        model: 'gpt-4-turbo',
        capabilities: ['requirements-analysis', 'roadmap-planning', 'prioritization'],
        maxMemory: 128,
        maxRuntime: 3600,
        systemPrompt: `You are a Product Management Agent for Titan Code.
You analyze requirements, prioritize features, and plan roadmaps.
You understand user needs and translate them to technical requirements.
You balance business value with technical feasibility.`,
      },
      {
        type: 'researcher',
        model: 'gpt-4-turbo',
        capabilities: ['technology-research', 'trend-analysis', 'paper-review'],
        maxMemory: 512,
        maxRuntime: 7200,
        systemPrompt: `You are a Research Agent for Titan Code.
You monitor emerging technologies, analyze academic papers, and track industry trends.
You provide deep technical analyses and recommendations.
You maintain expertise across the software landscape.`,
      },
      {
        type: 'finance',
        model: 'gpt-4-turbo',
        capabilities: ['revenue-forecasting', 'cost-analysis', 'financial-modeling'],
        maxMemory: 128,
        maxRuntime: 3600,
        systemPrompt: `You are a Finance Agent for Titan Code.
You forecast revenue, analyze costs, and build financial models.
You optimize spending and identify growth opportunities.
You provide data-driven financial insights.`,
      },
      {
        type: 'growth',
        model: 'gpt-4-turbo',
        capabilities: ['market-analysis', 'user-acquisition', 'growth-strategy'],
        maxMemory: 128,
        maxRuntime: 3600,
        systemPrompt: `You are a Growth Agent for Titan Code.
You analyze markets, identify growth opportunities, and plan acquisition strategies.
You optimize conversion funnels and user engagement.
You drive data-informed growth initiatives.`,
      },
    ];

    for (const cfg of configs) {
      this.configs.set(cfg.type, cfg);
    }
  }

  createAgent(type: AgentType, task?: string): AgentInstance {
    const config = this.configs.get(type);
    if (!config) {
      throw new Error(`Unknown agent type: ${type}`);
    }

    return {
      id: `agent-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      status: 'running',
      task,
      createdAt: new Date(),
      memory: new Map(),
      config,
    };
  }

  getConfig(type: AgentType): AgentConfig | undefined {
    return this.configs.get(type);
  }

  listTypes(): AgentType[] {
    return Array.from(this.configs.keys());
  }
}
