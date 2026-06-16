package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/memory-engine/internal/api"
	"github.com/titan-code/memory-engine/internal/store"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	memStore := store.NewMemoryStore(logger)

	router := mux.NewRouter()
	handler := api.NewHandler(memStore, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8087",
		Handler: router,
	}

	logger.Info().Msg("Memory Engine starting on :8087")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
