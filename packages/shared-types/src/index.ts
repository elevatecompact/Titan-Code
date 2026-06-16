export interface Project {
  id: string;
  name: string;
  path: string;
  language: string;
  files: number;
  dependencies: string[];
  lastAnalyzed: string;
}

export type AgentType =
  | 'architect' | 'backend' | 'frontend' | 'devops' | 'security'
  | 'qa' | 'data' | 'product' | 'designer' | 'finance'
  | 'legal' | 'growth' | 'venture' | 'researcher' | 'founder';

export type AgentStatus = 'running' | 'idle' | 'failed' | 'terminated';

export interface Agent {
  id: string;
  type: AgentType;
  status: AgentStatus;
  task?: string;
  createdAt: string;
  memory: Record<string, string>;
}

export type PredictionType =
  | 'defects' | 'outages' | 'security' | 'debt'
  | 'scaling' | 'bottlenecks' | 'churn' | 'revenue';

export interface Prediction {
  id: string;
  type: PredictionType;
  probability: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  timeframe: string;
  description: string;
  recommendedAction?: string;
}

export type SimulationType =
  | 'deployment' | 'architecture' | 'market' | 'startup'
  | 'financial' | 'security' | 'product';

export interface Simulation {
  id: string;
  type: SimulationType;
  futures: FutureScenario[];
  createdAt: string;
}

export interface FutureScenario {
  name: string;
  probability: number;
  description: string;
  metrics: Record<string, number>;
}

export interface OwnershipRecord {
  projectId: string;
  creator: string;
  createdAt: string;
  version: string;
  signature?: string;
  lineage: OwnershipEntry[];
}

export interface OwnershipEntry {
  actor: string;
  action: string;
  timestamp: string;
}

export type GraphNodeType =
  | 'developer' | 'repository' | 'service'
  | 'api' | 'database' | 'infrastructure';

export interface GraphNode {
  id: string;
  label: string;
  nodeType: GraphNodeType;
  properties: Record<string, string>;
}

export interface GraphEdge {
  source: string;
  target: string;
  relationship: string;
  weight: number;
}

export interface DeploymentResult {
  id: string;
  environment: string;
  service: string;
  status: 'success' | 'failed' | 'in-progress' | 'rolling-back';
  url?: string;
  timestamp: string;
}

export interface SecurityFinding {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  file?: string;
  line?: number;
  fix?: string;
}

export interface SystemMetrics {
  systemHealth: string;
  activeAgents: number;
  uptime: string;
  memoryUsage: number;
  cpuUsage: number;
  eventsPerSecond: number;
}

export interface Event {
  id: string;
  type: string;
  source: string;
  timestamp: string;
  payload: Record<string, unknown>;
}

export type ModelProvider = 'openai' | 'anthropic' | 'google' | 'mistral' | 'meta' | 'local';

export interface ModelConfig {
  provider: ModelProvider;
  name: string;
  capabilities: string[];
  maxTokens: number;
  costPerToken: number;
  latencyMs: number;
}
