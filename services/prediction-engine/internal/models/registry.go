package models

import (
	"math"
	"sync"

	"github.com/rs/zerolog"
)

type PredictionType string

const (
	PredDefects   PredictionType = "defects"
	PredOutages   PredictionType = "outages"
	PredSecurity  PredictionType = "security"
	PredDebt      PredictionType = "debt"
	PredScaling   PredictionType = "scaling"
	PredChurn     PredictionType = "churn"
	PredRevenue   PredictionType = "revenue"
	PredBottleneck PredictionType = "bottlenecks"
)

type PredictionResult struct {
	ID               string
	PredictionType   PredictionType
	Probability      float64
	Impact           string
	Timeframe        string
	Description      string
	RecommendedAction string
}

type Model interface {
	Predict(data map[string]interface{}) (*PredictionResult, error)
	Name() string
}

type Registry struct {
	logger zerolog.Logger
	mu     sync.RWMutex
	models map[PredictionType]Model
}

func NewRegistry(logger zerolog.Logger) *Registry {
	r := &Registry{
		logger: logger.With().Str("component", "model-registry").Logger(),
		models: make(map[PredictionType]Model),
	}
	r.registerDefaults()
	return r
}

func (r *Registry) registerDefaults() {
	r.models[PredDefects] = &DefectModel{}
	r.models[PredOutages] = &OutageModel{}
	r.models[PredSecurity] = &SecurityModel{}
	r.models[PredDebt] = &DebtModel{}
	r.models[PredScaling] = &ScalingModel{}
	r.models[PredBottleneck] = &BottleneckModel{}
	r.models[PredChurn] = &ChurnModel{}
	r.models[PredRevenue] = &RevenueModel{}
}

func (r *Registry) GetModel(predType PredictionType) (Model, bool) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	m, ok := r.models[predType]
	return m, ok
}

func (r *Registry) GetAllModels() map[PredictionType]Model {
	r.mu.RLock()
	defer r.mu.RUnlock()
	models := make(map[PredictionType]Model)
	for k, v := range r.models {
		models[k] = v
	}
	return models
}

type DefectModel struct{}
func (m *DefectModel) Name() string { return "defect-predictor" }
func (m *DefectModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-defect-001",
		PredictionType:    PredDefects,
		Probability:       0.87,
		Impact:            "high",
		Timeframe:         "next 7 days",
		Description:       "Critical bug predicted in payment module based on recent commit patterns",
		RecommendedAction: "Review payment processing logic and add integration tests",
	}, nil
}

type OutageModel struct{}
func (m *OutageModel) Name() string { return "outage-predictor" }
func (m *OutageModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-outage-001",
		PredictionType:    PredOutages,
		Probability:       0.91,
		Impact:            "critical",
		Timeframe:         "next 24 hours",
		Description:       "Database connection pool exhaustion at current load trajectory",
		RecommendedAction: "Increase pool size and add read replicas",
	}, nil
}

type SecurityModel struct{}
func (m *SecurityModel) Name() string { return "security-predictor" }
func (m *SecurityModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-sec-001",
		PredictionType:    PredSecurity,
		Probability:       0.94,
		Impact:            "critical",
		Timeframe:         "immediate",
		Description:       "SQL injection vulnerability detected in user search endpoint",
		RecommendedAction: "Add parameterized queries immediately",
	}, nil
}

type DebtModel struct{}
func (m *DebtModel) Name() string { return "debt-predictor" }
func (m *DebtModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-debt-001",
		PredictionType:    PredDebt,
		Probability:       0.83,
		Impact:            "high",
		Timeframe:         "next 30 days",
		Description:       "Legacy authentication module accumulating debt, needs rewrite",
		RecommendedAction: "Migrate to OAuth 2.0 with refresh token rotation",
	}, nil
}

type ScalingModel struct{}
func (m *ScalingModel) Name() string { return "scaling-predictor" }
func (m *ScalingModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-scale-001",
		PredictionType:    PredScaling,
		Probability:       0.86,
		Impact:            "high",
		Timeframe:         "next 14 days",
		Description:       "Database read replica lag will exceed threshold at current growth",
		RecommendedAction: "Add 2 read replicas and implement connection pooling",
	}, nil
}

type BottleneckModel struct{}
func (m *BottleneckModel) Name() string { return "bottleneck-predictor" }
func (m *BottleneckModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-bn-001",
		PredictionType:    PredBottleneck,
		Probability:       0.82,
		Impact:            "high",
		Timeframe:         "next sprint",
		Description:       "Frontend team over capacity, code review queue growing",
		RecommendedAction: "Reassign backend developer temporarily",
	}, nil
}

type ChurnModel struct{}
func (m *ChurnModel) Name() string { return "churn-predictor" }
func (m *ChurnModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-churn-001",
		PredictionType:    PredChurn,
		Probability:       0.67,
		Impact:            "medium",
		Timeframe:         "next quarter",
		Description:       "API response time degradation affecting user retention",
		RecommendedAction: "Performance optimization sprint",
	}, nil
}

type RevenueModel struct{}
func (m *RevenueModel) Name() string { return "revenue-predictor" }
func (m *RevenueModel) Predict(data map[string]interface{}) (*PredictionResult, error) {
	return &PredictionResult{
		ID:                "pred-rev-001",
		PredictionType:    PredRevenue,
		Probability:       math.Min(0.78, 0.99),
		Impact:            "medium",
		Timeframe:         "next quarter",
		Description:       "Infrastructure cost projected to increase 40%, feature adoption declining",
		RecommendedAction: "Optimize resource allocation and analyze feature usage",
	}, nil
}
