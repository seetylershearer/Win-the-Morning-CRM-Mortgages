import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { startOfWeek, format } from 'date-fns';

export interface Metrics {
  talkTos: { current: number; goal: number };
  applications: { current: number; goal: number };
  projectedLoans: { current: number; goal: number };
  projectedVolume: { current: number; goal: number };
}

export function useMetrics() {
  const [metrics, setMetrics] = useState<Metrics>({
    talkTos: { current: 0, goal: 50 },
    applications: { current: 0, goal: 25 },
    projectedLoans: { current: 0, goal: 5 },
    projectedVolume: { current: 0, goal: 2000000 }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const weekStart = format(startOfWeek(new Date()), 'yyyy-MM-dd');
        const firstOfMonth = new Date(new Date().setDate(1)).toISOString();

        // Get current user
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user?.id) {
          throw new Error('No authenticated user');
        }

        // Fetch all metrics in parallel
        const [habitData, applicationData, pipelineData] = await Promise.all([
          supabase
            .from('habit_tracker')
            .select('data')
            .eq('user_id', session.user.id)
            .eq('week_start', weekStart),
          supabase
            .from('leads')
            .select('id')
            .eq('user_id', session.user.id)
            .eq('status', 'Application')
            .gte('created_at', firstOfMonth),
          supabase
            .from('leads')
            .select('loan_amount')
            .eq('user_id', session.user.id)
            .eq('status', 'Pipeline')
            .gte('estimated_close_date', new Date().toISOString())
        ]);

        setMetrics({
          talkTos: { 
            current: habitData.data?.[0]?.data?.totalTalks || 0,
            goal: 50 
          },
          applications: { 
            current: applicationData.data?.length || 0,
            goal: 25 
          },
          projectedLoans: { 
            current: pipelineData.data?.length || 0,
            goal: 5 
          },
          projectedVolume: { 
            current: pipelineData.data?.reduce((sum, lead) => sum + (lead.loan_amount || 0), 0) || 0,
            goal: 2000000 
          }
        });
      } catch (err) {
        console.error('Error fetching metrics:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch metrics');
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();
  }, []);

  return { metrics, loading, error };
}