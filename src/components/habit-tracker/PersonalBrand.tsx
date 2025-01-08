import { useState, useEffect } from 'react';
import { usePoints } from '../../contexts/PointsContext';
import { POINT_VALUES } from '../../utils/pointValues';
import { Checkbox } from '../ui/Checkbox';
import { isCurrentDay, getDotDisplay } from '../../utils/dateUtils';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function PersonalBrand() {
  const { updatePoints } = usePoints();
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const toggleCheck = (day: string) => {
    setChecks(prev => {
      const newChecks = {
        ...prev,
        [day]: !prev[day]
      };
      
      // Calculate total points and update context
      const totalPoints = Object.values(newChecks).filter(Boolean).length * POINT_VALUES.PERSONAL_BRAND;
      updatePoints('personalBrand', totalPoints);
      
      return newChecks;
    });
  };

  // Update points whenever checks change
  useEffect(() => {
    const totalPoints = Object.values(checks).filter(Boolean).length * POINT_VALUES.PERSONAL_BRAND;
    updatePoints('personalBrand', totalPoints);
  }, [checks, updatePoints]);

  const totalChecked = Object.values(checks).filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="space-y-2 mb-4">
        <h2 className="text-lg font-medium">Personal Brand</h2>
        <h3 className="text-sm text-warmGray">Social Media Post</h3>
      </div>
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
              <th className="px-4 py-2 text-center min-w-[100px]">Points</th>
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
                  <div className="flex justify-center">
                    <Checkbox 
                      checked={!!checks[day]}
                      onChange={() => toggleCheck(day)}
                    />
                  </div>
                </td>
              ))}
              <td className="px-4 py-2">
                <div className="flex flex-col items-center">
                  <span className="text-sm text-gray-600">
                    {getDotDisplay(totalChecked)}
                  </span>
                  <span className="text-xs font-medium">
                    {(totalChecked * POINT_VALUES.PERSONAL_BRAND).toFixed(2)}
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