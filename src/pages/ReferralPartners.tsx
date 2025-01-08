import { useEffect, useState } from 'react';
import { ReferralPartnersHeader } from '../components/referral-partners/ReferralPartnersHeader';
import { ReferralPartnerSection } from '../components/referral-partners/ReferralPartnerSection';
import { fetchReferralContacts } from '../services/referralService';
import { CONTACT_TYPES } from '../utils/referralPartnerTypes';
import type { ReferralPartner } from '../types';

export function ReferralPartners() {
  const [partners, setPartners] = useState<Record<string, ReferralPartner[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      try {
        const data = await fetchReferralContacts();
        
        // Group partners by contact type
        const grouped = data.reduce((acc, partner) => {
          const type = partner.contact_type;
          if (!acc[type]) acc[type] = [];
          acc[type].push(partner);
          return acc;
        }, {} as Record<string, ReferralPartner[]>);

        setPartners(grouped);
      } catch (error) {
        console.error('Error loading referral partners:', error);
      } finally {
        setLoading(false);
      }
    }

    loadPartners();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <ReferralPartnersHeader />
      
      <div className="space-y-6">
        {Object.entries(CONTACT_TYPES).map(([type, { title, color }]) => (
          <ReferralPartnerSection
            key={type}
            title={title}
            partners={partners[type] || []}
            bgColor={color}
          />
        ))}
      </div>
    </div>
  );
}