import { useState } from 'react';
import { GoalOfWeek } from './GoalOfWeek';
import { TaskRow } from './TaskRow';

export function WeeklySchedule() {
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const [tasks, setTasks] = useState<Record<string, string[]>>({});
  const [completed, setCompleted] = useState<Record<string, boolean[]>>({});

  const handleTaskChange = (day: string, index: number, value: string) => {
    setTasks(prev => ({
      ...prev,
      [day]: Object.assign([], prev[day], { [index]: value })
    }));
  };

  const toggleTask = (day: string, index: number) => {
    setCompleted(prev => ({
      ...prev,
      [day]: Object.assign([], prev[day], { [index]: !prev[day]?.[index] })
    }));
  };

  return (
    <div>
      <GoalOfWeek />
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-lg font-medium mb-4">Weekly Schedule</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                {weekDays.map(day => (
                  <th key={day} className="px-4 py-2 text-left font-medium text-gray-500 w-1/5">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2].map((rowIndex) => (
                <tr key={rowIndex}>
                  {weekDays.map(day => (
                    <td key={`${day}-${rowIndex}`} className="px-4 py-2">
                      <TaskRow
                        value={tasks[day]?.[rowIndex] || ''}
                        completed={completed[day]?.[rowIndex] || false}
                        onChange={(value) => handleTaskChange(day, rowIndex, value)}
                        onToggle={() => toggleTask(day, rowIndex)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}