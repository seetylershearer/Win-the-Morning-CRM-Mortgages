import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ReferralPartnerHeader } from '../components/referral-partners/partner-sections/ReferralPartnerHeader';
import { ReferralPartnerInformation } from '../components/referral-partners/partner-sections/ReferralPartnerInformation';
import { ActivityTracker } from '../components/referral-partners/partner-sections/ActivityTracker';
import { ActivityHistory } from '../components/referral-partners/partner-sections/ActivityHistory';
import { fetchReferralPartnerDetails, fetchPartnerActivities } from '../services/referralService';
import type { ReferralPartner, ActivityLog } from '../types';

export function ReferralPartnerPage() {
  const { id } = useParams<{ id: string }>();
  const [partner, setPartner] = useState<ReferralPartner | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!id) return;
    
    try {
      const [partnerData, activityData] = await Promise.all([
        fetchReferralPartnerDetails(id),
        fetchPartnerActivities(id)
      ]);
      setPartner(partnerData);
      setActivities(activityData);
    } catch (err) {
      console.error('Error fetching partner data:', err);
      setError('Failed to load partner data');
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

  if (error || !partner) {
    return (
      <div className="p-6 text-red-600">
        {error || 'Partner not found'}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Partner Details */}
          <div className="col-span-4 space-y-6">
            <ReferralPartnerHeader partner={partner} onUpdate={fetchData} />
            <ReferralPartnerInformation partner={partner} onUpdate={fetchData} />
          </div>
          
          {/* Right Column - Activities */}
          <div className="col-span-8 space-y-6">
            <ActivityTracker 
              partnerId={partner.id} 
              onActivityAdded={fetchData}
            />
            <ActivityHistory activities={activities} />
          </div>
        </div>
      </div>
    </div>
  );
}