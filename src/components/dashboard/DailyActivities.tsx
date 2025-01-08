import { useState, useEffect } from 'react';
import { MessageSquare, Phone, Mail } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { formatPhone } from '../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../utils/contactHandlers';

interface ActivityItem {
  id: string;
  type: 'text' | 'call' | 'email';
  content: string;
  scheduled_at: string;
  lead: {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
  };
}

export function DailyActivities() {
  const [activities, setActivities] = useState<{
    texts: ActivityItem[];
    calls: ActivityItem[];
    emails: ActivityItem[];
  }>({
    texts: [],
    calls: [],
    emails: []
  });

  useEffect(() => {
    loadActivities();

    // Subscribe to task changes
    const subscription = supabase
      .channel('tasks_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'tasks' 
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

  const loadActivities = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { data, error } = await supabase
        .from('tasks')
        .select(`
          id,
          type,
          content,
          scheduled_at,
          lead:leads (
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

      const grouped = data.reduce((acc, item) => ({
        ...acc,
        [item.type + 's']: [...(acc[item.type + 's'] || []), item]
      }), { texts: [], calls: [], emails: [] });

      setActivities(grouped);
    } catch (error) {
      console.error('Error loading activities:', error);
    }
  };

  const ActivityList = ({ items, icon: Icon, title }: {
    items: ActivityItem[];
    icon: typeof MessageSquare;
    title: string;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-gray-400" />
        <h2 className="text-lg font-medium">{title}</h2>
        <span className="ml-auto text-sm text-gray-500">
          {items.length} scheduled
        </span>
      </div>

      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">
                  {item.lead.first_name} {item.lead.last_name}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(item.scheduled_at).toLocaleTimeString([], { 
                    hour: 'numeric', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>

              <div className="text-sm text-gray-600 mb-2">
                {item.content}
              </div>

              <div className="flex items-center gap-4 text-sm">
                {item.lead.phone && (
                  <a
                    href={`tel:${item.lead.phone}`}
                    onClick={(e) => handlePhoneClick(item.lead.phone, e)}
                    className="text-brightBlue hover:text-deepBlue"
                  >
                    {formatPhone(item.lead.phone)}
                  </a>
                )}
                {item.lead.email && (
                  <a
                    href={`mailto:${item.lead.email}`}
                    onClick={(e) => handleEmailClick(item.lead.email, e)}
                    className="text-brightBlue hover:text-deepBlue"
                  >
                    {item.lead.email}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No activities scheduled
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      <ActivityList 
        items={activities.texts} 
        icon={MessageSquare} 
        title="Daily Texts" 
      />
      <ActivityList 
        items={activities.calls} 
        icon={Phone} 
        title="Daily Calls" 
      />
      <ActivityList 
        items={activities.emails} 
        icon={Mail} 
        title="Daily Emails" 
      />
    </div>
  );
}