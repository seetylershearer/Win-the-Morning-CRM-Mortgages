import { format } from 'date-fns';

export function isCurrentDay(day: string): boolean {
  const currentDay = format(new Date(), 'EEEE');
  return currentDay === day;
}

export function getDotDisplay(count: number, max: number = 5): string {
  return '•'.repeat(Math.min(count, max));
}