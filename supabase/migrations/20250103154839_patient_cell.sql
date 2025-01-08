/*
  # Update habit tracker and weekly planner tables

  1. Changes
    - Add week_start column to habit_tracker table
    - Add week_start column to weekly_planner table
    - Add data column for storing JSON data
    - Add indexes for efficient querying
  
  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users
*/

-- Fix habit_tracker table
ALTER TABLE habit_tracker 
DROP COLUMN IF EXISTS date;

ALTER TABLE habit_tracker
ADD COLUMN IF NOT EXISTS week_start date NOT NULL,
ADD COLUMN IF NOT EXISTS data jsonb DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_habit_tracker_user_week 
ON habit_tracker(user_id, week_start);

-- Fix weekly_planner table
ALTER TABLE weekly_planner
ADD COLUMN IF NOT EXISTS data jsonb DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_weekly_planner_user_week 
ON weekly_planner(user_id, week_start);

-- Update RLS policies
ALTER TABLE habit_tracker ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_planner ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can manage their habit tracker" ON habit_tracker;
DROP POLICY IF EXISTS "Users can manage their weekly planner" ON weekly_planner;

-- Create new policies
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