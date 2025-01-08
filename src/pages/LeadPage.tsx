import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PipelineProgress } from '../components/leads/lead-sections/PipelineProgress';
import { LeadHeader } from '../components/leads/lead-sections/LeadHeader';
import { LeadInformation } from '../components/leads/lead-sections/LeadInformation';
import { ReferralPartner } from '../components/leads/lead-sections/ReferralPartner';
import { ActivityTracker } from '../components/leads/lead-sections/ActivityTracker';
import { ActivityHistory } from '../components/leads/lead-sections/ActivityHistory';
import { fetchLeadDetails, fetchActivityLogs } from '../services/leadService';
import type { Lead, ActivityLog } from '../types';

export function LeadPage() {
  const { id } = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!id) return;
    
    try {
      const [leadData, activityData] = await Promise.all([
        fetchLeadDetails(id),
        fetchActivityLogs(id)
      ]);
      setLead(leadData);
      setActivities(activityData);
    } catch (err) {
      console.error('Error fetching lead data:', err);
      setError('Failed to load lead data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brightBlue" />
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="p-6 text-red-600">
        {error || 'Lead not found'}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PipelineProgress currentStage={lead.pipeline_status} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Left Section - 40% width */}
          <div className="w-[40%] space-y-6">
            <LeadHeader lead={lead} onUpdate={fetchData} />
            <LeadInformation lead={lead} />
            <ReferralPartner lead={lead} />
          </div>
          
          {/* Right Section - 60% width */}
          <div className="w-[60%] space-y-6">
            <ActivityTracker 
              leadId={lead.id} 
              onActivityAdded={fetchData}
            />
            <ActivityHistory activities={activities} />
          </div>
        </div>
      </div>
    </div>
  );
}