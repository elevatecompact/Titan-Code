package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/swarm-engine/internal/agent"
	"github.com/titan-code/swarm-engine/internal/api"
	"github.com/titan-code/swarm-engine/internal/orchestrator"
	"github.com/titan-code/swarm-engine/internal/scheduler"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	orch := orchestrator.NewOrchestrator(logger)
	sched := scheduler.NewScheduler(logger)
	registry := agent.NewRegistry(logger)

	orch.Start()
	sched.Start()

	router := mux.NewRouter()
	handler := api.NewHandler(orch, sched, registry, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8082",
		Handler: router,
	}

	logger.Info().Msg("Swarm Engine starting on :8082")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
