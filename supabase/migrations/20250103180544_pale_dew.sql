/*
  # Add activity logs table
  
  1. New Tables
    - `activity_logs`
      - `id` (uuid, primary key)
      - `lead_id` (uuid, foreign key to leads)
      - `user_id` (uuid, foreign key to auth.users)
      - `type` (text) - 'note', 'text', 'call', 'email'
      - `content` (text)
      - `scheduled_for` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) NOT NULL,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  type text NOT NULL,
  content text,
  scheduled_for timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their activity logs"
  ON activity_logs
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_activity_logs_lead_id ON activity_logs(lead_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);