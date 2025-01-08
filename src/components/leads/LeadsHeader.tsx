import { Plus, Download, Upload, Filter } from 'lucide-react';
import { Button } from '../ui/Button';

interface LeadsHeaderProps {
  onNewLead: () => void;
}

export function LeadsHeader({ onNewLead }: LeadsHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold">Leads</h1>
        <Button 
          variant="primary" 
          className="flex items-center space-x-2"
          onClick={onNewLead}
        >
          <Plus className="w-4 h-4" />
          <span>New Lead</span>
        </Button>
      </div>
      
      <div className="flex items-center space-x-3">
        <Button variant="outline" className="flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Import</span>
        </Button>
        <Button variant="outline" className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export</span>
        </Button>
        <Button variant="outline" className="flex items-center space-x-2">
          <Filter className="w-4 h-4" />
          <span>Filter</span>
        </Button>
      </div>
    </div>
  );
}