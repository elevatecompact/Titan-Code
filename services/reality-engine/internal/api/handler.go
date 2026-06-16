package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/reality-engine/internal/graph"
	"github.com/titan-code/reality-engine/internal/monitor"
	"github.com/titan-code/reality-engine/internal/scanner"
)

type Handler struct {
	scanner *scanner.Scanner
	monitor *monitor.Monitor
	graph   *graph.Builder
	logger  zerolog.Logger
}

func NewHandler(s *scanner.Scanner, m *monitor.Monitor, g *graph.Builder, l zerolog.Logger) *Handler {
	return &Handler{
		scanner: s,
		monitor: m,
		graph:   g,
		logger:  l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/reality/graph", h.getGraph).Methods("GET")
	r.HandleFunc("/api/v1/reality/scan", h.triggerScan).Methods("POST")
	r.HandleFunc("/api/v1/reality/events", h.ingestEvent).Methods("POST")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) getGraph(w http.ResponseWriter, r *http.Request) {
	nodes, edges := h.graph.GetGraph()
	resp := map[string]interface{}{
		"nodes": nodes,
		"edges": edges,
	}
	json.NewEncoder(w).Encode(resp)
}

func (h *Handler) triggerScan(w http.ResponseWriter, r *http.Request) {
	h.scanner.Start()
	json.NewEncoder(w).Encode(map[string]string{"status": "scan_initiated"})
}

func (h *Handler) ingestEvent(w http.ResponseWriter, r *http.Request) {
	var evt monitor.Event
	if err := json.NewDecoder(r.Body).Decode(&evt); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	h.monitor.TrackEvent(evt)
	json.NewEncoder(w).Encode(map[string]string{"status": "received"})
}
