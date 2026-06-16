package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/security-engine/internal/api"
	"github.com/titan-code/security-engine/internal/scanner"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	scanner := scanner.NewScanner(logger)
	scanner.Start()

	router := mux.NewRouter()
	handler := api.NewHandler(scanner, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8086",
		Handler: router,
	}

	logger.Info().Msg("Security Engine starting on :8086")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
