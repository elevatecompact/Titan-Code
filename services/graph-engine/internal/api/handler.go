package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/graph-engine/internal/analyzer"
	"github.com/titan-code/graph-engine/internal/graphdb"
)

type Handler struct {
	db       *graphdb.GraphDB
	analyzer *analyzer.Analyzer
	logger   zerolog.Logger
}

func NewHandler(db *graphdb.GraphDB, a *analyzer.Analyzer, l zerolog.Logger) *Handler {
	return &Handler{
		db:       db,
		analyzer: a,
		logger:   l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/graph", h.getGraph).Methods("GET")
	r.HandleFunc("/api/v1/graph/entities", h.addEntity).Methods("POST")
	r.HandleFunc("/api/v1/graph/entities/{id}", h.getEntity).Methods("GET")
	r.HandleFunc("/api/v1/graph/entities/{id}/neighbors", h.getNeighbors).Methods("GET")
	r.HandleFunc("/api/v1/graph/path", h.findPath).Methods("GET")
	r.HandleFunc("/api/v1/graph/influence/{id}", h.getInfluence).Methods("GET")
	r.HandleFunc("/api/v1/graph/risks", h.getRiskChains).Methods("GET")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) getGraph(w http.ResponseWriter, r *http.Request) {
	entities, relationships := h.db.GetAll()
	json.NewEncoder(w).Encode(map[string]interface{}{
		"entities":      entities,
		"relationships": relationships,
	})
}

func (h *Handler) addEntity(w http.ResponseWriter, r *http.Request) {
	var entity graphdb.Entity
	if err := json.NewDecoder(r.Body).Decode(&entity); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	h.db.AddEntity(entity)
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(entity)
}

func (h *Handler) getEntity(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	entity, ok := h.db.GetEntity(id)
	if !ok {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(entity)
}

func (h *Handler) getNeighbors(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	neighbors := h.db.QueryNeighbors(id)
	json.NewEncoder(w).Encode(neighbors)
}

func (h *Handler) findPath(w http.ResponseWriter, r *http.Request) {
	source := r.URL.Query().Get("source")
	target := r.URL.Query().Get("target")
	path := h.db.FindPath(source, target)
	json.NewEncoder(w).Encode(map[string]interface{}{
		"path": path,
	})
}

func (h *Handler) getInfluence(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	score := h.analyzer.CalculateInfluence(id)
	json.NewEncoder(w).Encode(score)
}

func (h *Handler) getRiskChains(w http.ResponseWriter, r *http.Request) {
	chains := h.analyzer.FindRiskChains()
	json.NewEncoder(w).Encode(chains)
}
