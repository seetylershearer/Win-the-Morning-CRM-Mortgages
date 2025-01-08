import { useState } from 'react';
import { MessageSquare, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../../ui/Button';
import { addActivityLog } from '../../../services/activityService';

interface ActivityTrackerProps {
  partnerId: string;
  onActivityAdded: () => void;
}

const WAIT_PERIODS = [
  { value: 'done', label: 'Done' },
  { value: '1h', label: 'In 1 hr' },
  { value: 'eod', label: 'End of Day' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'next-week', label: 'Next Week' },
  { value: 'next-month', label: 'Next Month' }
] as const;

export function ActivityTracker({ partnerId, onActivityAdded }: ActivityTrackerProps) {
  const [note, setNote] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<'text' | 'call' | 'email' | null>(null);
  const [waitPeriod, setWaitPeriod] = useState<typeof WAIT_PERIODS[number]['value']>('1h');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitNote = async () => {
    if (!note.trim()) return;

    try {
      setSubmitting(true);
      await addActivityLog(
        partnerId,
        'note',
        note,
        undefined,
        true // isPartner flag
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
        partnerId,
        selectedActivity,
        `${selectedActivity.toUpperCase()} - Follow up: ${waitLabel}`,
        scheduledFor,
        true // isPartner flag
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
        <h2 className="text-lg font-medium mb-4">Add Note</h2>
        <div className="space-y-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about this partner..."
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
        <h2 className="text-lg font-medium mb-4">Schedule Activity</h2>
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

        <Button
          onClick={handleSubmitActivity}
          loading={submitting}
          disabled={!selectedActivity}
          className="w-full"
        >
          Schedule Activity
        </Button>
      </div>
    </div>
  );
}