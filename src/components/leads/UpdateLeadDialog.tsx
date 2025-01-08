import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { updateLead } from '../../services/leadService';
import type { Lead } from '../../types';

interface UpdateLeadDialogProps {
  lead: Lead;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function UpdateLeadDialog({ lead, isOpen, onClose, onUpdate }: UpdateLeadDialogProps) {
  const [formData, setFormData] = useState<Partial<Lead>>({
    first_name: lead.first_name,
    last_name: lead.last_name,
    email: lead.email || '',
    phone: lead.phone || '',
    co_first_name: lead.co_first_name || '',
    co_last_name: lead.co_last_name || '',
    co_email: lead.co_email || '',
    co_phone: lead.co_phone || '',
    purchase_price: lead.purchase_price,
    loan_amount: lead.loan_amount,
    current_mortgage: lead.current_mortgage,
    desired_payment: lead.desired_payment,
    interest_rate: lead.interest_rate,
    loan_type: lead.loan_type,
    income: lead.income,
    income_notes: lead.income_notes || '',
    down_payment: lead.down_payment,
    assets_notes: lead.assets_notes || '',
    credit_score: lead.credit_score,
    credit_notes: lead.credit_notes || '',
    buyers_agent: lead.buyers_agent || '',
    sellers_agent: lead.sellers_agent || '',
    insurance_agent: lead.insurance_agent || '',
    title_company: lead.title_company || ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await updateLead(lead.id, formData);
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error updating lead:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof Lead) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    let value: any = e.target.value;
    
    // Convert numeric fields
    if (['purchase_price', 'loan_amount', 'current_mortgage', 'desired_payment', 'income', 'down_payment'].includes(field)) {
      value = value ? parseFloat(value) : null;
    } else if (field === 'credit_score') {
      value = value ? parseInt(value) : null;
    } else if (field === 'interest_rate') {
      value = value ? parseFloat(value) : null;
    }

    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-4xl bg-white rounded-lg shadow-xl">
          <div className="flex items-center justify-between p-6 border-b">
            <Dialog.Title className="text-xl font-semibold">
              Update Lead Information
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            <div className="space-y-6">
              {/* Primary Contact */}
              <div className="grid grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  required
                  value={formData.first_name}
                  onChange={handleChange('first_name')}
                />
                <Input
                  label="Last Name"
                  required
                  value={formData.last_name}
                  onChange={handleChange('last_name')}
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                />
              </div>

              {/* Co-Borrower */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t">
                <Input
                  label="Co-Borrower First Name"
                  value={formData.co_first_name}
                  onChange={handleChange('co_first_name')}
                />
                <Input
                  label="Co-Borrower Last Name"
                  value={formData.co_last_name}
                  onChange={handleChange('co_last_name')}
                />
                <Input
                  label="Co-Borrower Phone"
                  type="tel"
                  value={formData.co_phone}
                  onChange={handleChange('co_phone')}
                />
                <Input
                  label="Co-Borrower Email"
                  type="email"
                  value={formData.co_email}
                  onChange={handleChange('co_email')}
                />
              </div>

              {/* Financial Information */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t">
                <Input
                  label="Purchase Price"
                  type="number"
                  value={formData.purchase_price || ''}
                  onChange={handleChange('purchase_price')}
                  prefix="$"
                />
                <Input
                  label="Loan Amount"
                  type="number"
                  value={formData.loan_amount || ''}
                  onChange={handleChange('loan_amount')}
                  prefix="$"
                />
                <Input
                  label="Current Mortgage"
                  type="number"
                  value={formData.current_mortgage || ''}
                  onChange={handleChange('current_mortgage')}
                  prefix="$"
                />
                <Input
                  label="Desired Payment"
                  type="number"
                  value={formData.desired_payment || ''}
                  onChange={handleChange('desired_payment')}
                  prefix="$"
                />
                <Input
                  label="Interest Rate"
                  type="number"
                  step="0.125"
                  value={formData.interest_rate || ''}
                  onChange={handleChange('interest_rate')}
                  suffix="%"
                />
                <Input
                  label="Down Payment"
                  type="number"
                  value={formData.down_payment || ''}
                  onChange={handleChange('down_payment')}
                  prefix="$"
                />
              </div>

              {/* Income and Credit */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t">
                <div>
                  <Input
                    label="Income"
                    type="number"
                    value={formData.income || ''}
                    onChange={handleChange('income')}
                    prefix="$"
                  />
                  <textarea
                    className="mt-2 w-full p-2 border rounded-md"
                    placeholder="Income Notes..."
                    value={formData.income_notes}
                    onChange={handleChange('income_notes')}
                    rows={3}
                  />
                </div>
                <div>
                  <Input
                    label="Credit Score"
                    type="number"
                    value={formData.credit_score || ''}
                    onChange={handleChange('credit_score')}
                  />
                  <textarea
                    className="mt-2 w-full p-2 border rounded-md"
                    placeholder="Credit Notes..."
                    value={formData.credit_notes}
                    onChange={handleChange('credit_notes')}
                    rows={3}
                  />
                </div>
              </div>

              {/* Agents */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t">
                <Input
                  label="Buyer's Agent"
                  value={formData.buyers_agent}
                  onChange={handleChange('buyers_agent')}
                />
                <Input
                  label="Seller's Agent"
                  value={formData.sellers_agent}
                  onChange={handleChange('sellers_agent')}
                />
                <Input
                  label="Insurance Agent"
                  value={formData.insurance_agent}
                  onChange={handleChange('insurance_agent')}
                />
                <Input
                  label="Title Company"
                  value={formData.title_company}
                  onChange={handleChange('title_company')}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t mt-6">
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
                Update Lead
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}