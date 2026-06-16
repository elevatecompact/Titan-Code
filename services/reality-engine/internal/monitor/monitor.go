package monitor

import (
	"time"

	"github.com/rs/zerolog"
)

type Monitor struct {
	logger zerolog.Logger
	events chan Event
}

type Event struct {
	Type      string
	Source    string
	Timestamp time.Time
	Payload   map[string]interface{}
}

func NewMonitor(logger zerolog.Logger) *Monitor {
	return &Monitor{
		logger: logger.With().Str("component", "monitor").Logger(),
		events: make(chan Event, 1000),
	}
}

func (m *Monitor) Start() {
	go func() {
		for evt := range m.events {
			m.processEvent(evt)
		}
	}()
	m.logger.Info().Msg("Infrastructure monitor started")
}

func (m *Monitor) processEvent(evt Event) {
	m.logger.Debug().
		Str("type", evt.Type).
		Str("source", evt.Source).
		Msg("Processing event")

	switch evt.Type {
	case "commit":
		m.handleCommit(evt)
	case "deploy":
		m.handleDeploy(evt)
	case "incident":
		m.handleIncident(evt)
	}
}

func (m *Monitor) handleCommit(evt Event) {
	m.logger.Info().
		Str("repo", evt.Source).
		Msg("Commit detected, updating reality graph")
}

func (m *Monitor) handleDeploy(evt Event) {
	m.logger.Info().
		Str("environment", evt.Source).
		Msg("Deployment detected, tracking changes")
}

func (m *Monitor) handleIncident(evt Event) {
	m.logger.Warn().
		Str("severity", evt.Payload["severity"].(string)).
		Msg("Incident detected, alerting swarm")
}

func (m *Monitor) TrackEvent(evt Event) {
	m.events <- evt
}
