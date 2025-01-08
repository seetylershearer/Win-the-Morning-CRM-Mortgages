import { formatPoints } from '../../utils/formatPoints';

export function TotalPointsDisplay({ points }: { points: number }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Total Weekly Points</h2>
          <p className="text-sm text-warmGray">Track your progress towards your goals</p>
        </div>
        <div className="text-2xl font-bold text-brightBlue">
          {formatPoints(points)}
        </div>
      </div>
    </div>
  );
}