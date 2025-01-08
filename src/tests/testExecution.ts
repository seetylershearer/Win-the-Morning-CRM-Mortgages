import { supabase } from '../lib/supabase';
import { processPendingTasks } from '../services/taskSchedulerService';

async function testExecution() {
  try {
    // Get pending tasks
    const { data: pendingTasks, error: pendingError } = await supabase
      .from('tasks')
      .select('*')
      .eq('status', 'pending')
      .lte('scheduled_at', new Date().toISOString());
    if (pendingError) throw pendingError;

    console.log(`Found ${pendingTasks?.length || 0} pending tasks`);

    // Process tasks
    await processPendingTasks();
    console.log('✓ Tasks processed');

    // Verify execution
    const { data: completedTasks, error: completedError } = await supabase
      .from('tasks')
      .select('*')
      .in('id', pendingTasks?.map(t => t.id) || []);
    if (completedError) throw completedError;

    completedTasks?.forEach(task => {
      console.log(`Task ${task.id}: ${task.status}`);
      if (task.error) console.log(`  Error: ${task.error}`);
    });

  } catch (error) {
    console.error('Execution test failed:', error);
    throw error;
  }
}

testExecution();