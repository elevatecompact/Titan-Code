package orchestrator

import (
	"sync"
	"time"

	"github.com/rs/zerolog"
	"github.com/titan-code/swarm-engine/internal/agent"
)

type AgentStatus string

const (
	StatusRunning    AgentStatus = "running"
	StatusIdle       AgentStatus = "idle"
	StatusFailed     AgentStatus = "failed"
	StatusTerminated AgentStatus = "terminated"
)

type SwarmAgent struct {
	ID        string
	Type      string
	Status    AgentStatus
	Task      string
	CreatedAt time.Time
	Memory    map[string]string
}

type Orchestrator struct {
	logger  zerolog.Logger
	agents  map[string]*SwarmAgent
	mu      sync.RWMutex
	eventCh chan Event
}

type Event struct {
	Type   string
	Agent  string
	Action string
}

func NewOrchestrator(logger zerolog.Logger) *Orchestrator {
	return &Orchestrator{
		logger:  logger.With().Str("component", "orchestrator").Logger(),
		agents:  make(map[string]*SwarmAgent),
		eventCh: make(chan Event, 500),
	}
}

func (o *Orchestrator) Start() {
	go o.eventLoop()
	go o.healthCheckLoop()
	o.logger.Info().Msg("Orchestrator started")
}

func (o *Orchestrator) SpawnAgent(agentType string, task string) *SwarmAgent {
	o.mu.Lock()
	defer o.mu.Unlock()

	a := &SwarmAgent{
		ID:        agent.NewID(),
		Type:      agentType,
		Status:    StatusRunning,
		Task:      task,
		CreatedAt: time.Now(),
		Memory:    make(map[string]string),
	}

	o.agents[a.ID] = a
	o.logger.Info().Str("id", a.ID).Str("type", agentType).Msg("Agent spawned")
	return a
}

func (o *Orchestrator) TerminateAgent(id string) error {
	o.mu.Lock()
	defer o.mu.Unlock()

	if a, ok := o.agents[id]; ok {
		a.Status = StatusTerminated
		o.logger.Info().Str("id", id).Msg("Agent terminated")
		return nil
	}
	return agent.ErrNotFound
}

func (o *Orchestrator) GetAgent(id string) (*SwarmAgent, error) {
	o.mu.RLock()
	defer o.mu.RUnlock()

	if a, ok := o.agents[id]; ok {
		return a, nil
	}
	return nil, agent.ErrNotFound
}

func (o *Orchestrator) ListAgents() []*SwarmAgent {
	o.mu.RLock()
	defer o.mu.RUnlock()

	result := make([]*SwarmAgent, 0, len(o.agents))
	for _, a := range o.agents {
		result = append(result, a)
	}
	return result
}

func (o *Orchestrator) AssignTask(id string, task string) error {
	o.mu.Lock()
	defer o.mu.Unlock()

	if a, ok := o.agents[id]; ok {
		a.Task = task
		a.Status = StatusRunning
		o.logger.Info().Str("id", id).Str("task", task).Msg("Task assigned")
		return nil
	}
	return agent.ErrNotFound
}

func (o *Orchestrator) eventLoop() {
	for evt := range o.eventCh {
		o.logger.Debug().
			Str("type", evt.Type).
			Str("agent", evt.Agent).
			Msg("Processing event")
	}
}

func (o *Orchestrator) healthCheckLoop() {
	ticker := time.NewTicker(15 * time.Second)
	for range ticker.C {
		o.mu.RLock()
		for _, a := range o.agents {
			if a.Status == StatusFailed {
				o.logger.Warn().Str("id", a.ID).Msg("Agent failed, restarting")
				a.Status = StatusRunning
			}
		}
		o.mu.RUnlock()
	}
}
