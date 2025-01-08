export const POINT_VALUES = {
  MIND_BODY_SPIRIT: 1/3, // 1/3 point per check
  DAILY_TALKS: 1,     // 1 point per talk
  PERSONAL_BRAND: 1,  // 1 point per post
  LEADS: 1,          // 1 point per lead
  THANK_YOU_CARD: 1/3 // 1/3 point per card
} as const;

export function calculatePoints(type: keyof typeof POINT_VALUES, count: number): number {
  // Calculate points using fractions
  const points = POINT_VALUES[type] * count;
  // Return with 2 decimal places for display
  return Number(points.toFixed(2));
}