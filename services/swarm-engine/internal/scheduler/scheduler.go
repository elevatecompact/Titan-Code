package scheduler

import (
	"sync"
	"time"

	"github.com/rs/zerolog"
)

type Task struct {
	ID        string
	AgentID   string
	Action    string
	Payload   map[string]interface{}
	Priority  int
	CreatedAt time.Time
	Status    TaskStatus
}

type TaskStatus string

const (
	TaskPending    TaskStatus = "pending"
	TaskRunning    TaskStatus = "running"
	TaskCompleted  TaskStatus = "completed"
	TaskFailed     TaskStatus = "failed"
)

type Scheduler struct {
	logger  zerolog.Logger
	taskCh  chan Task
	queue   []Task
	mu      sync.Mutex
}

func NewScheduler(logger zerolog.Logger) *Scheduler {
	return &Scheduler{
		logger: logger.With().Str("component", "scheduler").Logger(),
		taskCh: make(chan Task, 1000),
	}
}

func (s *Scheduler) Start() {
	go s.dispatchLoop()
	s.logger.Info().Msg("Scheduler started")
}

func (s *Scheduler) Enqueue(task Task) {
	s.mu.Lock()
	defer s.mu.Unlock()

	task.ID = s.nextID()
	task.CreatedAt = time.Now()
	task.Status = TaskPending
	s.queue = append(s.queue, task)

	s.logger.Debug().Str("id", task.ID).Str("agent", task.AgentID).Msg("Task enqueued")
}

func (s *Scheduler) dispatchLoop() {
	ticker := time.NewTicker(100 * time.Millisecond)
	for range ticker.C {
		s.dispatchNext()
	}
}

func (s *Scheduler) dispatchNext() {
	s.mu.Lock()
	defer s.mu.Unlock()

	if len(s.queue) == 0 {
		return
	}

	next := s.queue[0]
	s.queue = s.queue[1:]
	next.Status = TaskRunning
	s.taskCh <- next
}

func (s *Scheduler) nextID() string {
	return "task-" + time.Now().Format("150405.000000")
}
