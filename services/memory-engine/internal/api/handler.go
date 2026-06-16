package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/memory-engine/internal/store"
)

type Handler struct {
	store  *store.MemoryStore
	logger zerolog.Logger
}

func NewHandler(s *store.MemoryStore, l zerolog.Logger) *Handler {
	return &Handler{
		store:  s,
		logger: l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/memory", h.storeMemory).Methods("POST")
	r.HandleFunc("/api/v1/memory/{id}", h.getMemory).Methods("GET")
	r.HandleFunc("/api/v1/memory/{id}", h.deleteMemory).Methods("DELETE")
	r.HandleFunc("/api/v1/memory/type/{type}", h.listByType).Methods("GET")
	r.HandleFunc("/api/v1/memory/search", h.searchMemory).Methods("GET")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) storeMemory(w http.ResponseWriter, r *http.Request) {
	var entry store.MemoryEntry
	if err := json.NewDecoder(r.Body).Decode(&entry); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	h.store.Store(entry)
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(entry)
}

func (h *Handler) getMemory(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	entry, ok := h.store.Retrieve(id)
	if !ok {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(entry)
}

func (h *Handler) deleteMemory(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	h.store.Delete(id)
	w.WriteHeader(http.StatusNoContent)
}

func (h *Handler) listByType(w http.ResponseWriter, r *http.Request) {
	memType := store.MemoryType(mux.Vars(r)["type"])
	entries := h.store.List(memType)
	json.NewEncoder(w).Encode(entries)
}

func (h *Handler) searchMemory(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	memType := store.MemoryType(r.URL.Query().Get("type"))
	entries := h.store.Search(query, memType)
	json.NewEncoder(w).Encode(entries)
}
