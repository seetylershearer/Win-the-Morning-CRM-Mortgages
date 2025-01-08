/*
  # Add completed column to activity_logs

  1. Changes
    - Add completed column to activity_logs table
    - Add index for completed column
    - Add trigger to update updated_at timestamp
*/

-- Add completed column
ALTER TABLE activity_logs
ADD COLUMN IF NOT EXISTS completed boolean DEFAULT false;

-- Create index for completed column
CREATE INDEX IF NOT EXISTS idx_activity_logs_completed ON activity_logs(completed);

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_activity_logs_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_activity_logs_updated_at ON activity_logs;
CREATE TRIGGER update_activity_logs_updated_at
  BEFORE UPDATE ON activity_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_activity_logs_updated_at();