import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { supabase } from '../../lib/supabase';
import type { NewReferralPartner } from '../../types';

interface NewReferralPartnerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (partner: NewReferralPartner) => void;
}

const REFERRAL_TYPE_OPTIONS = [
  { value: 'Realtor', label: 'Realtor', color: 'bg-green-100' },
  { value: 'Financial Advisor', label: 'Financial Advisor', color: 'bg-blue-100' },
  { value: 'Insurance Agent', label: 'Insurance Agent', color: 'bg-yellow-100' },
  { value: 'Past Client', label: 'Past Client', color: 'bg-purple-100' },
  { value: 'Other', label: 'Other', color: 'bg-gray-100' }
];

const INITIAL_PARTNER: NewReferralPartner = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  company: '',
  referral_type: 'Realtor',
  referring_activity: ''
};

export function NewReferralPartnerDialog({ isOpen, onClose, onSubmit }: NewReferralPartnerDialogProps) {
  const [partner, setPartner] = useState<NewReferralPartner>(INITIAL_PARTNER);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id) {
        throw new Error('No authenticated user');
      }

      const { data, error } = await supabase
        .from('referral_partners')
        .insert([{
          ...partner,
          user_id: session.user.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        onSubmit(data);
        setPartner(INITIAL_PARTNER);
        onClose();
      }
    } catch (error) {
      console.error('Error creating referral partner:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof NewReferralPartner) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setPartner(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-lg w-full bg-white rounded-lg shadow-xl">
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

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Input
                label="First Name"
                required
                value={partner.first_name}
                onChange={handleChange('first_name')}
              />
              <Input
                label="Last Name"
                required
                value={partner.last_name}
                onChange={handleChange('last_name')}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Input
                label="Phone"
                type="tel"
                value={partner.phone}
                onChange={handleChange('phone')}
              />
              <Input
                label="Email"
                type="email"
                value={partner.email}
                onChange={handleChange('email')}
              />
            </div>

            <Input
              label="Company"
              value={partner.company}
              onChange={handleChange('company')}
            />

            <div className="grid grid-cols-2 gap-6">
              <Select
                label="Referral Type"
                required
                value={partner.referral_type}
                onChange={handleChange('referral_type')}
                options={REFERRAL_TYPE_OPTIONS}
              />
              <Input
                label="Referring Activity"
                value={partner.referring_activity}
                onChange={handleChange('referring_activity')}
                placeholder="e.g., Monthly referrals"
              />
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={isSubmitting}
              >
                Create Partner
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}