'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Edit2, Trash2, PartyPopper } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { cn } from '../../lib/utils';
import type { CountdownEvent, EventStatus } from '../../types/countdown';
import { formatTimeRemaining, formatEventDate } from '../../utils/timeUtils';
import confetti from 'canvas-confetti';

interface CountdownCardProps {
  event: CountdownEvent;
  status: EventStatus;
  onEdit?: (event: CountdownEvent) => void;
  onDelete?: (eventId: string) => void;
  index: number;
  hasJustExpired?: boolean;
}

export function CountdownCard({ 
  event, 
  status, 
  onEdit, 
  onDelete, 
  index,
  hasJustExpired
}: CountdownCardProps) {
  const { urgency, timeRemaining } = status;
  
  // Color mapping for urgency
  const urgencyStyles = {
    immediate: 'border-red-500 bg-red-50 dark:bg-red-950/20',
    soon: 'border-orange-500 bg-orange-50 dark:bg-orange-950/20', 
    moderate: 'border-blue-500 bg-blue-50 dark:bg-blue-950/20',
    distant: 'border-green-500 bg-green-50 dark:bg-green-950/20',
  };

  const urgencyTextColors = {
    immediate: 'text-red-700 dark:text-red-300',
    soon: 'text-orange-700 dark:text-orange-300',
    moderate: 'text-blue-700 dark:text-blue-300', 
    distant: 'text-green-700 dark:text-green-300',
  };

  const urgencyLabels = {
    immediate: timeRemaining.isExpired ? 'Completed! 🎉' : 'Urgent',
    soon: 'Soon',
    moderate: 'This Month',
    distant: 'Future',
  };

  // Trigger confetti when event just expired
  React.useEffect(() => {
    if (hasJustExpired && timeRemaining.isExpired) {
      // Trigger confetti celebration
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      
      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        const particleCount = 50 * (timeLeft / duration);

        confetti({
          angle: randomInRange(55, 125),
          spread: randomInRange(50, 70),
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        });
        confetti({
          angle: randomInRange(55, 125),
          spread: randomInRange(50, 70),
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        });
      }, 250);
    }
  }, [hasJustExpired, timeRemaining.isExpired]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card className={cn(
        'transition-all duration-200 hover:shadow-lg border-2 h-full flex flex-col',
        urgencyStyles[urgency],
        timeRemaining.isExpired && 'ring-2 ring-yellow-400 ring-opacity-75'
      )}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg font-semibold">
                {event.name}
              </CardTitle>
              {event.description && (
                <p className="text-sm text-muted-foreground">
                  {event.description}
                </p>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit?.(event)}
                className="h-8 w-8 p-0 hover:bg-background/80"
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete?.(event.id)}
                className="h-8 w-8 p-0 hover:bg-background/80 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col">
          {/* Time Display */}
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            <div className="text-center">
              {timeRemaining.isExpired && (
                <div className="mb-2">
                  <PartyPopper className={cn(
                    'h-8 w-8 mx-auto animate-bounce',
                    'text-yellow-500'
                  )} />
                </div>
              )}
              <div className={cn(
                'text-3xl font-bold font-mono tracking-tight',
                urgencyTextColors[urgency],
                timeRemaining.isExpired && 'text-yellow-600 dark:text-yellow-400'
              )}>
                {timeRemaining.isExpired ? '🎉 DONE! 🎉' : formatTimeRemaining(timeRemaining)}
              </div>
              <div className={cn(
                'text-sm font-medium mt-2 px-3 py-1 rounded-full inline-block',
                timeRemaining.isExpired ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                urgency === 'immediate' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                urgency === 'soon' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
                urgency === 'moderate' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
              )}>
                {urgencyLabels[urgency]}
              </div>
            </div>

            {/* Event Date */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
              <Calendar className="h-4 w-4" />
              <span>{formatEventDate(event.targetDate)}</span>
            </div>

            {/* Time breakdown - always show for consistent height */}
            <div className="grid grid-cols-4 gap-2 pt-2 min-h-[60px] items-center">
              {!timeRemaining.isExpired ? (
                <>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{timeRemaining.days}</div>
                    <div className="text-xs text-muted-foreground">Days</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{timeRemaining.hours}</div>
                    <div className="text-xs text-muted-foreground">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{timeRemaining.minutes}</div>
                    <div className="text-xs text-muted-foreground">Mins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{timeRemaining.seconds}</div>
                    <div className="text-xs text-muted-foreground">Secs</div>
                  </div>
                </>
              ) : (
                <div className="col-span-4 text-center py-4">
                  <div className="text-sm text-muted-foreground">
                    Event completed on {formatEventDate(event.targetDate)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}