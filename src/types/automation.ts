// Automation Types
export interface Automation {
  id: string;
  user_id: string;
  status_trigger: string | null;
  pipeline_trigger: string | null;
  task_type: 'email' | 'text' | 'call' | 'note';
  time_offset: string;
  template: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  lead_id: string;
  automation_id: string;
  type: 'email' | 'text' | 'call' | 'note';
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  scheduled_at: string;
  completed_at: string | null;
  content: string | null;
  created_at: string;
  updated_at: string;
}

export interface AutomationLog {
  id: string;
  user_id: string;
  task_id: string;
  lead_id: string;
  type: string;
  status: string;
  error: string | null;
  created_at: string;
}