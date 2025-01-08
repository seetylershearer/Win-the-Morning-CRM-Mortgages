import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { usePoints } from '../../contexts/PointsContext';
import { POINT_VALUES } from '../../utils/pointValues';
import { Input } from '../ui/Input';
import { useWeekDates } from '../../hooks/useWeekDates';

export function DailyStats() {
  const { currentWeek } = useWeekDates(new Date());
  const { updatePoints } = usePoints();
  const [dailyTalks, setDailyTalks] = useState<Record<string, number>>({});

  const handleInputChange = (day: string, value: string) => {
    setDailyTalks(prev => {
      const newTalks = {
        ...prev,
        [day]: parseInt(value) || 0
      };
      
      // Calculate total points and update context
      const totalPoints = Object.values(newTalks).reduce((sum, val) => sum + val, 0);
      updatePoints('dailyTalks', totalPoints);
      
      return newTalks;
    });
  };

  // Update points whenever dailyTalks changes
  useEffect(() => {
    const totalPoints = Object.values(dailyTalks).reduce((sum, val) => sum + val, 0);
    updatePoints('dailyTalks', totalPoints);
  }, [dailyTalks, updatePoints]);

  const getTotal = () => 
    Object.values(dailyTalks).reduce((sum, val) => sum + val, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-medium mb-4">Daily Talk To's</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                <th 
                  key={day} 
                  className={`px-4 py-2 text-center min-w-[100px] ${
                    day === format(new Date(), 'EEEE') ? 'text-brightBlue' : ''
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
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                <td key={day} className="px-4 py-2">
                  <div className="flex justify-center">
                    <Input 
                      type="number"
                      min="0"
                      value={dailyTalks[day] || ''}
                      onChange={(e) => handleInputChange(day, e.target.value)}
                      className="w-20 text-center"
                    />
                  </div>
                </td>
              ))}
              <td className="px-4 py-2 text-center font-medium">{getTotal()}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}