import { supabase } from '../lib/supabase';
import type { Automation, Task, AutomationLog } from '../types/automation';

// Automation CRUD operations
export async function createAutomation(automation: Partial<Automation>) {
  const { data, error } = await supabase
    .from('automations')
    .insert([automation])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function fetchAutomations() {
  const { data, error } = await supabase
    .from('automations')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function updateAutomation(id: string, updates: Partial<Automation>) {
  const { error } = await supabase
    .from('automations')
    .update(updates)
    .eq('id', id);

  if (error) throw error;
}

export async function deleteAutomation(id: string) {
  const { error } = await supabase
    .from('automations')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Task operations
export async function fetchTasks(status?: Task['status']) {
  const query = supabase
    .from('tasks')
    .select('*, leads(*), automations(*)')
    .order('scheduled_at', { ascending: true });

  if (status) {
    query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function updateTaskStatus(
  id: string, 
  status: Task['status'], 
  completedAt?: string
) {
  const { error } = await supabase
    .from('tasks')
    .update({ 
      status,
      completed_at: completedAt || (status === 'completed' ? new Date().toISOString() : null)
    })
    .eq('id', id);

  if (error) throw error;
}

// Automation logs
export async function fetchAutomationLogs(leadId?: string) {
  const query = supabase
    .from('automation_logs')
    .select('*, tasks(*), leads(*)')
    .order('created_at', { ascending: false });

  if (leadId) {
    query.eq('lead_id', leadId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}