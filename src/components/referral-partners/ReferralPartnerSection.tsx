import { ReferralPartnerTable } from './ReferralPartnerTable';
import type { ReferralPartner } from '../../types';

interface ReferralPartnerSectionProps {
  title: string;
  partners: ReferralPartner[];
  bgColor: string;
}

export function ReferralPartnerSection({ title, partners, bgColor }: ReferralPartnerSectionProps) {
  return (
    <section className={`${bgColor} rounded-lg shadow-sm overflow-hidden`}>
      <div className="px-6 py-4 border-b border-gray-200/20">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">{title}</h2>
          <span className="text-sm font-medium">
            {partners.length} {partners.length === 1 ? 'Partner' : 'Partners'}
          </span>
        </div>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        <ReferralPartnerTable partners={partners} />
      </div>
    </section>
  );
}