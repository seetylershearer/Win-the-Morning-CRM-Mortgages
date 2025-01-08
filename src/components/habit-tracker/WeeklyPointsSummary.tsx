import { usePoints } from '../../contexts/PointsContext';
import { formatPoints } from '../../utils/formatPoints';

const WEEKLY_GOAL = 75;

export function WeeklyPointsSummary() {
  const { points } = usePoints();
  const percentage = Math.min((points.total / WEEKLY_GOAL) * 100, 100);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      {/* Row 1: Title and Total */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Total Weekly Points</h2>
          <p className="text-sm text-warmGray">Combined points from all activities</p>
        </div>
        <div className="text-3xl font-bold text-brightBlue">
          {formatPoints(points.total)}
        </div>
      </div>

      {/* Row 2: Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Progress to Weekly Goal</span>
          <span className="text-warmGray">{formatPoints(points.total)} / {WEEKLY_GOAL} points</span>
        </div>
        <div className="relative h-4 bg-eggshellGray rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-brightBlue transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Activity Breakdown */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-4 text-sm">
        <div>
          <span className="text-warmGray">Win Morning:</span>
          <span className="ml-2 font-medium">{formatPoints(points.winMorning)}</span>
        </div>
        <div>
          <span className="text-warmGray">Daily Talks:</span>
          <span className="ml-2 font-medium">{formatPoints(points.dailyTalks)}</span>
        </div>
        <div>
          <span className="text-warmGray">Personal Brand:</span>
          <span className="ml-2 font-medium">{formatPoints(points.personalBrand)}</span>
        </div>
        <div>
          <span className="text-warmGray">Business:</span>
          <span className="ml-2 font-medium">{formatPoints(points.businessActivity)}</span>
        </div>
        <div>
          <span className="text-warmGray">Thank You Cards:</span>
          <span className="ml-2 font-medium">{formatPoints(points.thankYouCards)}</span>
        </div>
      </div>
    </div>
  );
}