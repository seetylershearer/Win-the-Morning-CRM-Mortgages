import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { MessageSquare, Phone, Mail, FileText, Check, X } from 'lucide-react';
import { fetchTasks, updateTaskStatus } from '../../services/automationService';
import type { Task } from '../../types/automation';

const TASK_ICONS = {
  text: MessageSquare,
  call: Phone,
  email: Mail,
  note: FileText
} as const;

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await fetchTasks('pending');
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (taskId: string) => {
    try {
      await updateTaskStatus(taskId, 'completed');
      await loadTasks();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const handleCancel = async (taskId: string) => {
    try {
      await updateTaskStatus(taskId, 'cancelled');
      await loadTasks();
    } catch (error) {
      console.error('Error cancelling task:', error);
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
      {tasks.map((task) => {
        const Icon = TASK_ICONS[task.type];
        return (
          <div 
            key={task.id}
            className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <Icon className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">
                    {task.type.charAt(0).toUpperCase() + task.type.slice(1)}
                  </span>
                  <span className="text-sm text-gray-500">
                    {format(new Date(task.scheduled_at), 'MMM d, h:mm a')}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 mb-2">
                  {task.content}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>Lead: {task.lead?.first_name} {task.lead?.last_name}</span>
                  <span>•</span>
                  <span>Automation: {task.automation?.status_trigger || task.automation?.pipeline_trigger}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleComplete(task.id)}
                  className="p-1 text-green-600 hover:text-green-700 rounded-full hover:bg-green-50"
                  title="Mark as complete"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleCancel(task.id)}
                  className="p-1 text-red-600 hover:text-red-700 rounded-full hover:bg-red-50"
                  title="Cancel task"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {tasks.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No pending tasks
        </div>
      )}
    </div>
  );
}