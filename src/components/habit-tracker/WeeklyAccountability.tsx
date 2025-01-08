import { useState } from 'react';
import { format, startOfWeek, addDays } from 'date-fns';

export function WeeklyAccountability() {
  const [selectedWeek] = useState(() => startOfWeek(new Date()));
  
  const weekDays = Array.from({ length: 5 }).map((_, i) => 
    format(addDays(selectedWeek, i), 'EEEE')
  );

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium mb-4">Weekly Accountability</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-4 py-2"></th>
              {weekDays.map(day => (
                <th key={day} className="px-4 py-2 text-left">{day}</th>
              ))}
              <th className="px-4 py-2 text-left">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {['AM', 'Mid', 'PM'].map(timeSlot => (
              <tr key={timeSlot}>
                <td className="px-4 py-2 font-medium">{timeSlot}</td>
                {weekDays.map(day => (
                  <td key={`${day}-${timeSlot}`} className="px-4 py-2">
                    <input 
                      type="number" 
                      className="w-16 p-1 border rounded"
                      min="0"
                    />
                  </td>
                ))}
                <td className="px-4 py-2">0</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}