import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { updateReferralPartner } from '../../services/referralService';
import { CONTACT_TYPES, CONTACT_STATUS_OPTIONS } from '../../utils/referralPartnerTypes';
import type { ReferralPartner } from '../../types';

interface UpdateReferralPartnerDialogProps {
  partner: ReferralPartner;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function UpdateReferralPartnerDialog({ 
  partner, 
  isOpen, 
  onClose, 
  onUpdate 
}: UpdateReferralPartnerDialogProps) {
  const [formData, setFormData] = useState({
    first_name: partner.first_name,
    last_name: partner.last_name,
    email: partner.email || '',
    phone: partner.phone || '',
    address: partner.address || '',
    company: partner.company || '',
    contact_type: partner.contact_type,
    contact_status: partner.contact_status,
    notes: partner.notes || ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await updateReferralPartner(partner.id, formData);
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error updating partner:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-lg bg-white rounded-lg shadow-xl">
          <div className="flex items-center justify-between p-6 border-b">
            <Dialog.Title className="text-xl font-semibold">
              Update Partner Information
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-6">
              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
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

                <Input
                  label="Email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />

                <Input
                  label="Phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              {/* Business Information */}
              <div className="space-y-4 pt-6 border-t">
                <h3 className="text-lg font-medium text-gray-900">Business Information</h3>
                <Input
                  label="Company"
                  value={formData.company}
                  onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
                />

                <Input
                  label="Address"
                  value={formData.address}
                  onChange={e => setFormData(prev => ({ ...prev, address: e.target.value }))}
                />
              </div>

              {/* Classification */}
              <div className="space-y-4 pt-6 border-t">
                <h3 className="text-lg font-medium text-gray-900">Classification</h3>
                <Select
                  label="Contact Type"
                  required
                  value={formData.contact_type}
                  onChange={e => setFormData(prev => ({ ...prev, contact_type: e.target.value }))}
                  options={Object.entries(CONTACT_TYPES).map(([value, { title }]) => ({
                    value,
                    label: title
                  }))}
                />

                <Select
                  label="Contact Status"
                  required
                  value={formData.contact_status}
                  onChange={e => setFormData(prev => ({ ...prev, contact_status: e.target.value }))}
                  options={CONTACT_STATUS_OPTIONS}
                />
              </div>

              {/* Notes */}
              <div className="space-y-4 pt-6 border-t">
                <h3 className="text-lg font-medium text-gray-900">Additional Information</h3>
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
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8 pt-6 border-t">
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
                Save Changes
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}