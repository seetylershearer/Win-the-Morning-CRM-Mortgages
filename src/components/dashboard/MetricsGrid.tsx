import { ProgressBar } from '../ui/ProgressBar';
import type { Metrics } from '../../hooks/useMetrics';

interface MetricsGridProps {
  metrics: Metrics;
  weekRange: string;
}

export function MetricsGrid({ metrics, weekRange }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1"># Talk To's this Week</h2>
        <p className="text-sm text-warmGray mb-4">Goal is 50 Talk To's a Week</p>
        <ProgressBar 
          value={metrics.talkTos.current} 
          max={metrics.talkTos.goal} 
        />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1"># Applications this Week</h2>
        <p className="text-sm text-warmGray mb-4">Goal is 5 Applications a Week</p>
        <ProgressBar 
          value={metrics.applications.current} 
          max={metrics.applications.goal} 
        />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1"># Projected Loans</h2>
        <p className="text-sm text-warmGray mb-4">Goal is 5 Loans a Month</p>
        <ProgressBar 
          value={metrics.projectedLoans.current} 
          max={metrics.projectedLoans.goal} 
        />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-medium mb-1">$ Projected Loan Volume</h2>
        <p className="text-sm text-warmGray mb-4">Goal is $2MM a Month</p>
        <ProgressBar 
          value={metrics.projectedVolume.current} 
          max={metrics.projectedVolume.goal} 
          label={`$${(metrics.projectedVolume.current / 1000000).toFixed(2)}M`}
        />
      </div>
    </div>
  );
}