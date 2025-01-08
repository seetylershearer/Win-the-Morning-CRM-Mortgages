/*
  # Add points tracking for activities

  1. Changes
    - Add points column to activity_logs table
    - Add index for points column
*/

-- Add points column
ALTER TABLE activity_logs
ADD COLUMN IF NOT EXISTS points numeric DEFAULT 0;

-- Create index for points column
CREATE INDEX IF NOT EXISTS idx_activity_logs_points ON activity_logs(points);