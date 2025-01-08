import { supabase } from '../lib/supabase';
import { generateContent } from './openaiService';
import type { Automation, Task } from '../types/automation';

export async function handleLeadStatusChange(leadId: string, newStatus: string) {
  try {
    // Fetch automations triggered by this status
    const { data: automations } = await supabase
      .from('automations')
      .select('*')
      .eq('status_trigger', newStatus)
      .eq('active', true);

    if (!automations?.length) return;

    // Fetch lead data for content generation
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .single();

    if (!lead) throw new Error('Lead not found');

    // Schedule tasks for each automation
    await Promise.all(automations.map(automation => 
      scheduleTask(automation, lead)
    ));
  } catch (error) {
    console.error('Error handling lead status change:', error);
    throw error;
  }
}

export async function handlePipelineStageChange(leadId: string, newStage: string) {
  try {
    // Fetch automations triggered by this pipeline stage
    const { data: automations } = await supabase
      .from('automations')
      .select('*')
      .eq('pipeline_trigger', newStage)
      .eq('active', true);

    if (!automations?.length) return;

    // Fetch lead data for content generation
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .single();

    if (!lead) throw new Error('Lead not found');

    // Schedule tasks for each automation
    await Promise.all(automations.map(automation => 
      scheduleTask(automation, lead)
    ));
  } catch (error) {
    console.error('Error handling pipeline stage change:', error);
    throw error;
  }
}

async function scheduleTask(automation: Automation, lead: any) {
  try {
    // Calculate scheduled time based on time_offset
    const scheduledAt = new Date();
    const offset = automation.time_offset;
    
    if (offset.includes('hour')) {
      scheduledAt.setHours(scheduledAt.getHours() + parseInt(offset));
    } else if (offset.includes('day')) {
      scheduledAt.setDate(scheduledAt.getDate() + parseInt(offset));
    } else if (offset.includes('week')) {
      scheduledAt.setDate(scheduledAt.getDate() + (parseInt(offset) * 7));
    } else if (offset.includes('month')) {
      scheduledAt.setMonth(scheduledAt.getMonth() + parseInt(offset));
    }

    // Generate content using OpenAI
    const content = automation.template 
      ? await generateContent(
          automation.task_type, 
          automation.template,
          lead
        )
      : null;

    // Create task
    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        lead_id: lead.id,
        automation_id: automation.id,
        type: automation.task_type,
        scheduled_at: scheduledAt.toISOString(),
        content,
        status: 'pending'
      })
      .select()
      .single();

    if (error) throw error;

    // Log automation trigger
    await supabase
      .from('automation_logs')
      .insert({
        task_id: task.id,
        lead_id: lead.id,
        type: automation.task_type,
        status: 'scheduled'
      });

    return task;
  } catch (error) {
    console.error('Error scheduling task:', error);
    throw error;
  }
}