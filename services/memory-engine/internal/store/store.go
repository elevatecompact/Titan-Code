package store

import (
	"sync"
	"time"

	"github.com/rs/zerolog"
)

type MemoryType string

const (
	MemProject   MemoryType = "project"
	MemAgent     MemoryType = "agent"
	MemDecision  MemoryType = "decision"
	MemSimulation MemoryType = "simulation"
	MemDeployment MemoryType = "deployment"
	MemArchitectural MemoryType = "architectural"
	MemLearning  MemoryType = "learning"
)

type MemoryEntry struct {
	ID        string
	Type      MemoryType
	Content   string
	Metadata  map[string]string
	CreatedAt time.Time
	ExpiresAt *time.Time
}

type MemoryStore struct {
	logger   zerolog.Logger
	mu       sync.RWMutex
	entries  map[string]*MemoryEntry
	indices  map[MemoryType][]string
}

func NewMemoryStore(logger zerolog.Logger) *MemoryStore {
	return &MemoryStore{
		logger:  logger.With().Str("component", "memory-store").Logger(),
		entries: make(map[string]*MemoryEntry),
		indices: make(map[MemoryType][]string),
	}
}

func (s *MemoryStore) Store(entry MemoryEntry) {
	s.mu.Lock()
	defer s.mu.Unlock()

	entry.CreatedAt = time.Now()
	s.entries[entry.ID] = &entry
	s.indices[entry.Type] = append(s.indices[entry.Type], entry.ID)

	s.logger.Debug().Str("id", entry.ID).Str("type", string(entry.Type)).Msg("Memory stored")
}

func (s *MemoryStore) Retrieve(id string) (*MemoryEntry, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	entry, ok := s.entries[id]
	return entry, ok
}

func (s *MemoryStore) Search(query string, memType MemoryType) []*MemoryEntry {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var results []*MemoryEntry
	ids := s.indices[memType]

	for _, id := range ids {
		if entry, ok := s.entries[id]; ok {
			if contains(entry.Content, query) {
				results = append(results, entry)
			}
		}
	}

	return results
}

func (s *MemoryStore) List(memType MemoryType) []*MemoryEntry {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var results []*MemoryEntry
	for _, id := range s.indices[memType] {
		if entry, ok := s.entries[id]; ok {
			results = append(results, entry)
		}
	}
	return results
}

func (s *MemoryStore) Delete(id string) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if entry, ok := s.entries[id]; ok {
		idx := s.indices[entry.Type]
		for i, v := range idx {
			if v == id {
				s.indices[entry.Type] = append(idx[:i], idx[i+1:]...)
				break
			}
		}
		delete(s.entries, id)
	}
}

func contains(s, substr string) bool {
	return len(substr) == 0 || s != "" && stringContains(s, substr)
}

func stringContains(s, substr string) bool {
	for i := 0; i <= len(s)-len(substr); i++ {
		if s[i:i+len(substr)] == substr {
			return true
		}
	}
	return false
}
