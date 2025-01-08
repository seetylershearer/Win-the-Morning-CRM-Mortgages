import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Phone, Mail, FileText } from 'lucide-react';
import { fetchAutomationLogs } from '../../services/automationService';
import type { AutomationLog } from '../../types/automation';

const TASK_ICONS = {
  text: MessageSquare,
  call: Phone,
  email: Mail,
  note: FileText
} as const;

interface AutomationLogsProps {
  leadId?: string;
}

export function AutomationLogs({ leadId }: AutomationLogsProps) {
  const [logs, setLogs] = useState<AutomationLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, [leadId]);

  const loadLogs = async () => {
    try {
      const data = await fetchAutomationLogs(leadId);
      setLogs(data);
    } catch (error) {
      console.error('Error loading automation logs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brightBlue" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {logs.map((log) => {
        const Icon = TASK_ICONS[log.type as keyof typeof TASK_ICONS] || FileText;
        return (
          <div 
            key={log.id}
            className="bg-white rounded-lg p-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <Icon className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm font-medium ${
                    log.status === 'completed' ? 'text-green-600' :
                    log.status === 'failed' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(log.created_at), { addSuffix: true })}
                  </span>
                </div>

                {log.error && (
                  <div className="text-sm text-red-600 mt-1">
                    {log.error}
                  </div>
                )}

                <div className="text-xs text-gray-500 mt-2">
                  Lead: {log.lead?.first_name} {log.lead?.last_name}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {logs.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No automation logs found
        </div>
      )}
    </div>
  );
}