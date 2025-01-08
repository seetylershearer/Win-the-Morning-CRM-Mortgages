import { supabase } from '../lib/supabase';
import type { Task } from '../types/automation';

// This is a placeholder for actual call service integration
// In production, calls should be scheduled through a backend service
export async function scheduleCall(task: Task) {
  try {
    // Get lead data for call
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', task.lead_id)
      .single();

    if (!lead?.phone) {
      throw new Error('Lead phone number not found');
    }

    // Clean phone number
    const cleanPhone = lead.phone.replace(/\D/g, '');
    if (!cleanPhone.match(/^\d{10}$/)) {
      throw new Error('Invalid phone number format');
    }

    // TODO: Replace with actual call service implementation
    console.log('Scheduling call to:', cleanPhone);
    console.log('Content:', task.content);

    // For development, we'll just log the call
    return {
      success: true,
      callId: `call_${Date.now()}`
    };
  } catch (error) {
    console.error('Error scheduling call:', error);
    throw error;
  }
}

export async function handleCallStatus(callSid: string, status: string) {
  try {
    // Update task status based on call status
    const { data: task } = await supabase
      .from('tasks')
      .select('id')
      .eq('call_sid', callSid)
      .single();

    if (task) {
      await supabase
        .from('tasks')
        .update({
          status: status === 'completed' ? 'completed' : 'failed',
          completed_at: status === 'completed' ? new Date().toISOString() : null
        })
        .eq('id', task.id);
    }
  } catch (error) {
    console.error('Error handling call status:', error);
    throw error;
  }
}