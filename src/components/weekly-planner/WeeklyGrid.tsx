import { useState } from 'react';
import { Plus } from 'lucide-react';

interface Task {
  id: string;
  text: string;
  time?: string;
}

interface DaySchedule {
  am: Task[];
  mid: Task[];
  pm: Task[];
}

type WeekSchedule = Record<string, DaySchedule>;

export function WeeklyGrid() {
  const [schedule, setSchedule] = useState<WeekSchedule>({});
  const timeSlots = ['am', 'mid', 'pm'] as const;
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const addTask = (day: string, timeSlot: typeof timeSlots[number]) => {
    setSchedule(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [timeSlot]: [
          ...(prev[day]?.[timeSlot] || []),
          { id: crypto.randomUUID(), text: '' }
        ]
      }
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-lg font-medium mb-4">Weekly Schedule</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="w-20"></th>
              {weekDays.map(day => (
                <th key={day} className="px-4 py-2 text-left">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map(slot => (
              <tr key={slot}>
                <td className="px-4 py-2 font-medium capitalize">{slot}</td>
                {weekDays.map(day => (
                  <td key={`${day}-${slot}`} className="px-4 py-2">
                    <div className="space-y-2">
                      {schedule[day]?.[slot]?.map(task => (
                        <input
                          key={task.id}
                          type="text"
                          className="w-full p-2 border rounded-md focus:ring-1 focus:ring-brightBlue"
                          placeholder="Add task..."
                        />
                      ))}
                      <button
                        onClick={() => addTask(day, slot)}
                        className="w-full p-2 border border-dashed rounded-md text-warmGray hover:border-brightBlue hover:text-brightBlue flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}