import { useState } from 'react';
import { Calendar, ListChecks, DollarSign, Pencil, Check, X, Tag as TagIcon } from 'lucide-react';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { updateLead } from '../../../services/leadService';
import type { Lead } from '../../../types';

interface LeadHeaderProps {
  lead: Lead;
  onUpdate?: () => void;
}

interface EditableFieldProps {
  label: string;
  value: string | number | null;
  onSave: (value: string) => Promise<void>;
  type?: 'text' | 'number' | 'date' | 'select';
  options?: { value: string; label: string; color?: string }[];
  prefix?: string;
  suffix?: string;
}

function EditableField({ label, value, onSave, type = 'text', options, prefix, suffix }: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value?.toString() || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);
      await onSave(editValue);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  };

  if (!isEditing) {
    const selectedOption = options?.find(opt => opt.value === value);
    return (
      <div className="flex items-center justify-between group">
        <div className="flex-1">
          <div className="text-sm text-blue-600 mb-1">{label}</div>
          <div className={`font-medium ${selectedOption?.color}`}>
            {type === 'select' ? selectedOption?.label || '-' : value || '-'}
          </div>
        </div>
        <button
          onClick={() => setIsEditing(true)}
          className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-gray-600"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="text-sm text-blue-600">{label}</div>
      {type === 'select' ? (
        <Select
          value={editValue}
          onChange={(value) => setEditValue(value)}
          options={options || []}
        />
      ) : (
        <Input
          type={type}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          prefix={prefix}
          suffix={suffix}
        />
      )}
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setIsEditing(false)}
          className="p-1 text-gray-400 hover:text-gray-600"
          disabled={saving}
        >
          <X className="w-4 h-4" />
        </button>
        <button
          onClick={handleSave}
          className="p-1 text-green-600 hover:text-green-700"
          disabled={saving}
        >
          <Check className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function LeadHeader({ lead, onUpdate }: LeadHeaderProps) {
  const handleUpdate = async (field: keyof Lead, value: string) => {
    try {
      await updateLead(lead.id, { [field]: value });
      onUpdate?.();
    } catch (error) {
      console.error('Error updating lead:', error);
      throw error;
    }
  };

  return (
    <div className="bg-blue-50 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {lead.first_name} {lead.last_name}
        </h1>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <TagIcon className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Pipeline Status"
              value={lead.pipeline_status}
              onSave={(value) => handleUpdate('pipeline_status', value)}
              type="select"
              options={[
                { value: 'New Lead', label: 'New Lead', color: 'bg-gray-100' },
                { value: 'Application', label: 'Application', color: 'bg-yellow-100' },
                { value: 'Pre-Approval', label: 'Pre-Approval', color: 'bg-green-100' },
                { value: 'In Contract', label: 'In Contract', color: 'bg-blue-100' },
                { value: 'In Orders', label: 'In Orders', color: 'bg-purple-100' },
                { value: 'In Processing', label: 'In Processing', color: 'bg-orange-100' },
                { value: 'Final Underwriting', label: 'Final Underwriting', color: 'bg-red-100' },
                { value: "Doc's to Title", label: "Doc's to Title", color: 'bg-blue-200' },
                { value: 'Funded', label: 'Funded', color: 'bg-green-200' }
              ]}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Purchase Price"
              value={lead.purchase_price}
              onSave={(value) => handleUpdate('purchase_price', value)}
              type="number"
              prefix="$"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Loan Amount"
              value={lead.loan_amount}
              onSave={(value) => handleUpdate('loan_amount', value)}
              type="number"
              prefix="$"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Interest Rate"
              value={lead.interest_rate}
              onSave={(value) => handleUpdate('interest_rate', value)}
              type="number"
              suffix="%"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ListChecks className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Lead Status"
              value={lead.status}
              onSave={(value) => handleUpdate('status', value)}
              type="select"
              options={[
                { value: 'New Lead', label: 'New Lead', color: 'bg-gray-100' },
                { value: 'Qual - No Reach', label: 'Qual - No Reach', color: 'bg-yellow-100' },
                { value: 'Hot - Now to 3 Months', label: 'Hot - Now to 3 Months', color: 'bg-red-100' },
                { value: 'Nurt - 3 to 6 Months', label: 'Nurt - 3 to 6 Months', color: 'bg-green-100' },
                { value: 'Watch - 6+ Months', label: 'Watch - 6+ Months', color: 'bg-blue-100' },
                { value: 'Pend - in contract', label: 'Pend - in contract', color: 'bg-purple-100' },
                { value: 'Close - Funded', label: 'Close - Funded', color: 'bg-green-200' }
              ]}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Est. Close Date"
              value={lead.estimated_close_date}
              onSave={(value) => handleUpdate('estimated_close_date', value)}
              type="date"
            />
          </div>
        </div>
      </div>
    </div>
  );
}