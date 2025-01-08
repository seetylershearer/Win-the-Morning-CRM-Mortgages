/*
  # Fix referral contacts and leads schema

  1. Changes
    - Add first_name and last_name to referral_contacts
    - Update leads table to use referral_contact_id
    - Fix date field constraints
  
  2. Security
    - Maintain existing RLS policies
*/

-- Fix referral_contacts table structure
ALTER TABLE referral_contacts
ADD COLUMN IF NOT EXISTS first_name text,
ADD COLUMN IF NOT EXISTS last_name text;

-- Fix leads table foreign key
ALTER TABLE leads
DROP COLUMN IF EXISTS referral_partner_id;

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS referral_contact_id uuid REFERENCES referral_contacts(id);

-- Fix date field constraints
ALTER TABLE leads
ALTER COLUMN created_at SET DEFAULT now(),
ALTER COLUMN updated_at SET DEFAULT now(),
ALTER COLUMN estimated_close_date DROP NOT NULL;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_leads_referral_contact ON leads(referral_contact_id);
CREATE INDEX IF NOT EXISTS idx_referral_contacts_name ON referral_contacts(first_name, last_name);