import { useState } from 'react';
import { MessageSquare, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../../ui/Button';
import { addActivityLog } from '../../../services/leadService';

const NOTE_TYPES = [
  { id: 'loan', label: 'Loan Notes', icon: MessageSquare },
  { id: 'income', label: 'Income Notes', icon: MessageSquare },
  { id: 'assets', label: 'Assets Notes', icon: MessageSquare },
  { id: 'credit', label: 'Credit/Debt Notes', icon: MessageSquare }
] as const;

const WAIT_PERIODS = [
  { value: 'done', label: 'Done' },
  { value: '1h', label: 'In 1 hr' },
  { value: 'eod', label: 'End of Day' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'next-week', label: 'Next Week' },
  { value: 'next-month', label: 'Next Month' }
] as const;

interface ActivityTrackerProps {
  leadId: string;
  onActivityAdded: () => void;
}

export function ActivityTracker({ leadId, onActivityAdded }: ActivityTrackerProps) {
  const [activeNoteType, setActiveNoteType] = useState<typeof NOTE_TYPES[number]['id']>('loan');
  const [note, setNote] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<'text' | 'call' | 'email' | null>(null);
  const [waitPeriod, setWaitPeriod] = useState<typeof WAIT_PERIODS[number]['value']>('1h');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitNote = async () => {
    if (!note.trim()) return;

    try {
      setSubmitting(true);
      await addActivityLog(
        leadId, 
        'note',
        `${NOTE_TYPES.find(t => t.id === activeNoteType)?.label}: ${note}`
      );
      setNote('');
      onActivityAdded();
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitActivity = async () => {
    if (!selectedActivity) return;

    try {
      setSubmitting(true);
      const waitLabel = WAIT_PERIODS.find(p => p.value === waitPeriod)?.label;
      
      // Calculate scheduled time based on wait period
      let scheduledFor: Date | undefined;
      switch (waitPeriod) {
        case '1h':
          scheduledFor = new Date(Date.now() + 60 * 60 * 1000);
          break;
        case 'eod':
          scheduledFor = new Date();
          scheduledFor.setHours(17, 0, 0, 0);
          break;
        case 'tomorrow':
          scheduledFor = new Date();
          scheduledFor.setDate(scheduledFor.getDate() + 1);
          scheduledFor.setHours(9, 0, 0, 0);
          break;
        case 'next-week':
          scheduledFor = new Date();
          scheduledFor.setDate(scheduledFor.getDate() + 7);
          scheduledFor.setHours(9, 0, 0, 0);
          break;
        case 'next-month':
          scheduledFor = new Date();
          scheduledFor.setMonth(scheduledFor.getMonth() + 1);
          scheduledFor.setHours(9, 0, 0, 0);
          break;
      }

      await addActivityLog(
        leadId,
        selectedActivity,
        `${selectedActivity.toUpperCase()} - Follow up: ${waitLabel}`,
        scheduledFor
      );
      
      setSelectedActivity(null);
      onActivityAdded();
    } catch (error) {
      console.error('Error submitting activity:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Notes Section */}
      <div className="bg-white rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          {NOTE_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setActiveNoteType(type.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeNoteType === type.id
                  ? 'bg-brightBlue text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={`Add ${NOTE_TYPES.find(t => t.id === activeNoteType)?.label.toLowerCase()}...`}
            className="w-full h-32 p-3 border rounded-md resize-none focus:ring-1 focus:ring-brightBlue"
          />
          <Button
            onClick={handleSubmitNote}
            loading={submitting}
            className="w-full"
          >
            Save Note
          </Button>
        </div>
      </div>

      {/* Focus Activities Section */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-lg font-medium mb-4">Focus Activities</h2>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { type: 'text', icon: MessageSquare, label: 'Text' },
            { type: 'call', icon: Phone, label: 'Call' },
            { type: 'email', icon: Mail, label: 'Email' }
          ].map(({ type, icon: Icon, label }) => (
            <button
              key={type}
              onClick={() => setSelectedActivity(type as typeof selectedActivity)}
              className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors ${
                selectedActivity === type
                  ? 'border-brightBlue bg-blue-50'
                  : 'border-gray-200 hover:border-brightBlue'
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>

        {/* Wait Period Selection - Always Visible */}
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-4">
          <Clock className="w-5 h-5 text-gray-400" />
          <select
            value={waitPeriod}
            onChange={(e) => setWaitPeriod(e.target.value as typeof waitPeriod)}
            className="flex-1 p-2 border rounded-md"
          >
            {WAIT_PERIODS.map(period => (
              <option key={period.value} value={period.value}>
                {period.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button - Always Visible */}
        <Button
          onClick={handleSubmitActivity}
          loading={submitting}
          disabled={!selectedActivity}
          className="w-full"
        >
          Submit Activity
        </Button>
      </div>
    </div>
  );
}