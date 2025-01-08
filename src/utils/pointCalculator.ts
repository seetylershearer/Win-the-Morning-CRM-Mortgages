import { addDays, startOfWeek } from 'date-fns';

// Point values for different activities
export const ACTIVITY_POINTS = {
  MORNING_CALL: 0.33, // 1/3 point per call
  DAILY_TALKS: 1,     // 1 point per day
  PERSONAL_BRAND: 1,  // 1 point per day
  THANK_YOU_CARDS: 0.33 // 1/3 point per card
};

// Calculate points for morning calls
export function calculateMorningCallPoints(count: number): number {
  return Number((ACTIVITY_POINTS.MORNING_CALL * count).toFixed(2));
}

// Get the week's date range for points tracking
export function getWeekDateRange() {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 }); // Start on Monday
  const end = addDays(start, 4); // End on Friday
  return { start, end };
}