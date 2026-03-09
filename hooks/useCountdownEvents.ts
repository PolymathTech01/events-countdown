import { useCallback } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import type { CountdownEvent, CreateCountdownEvent } from '../types/countdown';

const STORAGE_KEY = 'countdown-events';

export function useCountdownEvents() {
  const [events, setEvents] = useLocalStorage<CountdownEvent[]>(STORAGE_KEY, []);

  // Create a new countdown event
  const createEvent = useCallback(
    (eventData: CreateCountdownEvent) => {
      const newEvent: CountdownEvent = {
        ...eventData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        color: eventData.color || generateRandomColor(),
      };

      setEvents((prevEvents) => [...prevEvents, newEvent]);
      return newEvent;
    },
    [setEvents]
  );

  // Update an existing event
  const updateEvent = useCallback(
    (id: string, updates: Partial<CreateCountdownEvent>) => {
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === id ? { ...event, ...updates } : event
        )
      );
    },
    [setEvents]
  );

  // Delete an event
  const deleteEvent = useCallback(
    (id: string) => {
      setEvents((prevEvents) => prevEvents.filter((event) => event.id !== id));
    },
    [setEvents]
  );

  // Reorder events (for drag and drop)
  const reorderEvents = useCallback(
    (newOrder: CountdownEvent[]) => {
      setEvents(newOrder);
    },
    [setEvents]
  );

  // Get event by ID
  const getEventById = useCallback(
    (id: string) => {
      return events.find((event) => event.id === id);
    },
    [events]
  );

  return {
    events,
    createEvent,
    updateEvent,
    deleteEvent,
    reorderEvents,
    getEventById,
  };
}

// Helper function to generate random colors for events
function generateRandomColor(): string {
  const colors = [
    '#3B82F6', // Blue
    '#10B981', // Green
    '#F59E0B', // Yellow
    '#EF4444', // Red
    '#8B5CF6', // Purple
    '#06B6D4', // Cyan
    '#F97316', // Orange
    '#84CC16', // Lime
    '#EC4899', // Pink
    '#6366F1', // Indigo
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
}