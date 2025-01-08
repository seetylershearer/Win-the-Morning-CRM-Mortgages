import { useState, useEffect } from 'react';
import { Checkbox } from '../ui/Checkbox';
import { POINT_VALUES } from '../../utils/pointValues';
import { isCurrentDay } from '../../utils/dateUtils';
import { usePoints } from '../../contexts/PointsContext';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const sections = ['Mind', 'Body', 'Spirit'];

export function WinMorning() {
  const { updatePoints } = usePoints();
  const [checks, setChecks] = useState<Record<string, Record<string, boolean>>>({});

  const toggleCheck = (section: string, day: string) => {
    setChecks(prev => {
      const newChecks = {
        ...prev,
        [section]: {
          ...prev[section],
          [day]: !prev[section]?.[day]
        }
      };
      
      // Calculate total points
      const totalPoints = calculateTotalPoints(newChecks);
      updatePoints('winMorning', totalPoints);
      
      return newChecks;
    });
  };

  const calculateTotalPoints = (checkState: Record<string, Record<string, boolean>>) => {
    return sections.reduce((total, section) => {
      const sectionCount = weekDays.reduce((count, day) => 
        count + (checkState[section]?.[day] ? 1 : 0), 0
      );
      return total + (sectionCount * POINT_VALUES.MIND_BODY_SPIRIT);
    }, 0);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium mb-4">Win the Morning</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left w-32"></th>
              {weekDays.map(day => (
                <th 
                  key={day} 
                  className={`px-4 py-2 text-center ${
                    isCurrentDay(day) ? 'text-brightBlue' : ''
                  }`}
                >
                  {day}
                </th>
              ))}
              <th className="px-4 py-2 text-center w-20">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sections.map(section => {
              const sectionChecks = weekDays.reduce((count, day) => 
                count + (checks[section]?.[day] ? 1 : 0), 0
              );
              const sectionPoints = sectionChecks * POINT_VALUES.MIND_BODY_SPIRIT;

              return (
                <tr key={section}>
                  <td className="px-4 py-2 font-medium">{section}</td>
                  {weekDays.map(day => (
                    <td 
                      key={`${section}-${day}`} 
                      className={`px-4 py-2 ${
                        isCurrentDay(day) ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex justify-center">
                        <Checkbox
                          checked={!!checks[section]?.[day]}
                          onChange={() => toggleCheck(section, day)}
                        />
                      </div>
                    </td>
                  ))}
                  <td className="px-4 py-2 text-center font-medium">
                    {sectionPoints.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}