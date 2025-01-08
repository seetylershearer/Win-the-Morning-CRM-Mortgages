import { FocusActivities } from './FocusActivities';
import type { Metrics } from '../../hooks/useMetrics';

interface DashboardMetricsProps {
  metrics: Metrics;
}

export function DashboardMetrics({ metrics }: DashboardMetricsProps) {
  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      {/* Left Column - Metrics */}
      <div className="space-y-4">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium mb-1"># Talk To's this Week</h2>
          <p className="text-2xl font-bold text-brightBlue">
            {metrics.talkTos.current} <span className="text-sm text-warmGray font-normal">/ {metrics.talkTos.goal}</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium mb-1"># Applications this Week</h2>
          <p className="text-2xl font-bold text-brightBlue">
            {metrics.applications.current} <span className="text-sm text-warmGray font-normal">/ {metrics.applications.goal}</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium mb-1"># Projected Loans</h2>
          <p className="text-2xl font-bold text-brightBlue">
            {metrics.projectedLoans.current} <span className="text-sm text-warmGray font-normal">/ {metrics.projectedLoans.goal}</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium mb-1">$ Projected Loan Volume</h2>
          <p className="text-2xl font-bold text-brightBlue">
            ${(metrics.projectedVolume.current / 1000000).toFixed(2)}M{' '}
            <span className="text-sm text-warmGray font-normal">/ ${(metrics.projectedVolume.goal / 1000000).toFixed(2)}M</span>
          </p>
        </div>
      </div>

      {/* Right Column - Focus Activities */}
      <div>
        <FocusActivities />
      </div>
    </div>
  );
}