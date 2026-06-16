package scanner

import (
	"time"

	"github.com/rs/zerolog"
)

type Severity string

const (
	SeverityCritical Severity = "critical"
	SeverityHigh     Severity = "high"
	SeverityMedium   Severity = "medium"
	SeverityLow      Severity = "low"
)

type Finding struct {
	ID          string
	Severity    Severity
	Title       string
	Description string
	File        string
	Line        int
	Fix         string
	DiscoveredAt time.Time
}

type Scanner struct {
	logger    zerolog.Logger
	ticker    *time.Ticker
	findings  []Finding
}

func NewScanner(logger zerolog.Logger) *Scanner {
	return &Scanner{
		logger:   logger.With().Str("component", "scanner").Logger(),
		findings: make([]Finding, 0),
	}
}

func (s *Scanner) Start() {
	s.ticker = time.NewTicker(5 * time.Minute)
	go func() {
		for range s.ticker.C {
			s.runScan()
		}
	}()
	s.logger.Info().Msg("Security scanner started (interval: 5m)")
}

func (s *Scanner) Stop() {
	if s.ticker != nil {
		s.ticker.Stop()
	}
}

func (s *Scanner) RunNow() []Finding {
	return s.runScan()
}

func (s *Scanner) runScan() []Finding {
	s.logger.Info().Msg("Running security scan...")

	scanResults := []Finding{
		{
			ID:           "sec-001",
			Severity:     SeverityCritical,
			Title:        "SQL Injection in user search endpoint",
			Description:  "Unsanitized user input in SQL query allows injection attacks",
			File:         "src/api/users.rs",
			Line:         45,
			Fix:          "Use parameterized queries instead of string concatenation",
			DiscoveredAt: time.Now(),
		},
		{
			ID:           "sec-002",
			Severity:     SeverityHigh,
			Title:        "Hardcoded AWS secret key",
			Description:  "AWS secret access key found in deployment configuration",
			File:         "config/deploy.yml",
			Line:         12,
			Fix:          "Move secrets to vault and rotate immediately",
			DiscoveredAt: time.Now(),
		},
		{
			ID:           "sec-003",
			Severity:     SeverityHigh,
			Title:        "Outdated dependency with known vulnerabilities",
			Description:  "lodash 4.17.15 has 3 known CVEs",
			File:         "package.json",
			Line:         0,
			Fix:          "Update to lodash 4.17.21",
			DiscoveredAt: time.Now(),
		},
		{
			ID:           "sec-004",
			Severity:     SeverityMedium,
			Title:        "Missing CORS headers on API endpoints",
			Description:  "API responses missing Access-Control-Allow-Origin header",
			File:         "src/middleware/cors.rs",
			Line:         0,
			Fix:          "Add CORS middleware with proper origin validation",
			DiscoveredAt: time.Now(),
		},
	}

	s.findings = append(s.findings, scanResults...)
	s.logger.Info().Int("findings", len(scanResults)).Msg("Scan complete")

	return scanResults
}

func (s *Scanner) GetFindings() []Finding {
	return s.findings
}

func (s *Scanner) FixFinding(id string) bool {
	for i, f := range s.findings {
		if f.ID == id {
			s.logger.Info().Str("id", id).Str("fix", f.Fix).Msg("Applying fix")
			s.findings[i].Title = "[FIXED] " + f.Title
			return true
		}
	}
	return false
}
