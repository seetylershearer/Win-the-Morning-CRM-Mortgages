import { useEffect } from 'react';
import { WeekSelector } from '../components/habit-tracker/WeekSelector';
import { WeeklyPointsSummary } from '../components/habit-tracker/WeeklyPointsSummary';
import { WinMorning } from '../components/habit-tracker/WinMorning';
import { DailyStats } from '../components/habit-tracker/DailyStats';
import { PersonalBrand } from '../components/habit-tracker/PersonalBrand';
import { BusinessActivity } from '../components/habit-tracker/BusinessActivity';
import { ThankYouCards } from '../components/habit-tracker/ThankYouCards';
import { SubmitButton } from '../components/ui/SubmitButton';
import { useSubmitWeek } from '../hooks/useSubmitWeek';
import { usePoints } from '../contexts/PointsContext';

export function HabitTracker() {
  const { selector, selectedDateRange, selectedDate } = WeekSelector();
  const { isSubmitted, isSubmitting, error, submitWeek, checkSubmission } = useSubmitWeek();
  const { points, resetPoints } = usePoints();

  useEffect(() => {
    checkSubmission({
      table: 'habit_tracker',
      weekStart: selectedDate,
    });
  }, [selectedDate, checkSubmission]);

  useEffect(() => {
    resetPoints();
  }, [selectedDate, resetPoints]);

  const handleSubmit = async () => {
    try {
      await submitWeek({
        table: 'habit_tracker',
        weekStart: selectedDate,
        data: {
          points: points.total,
          winMorning: points.winMorning,
          dailyTalks: points.dailyTalks,
          personalBrand: points.personalBrand,
          businessActivity: points.businessActivity,
          thankYouCards: points.thankYouCards
        },
      });
    } catch (err) {
      console.error('Error submitting habit tracker:', err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">Weekly Habit Tracker</h1>
        <div className="flex items-center space-x-4">
          {selector}
          <SubmitButton
            isSubmitted={isSubmitted}
            isSubmitting={isSubmitting}
            onClick={handleSubmit}
          />
        </div>
      </div>
      <h2 className="text-lg text-warmGray mb-8">{selectedDateRange}</h2>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}
      
      <WeeklyPointsSummary />
      <WinMorning />
      <DailyStats />
      <PersonalBrand />
      <BusinessActivity />
      <ThankYouCards />
    </div>
  );
}