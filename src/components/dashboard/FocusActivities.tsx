import { useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Phone, Mail, FileText, Check, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { ActivityLog } from '../../types/ActivityLog';

const ACTIVITY_ICONS = {
  text: MessageSquare,
  call: Phone,
  email: Mail,
  note: FileText
} as const;

export function FocusActivities() {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  const loadActivities = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { data, error } = await supabase
        .from('activity_logs')
        .select(`
          *,
          lead:leads (
            id,
            first_name,
            last_name,
            phone,
            email
          )
        `)
        .gte('scheduled_at', today.toISOString())
        .lt('scheduled_at', new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString())
        .order('scheduled_at', { ascending: true });

      if (error) throw error;
      setActivities(data || []);
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();

    // Subscribe to activity_logs changes
    const subscription = supabase
      .channel('activity_logs_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'activity_logs' 
        }, 
        () => {
          loadActivities();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleComplete = async (activityId: string) => {
    try {
      await supabase
        .from('activity_logs')
        .update({ 
          completed: true,
          completed_at: new Date().toISOString()
        })
        .eq('id', activityId);

      await loadActivities();
    } catch (error) {
      console.error('Error completing activity:', error);
    }
  };

  const handleDelete = async (activityId: string) => {
    try {
      await supabase
        .from('activity_logs')
        .delete()
        .eq('id', activityId);

      await loadActivities();
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 h-full">
        <h2 className="text-lg font-medium mb-4">Focus Activities</h2>
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 h-full">
      <h2 className="text-lg font-medium mb-4">Focus Activities</h2>
      
      <div className="max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.type];
            return (
              <div 
                key={activity.id} 
                className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 group ${
                  activity.completed ? 'opacity-50' : ''
                }`}
              >
                <div className="mt-1">
                  <Icon className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm text-gray-900 whitespace-pre-wrap ${
                    activity.completed ? 'line-through' : ''
                  }`}>
                    {activity.content}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(activity.created_at), { addSuffix: true })}
                    {activity.scheduled_at && !activity.completed && (
                      <span className="ml-2 text-blue-600">
                        Due: {formatDistanceToNow(new Date(activity.scheduled_at), { addSuffix: true })}
                      </span>
                    )}
                  </div>
                  {activity.lead && (
                    <div className="text-xs text-gray-500 mt-1">
                      Lead: {activity.lead.first_name} {activity.lead.last_name}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!activity.completed && (
                    <button
                      onClick={() => handleComplete(activity.id)}
                      className="p-1 text-green-600 hover:text-green-700 rounded-full hover:bg-green-50"
                      title="Mark as complete"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(activity.id)}
                    className="p-1 text-red-600 hover:text-red-700 rounded-full hover:bg-red-50"
                    title="Delete activity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}