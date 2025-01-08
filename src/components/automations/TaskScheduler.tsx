import { useEffect, useRef } from 'react';
import { startTaskScheduler } from '../../services/taskSchedulerService';
import { useAuth } from '../../hooks/useAuth';

export function TaskScheduler() {
  const { session } = useAuth();
  const schedulerRef = useRef<() => void>();

  useEffect(() => {
    if (session) {
      // Start task scheduler with 5-minute interval
      schedulerRef.current = startTaskScheduler(5);
    }

    return () => {
      if (schedulerRef.current) {
        schedulerRef.current();
      }
    };
  }, [session]);

  // This component doesn't render anything
  return null;
}