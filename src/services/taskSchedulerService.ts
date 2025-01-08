import { supabase } from '../lib/supabase';
import { executeTask } from './taskExecutionService';
import type { Task } from '../types/automation';

export async function processPendingTasks() {
  try {
    const now = new Date();

    // Fetch tasks that are due for execution
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select(`
        *,
        leads (
          id,
          first_name,
          last_name,
          email,
          phone
        )
      `)
      .eq('status', 'pending')
      .lte('scheduled_at', now.toISOString())
      .order('scheduled_at', { ascending: true });

    if (error) throw error;
    if (!tasks?.length) return;

    // Execute each task
    await Promise.all(tasks.map(executeTask));

  } catch (error) {
    console.error('Error processing pending tasks:', error);
    throw error;
  }
}

// Function to start the task scheduler
export function startTaskScheduler(intervalMinutes = 5) {
  // Initial run
  processPendingTasks();

  // Schedule subsequent runs
  const interval = setInterval(processPendingTasks, intervalMinutes * 60 * 1000);

  // Return cleanup function
  return () => clearInterval(interval);
}