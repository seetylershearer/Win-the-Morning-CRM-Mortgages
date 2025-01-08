import { Link } from 'react-router-dom';

const PIPELINE_STAGES = [
  { name: 'New Lead', color: 'bg-gray-100' },
  { name: 'Application', color: 'bg-yellow-100' },
  { name: 'Pre-Approval', color: 'bg-green-100' },
  { name: 'In Contract', color: 'bg-blue-100' },
  { name: 'In Orders', color: 'bg-purple-100' },
  { name: 'In Processing', color: 'bg-orange-100' },
  { name: 'Final Underwriting', color: 'bg-red-100' },
  { name: "Doc's to Title", color: 'bg-blue-200' },
  { name: 'Funded', color: 'bg-green-200' }
] as const;

interface PipelineProgressProps {
  currentStage: string;
}

export function PipelineProgress({ currentStage }: PipelineProgressProps) {
  const currentIndex = PIPELINE_STAGES.findIndex(stage => 
    stage.name === currentStage
  );

  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 grid grid-cols-9 gap-2">
            {PIPELINE_STAGES.map((stage, index) => (
              <div key={stage.name} className="space-y-1">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index <= currentIndex ? stage.color : 'bg-gray-100'
                  }`}
                />
                <div className="text-xs text-gray-600 truncate">{stage.name}</div>
              </div>
            ))}
          </div>
          <Link 
            to="/pipeline"
            className="px-4 py-2 text-sm font-medium text-white bg-brightBlue rounded-md hover:bg-deepBlue transition-colors"
          >
            Pipeline
          </Link>
        </div>
      </div>
    </div>
  );
}