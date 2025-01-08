import { supabase } from '../lib/supabase';
import { calculateMorningCallPoints, getWeekDateRange } from '../utils/pointCalculator';
import type { ActivityLog } from '../types';

export async function fetchRecentActivities(): Promise<ActivityLog[]> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) throw new Error('No authenticated user');

  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('user_id', session.user.id)
    .order('scheduled_at', { ascending: true, nullsLast: true })
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function addActivityLog(
  entityId: string,
  type: ActivityLog['type'],
  content: string,
  scheduledAt?: Date,
  isPartner: boolean = false
): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) throw new Error('No authenticated user');

  const { error } = await supabase
    .from('activity_logs')
    .insert([{
      user_id: session.user.id,
      [isPartner ? 'partner_id' : 'lead_id']: entityId,
      type,
      content,
      scheduled_at: scheduledAt?.toISOString() || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }]);

  if (error) throw error;
}

export async function completeActivity(activityId: string): Promise<void> {
  const { data: activity, error: fetchError } = await supabase
    .from('activity_logs')
    .select('type')
    .eq('id', activityId)
    .single();

  if (fetchError) throw fetchError;

  // Calculate points based on activity type
  let points = 0;
  if (activity.type === 'call') {
    points = calculateMorningCallPoints(1);
  }

  const { error } = await supabase
    .from('activity_logs')
    .update({ 
      completed: true,
      points,
      updated_at: new Date().toISOString()
    })
    .eq('id', activityId);

  if (error) throw error;
}

export async function deleteActivity(activityId: string): Promise<void> {
  const { error } = await supabase
    .from('activity_logs')
    .delete()
    .eq('id', activityId);

  if (error) throw error;
}

export async function getWeeklyPoints(): Promise<number> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) throw new Error('No authenticated user');

  const { start, end } = getWeekDateRange();

  const { data, error } = await supabase
    .from('activity_logs')
    .select('points')
    .eq('user_id', session.user.id)
    .eq('completed', true)
    .gte('created_at', start.toISOString())
    .lte('created_at', end.toISOString());

  if (error) throw error;

  return data.reduce((sum, activity) => sum + (activity.points || 0), 0);
}