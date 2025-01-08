import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { supabase } from '../../lib/supabase';
import type { NewReferralContact } from '../../types';

interface NewReferralPartnerDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_TYPE_OPTIONS = [
  { value: 'top_10_realtor', label: 'Top 10 Realtor', color: 'bg-green-100' },
  { value: 'top_50_realtor', label: 'Top 50 Realtor', color: 'bg-blue-100' },
  { value: 'top_200_realtor', label: 'Top 200 Realtor', color: 'bg-purple-100' },
  { value: 'financial_advisor', label: 'Financial Advisor', color: 'bg-orange-100' },
  { value: 'insurance_agent', label: 'Insurance Agent', color: 'bg-yellow-100' },
  { value: 'past_client', label: 'Past Client', color: 'bg-pink-100' },
  { value: 'user_contacts', label: 'User Contacts', color: 'bg-teal-100' }
];

export function NewReferralPartnerDialog({ isOpen, onClose }: NewReferralPartnerDialogProps) {
  const [formData, setFormData] = useState<NewReferralContact>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    contact_type: 'top_10_realtor',
    contact_status: 'New Referral Partner',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Get current user session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id) {
        throw new Error('No authenticated user');
      }

      // Create referral partner
      const { error: createError } = await supabase
        .from('referral_contacts')
        .insert([{
          ...formData,
          user_id: session.user.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }]);

      if (createError) throw createError;

      onClose();
    } catch (err) {
      console.error('Error creating referral partner:', err);
      setError(err instanceof Error ? err.message : 'Failed to create referral partner');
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

          {error && (
            <div className="p-4 bg-red-50 text-red-600 text-sm">
              {error}
            </div>
          )}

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
              onChange={value => setFormData(prev => ({ ...prev, contact_type: value }))}
              options={CONTACT_TYPE_OPTIONS}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full h-32 p-3 border rounded-md resize-none focus:ring-1 focus:ring-brightBlue"
                placeholder="Add notes about this referral partner..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                loading={submitting}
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