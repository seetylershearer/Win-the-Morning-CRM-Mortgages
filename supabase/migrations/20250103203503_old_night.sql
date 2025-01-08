/*
  # Update Referral Contact Defaults and Constraints

  1. Changes
    - Set default contact_type to 'user_contacts'
    - Set default contact_status to 'New Referral Partner'
    - Update existing null values to use new defaults
    
  2. Important Notes
    - Uses DO blocks to safely handle existing data
    - Preserves existing data while updating defaults
*/

-- Update existing null values to use new defaults
UPDATE referral_contacts
SET contact_type = 'user_contacts'
WHERE contact_type IS NULL;

UPDATE referral_contacts
SET contact_status = 'New Referral Partner'
WHERE contact_status IS NULL;

-- Add default values to columns
ALTER TABLE referral_contacts
ALTER COLUMN contact_type SET DEFAULT 'user_contacts',
ALTER COLUMN contact_status SET DEFAULT 'New Referral Partner';

-- Ensure columns are not null
ALTER TABLE referral_contacts
ALTER COLUMN contact_type SET NOT NULL,
ALTER COLUMN contact_status SET NOT NULL;

-- Update triggers to set defaults on insert
CREATE OR REPLACE FUNCTION set_referral_contact_defaults()
RETURNS TRIGGER AS $$
BEGIN
  NEW.contact_type := COALESCE(NEW.contact_type, 'user_contacts');
  NEW.contact_status := COALESCE(NEW.contact_status, 'New Referral Partner');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_referral_contact_defaults_trigger ON referral_contacts;

CREATE TRIGGER set_referral_contact_defaults_trigger
  BEFORE INSERT ON referral_contacts
  FOR EACH ROW
  EXECUTE FUNCTION set_referral_contact_defaults();