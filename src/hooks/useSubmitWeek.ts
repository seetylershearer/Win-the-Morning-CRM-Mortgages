import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { startOfWeek, format } from 'date-fns';

interface SubmitWeekOptions {
  table: 'weekly_planner' | 'habit_tracker';
  weekStart: Date;
  data: any;
}

export function useSubmitWeek() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatWeekStart = (date: Date) => {
    const week = startOfWeek(date, { weekStartsOn: 1 });
    return format(week, 'yyyy-MM-dd');
  };

  const checkSubmission = async ({ table, weekStart }: Omit<SubmitWeekOptions, 'data'>) => {
    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session?.user?.id) {
        throw new Error('User not authenticated');
      }

      const formattedWeekStart = formatWeekStart(weekStart);

      const { data, error } = await supabase
        .from(table)
        .select('id')
        .eq('user_id', session.session.user.id)
        .eq('week_start', formattedWeekStart)
        .single();
      
      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      const hasSubmission = !!data;
      setIsSubmitted(hasSubmission);
      return hasSubmission;
    } catch (err) {
      console.error('Error checking submission:', err);
      setError(err instanceof Error ? err.message : 'Failed to check submission');
      return false;
    }
  };

  const submitWeek = async ({ table, weekStart, data }: SubmitWeekOptions) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session?.user?.id) {
        throw new Error('User not authenticated');
      }

      const formattedWeekStart = formatWeekStart(weekStart);

      const { error: submitError } = await supabase
        .from(table)
        .upsert({
          user_id: session.session.user.id,
          week_start: formattedWeekStart,
          data,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (submitError) throw submitError;
      setIsSubmitted(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit week';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitted,
    isSubmitting,
    error,
    submitWeek,
    checkSubmission,
  };
}