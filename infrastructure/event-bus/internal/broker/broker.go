package broker

import (
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/rs/zerolog"
)

type Event struct {
	ID        string
	Type      string
	Source    string
	Timestamp time.Time
	Payload   map[string]interface{}
}

type Subscription struct {
	ID       string
	EventType string
	Endpoint string
	Callback func(Event)
}

type Broker struct {
	logger   zerolog.Logger
	mu       sync.RWMutex
	subs     map[string][]Subscription
	eventCh  chan Event
}

func NewBroker(logger zerolog.Logger) *Broker {
	return &Broker{
		logger:  logger.With().Str("component", "event-broker").Logger(),
		subs:    make(map[string][]Subscription),
		eventCh: make(chan Event, 10000),
	}
}

func (b *Broker) Start() {
	go b.dispatchLoop()
	b.logger.Info().Msg("Event broker started")
}

func (b *Broker) Publish(evt Event) {
	evt.ID = uuid.New().String()
	evt.Timestamp = time.Now()

	b.eventCh <- evt
	b.logger.Debug().Str("type", evt.Type).Str("id", evt.ID).Msg("Event published")
}

func (b *Broker) Subscribe(sub Subscription) {
	sub.ID = uuid.New().String()

	b.mu.Lock()
	defer b.mu.Unlock()

	b.subs[sub.EventType] = append(b.subs[sub.EventType], sub)
	b.logger.Info().Str("event_type", sub.EventType).Str("id", sub.ID).Msg("Subscription created")
}

func (b *Broker) dispatchLoop() {
	for evt := range b.eventCh {
		b.dispatch(evt)
	}
}

func (b *Broker) dispatch(evt Event) {
	b.mu.RLock()
	defer b.mu.RUnlock()

	subs := b.subs[evt.Type]
	for _, sub := range subs {
		go func(s Subscription) {
			defer func() {
				if r := recover(); r != nil {
					b.logger.Error().Str("sub_id", s.ID).Interface("panic", r).Msg("Subscriber panicked")
				}
			}()
			if s.Callback != nil {
				s.Callback(evt)
			}
		}(sub)
	}
}

func (b *Broker) Unsubscribe(subID string) {
	b.mu.Lock()
	defer b.mu.Unlock()

	for eventType, subs := range b.subs {
		for i, sub := range subs {
			if sub.ID == subID {
				b.subs[eventType] = append(subs[:i], subs[i+1:]...)
				b.logger.Info().Str("id", subID).Msg("Subscription removed")
				return
			}
		}
	}
}
