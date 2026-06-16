package api

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/simulation-engine/internal/simulator"
)

type Handler struct {
	sim    *simulator.Simulator
	logger zerolog.Logger
}

func NewHandler(s *simulator.Simulator, l zerolog.Logger) *Handler {
	return &Handler{
		sim:    s,
		logger: l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/simulations", h.runSimulation).Methods("POST")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) runSimulation(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Type    string `json:"type"`
		Futures int    `json:"futures"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		req.Type = "deployment"
		req.Futures = 5
	}

	if req.Futures <= 0 {
		f, err := strconv.Atoi(r.URL.Query().Get("futures"))
		if err == nil && f > 0 {
			req.Futures = f
		} else {
			req.Futures = 5
		}
	}

	sim := h.sim.Run(simulator.SimulationType(req.Type), req.Futures)
	json.NewEncoder(w).Encode(sim)
}
