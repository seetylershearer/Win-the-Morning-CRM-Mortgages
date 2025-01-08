/*
  # Add partner_id to activity logs

  1. Changes
    - Add partner_id column to activity_logs table
    - Make lead_id optional
    - Add index for partner_id
    - Update constraint to handle both lead and partner activities
*/

-- Add partner_id column
ALTER TABLE activity_logs
ADD COLUMN IF NOT EXISTS partner_id uuid REFERENCES referral_contacts(id);

-- Drop existing constraint
ALTER TABLE activity_logs 
DROP CONSTRAINT IF EXISTS activity_logs_lead_id_check;

-- Add new constraint that ensures either lead_id or partner_id is present
ALTER TABLE activity_logs
ADD CONSTRAINT activity_logs_entity_check
CHECK (
  (lead_id IS NOT NULL AND partner_id IS NULL) OR
  (lead_id IS NULL AND partner_id IS NOT NULL) OR
  (lead_id IS NULL AND partner_id IS NULL AND type IN ('text', 'call', 'email', 'note'))
);

-- Create index for partner_id
CREATE INDEX IF NOT EXISTS idx_activity_logs_partner_id ON activity_logs(partner_id);