package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/security-engine/internal/scanner"
)

type Handler struct {
	scanner *scanner.Scanner
	logger  zerolog.Logger
}

func NewHandler(s *scanner.Scanner, l zerolog.Logger) *Handler {
	return &Handler{
		scanner: s,
		logger:  l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/security/scan", h.runScan).Methods("POST")
	r.HandleFunc("/api/v1/security/findings", h.getFindings).Methods("GET")
	r.HandleFunc("/api/v1/security/findings/{id}/fix", h.fixFinding).Methods("POST")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) runScan(w http.ResponseWriter, r *http.Request) {
	findings := h.scanner.RunNow()
	json.NewEncoder(w).Encode(findings)
}

func (h *Handler) getFindings(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(h.scanner.GetFindings())
}

func (h *Handler) fixFinding(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	if h.scanner.FixFinding(id) {
		json.NewEncoder(w).Encode(map[string]string{"status": "fixed"})
	} else {
		http.Error(w, "finding not found", http.StatusNotFound)
	}
}
