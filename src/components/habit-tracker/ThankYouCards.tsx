import { useState } from 'react';
import { Checkbox } from '../ui/Checkbox';
import { POINT_VALUES, calculatePoints } from '../../utils/pointValues';
import { isCurrentDay, getDotDisplay } from '../../utils/dateUtils';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function ThankYouCards() {
  const [checks, setChecks] = useState<Record<string, Record<number, boolean>>>({});

  const toggleCheck = (day: string, index: number) => {
    setChecks(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [index]: !prev[day]?.[index]
      }
    }));
  };

  const getTotalChecked = () => {
    return Object.values(checks).reduce((sum, dayChecks) => 
      sum + Object.values(dayChecks).filter(Boolean).length, 0
    );
  };

  const getTotalPoints = () => {
    return calculatePoints('THANK_YOU_CARD', getTotalChecked());
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium mb-4">Thank You Cards</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr>
              {weekDays.map(day => (
                <th 
                  key={day} 
                  className={`px-4 py-2 text-center min-w-[100px] ${
                    isCurrentDay(day) ? 'text-brightBlue' : ''
                  }`}
                >
                  {day}
                </th>
              ))}
              <th className="px-4 py-2 text-center min-w-[100px]">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {weekDays.map(day => (
                <td 
                  key={day} 
                  className={`px-4 py-2 ${
                    isCurrentDay(day) ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex justify-center space-x-2">
                    {[0, 1, 2].map(index => (
                      <Checkbox
                        key={index}
                        checked={!!checks[day]?.[index]}
                        onChange={() => toggleCheck(day, index)}
                      />
                    ))}
                  </div>
                </td>
              ))}
              <td className="px-4 py-2">
                <div className="flex flex-col items-center">
                  <span className="text-sm text-gray-600">
                    {getDotDisplay(getTotalChecked())}
                  </span>
                  <span className="text-xs font-medium">
                    {getTotalPoints().toFixed(2)}
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}