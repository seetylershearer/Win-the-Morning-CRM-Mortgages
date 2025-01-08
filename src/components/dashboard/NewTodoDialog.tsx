import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X, MessageSquare, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { addActivityLog } from '../../services/activityService';

interface NewTodoDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewTodoDialog({ isOpen, onClose }: NewTodoDialogProps) {
  const [content, setContent] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<'text' | 'call' | 'email' | null>(null);
  const [waitPeriod, setWaitPeriod] = useState<'done' | '1h' | 'eod' | 'tomorrow' | 'next-week' | 'next-month'>('1h');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !selectedActivity) return;

    setSubmitting(true);
    try {
      let scheduledAt: Date | undefined;
      switch (waitPeriod) {
        case '1h':
          scheduledAt = new Date(Date.now() + 60 * 60 * 1000);
          break;
        case 'eod':
          scheduledAt = new Date();
          scheduledAt.setHours(17, 0, 0, 0);
          break;
        case 'tomorrow':
          scheduledAt = new Date();
          scheduledAt.setDate(scheduledAt.getDate() + 1);
          scheduledAt.setHours(9, 0, 0, 0);
          break;
        case 'next-week':
          scheduledAt = new Date();
          scheduledAt.setDate(scheduledAt.getDate() + 7);
          scheduledAt.setHours(9, 0, 0, 0);
          break;
        case 'next-month':
          scheduledAt = new Date();
          scheduledAt.setMonth(scheduledAt.getMonth() + 1);
          scheduledAt.setHours(9, 0, 0, 0);
          break;
      }

      await addActivityLog(
        'general',
        selectedActivity,
        content,
        scheduledAt
      );
      
      setContent('');
      setSelectedActivity(null);
      onClose();
    } catch (error) {
      console.error('Error creating todo:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* Rest of the component remains the same */}
    </Dialog>
  );
}