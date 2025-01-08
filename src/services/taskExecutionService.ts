import { supabase } from '../lib/supabase';
import { enforceContactLimits } from '../utils/automationUtils';
import { sendEmail } from './emailService';
import { sendSMS } from './smsService';
import { scheduleCall } from './callService';
import type { Task } from '../types/automation';

export async function executeTask(task: Task) {
  try {
    // Check daily limits
    const withinLimits = await enforceContactLimits(task.type, new Date());
    if (!withinLimits) {
      throw new Error(`Daily limit reached for ${task.type}`);
    }

    // Execute task based on type
    let result;
    switch (task.type) {
      case 'email':
        result = await sendEmail(task);
        break;
      case 'text':
        result = await sendSMS(task);
        break;
      case 'call':
        result = await scheduleCall(task);
        break;
      case 'note':
        await createNote(task);
        break;
    }

    // Update task status and external ID if available
    await supabase
      .from('tasks')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        external_id: result?.messageId || result?.callId
      })
      .eq('id', task.id);

    // Log successful execution
    await supabase
      .from('automation_logs')
      .insert({
        task_id: task.id,
        lead_id: task.lead_id,
        type: task.type,
        status: 'completed'
      });

  } catch (error) {
    console.error('Error executing task:', error);

    // Log error
    await supabase
      .from('automation_logs')
      .insert({
        task_id: task.id,
        lead_id: task.lead_id,
        type: task.type,
        status: 'failed',
        error: error.message
      });

    // Update task status
    await supabase
      .from('tasks')
      .update({
        status: 'failed',
        error: error.message
      })
      .eq('id', task.id);

    throw error;
  }
}

async function createNote(task: Task) {
  await supabase
    .from('activity_logs')
    .insert({
      lead_id: task.lead_id,
      type: 'note',
      content: task.content,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
}