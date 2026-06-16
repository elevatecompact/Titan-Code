import { z } from 'zod';

export const EventSchema = z.object({
  id: z.string(),
  type: z.string(),
  source: z.string(),
  timestamp: z.string().datetime(),
  payload: z.record(z.unknown()),
});

export type Event = z.infer<typeof EventSchema>;

export const CommitEventSchema = EventSchema.extend({
  type: z.literal('commit.created'),
  payload: z.object({
    repository: z.string(),
    branch: z.string(),
    commitHash: z.string(),
    author: z.string(),
    message: z.string(),
  }),
});

export const DeployEventSchema = EventSchema.extend({
  type: z.literal('deploy.completed'),
  payload: z.object({
    environment: z.string(),
    service: z.string(),
    version: z.string(),
    status: z.enum(['success', 'failed']),
    url: z.string().optional(),
  }),
});

export const PredictionEventSchema = EventSchema.extend({
  type: z.literal('prediction.generated'),
  payload: z.object({
    predictionType: z.string(),
    probability: z.number().min(0).max(1),
    impact: z.string(),
    description: z.string(),
  }),
});

export const AgentEventSchema = EventSchema.extend({
  type: z.literal('agent.status_changed'),
  payload: z.object({
    agentId: z.string(),
    agentType: z.string(),
    previousStatus: z.string(),
    currentStatus: z.string(),
    task: z.string().optional(),
  }),
});

export const SecurityEventSchema = EventSchema.extend({
  type: z.literal('security.finding_detected'),
  payload: z.object({
    findingId: z.string(),
    severity: z.enum(['critical', 'high', 'medium', 'low']),
    title: z.string(),
    file: z.string().optional(),
    line: z.number().optional(),
  }),
});

export type CommitEvent = z.infer<typeof CommitEventSchema>;
export type DeployEvent = z.infer<typeof DeployEventSchema>;
export type PredictionEvent = z.infer<typeof PredictionEventSchema>;
export type AgentEvent = z.infer<typeof AgentEventSchema>;
export type SecurityEvent = z.infer<typeof SecurityEventSchema>;
