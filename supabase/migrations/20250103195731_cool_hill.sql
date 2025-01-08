-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Users can manage their activity logs" ON activity_logs;

-- Create activity_logs table if it doesn't exist
CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  type text NOT NULL CHECK (type IN ('text', 'call', 'email', 'note')),
  content text NOT NULL,
  scheduled_for timestamptz,
  points numeric DEFAULT 0,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS if not already enabled
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users
CREATE POLICY "Users can manage their activity logs"
  ON activity_logs
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance if they don't exist
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_lead_id ON activity_logs(lead_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_type ON activity_logs(type);
CREATE INDEX IF NOT EXISTS idx_activity_logs_scheduled_for ON activity_logs(scheduled_for);
CREATE INDEX IF NOT EXISTS idx_activity_logs_completed ON activity_logs(completed);
CREATE INDEX IF NOT EXISTS idx_activity_logs_points ON activity_logs(points);

-- Drop existing constraint if it exists
ALTER TABLE activity_logs DROP CONSTRAINT IF EXISTS activity_logs_lead_id_check;

-- Add constraint to ensure either lead_id is present or type is general
ALTER TABLE activity_logs
ADD CONSTRAINT activity_logs_lead_id_check 
CHECK (
  (lead_id IS NOT NULL) OR 
  (lead_id IS NULL AND type IN ('text', 'call', 'email', 'note'))
);

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_activity_logs_updated_at ON activity_logs;
DROP FUNCTION IF EXISTS update_activity_logs_updated_at();

-- Create function and trigger for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_activity_logs_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_activity_logs_updated_at
  BEFORE UPDATE ON activity_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_activity_logs_updated_at();