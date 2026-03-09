import {
  differenceInSeconds,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isAfter,
  format,
  formatDistanceToNow,
} from 'date-fns';
import type {
  TimeRemaining,
  EventUrgency,
  EventStatus,
} from '../types/countdown';

/**
 * Calculate time remaining until target date
 */
export function calculateTimeRemaining(targetDate: Date): TimeRemaining {
  const now = new Date();
  const totalSeconds = differenceInSeconds(targetDate, now);

  if (totalSeconds <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      isExpired: true,
    };
  }

  const days = Math.floor(totalSeconds / (24 * 60 * 60));
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    isExpired: false,
  };
}

/**
 * Determine event urgency based on time remaining
 */
export function getEventUrgency(targetDate: Date): EventUrgency {
  const now = new Date();
  const daysRemaining = differenceInDays(targetDate, now);

  if (daysRemaining < 0) return 'immediate'; // Past due
  if (daysRemaining <= 1) return 'immediate'; // Within 24 hours
  if (daysRemaining <= 7) return 'soon'; // Within a week
  if (daysRemaining <= 30) return 'moderate'; // Within a month
  return 'distant'; // More than a month
}

/**
 * Get complete event status
 */
export function getEventStatus(targetDate: Date): EventStatus {
  const timeRemaining = calculateTimeRemaining(targetDate);
  const urgency = getEventUrgency(targetDate);

  // Calculate percentage for circular progress (assuming 30 days = 100%)
  const maxDays = 30;
  const daysLeft = Math.min(timeRemaining.days, maxDays);
  const percentage = timeRemaining.isExpired
    ? 0
    : ((maxDays - daysLeft) / maxDays) * 100;

  return {
    urgency,
    timeRemaining,
    percentage: Math.max(0, Math.min(100, percentage)),
  };
}

/**
 * Format time remaining as human readable string
 */
export function formatTimeRemaining(timeRemaining: TimeRemaining): string {
  if (timeRemaining.isExpired) return 'Event has passed';

  const { days, hours, minutes, seconds } = timeRemaining;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
}

/**
 * Format date for display
 */
export function formatEventDate(date: Date): string {
  return format(date, 'MMM dd, yyyy • h:mm a');
}

/**
 * Get relative time string (e.g., "in 3 days")
 */
export function getRelativeTime(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true });
}
