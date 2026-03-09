import { useEffect, useState, useRef, useCallback } from 'react';
import { useInterval } from 'usehooks-ts';
import type { CountdownEvent } from '../types/countdown';
import { getEventStatus } from '../utils/timeUtils';
import type { EventStatus } from '../types/countdown';

/**
 * Hook for real-time countdown updates
 * Updates every second and provides current status for all events
 */
export function useCountdownTimer(events: CountdownEvent[]) {
  const [eventStatuses, setEventStatuses] = useState<Map<string, EventStatus>>(
    new Map()
  );
  const [justExpiredEvents, setJustExpiredEvents] = useState<Set<string>>(new Set());
  const prevStatusesRef = useRef<Map<string, EventStatus>>(new Map());

  // Clear expired event flag after delay
  const clearExpiredFlag = useCallback((eventId: string) => {
    setTimeout(() => {
      setJustExpiredEvents(prev => {
        const updated = new Set(prev);
        updated.delete(eventId);
        return updated;
      });
    }, 5000);
  }, []);

  // Update countdown every second
  const updateCountdowns = useCallback(() => {
    const newStatuses = new Map<string, EventStatus>();
    const newlyExpiredEvents: string[] = [];
    
    events.forEach((event) => {
      const status = getEventStatus(event.targetDate);
      const prevStatus = prevStatusesRef.current.get(event.id);
      
      // Check if event just expired (was not expired before, now is)
      if (status.timeRemaining.isExpired && 
          prevStatus && !prevStatus.timeRemaining.isExpired) {
        newlyExpiredEvents.push(event.id);
      }
      
      newStatuses.set(event.id, status);
    });

    // Update statuses
    setEventStatuses(newStatuses);
    prevStatusesRef.current = newStatuses;
    
    // Handle newly expired events in a separate effect-like pattern
    if (newlyExpiredEvents.length > 0) {
      setJustExpiredEvents(prev => {
        const updated = new Set(prev);
        newlyExpiredEvents.forEach(eventId => {
          updated.add(eventId);
          clearExpiredFlag(eventId);
        });
        return updated;
      });
    }
  }, [events, clearExpiredFlag]);

  // Update immediately when events change
  useEffect(() => {
    updateCountdowns();
  }, [updateCountdowns]);

  // Update every second
  useInterval(updateCountdowns, 1000);

  return {
    eventStatuses,
    justExpiredEvents,
    getStatusForEvent: (eventId: string) => eventStatuses.get(eventId),
    hasJustExpired: (eventId: string) => justExpiredEvents.has(eventId),
  };
}