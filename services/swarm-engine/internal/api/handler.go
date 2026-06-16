package api

import (
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/rs/zerolog"
	"github.com/titan-code/swarm-engine/internal/agent"
	"github.com/titan-code/swarm-engine/internal/orchestrator"
	"github.com/titan-code/swarm-engine/internal/scheduler"
)

type Handler struct {
	orch     *orchestrator.Orchestrator
	sched    *scheduler.Scheduler
	registry *agent.Registry
	logger   zerolog.Logger
}

func NewHandler(o *orchestrator.Orchestrator, s *scheduler.Scheduler, r *agent.Registry, l zerolog.Logger) *Handler {
	return &Handler{
		orch:     o,
		sched:    s,
		registry: r,
		logger:   l.With().Str("component", "api").Logger(),
	}
}

func (h *Handler) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/health", h.health).Methods("GET")
	r.HandleFunc("/api/v1/agents", h.listAgents).Methods("GET")
	r.HandleFunc("/api/v1/agents", h.spawnAgent).Methods("POST")
	r.HandleFunc("/api/v1/agents/{id}", h.getAgent).Methods("GET")
	r.HandleFunc("/api/v1/agents/{id}", h.terminateAgent).Methods("DELETE")
	r.HandleFunc("/api/v1/agents/{id}/task", h.assignTask).Methods("POST")
}

func (h *Handler) health(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func (h *Handler) listAgents(w http.ResponseWriter, r *http.Request) {
	agents := h.orch.ListAgents()
	json.NewEncoder(w).Encode(agents)
}

func (h *Handler) spawnAgent(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Type string `json:"type"`
		Task string `json:"task"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	agent := h.orch.SpawnAgent(req.Type, req.Task)
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(agent)
}

func (h *Handler) getAgent(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	agent, err := h.orch.GetAgent(id)
	if err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(agent)
}

func (h *Handler) terminateAgent(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	if err := h.orch.TerminateAgent(id); err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (h *Handler) assignTask(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	var req struct {
		Action  string                 `json:"action"`
		Payload map[string]interface{} `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if err := h.orch.AssignTask(id, req.Action); err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}

	h.sched.Enqueue(scheduler.Task{
		AgentID:  id,
		Action:   req.Action,
		Payload:  req.Payload,
		Priority: 1,
	})

	json.NewEncoder(w).Encode(map[string]string{"status": "task_assigned"})
}
