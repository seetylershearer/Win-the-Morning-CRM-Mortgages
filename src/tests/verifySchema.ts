import { supabase } from '../lib/supabase';

async function verifySchema() {
  try {
    // Verify automations table
    const { data: automations, error: automationsError } = await supabase
      .from('automations')
      .select('count');
    if (automationsError) throw automationsError;
    console.log('✓ Automations table exists');

    // Verify tasks table
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('count');
    if (tasksError) throw tasksError;
    console.log('✓ Tasks table exists');

    // Verify automation_logs table
    const { data: logs, error: logsError } = await supabase
      .from('automation_logs')
      .select('count');
    if (logsError) throw logsError;
    console.log('✓ Automation logs table exists');

    // Verify default automations exist
    const { data: defaultAutomations, error: defaultError } = await supabase
      .from('automations')
      .select('*')
      .eq('status_trigger', 'New Lead');
    if (defaultError) throw defaultError;
    
    if (defaultAutomations.length === 3) {
      console.log('✓ Default automations present');
    } else {
      console.log('⚠ Default automations missing');
    }

  } catch (error) {
    console.error('Schema verification failed:', error);
    throw error;
  }
}

verifySchema();