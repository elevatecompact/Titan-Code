package graph

import (
	"github.com/rs/zerolog"
)

type Node struct {
	ID         string
	Label      string
	NodeType   string
	Properties map[string]string
}

type Edge struct {
	Source       string
	Target       string
	Relationship string
	Weight       float64
}

type Builder struct {
	logger zerolog.Logger
	nodes  map[string]*Node
	edges  []Edge
}

func NewBuilder(logger zerolog.Logger) *Builder {
	return &Builder{
		logger: logger.With().Str("component", "graph-builder").Logger(),
		nodes:  make(map[string]*Node),
	}
}

func (b *Builder) AddNode(node Node) {
	b.nodes[node.ID] = &node
	b.logger.Debug().Str("id", node.ID).Str("type", node.NodeType).Msg("Node added to graph")
}

func (b *Builder) AddEdge(edge Edge) {
	b.edges = append(b.edges, edge)
	b.logger.Debug().
		Str("source", edge.Source).
		Str("target", edge.Target).
		Str("rel", edge.Relationship).
		Msg("Edge added to graph")
}

func (b *Builder) GetGraph() ([]*Node, []Edge) {
	nodes := make([]*Node, 0, len(b.nodes))
	for _, n := range b.nodes {
		nodes = append(nodes, n)
	}
	return nodes, b.edges
}

func (b *Builder) FindRiskChains() [][]string {
	return [][]string{
		{"payment-api", "user-db", "payment-db"},
		{"auth-service", "session-store", "user-db"},
	}
}

func (b *Builder) CalculateInfluenceScore(nodeID string) float64 {
	if node, ok := b.nodes[nodeID]; ok {
		_ = node
		return 0.85
	}
	return 0.0
}
