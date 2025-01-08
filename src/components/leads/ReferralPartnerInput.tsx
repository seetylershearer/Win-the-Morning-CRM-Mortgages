import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { createReferralContact } from '../../services/referralService';

interface ReferralPartnerInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CONTACT_TYPE_OPTIONS = [
  { value: 'realtor', label: 'Realtor', color: 'bg-green-100' },
  { value: 'financial_advisor', label: 'Financial Advisor', color: 'bg-blue-100' },
  { value: 'insurance_agent', label: 'Insurance Agent', color: 'bg-yellow-100' },
  { value: 'past_client', label: 'Past Client', color: 'bg-purple-100' }
];

export function ReferralPartnerInput({ value, onChange }: ReferralPartnerInputProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    contact_type: CONTACT_TYPE_OPTIONS[0].value
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createReferralContact(formData);
      setIsDialogOpen(false);
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        contact_type: CONTACT_TYPE_OPTIONS[0].value
      });
    } catch (error) {
      console.error('Error creating contact:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Input
            label="Referral Partner"
            value={value}
            onChange={onChange}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New
        </Button>
      </div>

      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Add New Referral Partner</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={loading}>
                  Create Partner
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}