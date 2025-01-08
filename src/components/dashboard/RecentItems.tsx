import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export function RecentItems() {
  const [recentLeads, setRecentLeads] = useState([]);
  const [recentPreapprovals, setRecentPreapprovals] = useState([]);
  const [upcomingClosings, setUpcomingClosings] = useState([]);

  useEffect(() => {
    async function fetchRecentItems() {
      try {
        const [
          { data: leads },
          { data: preapprovals },
          { data: closings }
        ] = await Promise.all([
          supabase
            .from('leads')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(10),
          supabase
            .from('leads')
            .select('*')
            .eq('status', 'Pre-approval')
            .order('created_at', { ascending: false })
            .limit(10),
          supabase
            .from('leads')
            .select('*')
            .eq('status', 'Pipeline')
            .gte('estimated_close_date', new Date().toISOString())
            .lte('estimated_close_date', new Date(Date.now() + 5184000000).toISOString())
            .order('estimated_close_date', { ascending: true })
            .limit(10)
        ]);

        setRecentLeads(leads || []);
        setRecentPreapprovals(preapprovals || []);
        setUpcomingClosings(closings || []);
      } catch (error) {
        console.error('Error fetching recent items:', error);
      }
    }

    fetchRecentItems();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1">Recent Leads</h2>
        <p className="text-sm text-warmGray mb-4">Did you contact these leads?</p>
        <div className="divide-y">
          {recentLeads.map((lead) => (
            <div key={lead.id} className="py-3">
              <h3 className="font-medium">
                {lead.first_name} {lead.last_name}
              </h3>
              <p className="text-sm text-warmGray">{lead.phone}</p>
              <p className="text-sm text-warmGray">{lead.email}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1">Recent Pre-approvals</h2>
        <p className="text-sm text-warmGray mb-4">Who do I need to talk to today?</p>
        <div className="divide-y">
          {recentPreapprovals.map((lead) => (
            <div key={lead.id} className="py-3">
              <h3 className="font-medium">
                {lead.first_name} {lead.last_name}
              </h3>
              <p className="text-sm text-warmGray">{lead.phone}</p>
              <p className="text-sm text-warmGray">{lead.email}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1">Upcoming Closings</h2>
        <p className="text-sm text-warmGray mb-4">What can you do make things smoother?</p>
        <div className="divide-y">
          {upcomingClosings.map((lead) => (
            <div key={lead.id} className="py-3">
              <h3 className="font-medium">
                {lead.first_name} {lead.last_name}
              </h3>
              <p className="text-sm text-warmGray">
                Closing: {new Date(lead.estimated_close_date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}