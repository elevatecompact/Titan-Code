package main

import (
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/graph-engine/internal/analyzer"
	"github.com/titan-code/graph-engine/internal/api"
	"github.com/titan-code/graph-engine/internal/graphdb"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	db := graphdb.NewGraphDB(logger)
	analyzer := analyzer.NewAnalyzer(db, logger)

	router := mux.NewRouter()
	handler := api.NewHandler(db, analyzer, logger)
	handler.RegisterRoutes(router)

	srv := &http.Server{
		Addr:    ":8083",
		Handler: router,
	}

	logger.Info().Msg("Graph Engine starting on :8083")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
