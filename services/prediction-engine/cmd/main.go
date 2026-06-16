package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/prediction-engine/internal/analyzer"
	"github.com/titan-code/prediction-engine/internal/api"
	"github.com/titan-code/prediction-engine/internal/models"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	modelRegistry := models.NewRegistry(logger)
	analyzer := analyzer.NewAnalyzer(modelRegistry, logger)

	router := mux.NewRouter()
	handler := api.NewHandler(analyzer, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8084",
		Handler: router,
	}

	logger.Info().Msg("Prediction Engine starting on :8084")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
