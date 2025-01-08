/*
  # Initial CRM Schema Setup

  1. New Tables
    - All tables include user_id for RLS
    - referral_contacts: Store referral partner information
    - leads: Main leads tracking with referral partner connection
    - pipeline_stages: Track loan pipeline status
    - habit_tracker: Track daily activities and goals
    - weekly_planner: Manage weekly tasks and goals
    
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create referral_contacts table first since it's referenced by leads
CREATE TABLE IF NOT EXISTS referral_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  name text NOT NULL,
  contact_type text NOT NULL,
  company text,
  contact_status text,
  phone text,
  email text,
  last_reached date,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create leads table with referral_contacts foreign key
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text,
  phone text,
  status text NOT NULL,
  lead_source text,
  pipeline_status text,
  purchase_price numeric,
  loan_amount numeric,
  interest_rate numeric,
  loan_type text,
  property_address text,
  income numeric,
  assets numeric,
  credit_score integer,
  estimated_close_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  referral_partner_id uuid REFERENCES referral_contacts(id)
);

-- Create pipeline_stages table
CREATE TABLE IF NOT EXISTS pipeline_stages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  lead_id uuid REFERENCES leads(id),
  stage text NOT NULL,
  loan_number text,
  close_date date,
  lock_exp_date date,
  appraisal_ordered boolean DEFAULT false,
  hoi_requested boolean DEFAULT false,
  appraisal_due_date date,
  underwriting_review_date date,
  title_report_received boolean DEFAULT false,
  cd_sent boolean DEFAULT false,
  cd_signed boolean DEFAULT false,
  voe_completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create habit_tracker table
CREATE TABLE IF NOT EXISTS habit_tracker (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  date date NOT NULL,
  talks_completed integer DEFAULT 0,
  weekly_goal integer DEFAULT 50,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create weekly_planner table
CREATE TABLE IF NOT EXISTS weekly_planner (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  week_start date NOT NULL,
  tasks jsonb,
  goals jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE referral_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE pipeline_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_tracker ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_planner ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their referral contacts"
  ON referral_contacts
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own leads"
  ON leads
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their pipeline stages"
  ON pipeline_stages
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their habit tracker"
  ON habit_tracker
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their weekly planner"
  ON weekly_planner
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);