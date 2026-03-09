'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, SaveIcon, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { createCountdownEventSchema, type CountdownEvent, type CreateCountdownEvent } from '../../types/countdown';
import { format } from 'date-fns';

interface EditEventFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<CreateCountdownEvent>) => void;
  event: CountdownEvent | null;
}

export function EditEventForm({ isOpen, onClose, onSave, event }: EditEventFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when event changes or dialog opens
  useEffect(() => {
    if (event && isOpen) {
      setFormData({
        name: event.name,
        description: event.description || '',
        targetDate: format(event.targetDate, "yyyy-MM-dd'T'HH:mm"),
      });
      setErrors({});
    }
  }, [event, isOpen]);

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
    
    if (!validateForm() || !event) return;

    const updates: Partial<CreateCountdownEvent> = {
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      targetDate: new Date(formData.targetDate),
    };

    onSave(event.id, updates);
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

  if (!event) return null;

  return (
    <Dialog open={isOpen}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Edit Event</DialogTitle>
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
              placeholder="Enter event name"
              className={errors.name ? 'border-red-500' : ''}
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
              placeholder="Add a description..."
            />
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
            />
            {errors.targetDate && (
              <p className="text-sm text-red-600">{errors.targetDate}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              type="submit" 
              className="flex-1"
            >
              <SaveIcon className="mr-2 h-4 w-4" />
              Save Changes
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