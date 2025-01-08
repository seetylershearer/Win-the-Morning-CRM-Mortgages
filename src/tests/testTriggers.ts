import { supabase } from '../lib/supabase';
import { createLead, updateLead } from '../services/leadService';

async function testTriggers() {
  try {
    // Create test lead
    const lead = await createLead({
      first_name: 'Test',
      last_name: 'User',
      email: 'test@example.com',
      phone: '1234567890',
      status: 'New Lead',
      pipeline_status: 'New Lead'
    });
    console.log('✓ Test lead created');

    // Wait for triggers to fire
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Verify tasks were created
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('*')
      .eq('lead_id', lead.id);
    if (tasksError) throw tasksError;

    console.log(`✓ ${tasks.length} tasks created`);
    tasks.forEach(task => {
      console.log(`  - ${task.type} task scheduled for ${new Date(task.scheduled_at).toLocaleString()}`);
    });

    // Clean up
    await supabase.from('leads').delete().eq('id', lead.id);
    console.log('✓ Test data cleaned up');

  } catch (error) {
    console.error('Trigger test failed:', error);
    throw error;
  }
}

testTriggers();