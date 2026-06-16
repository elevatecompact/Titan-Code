import { create } from 'zustand';

interface Agent {
  id: string;
  type: string;
  status: string;
  task: string;
  uptime: string;
}

interface Prediction {
  id: string;
  type: string;
  probability: number;
  impact: string;
  description: string;
}

interface Simulation {
  id: string;
  type: string;
  futures: number;
  createdAt: string;
}

interface AppState {
  // System
  systemStatus: 'operational' | 'degraded' | 'down';
  uptime: string;
  eventsPerSecond: number;

  // Agents
  agents: Agent[];
  activeAgentCount: number;

  // Predictions
  predictions: Prediction[];
  threatCount: number;

  // Simulations
  simulations: Simulation[];

  // Projects
  projectCount: number;

  // Actions
  setSystemStatus: (status: AppState['systemStatus']) => void;
  setAgents: (agents: Agent[]) => void;
  setPredictions: (predictions: Prediction[]) => void;
}

export const useStore = create<AppState>((set) => ({
  systemStatus: 'operational',
  uptime: '14d 6h 32m',
  eventsPerSecond: 1247,

  agents: [
    { id: 'agent-001', type: 'Architect', status: 'running', task: 'System design', uptime: '2h 34m' },
    { id: 'agent-002', type: 'Backend', status: 'running', task: 'API development', uptime: '1h 12m' },
    { id: 'agent-003', type: 'Frontend', status: 'idle', task: '', uptime: '0h 45m' },
    { id: 'agent-004', type: 'Security', status: 'running', task: 'Vulnerability scan', uptime: '3h 01m' },
    { id: 'agent-005', type: 'DevOps', status: 'running', task: 'Deployment pipeline', uptime: '0h 23m' },
    { id: 'agent-006', type: 'Product', status: 'idle', task: '', uptime: '1h 55m' },
  ],
  activeAgentCount: 4,

  predictions: [
    { id: 'p1', type: 'defect', probability: 0.87, impact: 'high', description: 'Critical bug in payment module' },
    { id: 'p2', type: 'outage', probability: 0.91, impact: 'critical', description: 'Database connection pool exhaustion' },
    { id: 'p3', type: 'security', probability: 0.94, impact: 'critical', description: 'SQL injection vulnerability' },
  ],
  threatCount: 3,

  simulations: [
    { id: 's1', type: 'Deployment', futures: 5, createdAt: new Date().toISOString() },
  ],

  projectCount: 4,

  setSystemStatus: (status) => set({ systemStatus: status }),
  setAgents: (agents) => set({ agents }),
  setPredictions: (predictions) => set({ predictions }),
}));
