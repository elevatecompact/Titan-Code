package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/prediction-engine/internal/analyzer"
	"github.com/titan-code/prediction-engine/internal/models"
)

type Handler struct {
	analyzer *analyzer.Analyzer
	logger   zerolog.Logger
}

func NewHandler(a *analyzer.Analyzer, l zerolog.Logger) *Handler {
	return &Handler{
		analyzer: a,
		logger:   l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/predictions", h.getAllPredictions).Methods("GET")
	r.HandleFunc("/api/v1/predictions/{type}", h.getPrediction).Methods("GET")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) getAllPredictions(w http.ResponseWriter, r *http.Request) {
	results := h.analyzer.PredictAll()
	json.NewEncoder(w).Encode(results)
}

func (h *Handler) getPrediction(w http.ResponseWriter, r *http.Request) {
	predType := models.PredictionType(mux.Vars(r)["type"])
	result, err := h.analyzer.Predict(predType)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if result == nil {
		http.Error(w, "unknown prediction type", http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(result)
}
