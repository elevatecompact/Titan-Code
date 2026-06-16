package graphdb

import (
	"github.com/rs/zerolog"
)

type Entity struct {
	ID         string
	Label      string
	EntityType string
	Properties map[string]interface{}
}

type Relationship struct {
	Source   string
	Target   string
	RelType  string
	Weight   float64
}

type GraphDB struct {
	logger        zerolog.Logger
	entities      map[string]*Entity
	relationships []Relationship
}

func NewGraphDB(logger zerolog.Logger) *GraphDB {
	return &GraphDB{
		logger:        logger.With().Str("component", "graphdb").Logger(),
		entities:      make(map[string]*Entity),
	}
}

func (db *GraphDB) AddEntity(entity Entity) {
	db.entities[entity.ID] = &entity
	db.logger.Debug().Str("id", entity.ID).Str("type", entity.EntityType).Msg("Entity stored")
}

func (db *GraphDB) AddRelationship(rel Relationship) {
	db.relationships = append(db.relationships, rel)
}

func (db *GraphDB) GetEntity(id string) (*Entity, bool) {
	e, ok := db.entities[id]
	return e, ok
}

func (db *GraphDB) QueryNeighbors(id string) []*Entity {
	var result []*Entity
	for _, rel := range db.relationships {
		if rel.Source == id {
			if e, ok := db.entities[rel.Target]; ok {
				result = append(result, e)
			}
		}
		if rel.Target == id {
			if e, ok := db.entities[rel.Source]; ok {
				result = append(result, e)
			}
		}
	}
	return result
}

func (db *GraphDB) GetAll() ([]*Entity, []Relationship) {
	entities := make([]*Entity, 0, len(db.entities))
	for _, e := range db.entities {
		entities = append(entities, e)
	}
	return entities, db.relationships
}

func (db *GraphDB) FindPath(source, target string) []string {
	visited := make(map[string]bool)
	queue := [][]string{{source}}

	for len(queue) > 0 {
		path := queue[0]
		queue = queue[1:]
		node := path[len(path)-1]

		if node == target {
			return path
		}

		if visited[node] {
			continue
		}
		visited[node] = true

		for _, rel := range db.relationships {
			next := ""
			if rel.Source == node {
				next = rel.Target
			} else if rel.Target == node {
				next = rel.Source
			}
			if next != "" && !visited[next] {
				newPath := make([]string, len(path)+1)
				copy(newPath, path)
				newPath[len(path)] = next
				queue = append(queue, newPath)
			}
		}
	}
	return nil
}
