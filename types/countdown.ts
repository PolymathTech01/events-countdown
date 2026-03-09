import { z } from 'zod'

// Zod schemas for validation
export const countdownEventSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Event name is required'),
  description: z.string().optional(),
  targetDate: z.date(),
  createdAt: z.date(),
  color: z.string().optional(),
})

export const createCountdownEventSchema = countdownEventSchema.omit({
  id: true,
  createdAt: true,
})

// TypeScript types derived from Zod schemas
export type CountdownEvent = z.infer<typeof countdownEventSchema>
export type CreateCountdownEvent = z.infer<typeof createCountdownEventSchema>

// Time remaining breakdown
export interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalSeconds: number
  isExpired: boolean
}

// Event urgency levels for visual distinction
export type EventUrgency = 'immediate' | 'soon' | 'moderate' | 'distant'

// Event status
export interface EventStatus {
  urgency: EventUrgency
  timeRemaining: TimeRemaining
  percentage: number // For circular progress (0-100)
}

// Colors for different urgency levels
export const urgencyColors = {
  immediate: 'from-red-500 to-red-600',
  soon: 'from-orange-500 to-orange-600', 
  moderate: 'from-blue-500 to-blue-600',
  distant: 'from-green-500 to-green-600',
} as const