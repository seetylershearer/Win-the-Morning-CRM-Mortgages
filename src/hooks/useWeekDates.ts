import { getWeek, getYear, startOfWeek, endOfWeek, addWeeks, startOfYear } from 'date-fns';
import { format } from 'date-fns';

interface Week {
  weekNumber: number;
  dateRange: string;
  value: string;
  start: Date;
  end: Date;
}

export function useWeekDates(selectedDate: Date) {
  const weekNumber = getWeek(selectedDate);
  const year = getYear(selectedDate);

  // Generate weeks for the entire year
  const weeks = Array.from({ length: 52 }, (_, i) => {
    const weekStart = startOfWeek(addWeeks(startOfYear(new Date(year, 0)), i), { weekStartsOn: 0 });
    const weekEnd = endOfWeek(weekStart, { weekStartsOn: 0 });
    return {
      weekNumber: i + 1,
      dateRange: `${format(weekStart, 'MM/dd')} to ${format(weekEnd, 'MM/dd')}`,
      value: `${year}-W${i + 1}`,
      start: weekStart,
      end: weekEnd,
    };
  });

  const currentWeek = weeks.find(week => week.weekNumber === weekNumber);

  return {
    weeks,
    currentWeek
  };
}