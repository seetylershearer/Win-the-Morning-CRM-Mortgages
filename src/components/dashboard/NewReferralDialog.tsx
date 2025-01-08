import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { createReferralContact } from '../../services/referralService';

interface NewReferralDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const REFERRAL_TYPE_OPTIONS = [
  { value: 'realtor', label: 'Realtor', color: 'bg-green-100' },
  { value: 'financial_advisor', label: 'Financial Advisor', color: 'bg-blue-100' },
  { value: 'insurance_agent', label: 'Insurance Agent', color: 'bg-yellow-100' },
  { value: 'past_client', label: 'Past Client', color: 'bg-purple-100' }
];

const REFERRING_ACTIVITY_OPTIONS = [
  { value: 'New Lead', label: 'New Lead', color: 'bg-gray-100' },
  { value: 'Qual - No Reach', label: 'Qual - No Reach', color: 'bg-yellow-100' },
  { value: 'Hot - Now to 3 Months', label: 'Hot - Now to 3 Months', color: 'bg-red-100' },
  { value: 'Nurt - 3 to 6 Months', label: 'Nurt - 3 to 6 Months', color: 'bg-green-100' },
  { value: 'Watch - 6+ Months', label: 'Watch - 6+ Months', color: 'bg-blue-100' },
  { value: 'Pend - in contract', label: 'Pend - in contract', color: 'bg-purple-100' },
  { value: 'Close - Funded', label: 'Close - Funded', color: 'bg-green-200' }
];

export function NewReferralDialog({ isOpen, onClose }: NewReferralDialogProps) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    contact_type: 'realtor',
    referring_activity: 'New Lead'
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await createReferralContact(formData);
      onClose();
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        contact_type: 'realtor',
        referring_activity: 'New Lead'
      });
    } catch (error) {
      console.error('Error creating referral contact:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md bg-white rounded-lg shadow-xl">
          <div className="flex items-center justify-between p-6 border-b">
            <Dialog.Title className="text-xl font-semibold">
              New Referral Partner
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                required
                value={formData.first_name}
                onChange={e => setFormData(prev => ({ ...prev, first_name: e.target.value }))}
              />
              <Input
                label="Last Name"
                required
                value={formData.last_name}
                onChange={e => setFormData(prev => ({ ...prev, last_name: e.target.value }))}
              />
            </div>

            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />

            <Input
              label="Phone"
              type="tel"
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            />

            <Input
              label="Company"
              value={formData.company}
              onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
            />

            <Select
              label="Contact Type"
              value={formData.contact_type}
              onChange={e => setFormData(prev => ({ ...prev, contact_type: e.target.value }))}
              options={REFERRAL_TYPE_OPTIONS}
            />

            <Select
              label="Referring Activity"
              value={formData.referring_activity}
              onChange={e => setFormData(prev => ({ ...prev, referring_activity: e.target.value }))}
              options={REFERRING_ACTIVITY_OPTIONS}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button type="submit" loading={submitting}>
                Create Partner
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}