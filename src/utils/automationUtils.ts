import { supabase } from '../lib/supabase';

export async function enforceContactLimits(type: string, date: Date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const { count, error } = await supabase
    .from('tasks')
    .select('*', { count: 'exact' })
    .eq('type', type)
    .eq('status', 'completed')
    .gte('completed_at', startOfDay.toISOString())
    .lte('completed_at', endOfDay.toISOString());

  if (error) throw error;

  const limits = {
    call: 30,
    text: 50,
    email: 100
  };

  return count < (limits[type as keyof typeof limits] || Infinity);
}

export function parseTimeOffset(offset: string): number {
  const [value, unit] = offset.split(' ');
  const numValue = parseInt(value);

  switch (unit) {
    case 'hour':
    case 'hours':
      return numValue * 60 * 60 * 1000;
    case 'day':
    case 'days':
      return numValue * 24 * 60 * 60 * 1000;
    case 'week':
    case 'weeks':
      return numValue * 7 * 24 * 60 * 60 * 1000;
    case 'month':
    case 'months':
      return numValue * 30 * 24 * 60 * 60 * 1000;
    default:
      throw new Error(`Invalid time unit: ${unit}`);
  }
}