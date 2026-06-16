package analyzer

import (
	"github.com/rs/zerolog"
	"github.com/titan-code/prediction-engine/internal/models"
)

type Analyzer struct {
	registry *models.Registry
	logger   zerolog.Logger
}

func NewAnalyzer(registry *models.Registry, logger zerolog.Logger) *Analyzer {
	return &Analyzer{
		registry: registry,
		logger:   logger.With().Str("component", "analyzer").Logger(),
	}
}

func (a *Analyzer) PredictAll() []*models.PredictionResult {
	var results []*models.PredictionResult

	for predType, model := range a.registry.GetAllModels() {
		result, err := model.Predict(nil)
		if err != nil {
			a.logger.Error().Err(err).Str("type", string(predType)).Msg("Prediction failed")
			continue
		}
		results = append(results, result)
	}

	return results
}

func (a *Analyzer) Predict(predType models.PredictionType) (*models.PredictionResult, error) {
	model, ok := a.registry.GetModel(predType)
	if !ok {
		return nil, nil
	}
	return model.Predict(nil)
}
