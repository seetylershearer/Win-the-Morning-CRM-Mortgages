import { useEffect } from 'react';
import { WeekSelector } from '../components/habit-tracker/WeekSelector';
import { WeeklySchedule } from '../components/weekly-planner/WeeklySchedule';
import { GoalCards } from '../components/weekly-planner/GoalCards';
import { WeeklyReflection } from '../components/weekly-planner/WeeklyReflection';
import { SubmitButton } from '../components/ui/SubmitButton';
import { useSubmitWeek } from '../hooks/useSubmitWeek';

export function WeeklyPlanner() {
  const { selector, selectedDateRange, selectedDate } = WeekSelector();
  const { isSubmitted, isSubmitting, error, submitWeek, checkSubmission } = useSubmitWeek();

  useEffect(() => {
    checkSubmission({
      table: 'weekly_planner',
      weekStart: selectedDate,
    });
  }, [selectedDate]);

  const handleSubmit = async () => {
    try {
      await submitWeek({
        table: 'weekly_planner',
        weekStart: selectedDate,
        data: {
          // Collect all form data here
          goals: [], // TODO: Get goals data
          schedule: [], // TODO: Get schedule data
          reflection: [], // TODO: Get reflection data
        },
      });
    } catch (err) {
      console.error('Error submitting weekly planner:', err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">Weekly Planner</h1>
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

      <WeeklySchedule />
      <GoalCards />
      <WeeklyReflection />
    </div>
  );
}