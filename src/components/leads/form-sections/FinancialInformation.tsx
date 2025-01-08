import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import type { NewLead } from '../../../types';

interface FinancialInformationProps {
  lead: NewLead;
  onChange: (field: keyof NewLead) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const LOAN_TYPE_OPTIONS = [
  { value: 'Conventional', label: 'Conventional', color: 'bg-green-100' },
  { value: 'FHA', label: 'FHA', color: 'bg-blue-100' },
  { value: 'VA', label: 'VA', color: 'bg-red-100' },
  { value: 'New Construction', label: 'New Construction', color: 'bg-yellow-100' },
  { value: 'Land', label: 'Land', color: 'bg-orange-100' },
  { value: 'HELOC', label: 'HELOC', color: 'bg-purple-100' }
];

export function FinancialInformation({ lead, onChange }: FinancialInformationProps) {
  return (
    <div className="space-y-6 w-full">
      {/* Row 1: Property and Income */}
      <div className="grid grid-cols-2 gap-6">
        {/* Property Section */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Property</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input
                label="Purchase Price"
                type="number"
                value={lead.purchase_price}
                onChange={onChange('purchase_price')}
                prefix="$"
              />
              <Input
                label="Current Mortgage/Rent"
                type="number"
                value={lead.current_mortgage}
                onChange={onChange('current_mortgage')}
                prefix="$"
              />
              <Select
                label="Loan Type"
                value={lead.loan_type}
                onChange={onChange('loan_type')}
                options={LOAN_TYPE_OPTIONS}
              />
              <Input
                label="Creation Date"
                type="date"
                value={lead.creation_date}
                onChange={onChange('creation_date')}
                disabled
              />
            </div>
            <div className="space-y-4">
              <Input
                label="Loan Amount"
                type="number"
                value={lead.loan_amount}
                onChange={onChange('loan_amount')}
                prefix="$"
              />
              <Input
                label="Desired Mortgage Payment"
                type="number"
                value={lead.desired_payment}
                onChange={onChange('desired_payment')}
                prefix="$"
              />
              <Input
                label="Est. Interest Rate"
                type="number"
                step="0.125"
                value={lead.interest_rate}
                onChange={onChange('interest_rate')}
                suffix="%"
              />
              <Input
                label="Est. Closing Date"
                type="date"
                value={lead.estimated_close_date}
                onChange={onChange('estimated_close_date')}
              />
            </div>
          </div>
        </section>

        {/* Income Section */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Income</h3>
          <div className="space-y-4">
            <Input
              label="Total Annual Income"
              type="number"
              value={lead.income}
              onChange={onChange('income')}
              prefix="$"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={lead.income_notes}
                onChange={onChange('income_notes')}
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md resize-none"
                placeholder="Add income notes..."
              />
            </div>
          </div>
        </section>
      </div>

      {/* Row 2: Assets and Credit/Debt */}
      <div className="grid grid-cols-2 gap-6">
        {/* Assets Section */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Assets</h3>
          <div className="space-y-4">
            <Input
              label="Total Down Payment"
              type="number"
              value={lead.down_payment}
              onChange={onChange('down_payment')}
              prefix="$"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={lead.assets_notes}
                onChange={onChange('assets_notes')}
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md resize-none"
                placeholder="Add asset notes..."
              />
            </div>
          </div>
        </section>

        {/* Credit/Debt Section */}
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Credit/Debt</h3>
          <div className="space-y-4">
            <Input
              label="Est. Credit Score"
              type="number"
              value={lead.credit_score}
              onChange={onChange('credit_score')}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={lead.credit_notes}
                onChange={onChange('credit_notes')}
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md resize-none"
                placeholder="Add credit/debt notes..."
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}