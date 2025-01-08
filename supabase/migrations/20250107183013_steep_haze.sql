-- Add check constraint for pipeline status
ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_pipeline_status_check;

ALTER TABLE leads
ADD CONSTRAINT leads_pipeline_status_check
CHECK (pipeline_status IN (
  'New Lead',
  'Application',
  'Pre-Approval',
  'In Contract',
  'In Orders',
  'In Processing',
  'Final Underwriting',
  'Doc''s to Title',
  'Funded',
  '1st Year Funded'
));

-- Update existing leads with null pipeline_status
UPDATE leads 
SET pipeline_status = 'New Lead'
WHERE pipeline_status IS NULL;

-- Make pipeline_status required
ALTER TABLE leads
ALTER COLUMN pipeline_status SET NOT NULL,
ALTER COLUMN pipeline_status SET DEFAULT 'New Lead';