-- Create default automations for New Lead status
INSERT INTO automations (
  status_trigger,
  task_type,
  time_offset,
  template,
  active
) VALUES 
-- New Lead automations
('New Lead', 'call', '1 hour', 'Schedule initial consultation call with {first_name} {last_name}', true),
('New Lead', 'text', '1 hour', 'Hi {first_name}, this is Tyler with Fulcrum Home Loans. Looking forward to helping you with your mortgage needs! When would be a good time to chat?', true),
('New Lead', 'email', '1 hour', 'Welcome email to {first_name} {last_name} introducing our services and next steps', true),

-- Qual - No Reach automations
('Qual - No Reach', 'call', '1 day', 'Follow up call with {first_name} {last_name} - Day 1', true),
('Qual - No Reach', 'text', '1 day', 'Hi {first_name}, Tyler from Fulcrum Home Loans here. Just tried reaching out. Would love to discuss your mortgage needs. What time works best for you?', true),
('Qual - No Reach', 'email', '1 day', 'Follow up email to {first_name} {last_name} with our value proposition', true),

-- Hot Lead automations
('Hot - Now to 3 Months', 'text', '7 days', 'Weekly rate update for {first_name} {last_name}', true),
('Hot - Now to 3 Months', 'email', '7 days', 'Weekly market update and newsletter invitation for {first_name} {last_name}', true),

-- Pipeline stage automations
('In Contract', 'email', '1 hour', 'Congratulations on getting under contract! Here are the next steps for your mortgage process...', true),
('In Initial Underwriting', 'text', '7 days', 'Weekly status update for {first_name} {last_name} - Initial Underwriting', true),
('Clear to Close', 'email', '1 hour', 'Congratulations! Your loan is Clear to Close. Here are the next steps...', true),
('Funded', 'email', '1 hour', 'Congratulations on your new home! Here is some important information about your first payment...', true);

-- Create function to handle automation scheduling
CREATE OR REPLACE FUNCTION schedule_automation_tasks()
RETURNS TRIGGER AS $$
BEGIN
  -- Schedule tasks based on status change
  IF (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO tasks (
      lead_id,
      automation_id,
      type,
      scheduled_at,
      content
    )
    SELECT 
      NEW.id,
      a.id,
      a.task_type,
      NOW() + a.time_offset::interval,
      a.template
    FROM automations a
    WHERE a.status_trigger = NEW.status
    AND a.active = true;
  END IF;

  -- Schedule tasks based on pipeline stage change
  IF (TG_OP = 'UPDATE' AND OLD.pipeline_status IS DISTINCT FROM NEW.pipeline_status) THEN
    INSERT INTO tasks (
      lead_id,
      automation_id,
      type,
      scheduled_at,
      content
    )
    SELECT 
      NEW.id,
      a.id,
      a.task_type,
      NOW() + a.time_offset::interval,
      a.template
    FROM automations a
    WHERE a.pipeline_trigger = NEW.pipeline_status
    AND a.active = true;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automation scheduling
DROP TRIGGER IF EXISTS automation_scheduling_trigger ON leads;
CREATE TRIGGER automation_scheduling_trigger
  AFTER UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION schedule_automation_tasks();