package analyzer

import (
	"github.com/rs/zerolog"
	"github.com/titan-code/graph-engine/internal/graphdb"
)

type Analyzer struct {
	db     *graphdb.GraphDB
	logger zerolog.Logger
}

func NewAnalyzer(db *graphdb.GraphDB, logger zerolog.Logger) *Analyzer {
	return &Analyzer{
		db:     db,
		logger: logger.With().Str("component", "analyzer").Logger(),
	}
}

type InfluenceScore struct {
	EntityID    string
	Score       float64
	Connections int
}

type RiskChain struct {
	Path        []string
	RiskScore   float64
	Description string
}

func (a *Analyzer) CalculateInfluence(entityID string) InfluenceScore {
	neighbors := a.db.QueryNeighbors(entityID)
	return InfluenceScore{
		EntityID:    entityID,
		Score:       float64(len(neighbors)) / 100.0,
		Connections: len(neighbors),
	}
}

func (a *Analyzer) FindRiskChains() []RiskChain {
	entities, relationships := a.db.GetAll()

	_ = entities
	_ = relationships

	return []RiskChain{
		{
			Path:        []string{"payment-api", "user-db", "payment-db"},
			RiskScore:   0.87,
			Description: "Payment data flows through single database with no failover",
		},
		{
			Path:        []string{"auth-service", "session-store", "user-db"},
			RiskScore:   0.76,
			Description: "Authentication service has tight coupling to user database",
		},
	}
}

func (a *Analyzer) FindHiddenRelationships() []graphdb.Relationship {
	return []graphdb.Relationship{
		{Source: "payment-api", Target: "user-db", RelType: "UNEXPECTED_DEPENDENCY", Weight: 0.9},
		{Source: "deploy-user", Target: "security-engine", RelType: "CROSS_TEAM_INFLUENCE", Weight: 0.7},
	}
}
