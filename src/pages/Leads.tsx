import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { LeadsHeader } from '../components/leads/LeadsHeader';
import { LeadStatusSection } from '../components/leads/LeadStatusSection';
import { NewLeadDialog } from '../components/leads/NewLeadDialog';
import { LEAD_STATUS_COLORS, type LeadStatus } from '../utils/leadStatusColors';
import type { Lead } from '../types';

export function Leads() {
  const [leadsByStatus, setLeadsByStatus] = useState<Record<LeadStatus, Lead[]>>({
    'New Lead': [],
    'Qual - No Reach': [],
    'Hot - Now to 3 Months': [],
    'Nurt - 3 to 6 Months': [],
    'Watch - 6+ Months': [],
    'Pend - in contract': [],
    'Close - Funded': [],
    'Arch - Not Interested': []
  });
  const [loading, setLoading] = useState(true);
  const [isNewLeadDialogOpen, setIsNewLeadDialogOpen] = useState(false);

  const fetchLeads = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id) {
        throw new Error('No authenticated user');
      }

      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Group leads by status
      const grouped = (data || []).reduce((acc, lead) => {
        const status = lead.status as LeadStatus;
        if (!acc[status]) acc[status] = [];
        acc[status].push(lead);
        return acc;
      }, {} as Record<LeadStatus, Lead[]>);

      // Ensure all statuses exist in the grouped data
      setLeadsByStatus(prev => ({
        ...prev,
        ...grouped
      }));
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleNewLeadSubmit = async (lead: Partial<Lead>) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id) {
        throw new Error('No authenticated user');
      }

      // Create lead
      const { error } = await supabase
        .from('leads')
        .insert([{
          ...lead,
          user_id: session.user.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }]);

      if (error) throw error;

      // Refresh leads
      await fetchLeads();
      setIsNewLeadDialogOpen(false);
    } catch (error) {
      console.error('Error creating lead:', error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <LeadsHeader onNewLead={() => setIsNewLeadDialogOpen(true)} />
      
      <div className="space-y-6">
        {Object.entries(LEAD_STATUS_COLORS).map(([status, bgColor]) => (
          <LeadStatusSection
            key={status}
            title={status}
            leads={leadsByStatus[status as LeadStatus] || []}
            bgColor={bgColor}
          />
        ))}
      </div>

      <NewLeadDialog
        isOpen={isNewLeadDialogOpen}
        onClose={() => setIsNewLeadDialogOpen(false)}
        onSubmit={handleNewLeadSubmit}
      />
    </div>
  );
}