import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { createAutomation, updateAutomation } from '../../services/automationService';
import type { Automation } from '../../types/automation';

interface AutomationFormProps {
  automation?: Automation;
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: () => void;
}

const TASK_TYPES = [
  { value: 'email', label: 'Email' },
  { value: 'text', label: 'Text Message' },
  { value: 'call', label: 'Phone Call' },
  { value: 'note', label: 'Note' }
];

const TIME_OFFSETS = [
  { value: '1 hour', label: 'After 1 hour' },
  { value: '1 day', label: 'After 1 day' },
  { value: '2 days', label: 'After 2 days' },
  { value: '1 week', label: 'After 1 week' },
  { value: '2 weeks', label: 'After 2 weeks' },
  { value: '1 month', label: 'After 1 month' }
];

export function AutomationForm({ automation, isOpen, onClose, onSubmit }: AutomationFormProps) {
  const [formData, setFormData] = useState({
    status_trigger: automation?.status_trigger || '',
    pipeline_trigger: automation?.pipeline_trigger || '',
    task_type: automation?.task_type || 'email',
    time_offset: automation?.time_offset || '1 hour',
    template: automation?.template || '',
    active: automation?.active ?? true
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (automation) {
        await updateAutomation(automation.id, formData);
      } else {
        await createAutomation(formData);
      }
      onSubmit?.();
      onClose();
    } catch (error) {
      console.error('Error saving automation:', error);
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
              {automation ? 'Edit Automation' : 'New Automation'}
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-4">
              <Select
                label="Trigger Type"
                value={formData.status_trigger ? 'status' : 'pipeline'}
                onChange={(value) => {
                  if (value === 'status') {
                    setFormData(prev => ({ ...prev, pipeline_trigger: '', status_trigger: 'New Lead' }));
                  } else {
                    setFormData(prev => ({ ...prev, status_trigger: '', pipeline_trigger: 'Application' }));
                  }
                }}
                options={[
                  { value: 'status', label: 'Lead Status' },
                  { value: 'pipeline', label: 'Pipeline Stage' }
                ]}
              />

              {formData.status_trigger !== undefined && (
                <Select
                  label="Lead Status"
                  value={formData.status_trigger}
                  onChange={(value) => setFormData(prev => ({ ...prev, status_trigger: value }))}
                  options={[
                    { value: 'New Lead', label: 'New Lead' },
                    { value: 'Hot - Now to 3 Months', label: 'Hot - Now to 3 Months' },
                    { value: 'Nurt - 3 to 6 Months', label: 'Nurt - 3 to 6 Months' },
                    { value: 'Watch - 6+ Months', label: 'Watch - 6+ Months' }
                  ]}
                />
              )}

              {formData.pipeline_trigger !== undefined && (
                <Select
                  label="Pipeline Stage"
                  value={formData.pipeline_trigger}
                  onChange={(value) => setFormData(prev => ({ ...prev, pipeline_trigger: value }))}
                  options={[
                    { value: 'Application', label: 'Application' },
                    { value: 'Pre-Approval', label: 'Pre-Approval' },
                    { value: 'In Contract', label: 'In Contract' },
                    { value: 'Funded', label: 'Funded' }
                  ]}
                />
              )}

              <Select
                label="Task Type"
                value={formData.task_type}
                onChange={(value) => setFormData(prev => ({ ...prev, task_type: value as Automation['task_type'] }))}
                options={TASK_TYPES}
              />

              <Select
                label="Time Delay"
                value={formData.time_offset}
                onChange={(value) => setFormData(prev => ({ ...prev, time_offset: value }))}
                options={TIME_OFFSETS}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Template
                </label>
                <textarea
                  value={formData.template || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, template: e.target.value }))}
                  className="w-full h-32 p-3 border rounded-md resize-none focus:ring-1 focus:ring-brightBlue"
                  placeholder="Enter message template..."
                />
              </div>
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
                {automation ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}