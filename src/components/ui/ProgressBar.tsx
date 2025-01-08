interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
}

export function ProgressBar({ value, max = 100, label }: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">{label}</span>
          <span className="text-sm font-medium">{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className="progress-bar-bg h-2.5">
        <div 
          className="progress-bar-fill h-2.5" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}