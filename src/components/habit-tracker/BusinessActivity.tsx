import { useState, useEffect } from 'react';
import { usePoints } from '../../contexts/PointsContext';
import { POINT_VALUES } from '../../utils/pointValues';
import { isCurrentDay } from '../../utils/dateUtils';

interface DailyInputs {
  [key: string]: {
    [key: string]: number;
  };
}

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function BusinessActivity() {
  const { updatePoints } = usePoints();
  const [dailyInputs, setDailyInputs] = useState<DailyInputs>({
    'Daily Activities': {},
    'Leads': {},
    'Applications': {}
  });

  const handleInputChange = (activity: string, day: string, value: string) => {
    setDailyInputs(prev => {
      const newInputs = {
        ...prev,
        [activity]: {
          ...prev[activity],
          [day]: parseInt(value) || 0
        }
      };

      // Calculate and update total points immediately after state update
      const totalPoints = calculateTotalPoints(newInputs);
      updatePoints('businessActivity', totalPoints);

      return newInputs;
    });
  };

  const calculateTotalPoints = (inputs: DailyInputs) => {
    let total = 0;
    
    // Only Leads contribute to points (1 point each)
    const leadCount = Object.values(inputs['Leads'] || {}).reduce((sum, val) => sum + val, 0);
    total += leadCount * POINT_VALUES.LEADS;

    return total;
  };

  // Update points whenever inputs change
  useEffect(() => {
    const totalPoints = calculateTotalPoints(dailyInputs);
    updatePoints('businessActivity', totalPoints);
  }, [dailyInputs, updatePoints]);

  const getTotal = (activity: string) => {
    const count = Object.values(dailyInputs[activity] || {}).reduce((sum, val) => sum + val, 0);
    
    if (activity === 'Leads') {
      return count * POINT_VALUES.LEADS;
    }
    return count; // For other activities, just return the count without points
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Daily Business Activities</h2>
        <div className="text-lg font-medium">
          Total Points: {calculateTotalPoints(dailyInputs).toFixed(2)}
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left">Activity</th>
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
              <th className="px-4 py-2 text-center">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {Object.keys(dailyInputs).map((activity) => (
              <tr key={activity}>
                <td className="px-4 py-2 font-medium">{activity}</td>
                {weekDays.map(day => (
                  <td 
                    key={`${activity}-${day}`} 
                    className={`px-4 py-2 ${
                      isCurrentDay(day) ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex justify-center">
                      <input
                        type="number"
                        min="0"
                        value={dailyInputs[activity][day] || ''}
                        onChange={(e) => handleInputChange(activity, day, e.target.value)}
                        className="w-20 p-2 text-center border rounded-md focus:ring-1 focus:ring-brightBlue"
                      />
                    </div>
                  </td>
                ))}
                <td className="px-4 py-2 text-center font-medium">
                  {getTotal(activity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}