package simulator

import (
	"math"
	"math/rand"
	"time"

	"github.com/google/uuid"
	"github.com/rs/zerolog"
)

type SimulationType string

const (
	SimDeployment   SimulationType = "deployment"
	SimArchitecture SimulationType = "architecture"
	SimMarket       SimulationType = "market"
	SimStartup      SimulationType = "startup"
	SimFinancial    SimulationType = "financial"
	SimSecurity     SimulationType = "security"
	SimProduct      SimulationType = "product"
)

type Simulation struct {
	ID             string
	SimulationType SimulationType
	Futures        []FutureScenario
	CreatedAt      time.Time
}

type FutureScenario struct {
	Name        string
	Probability float64
	Description string
	Metrics     map[string]float64
}

type Simulator struct {
	logger zerolog.Logger
}

func NewSimulator(logger zerolog.Logger) *Simulator {
	return &Simulator{
		logger: logger.With().Str("component", "simulator").Logger(),
	}
}

func (s *Simulator) Run(simType SimulationType, numFutures int) *Simulation {
	s.logger.Info().Str("type", string(simType)).Int("futures", numFutures).Msg("Running simulation")

	futures := s.generateFutures(simType, numFutures)
	s.rankFutures(futures)

	return &Simulation{
		ID:             uuid.New().String(),
		SimulationType: simType,
		Futures:        futures,
		CreatedAt:      time.Now(),
	}
}

func (s *Simulator) generateFutures(simType SimulationType, count int) []FutureScenario {
	futures := make([]FutureScenario, count)
	for i := 0; i < count; i++ {
		probability := 1.0 - (float64(i) * 0.08) + (rand.Float64() * 0.05)
		probability = math.Min(math.Max(probability, 0.1), 0.99)

		futures[i] = FutureScenario{
			Name:        s.generateName(i),
			Probability: probability,
			Description: s.generateDescription(simType, i),
			Metrics:     s.generateMetrics(simType),
		}
	}
	return futures
}

func (s *Simulator) rankFutures(futures []FutureScenario) {
	for i := range futures {
		for j := i + 1; j < len(futures); j++ {
			if futures[j].Probability > futures[i].Probability {
				futures[i], futures[j] = futures[j], futures[i]
			}
		}
	}
}

func (s *Simulator) generateName(index int) string {
	names := []string{
		"Optimal Path",
		"Conservative Route",
		"Growth Trajectory",
		"Safe Harbor",
		"Bold Strategy",
		"Minimum Viable",
		"Maximum Impact",
		"Balanced Approach",
		"Accelerated Growth",
		"Risk-Adjusted",
	}
	if index < len(names) {
		return names[index]
	}
	return "Scenario"
}

func (s *Simulator) generateDescription(simType SimulationType, index int) string {
	switch simType {
	case SimDeployment:
		return "Zero-downtime deployment with canary release and automated rollback"
	case SimArchitecture:
		return "Event-driven microservices architecture with CQRS and event sourcing"
	case SimMarket:
		return "Market expansion with 3x growth through strategic partnerships"
	case SimStartup:
		return "Lean startup with validated learning and rapid iteration cycles"
	case SimFinancial:
		return "Revenue optimization with 40% cost reduction through automation"
	case SimSecurity:
		return "Zero-trust architecture with AI-powered threat detection and response"
	case SimProduct:
		return "Feature-driven adoption with data-informed prioritization framework"
	default:
		return "Simulated outcome with projected metrics and risk analysis"
	}
}

func (s *Simulator) generateMetrics(simType SimulationType) map[string]float64 {
	metrics := make(map[string]float64)

	switch simType {
	case SimDeployment:
		metrics["uptime"] = 99.95
		metrics["deployment_time"] = float64(rand.Intn(300) + 30)
		metrics["rollback_time"] = 120
	case SimMarket:
		metrics["market_share"] = rand.Float64() * 25
		metrics["growth_rate"] = rand.Float64() * 100
		metrics["acquisition_cost"] = rand.Float64() * 50
	case SimFinancial:
		metrics["revenue"] = rand.Float64() * 10000000
		metrics["cost_savings"] = rand.Float64() * 2000000
		metrics["roi"] = rand.Float64() * 300
	case SimSecurity:
		metrics["threats_blocked"] = float64(rand.Intn(10000))
		metrics["response_time"] = rand.Float64() * 60
		metrics["coverage"] = rand.Float64()*20 + 80
	default:
		metrics["success_probability"] = rand.Float64()*0.4 + 0.3
		metrics["risk_score"] = rand.Float64() * 100
	}

	return metrics
}
