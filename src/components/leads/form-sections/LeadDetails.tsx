import { Select } from '../../../components/ui/Select';
import { ReferralPartnerInput } from '../ReferralPartnerInput';
import type { NewLead } from '../../../types';

interface LeadDetailsProps {
  lead: NewLead;
  onChange: (field: keyof NewLead) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const LEAD_STATUS_OPTIONS = [
  { value: 'New Lead', label: 'New Lead', color: 'bg-gray-100' },
  { value: 'Qual - No Reach', label: 'Qual - No Reach', color: 'bg-yellow-100' },
  { value: 'Hot - Now to 3 Months', label: 'Hot - Now to 3 Months', color: 'bg-red-100' },
  { value: 'Nurt - 3 to 6 Months', label: 'Nurt - 3 to 6 Months', color: 'bg-green-100' },
  { value: 'Watch - 6+ Months', label: 'Watch - 6+ Months', color: 'bg-blue-100' },
  { value: 'Pend - in contract', label: 'Pend - in contract', color: 'bg-purple-100' },
  { value: 'Close - Funded', label: 'Close - Funded', color: 'bg-green-200' }
];

const LEAD_SOURCE_OPTIONS = [
  { value: 'Word of Mouth', label: 'Word of Mouth', color: 'bg-blue-100' },
  { value: 'Realtor', label: 'Realtor', color: 'bg-green-100' },
  { value: 'Financial Advisor', label: 'Financial Advisor', color: 'bg-blue-100' },
  { value: 'Insurance Agent', label: 'Insurance Agent', color: 'bg-yellow-100' },
  { value: 'Past Client', label: 'Past Client', color: 'bg-purple-100' },
  { value: 'Online Lead', label: 'Online Lead', color: 'bg-orange-200' },
  { value: 'Social Media', label: 'Social Media', color: 'bg-blue-200' }
];

const PIPELINE_STATUS_OPTIONS = [
  { value: 'New Lead', label: 'New Lead', color: 'bg-gray-100' },
  { value: 'Application', label: 'Application', color: 'bg-yellow-100' },
  { value: 'Pre-Approval', label: 'Pre-Approval', color: 'bg-green-100' },
  { value: 'In Contract', label: 'In Contract', color: 'bg-blue-100' },
  { value: 'In Orders', label: 'In Orders', color: 'bg-purple-100' },
  { value: 'In Processing', label: 'In Processing', color: 'bg-orange-100' },
  { value: 'Final Underwriting', label: 'Final Underwriting', color: 'bg-red-100' },
  { value: "Doc's to Title", label: "Doc's to Title", color: 'bg-blue-200' },
  { value: 'Funded', label: 'Funded', color: 'bg-green-200' }
];

export function LeadDetails({ lead, onChange }: LeadDetailsProps) {
  const handleSelectChange = (field: keyof NewLead) => (value: string) => {
    const event = {
      target: { value }
    } as React.ChangeEvent<HTMLSelectElement>;
    onChange(field)(event);
  };

  return (
    <section className="bg-gray-50 p-6 rounded-lg shadow-sm w-full">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Lead Details</h3>
      <div className="grid grid-cols-1 gap-6">
        <Select
          label="Lead Status"
          required
          value={lead.status}
          onChange={handleSelectChange('status')}
          options={LEAD_STATUS_OPTIONS}
        />
        <Select
          label="Lead Source"
          required
          value={lead.lead_source}
          onChange={handleSelectChange('lead_source')}
          options={LEAD_SOURCE_OPTIONS}
        />
        <ReferralPartnerInput
          value={lead.referral_partner_id}
          onChange={onChange('referral_partner_id')}
        />
        <Select
          label="Pipeline Status"
          required
          value={lead.pipeline_status}
          onChange={handleSelectChange('pipeline_status')}
          options={PIPELINE_STATUS_OPTIONS}
        />
      </div>
    </section>
  );
}