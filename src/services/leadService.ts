import { supabase } from '../lib/supabase';
import type { Lead } from '../types';

export async function fetchLeadDetails(leadId: string): Promise<Lead> {
  const { data, error } = await supabase
    .from('leads')
    .select(`
      *,
      referral_contacts (
        id,
        first_name,
        last_name,
        company,
        phone,
        email
      )
    `)
    .eq('id', leadId)
    .single();

  if (error) throw error;
  return data;
}

export async function updateLead(leadId: string, updates: Partial<Lead>) {
  try {
    // Update the lead
    const { error: updateError } = await supabase
      .from('leads')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', leadId);

    if (updateError) throw updateError;

    // Fetch the updated lead to return latest data
    const { data: updatedLead, error: fetchError } = await supabase
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .single();

    if (fetchError) throw fetchError;
    return updatedLead;
  } catch (error) {
    console.error('Error updating lead:', error);
    throw error;
  }
}

export async function addActivityLog(
  leadId: string, 
  type: 'text' | 'call' | 'email' | 'note', 
  content: string, 
  scheduledAt?: Date
) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) throw new Error('No authenticated user');

  const { error } = await supabase
    .from('activity_logs')
    .insert([{
      lead_id: leadId,
      user_id: session.user.id,
      type,
      content,
      scheduled_at: scheduledAt?.toISOString() || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }]);

  if (error) throw error;
}

export async function fetchActivityLogs(leadId: string) {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}