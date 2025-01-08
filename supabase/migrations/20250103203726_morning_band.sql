/*
  # Update Referral Contacts Schema
  
  1. Changes
    - Add address column
    - Update contact types and statuses
    - Handle existing data before applying constraints
    
  2. Notes
    - Safely updates existing records to valid values
    - Adds new constraints after data cleanup
*/

-- Add address column
ALTER TABLE referral_contacts
ADD COLUMN IF NOT EXISTS address text;

-- First, update any existing invalid data to the new default
UPDATE referral_contacts
SET contact_type = 'user_contacts'
WHERE contact_type IS NULL 
   OR contact_type NOT IN (
    'top_10_realtor',
    'top_50_realtor',
    'top_200_realtor',
    'financial_advisor',
    'insurance_agent',
    'past_client',
    'user_contacts',
    'title_rep'
   );

UPDATE referral_contacts
SET contact_status = 'New Referral Partner'
WHERE contact_status IS NULL 
   OR contact_status NOT IN (
    'New Referral Partner',
    'Hot - Referred Now or last 3 months',
    'Nurt - Referred 3 to 6 months',
    'Qual - No reach in 6+ months'
   );

-- Now safe to add constraints
ALTER TABLE referral_contacts 
DROP CONSTRAINT IF EXISTS referral_contacts_contact_type_check;

ALTER TABLE referral_contacts
ADD CONSTRAINT referral_contacts_contact_type_check
CHECK (contact_type IN (
  'top_10_realtor',
  'top_50_realtor',
  'top_200_realtor',
  'financial_advisor',
  'insurance_agent',
  'past_client',
  'user_contacts',
  'title_rep'
));

ALTER TABLE referral_contacts 
DROP CONSTRAINT IF EXISTS referral_contacts_contact_status_check;

ALTER TABLE referral_contacts
ADD CONSTRAINT referral_contacts_contact_status_check
CHECK (contact_status IN (
  'New Referral Partner',
  'Hot - Referred Now or last 3 months',
  'Nurt - Referred 3 to 6 months',
  'Qual - No reach in 6+ months'
));

-- Set default values for new rows
ALTER TABLE referral_contacts
ALTER COLUMN contact_type SET DEFAULT 'user_contacts',
ALTER COLUMN contact_status SET DEFAULT 'New Referral Partner';

-- Create index for address field
CREATE INDEX IF NOT EXISTS idx_referral_contacts_address 
ON referral_contacts(address);