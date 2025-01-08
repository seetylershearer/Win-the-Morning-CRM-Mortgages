/*
  # Update leads table with additional fields

  1. Changes
    - Add co-borrower fields
    - Add financial fields
    - Add notes fields
    - Add agent fields
    - Add title company field

  2. Security
    - Maintain existing RLS policies
*/

-- Add co-borrower fields
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS co_first_name text,
ADD COLUMN IF NOT EXISTS co_last_name text,
ADD COLUMN IF NOT EXISTS co_phone text,
ADD COLUMN IF NOT EXISTS co_email text;

-- Add financial fields
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS current_mortgage numeric,
ADD COLUMN IF NOT EXISTS desired_payment numeric,
ADD COLUMN IF NOT EXISTS down_payment numeric;

-- Add notes fields
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS income_notes text,
ADD COLUMN IF NOT EXISTS assets_notes text,
ADD COLUMN IF NOT EXISTS credit_notes text;

-- Add agent fields
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS buyers_agent text,
ADD COLUMN IF NOT EXISTS sellers_agent text,
ADD COLUMN IF NOT EXISTS insurance_agent text,
ADD COLUMN IF NOT EXISTS title_company text;

-- Create indexes for improved query performance
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_pipeline_status ON leads(pipeline_status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);