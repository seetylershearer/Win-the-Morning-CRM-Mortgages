import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PipelineProgress } from './lead-sections/PipelineProgress';
import { LeadHeader } from './lead-sections/LeadHeader';
import { LeadInformation } from './lead-sections/LeadInformation';
import { ActivityTracker } from './lead-sections/ActivityTracker';
import { ActivityHistory } from './lead-sections/ActivityHistory';
import { fetchLeadDetails, fetchActivityLogs } from '../../services/leadService';
import type { Lead, ActivityLog } from '../../types';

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
      <PipelineProgress currentStage={lead.status} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Left Section */}
          <div className="w-2/3 space-y-6">
            <LeadHeader lead={lead} />
            <LeadInformation lead={lead} />
          </div>
          
          {/* Right Section */}
          <div className="w-1/3 space-y-6">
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