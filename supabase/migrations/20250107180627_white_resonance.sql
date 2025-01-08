-- Create function to handle lead changes
CREATE OR REPLACE FUNCTION handle_lead_changes()
RETURNS TRIGGER AS $$
BEGIN
  -- If status changed
  IF (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO automation_logs (
      user_id,
      lead_id,
      type,
      status,
      created_at
    ) VALUES (
      NEW.user_id,
      NEW.id,
      'status_change',
      'triggered',
      now()
    );
  END IF;

  -- If pipeline stage changed
  IF (TG_OP = 'UPDATE' AND OLD.pipeline_status IS DISTINCT FROM NEW.pipeline_status) THEN
    INSERT INTO automation_logs (
      user_id,
      lead_id,
      type,
      status,
      created_at
    ) VALUES (
      NEW.user_id,
      NEW.id,
      'pipeline_change',
      'triggered',
      now()
    );
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for lead changes
DROP TRIGGER IF EXISTS lead_changes_trigger ON leads;
CREATE TRIGGER lead_changes_trigger
  AFTER UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION handle_lead_changes();

-- Create function to enforce daily limits
CREATE OR REPLACE FUNCTION enforce_daily_limits()
RETURNS TRIGGER AS $$
DECLARE
  daily_count INTEGER;
  max_limit INTEGER;
BEGIN
  -- Get count of completed tasks for the day
  SELECT COUNT(*)
  INTO daily_count
  FROM tasks
  WHERE type = NEW.type
    AND status = 'completed'
    AND DATE(completed_at) = CURRENT_DATE;

  -- Set limit based on task type
  CASE NEW.type
    WHEN 'call' THEN max_limit := 30;
    WHEN 'text' THEN max_limit := 50;
    WHEN 'email' THEN max_limit := 100;
    ELSE max_limit := NULL;
  END CASE;

  -- Check if limit would be exceeded
  IF max_limit IS NOT NULL AND daily_count >= max_limit THEN
    RAISE EXCEPTION 'Daily limit reached for %', NEW.type;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for daily limits
DROP TRIGGER IF EXISTS enforce_daily_limits_trigger ON tasks;
CREATE TRIGGER enforce_daily_limits_trigger
  BEFORE INSERT OR UPDATE ON tasks
  FOR EACH ROW
  WHEN (NEW.status = 'pending')
  EXECUTE FUNCTION enforce_daily_limits();