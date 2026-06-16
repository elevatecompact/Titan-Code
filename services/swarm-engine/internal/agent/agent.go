package agent

import (
	"errors"
	"sync"

	"github.com/google/uuid"
	"github.com/rs/zerolog"
)

var ErrNotFound = errors.New("agent not found")

const MaxAgents = 100000

type AgentConfig struct {
	Type       string
	Model      string
	MaxMemory  int
	MaxRuntime int
}

var DefaultConfigs = map[string]AgentConfig{
	"architect":  {Type: "architect", Model: "gpt-4-turbo", MaxMemory: 256, MaxRuntime: 3600},
	"backend":    {Type: "backend", Model: "gpt-4-turbo", MaxMemory: 256, MaxRuntime: 3600},
	"frontend":   {Type: "frontend", Model: "gpt-4-turbo", MaxMemory: 256, MaxRuntime: 3600},
	"devops":     {Type: "devops", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"security":   {Type: "security", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"qa":         {Type: "qa", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"data":       {Type: "data", Model: "gpt-4-turbo", MaxMemory: 256, MaxRuntime: 3600},
	"product":    {Type: "product", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"designer":   {Type: "designer", Model: "gpt-4-vision", MaxMemory: 256, MaxRuntime: 3600},
	"finance":    {Type: "finance", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"legal":      {Type: "legal", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"growth":     {Type: "growth", Model: "gpt-4-turbo", MaxMemory: 128, MaxRuntime: 3600},
	"venture":    {Type: "venture", Model: "gpt-4-turbo", MaxMemory: 256, MaxRuntime: 3600},
	"researcher": {Type: "researcher", Model: "gpt-4-turbo", MaxMemory: 512, MaxRuntime: 7200},
	"founder":    {Type: "founder", Model: "gpt-4-turbo", MaxMemory: 512, MaxRuntime: 7200},
}

func NewID() string {
	return "agent-" + uuid.New().String()[:8]
}

type Registry struct {
	logger   zerolog.Logger
	mu       sync.RWMutex
	configs  map[string]AgentConfig
}

func NewRegistry(logger zerolog.Logger) *Registry {
	r := &Registry{
		logger:  logger.With().Str("component", "agent-registry").Logger(),
		configs: make(map[string]AgentConfig),
	}

	for k, v := range DefaultConfigs {
		r.configs[k] = v
	}

	return r
}

func (r *Registry) GetConfig(agentType string) (AgentConfig, bool) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	cfg, ok := r.configs[agentType]
	return cfg, ok
}

func (r *Registry) RegisterConfig(agentType string, cfg AgentConfig) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.configs[agentType] = cfg
	r.logger.Info().Str("type", agentType).Msg("Agent config registered")
}
