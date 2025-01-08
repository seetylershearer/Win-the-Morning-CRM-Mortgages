import { supabase } from '../lib/supabase';
import type { Task } from '../types/automation';

// This is a placeholder for actual SMS service integration
// In production, SMS should be sent through a backend service
export async function sendSMS(task: Task) {
  try {
    // Get lead data for SMS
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

    // TODO: Replace with actual SMS service implementation
    console.log('Sending SMS to:', cleanPhone);
    console.log('Content:', task.content);

    // For development, we'll just log the SMS
    return {
      success: true,
      messageId: `sms_${Date.now()}`
    };
  } catch (error) {
    console.error('Error sending SMS:', error);
    throw error;
  }
}