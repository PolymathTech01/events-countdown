'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, Plus, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { createCountdownEventSchema, type CreateCountdownEvent } from '../../types/countdown';

interface CreateEventFormProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (eventData: CreateCountdownEvent) => void;
}

export function CreateEventForm({ isOpen, onClose, onCreate }: CreateEventFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    try {
      createCountdownEventSchema.shape.name.parse(formData.name);
    } catch {
      newErrors.name = 'Event name is required';
    }

    if (!formData.targetDate) {
      newErrors.targetDate = 'Target date is required';
    } else {
      const targetDate = new Date(formData.targetDate);
      if (isNaN(targetDate.getTime())) {
        newErrors.targetDate = 'Invalid date format';
      } else if (targetDate <= new Date()) {
        newErrors.targetDate = 'Target date must be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const eventData: CreateCountdownEvent = {
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      targetDate: new Date(formData.targetDate),
    };

    onCreate(eventData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({ name: '', description: '', targetDate: '' });
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Generate default datetime (1 week from now)
  const getDefaultDateTime = () => {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    nextWeek.setMinutes(0, 0, 0); // Set to top of hour
    return nextWeek.toISOString().slice(0, 16);
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Create New Event</DialogTitle>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
          onSubmit={handleSubmit}
        >
          {/* Event Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Event Name</label>
            <Input
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., My Birthday, Project Deadline"
              className={errors.name ? 'border-red-500' : ''}
              autoFocus
            />
            {errors.name && (
              <p className="text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description (Optional)</label>
            <Input
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Add some details about this event..."
            />
            <p className="text-xs text-muted-foreground">
              Help yourself remember what this event is about
            </p>
          </div>

          {/* Target Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              Target Date & Time
            </label>
            <Input
              type="datetime-local"
              value={formData.targetDate}
              onChange={(e) => handleInputChange('targetDate', e.target.value)}
              className={errors.targetDate ? 'border-red-500' : ''}
              min={new Date().toISOString().slice(0, 16)}
              placeholder={getDefaultDateTime()}
            />
            {errors.targetDate && (
              <p className="text-sm text-red-600">{errors.targetDate}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Select when you want the countdown to reach zero
            </p>
          </div>

          {/* Quick Date Buttons */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Quick Select</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const tomorrow = new Date();
                  tomorrow.setDate(tomorrow.getDate() + 1);
                  tomorrow.setHours(12, 0, 0, 0);
                  handleInputChange('targetDate', tomorrow.toISOString().slice(0, 16));
                }}
              >
                Tomorrow
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const nextWeek = new Date();
                  nextWeek.setDate(nextWeek.getDate() + 7);
                  nextWeek.setHours(12, 0, 0, 0);
                  handleInputChange('targetDate', nextWeek.toISOString().slice(0, 16));
                }}
              >
                Next Week
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const nextMonth = new Date();
                  nextMonth.setMonth(nextMonth.getMonth() + 1);
                  nextMonth.setHours(12, 0, 0, 0);
                  handleInputChange('targetDate', nextMonth.toISOString().slice(0, 16));
                }}
              >
                Next Month
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const nextYear = new Date();
                  nextYear.setFullYear(nextYear.getFullYear() + 1);
                  nextYear.setHours(12, 0, 0, 0);
                  handleInputChange('targetDate', nextYear.toISOString().slice(0, 16));
                }}
              >
                Next Year
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              type="submit" 
              className="flex-1"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Event
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}