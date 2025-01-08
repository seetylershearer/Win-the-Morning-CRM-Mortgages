import { usePoints } from '../../contexts/PointsContext';
import { formatPoints } from '../../utils/formatPoints';

export function TotalPoints() {
  const { points } = usePoints();

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Total Weekly Points</h2>
          <p className="text-sm text-warmGray">Combined points from all activities</p>
        </div>
        <div className="text-2xl font-bold text-brightBlue">
          {formatPoints(points.total)}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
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