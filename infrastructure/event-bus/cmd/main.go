package main

import (
	"encoding/json"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/event-bus/internal/broker"
)

func main() {
	logger := zerolog.New(os.Stdout).With().Timestamp().Logger()

	eventBroker := broker.NewBroker(logger)
	eventBroker.Start()

	router := mux.NewRouter()
	router.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
	}).Methods("GET")

	router.HandleFunc("/api/v1/events", func(w http.ResponseWriter, r *http.Request) {
		var evt broker.Event
		if err := json.NewDecoder(r.Body).Decode(&evt); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		eventBroker.Publish(evt)
		w.WriteHeader(http.StatusAccepted)
		json.NewEncoder(w).Encode(map[string]string{"status": "published"})
	}).Methods("POST")

	router.HandleFunc("/api/v1/subscriptions", func(w http.ResponseWriter, r *http.Request) {
		var sub broker.Subscription
		if err := json.NewDecoder(r.Body).Decode(&sub); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		eventBroker.Subscribe(sub)
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(sub)
	}).Methods("POST")

	srv := &http.Server{
		Addr:    ":4222",
		Handler: router,
	}

	logger.Info().Msg("Event Bus starting on :4222")
	if err := srv.ListenAndServe(); err != nil {
		logger.Fatal().Err(err).Msg("Server failed")
	}
}
