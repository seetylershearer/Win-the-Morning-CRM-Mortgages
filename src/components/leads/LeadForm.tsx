import { useState } from 'react';
import { Button } from '../ui/Button';
import { ContactInformation } from './form-sections/ContactInformation';
import { LeadDetails } from './form-sections/LeadDetails';
import { FinancialInformation } from './form-sections/FinancialInformation';
import type { NewLead } from '../../types';

interface LeadFormProps {
  onSubmit: (lead: NewLead) => Promise<void>;
  isSubmitting: boolean;
}

const INITIAL_LEAD: NewLead = {
  first_name: '',
  last_name: '',
  co_first_name: '',
  co_last_name: '',
  phone: '',
  co_phone: '',
  email: '',
  co_email: '',
  status: 'New Lead',
  lead_source: 'Word of Mouth',
  pipeline_status: 'New Lead',
  purchase_price: '350000',
  loan_amount: '',
  current_mortgage: '2500',
  desired_payment: '',
  interest_rate: '',
  loan_type: 'Conventional',
  income: '',
  income_notes: '',
  down_payment: '',
  assets_notes: '',
  credit_score: '',
  credit_notes: '',
  estimated_close_date: '',
  referral_partner_id: '',
  buyers_agent: '',
  sellers_agent: '',
  insurance_agent: '',
  title_company: ''
};

export function LeadForm({ onSubmit, isSubmitting }: LeadFormProps) {
  const [lead, setLead] = useState<NewLead>(INITIAL_LEAD);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(lead);
  };

  const handleChange = (field: keyof NewLead) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setLead(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="h-full max-h-[calc(100vh-200px)] overflow-y-auto">
      <div className="space-y-6 p-6">
        <div className="space-y-6">
          <ContactInformation lead={lead} onChange={handleChange} />
          <LeadDetails lead={lead} onChange={handleChange} />
          <FinancialInformation lead={lead} onChange={handleChange} />
        </div>
        
        <div className="flex justify-end space-x-4 pt-4 border-t">
          <Button type="submit" loading={isSubmitting}>
            Create Lead
          </Button>
        </div>
      </div>
    </form>
  );
}