-- Modify activity_logs table to support general activities
ALTER TABLE activity_logs
ALTER COLUMN lead_id DROP NOT NULL;

-- Add index for general activities
CREATE INDEX idx_activity_logs_type ON activity_logs(type);

-- Add constraint to ensure either lead_id is present or type is general
ALTER TABLE activity_logs
ADD CONSTRAINT activity_logs_lead_id_check 
CHECK (
  (lead_id IS NOT NULL) OR 
  (lead_id IS NULL AND type IN ('text', 'call', 'email', 'note'))
);