import { useState } from 'react';
import { Tag, Building, Calendar, ListChecks, Pencil, Check, X } from 'lucide-react';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { updateReferralPartner } from '../../../services/referralService';
import type { ReferralPartner } from '../../../types';
import { CONTACT_TYPES, CONTACT_STATUS_OPTIONS } from '../../../utils/referralPartnerTypes';

interface ReferralPartnerHeaderProps {
  partner: ReferralPartner;
  onUpdate?: () => void;
}

interface EditableFieldProps {
  label: string;
  value: string;
  onSave: (value: string) => Promise<void>;
  type?: 'text' | 'select';
  options?: { value: string; label: string; color?: string }[];
}

function EditableField({ label, value, onSave, type = 'text', options }: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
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
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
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

export function ReferralPartnerHeader({ partner, onUpdate }: ReferralPartnerHeaderProps) {
  const handleUpdate = async (field: keyof ReferralPartner, value: string) => {
    await updateReferralPartner(partner.id, { [field]: value });
    onUpdate?.();
  };

  return (
    <div className="bg-blue-50 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {partner.first_name} {partner.last_name}
        </h1>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Tag className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Contact Type"
              value={partner.contact_type}
              onSave={(value) => handleUpdate('contact_type', value)}
              type="select"
              options={Object.entries(CONTACT_TYPES).map(([value, { title }]) => ({
                value,
                label: title
              }))}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Building className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Company"
              value={partner.company || ''}
              onSave={(value) => handleUpdate('company', value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ListChecks className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <EditableField
              label="Contact Status"
              value={partner.contact_status}
              onSave={(value) => handleUpdate('contact_status', value)}
              type="select"
              options={CONTACT_STATUS_OPTIONS}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <div className="text-sm text-blue-600 mb-1">Last Reached</div>
            <div className="font-medium">
              {partner.last_reached ? new Date(partner.last_reached).toLocaleDateString() : 'Never'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}