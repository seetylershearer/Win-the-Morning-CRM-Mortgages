import { useState } from 'react';
import { format, getWeek, getYear, startOfWeek, endOfWeek, addWeeks, startOfYear } from 'date-fns';
import { useWeekDates } from '../../hooks/useWeekDates';

export function WeekSelector() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { weeks, currentWeek } = useWeekDates(selectedDate);

  return {
    selectedDateRange: `${currentWeek?.dateRange} - Week ${currentWeek?.weekNumber} of ${getYear(selectedDate)}`,
    selector: (
      <select 
        className="px-3 py-1.5 border border-warmGray rounded-md text-sm"
        value={`${getYear(selectedDate)}-W${getWeek(selectedDate)}`}
        onChange={(e) => {
          const selectedWeek = weeks.find(week => week.value === e.target.value);
          if (selectedWeek) {
            setSelectedDate(selectedWeek.start);
          }
        }}
      >
        {weeks.map(({ weekNumber, dateRange, value }) => (
          <option key={value} value={value}>
            Week {weekNumber} ({dateRange})
          </option>
        ))}
      </select>
    )
  };
}