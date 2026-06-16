package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/simulation-engine/internal/api"
	"github.com/titan-code/simulation-engine/internal/simulator"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	sim := simulator.NewSimulator(logger)

	router := mux.NewRouter()
	handler := api.NewHandler(sim, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8085",
		Handler: router,
	}

	logger.Info().Msg("Simulation Engine starting on :8085")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
