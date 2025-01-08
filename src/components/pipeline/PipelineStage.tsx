import { Droppable } from 'react-beautiful-dnd';
import { PipelineStageCard } from './PipelineStageCard';
import { formatCurrency } from '../../utils/formatters';
import type { Lead } from '../../types';

interface PipelineStageProps {
  title: string;
  leads: Lead[];
  color: string;
  count: number;
  value: number;
  onStageChange: () => void;
}

export function PipelineStage({ 
  title, 
  leads, 
  color, 
  count, 
  value, 
  onStageChange 
}: PipelineStageProps) {
  return (
    <div className="min-w-[300px] max-w-[300px]">
      <div className={`px-3 py-2 rounded-t-lg ${color}`}>
        <div className="flex items-center justify-between">
          <span className="font-medium text-sm">{title}</span>
          <span className="text-xs font-semibold">{count} LEADS</span>
        </div>
        <div className="mt-1 text-sm">
          <span className="font-medium">TOTAL VALUE</span>
          <span className="ml-2">{formatCurrency(value)}</span>
        </div>
      </div>
      
      <Droppable droppableId={title}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`mt-3 px-2 space-y-3 min-h-[200px] transition-colors ${
              snapshot.isDraggingOver ? 'bg-blue-50' : ''
            }`}
          >
            {leads.map((lead, index) => (
              <PipelineStageCard
                key={lead.id}
                lead={lead}
                index={index}
                onStageChange={onStageChange}
              />
            ))}
            {provided.placeholder}

            {leads.length === 0 && !snapshot.isDraggingOver && (
              <div className="text-center py-8 text-gray-500 text-sm">
                No leads in this stage
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}