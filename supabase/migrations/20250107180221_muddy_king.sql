/*
  # Add Automation System Tables

  1. New Tables
    - `automations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `status_trigger` (text)
      - `pipeline_trigger` (text)
      - `task_type` (text)
      - `time_offset` (interval)
      - `template` (text)
      - `active` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `tasks`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `lead_id` (uuid, references leads)
      - `automation_id` (uuid, references automations)
      - `type` (text)
      - `status` (text)
      - `scheduled_at` (timestamptz)
      - `completed_at` (timestamptz)
      - `content` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `automation_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `task_id` (uuid, references tasks)
      - `lead_id` (uuid, references leads)
      - `type` (text)
      - `status` (text)
      - `error` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create automations table
CREATE TABLE automations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  status_trigger text,
  pipeline_trigger text,
  task_type text NOT NULL,
  time_offset interval NOT NULL,
  template text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CHECK (status_trigger IS NOT NULL OR pipeline_trigger IS NOT NULL)
);

-- Create tasks table
CREATE TABLE tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  lead_id uuid REFERENCES leads(id) NOT NULL,
  automation_id uuid REFERENCES automations(id) NOT NULL,
  type text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  scheduled_at timestamptz NOT NULL,
  completed_at timestamptz,
  content text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  CONSTRAINT valid_type CHECK (type IN ('email', 'text', 'call', 'note'))
);

-- Create automation_logs table
CREATE TABLE automation_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  task_id uuid REFERENCES tasks(id) NOT NULL,
  lead_id uuid REFERENCES leads(id) NOT NULL,
  type text NOT NULL,
  status text NOT NULL,
  error text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE automations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_logs ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their automations"
  ON automations
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their tasks"
  ON tasks
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their automation logs"
  ON automation_logs
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes
CREATE INDEX idx_automations_user_triggers ON automations(user_id, status_trigger, pipeline_trigger);
CREATE INDEX idx_tasks_user_status ON tasks(user_id, status);
CREATE INDEX idx_tasks_scheduled ON tasks(scheduled_at) WHERE status = 'pending';
CREATE INDEX idx_automation_logs_user_task ON automation_logs(user_id, task_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers
CREATE TRIGGER update_automations_updated_at
    BEFORE UPDATE ON automations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();