import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Phone, Mail, FileText } from 'lucide-react';
import type { ActivityLog } from '../../../types';

interface ActivityHistoryProps {
  activities: ActivityLog[];
}

const ACTIVITY_ICONS = {
  text: MessageSquare,
  call: Phone,
  email: Mail,
  note: FileText
} as const;

export function ActivityHistory({ activities }: ActivityHistoryProps) {
  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-lg font-medium mb-4">Activity History</h2>
      <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {activities.map((activity) => {
          const Icon = ACTIVITY_ICONS[activity.type];
          return (
            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
              <div className="mt-1">
                <Icon className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-900 whitespace-pre-wrap">{activity.content}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(activity.created_at), { addSuffix: true })}
                  {activity.scheduled_for && (
                    <span className="ml-2 text-blue-600">
                      Due: {formatDistanceToNow(new Date(activity.scheduled_for), { addSuffix: true })}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {activities.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No activities recorded yet
          </div>
        )}
      </div>
    </div>
  );
}