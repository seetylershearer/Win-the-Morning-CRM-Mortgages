import { useMetrics } from '../hooks/useMetrics';
import { WeekSelector } from '../components/habit-tracker/WeekSelector';
import { GoalOfWeek } from '../components/weekly-planner/GoalOfWeek';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { DashboardMetrics } from '../components/dashboard/DashboardMetrics';
import { DailyActivities } from '../components/dashboard/DailyActivities';
import { PhoneList } from '../components/dashboard/PhoneList';

export function Dashboard() {
  const { metrics, loading, error } = useMetrics();
  const { selector, selectedDateRange } = WeekSelector();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brightBlue" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600">
        Error loading dashboard: {error}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        {selector}
      </div>
      <h2 className="text-lg text-warmGray mb-8">{selectedDateRange}</h2>

      {/* Goal of Week Section */}
      <div className="mb-8">
        <GoalOfWeek />
      </div>

      {/* Action Buttons */}
      <DashboardHeader />

      {/* Metrics and Activities Grid */}
      <DashboardMetrics metrics={metrics} />

      {/* Daily Activities */}
      <DailyActivities />

      {/* Phone List */}
      <PhoneList />
    </div>
  );
}