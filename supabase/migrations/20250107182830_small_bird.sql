-- Update activity_logs table to use scheduled_at instead of scheduled_for
ALTER TABLE activity_logs
RENAME COLUMN scheduled_for TO scheduled_at;

-- Update indexes
DROP INDEX IF EXISTS idx_activity_logs_scheduled_for;
CREATE INDEX IF NOT EXISTS idx_activity_logs_scheduled_at ON activity_logs(scheduled_at);