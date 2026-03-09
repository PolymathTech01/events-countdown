'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Clock } from 'lucide-react';
import { useCountdownEvents } from '../hooks/useCountdownEvents';
import { useCountdownTimer } from '../hooks/useCountdownTimer';
import { CountdownCard } from '../components/countdown/CountdownCard';
import { CreateEventForm } from '../components/countdown/CreateEventForm';
import { EditEventForm } from '../components/countdown/EditEventForm';
import { Button } from '../components/ui/button';
import type { CountdownEvent } from '../types/countdown';

export default function Home() {
  const { events, createEvent, updateEvent, deleteEvent } =
    useCountdownEvents();
  const { eventStatuses, getStatusForEvent, hasJustExpired } =
    useCountdownTimer(events);

  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CountdownEvent | null>(null);

  // Create some sample events for demonstration
  const handleCreateSample = () => {
    const now = new Date();
    const sampleEvents = [
      {
        name: 'Demo Event (10s)',
        description: 'See confetti celebration! 🎊',
        targetDate: new Date(now.getTime() + 10000), // 10 seconds from now
      },
      {
        name: 'My Birthday',
        description: 'Time to celebrate! 🎉',
        targetDate: new Date('2026-04-15T10:00:00'),
      },
      {
        name: 'Project Deadline',
        description: 'Final submission due',
        targetDate: new Date('2026-03-20T17:00:00'),
      },
      {
        name: 'Vacation Trip',
        description: 'Flight to Hawaii ✈️',
        targetDate: new Date('2026-06-01T08:30:00'),
      },
    ];

    sampleEvents.forEach(createEvent);
  };

  const handleEditEvent = (event: CountdownEvent) => {
    setEditingEvent(event);
    setIsEditFormOpen(true);
  };

  const handleCloseEditForm = () => {
    setIsEditFormOpen(false);
    setEditingEvent(null);
  };

  const sortedEvents = [...events].sort((a, b) => {
    const statusA = getStatusForEvent(a.id);
    const statusB = getStatusForEvent(b.id);
    if (!statusA || !statusB) return 0;

    // Sort by urgency first (immediate first), then by time remaining
    const urgencyOrder = { immediate: 0, soon: 1, moderate: 2, distant: 3 };
    const urgencyDiff =
      urgencyOrder[statusA.urgency] - urgencyOrder[statusB.urgency];
    if (urgencyDiff !== 0) return urgencyDiff;

    // Then by time remaining (less time first)
    return (
      statusA.timeRemaining.totalSeconds - statusB.timeRemaining.totalSeconds
    );
  });

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800'>
      <div className='container mx-auto px-4 py-8'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-center mb-12'
        >
          <div className='flex items-center justify-center gap-3 mb-4'>
            <Clock className='h-8 w-8 text-primary' />
            <h1 className='text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent'>
              Event Countdown Collection
            </h1>
          </div>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Create and manage countdown timers for your important events. Never
            miss a deadline, birthday, or special moment again.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className='flex gap-4 justify-center mb-8'
        >
          <Button
            size='lg'
            className='group'
            onClick={() => setIsCreateFormOpen(true)}
          >
            <Plus className='mr-2 h-5 w-5 transition-transform group-hover:rotate-90' />
            Create New Event
          </Button>
          {events.length === 0 && (
            <Button size='lg' variant='outline' onClick={handleCreateSample}>
              Add Sample Events
            </Button>
          )}
        </motion.div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-center py-12'
          >
            <Clock className='h-16 w-16 mx-auto text-muted-foreground/50 mb-4' />
            <h3 className='text-xl font-semibold mb-2'>No Events Yet</h3>
            <p className='text-muted-foreground mb-6'>
              Create your first countdown timer to get started!
            </p>
            <div className='flex gap-3 justify-center'>
              <Button onClick={() => setIsCreateFormOpen(true)}>
                <Plus className='mr-2 h-4 w-4' />
                Create Your First Event
              </Button>
              <Button variant='outline' onClick={handleCreateSample}>
                Try Sample Events
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr'
          >
            {sortedEvents.map((event, index) => {
              const status = getStatusForEvent(event.id);
              if (!status) return null;

              return (
                <CountdownCard
                  key={event.id}
                  event={event}
                  status={status}
                  onEdit={handleEditEvent}
                  onDelete={deleteEvent}
                  index={index}
                  hasJustExpired={hasJustExpired(event.id)}
                />
              );
            })}
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className='text-center mt-16 pt-8 border-t border-border'
        >
          <p className='text-sm text-muted-foreground'>
            Built with Next.js, React, and Tailwind CSS. Created by Olarinde
            Alli Taiwo. All rights reserved. &copy;
            {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>

      {/* Create Event Form */}
      <CreateEventForm
        isOpen={isCreateFormOpen}
        onClose={() => setIsCreateFormOpen(false)}
        onCreate={createEvent}
      />

      {/* Edit Event Form */}
      <EditEventForm
        isOpen={isEditFormOpen}
        onClose={handleCloseEditForm}
        onSave={updateEvent}
        event={editingEvent}
      />
    </div>
  );
}
