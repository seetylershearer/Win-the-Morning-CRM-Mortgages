import { Filter } from 'lucide-react';

export function PipelineHeader() {
  return (
    <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold">Pipeline</h1>
        <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
          NEW
        </span>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Expected:</span>
          <select className="border rounded-md px-3 py-1.5 text-sm">
            <option>All Time</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Leads This Week</span>
          <Filter className="w-4 h-4 text-gray-400" />
        </div>

        <button className="px-3 py-1.5 text-sm border rounded-md hover:bg-gray-50">
          Options
        </button>
      </div>
    </div>
  );
}