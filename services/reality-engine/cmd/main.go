package main

import (
	"log"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/reality-engine/internal/api"
	"github.com/titan-code/reality-engine/internal/graph"
	"github.com/titan-code/reality-engine/internal/monitor"
	"github.com/titan-code/reality-engine/internal/scanner"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	scanner := scanner.NewScanner(logger)
	monitor := monitor.NewMonitor(logger)
	graphBuilder := graph.NewBuilder(logger)

	scanner.Start()
	monitor.Start()

	router := mux.NewRouter()
	handler := api.NewHandler(scanner, monitor, graphBuilder, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8081",
		Handler: router,
	}

	logger.Info().Msg("Reality Engine starting on :8081")
	if err := srv.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}
