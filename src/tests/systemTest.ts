import { supabase } from '../lib/supabase';
import { 
  createLead,
  updateLead,
  fetchLeadDetails 
} from '../services/leadService';
import {
  createAutomation,
  fetchAutomations,
  updateAutomation
} from '../services/automationService';
import { processPendingTasks } from '../services/taskSchedulerService';

async function testLeadAutomation() {
  console.log('Testing Lead Automation Flow...');

  try {
    // 1. Create test lead
    const lead = await createLead({
      first_name: 'Test',
      last_name: 'User',
      email: 'test@example.com',
      phone: '1234567890',
      status: 'New Lead',
      pipeline_status: 'New Lead'
    });
    console.log('✓ Lead created');

    // 2. Verify initial automations triggered
    await new Promise(resolve => setTimeout(resolve, 1000));
    const { data: tasks } = await supabase
      .from('tasks')
      .select('*')
      .eq('lead_id', lead.id);
    
    if (tasks?.length === 3) {
      console.log('✓ Initial automations triggered');
    } else {
      throw new Error('Initial automations not triggered correctly');
    }

    // 3. Update lead status
    await updateLead(lead.id, { status: 'Hot - Now to 3 Months' });
    console.log('✓ Lead status updated');

    // 4. Verify new automations triggered
    await new Promise(resolve => setTimeout(resolve, 1000));
    const { data: newTasks } = await supabase
      .from('tasks')
      .select('*')
      .eq('lead_id', lead.id);

    if (newTasks?.length > tasks.length) {
      console.log('✓ Status change automations triggered');
    } else {
      throw new Error('Status change automations not triggered');
    }

    // 5. Process pending tasks
    await processPendingTasks();
    console.log('✓ Tasks processed');

    // 6. Verify task execution
    const { data: completedTasks } = await supabase
      .from('tasks')
      .select('*')
      .eq('lead_id', lead.id)
      .eq('status', 'completed');

    if (completedTasks?.length > 0) {
      console.log('✓ Tasks completed successfully');
    } else {
      throw new Error('Task execution failed');
    }

    // 7. Clean up test data
    await supabase.from('leads').delete().eq('id', lead.id);
    console.log('✓ Test data cleaned up');

    console.log('All tests passed successfully!');
  } catch (error) {
    console.error('Test failed:', error);
    throw error;
  }
}

// Run tests
testLeadAutomation();