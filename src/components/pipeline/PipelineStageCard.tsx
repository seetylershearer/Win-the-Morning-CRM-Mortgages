import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Draggable } from 'react-beautiful-dnd';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { updateLead } from '../../services/leadService';
import type { Lead } from '../../types';

interface PipelineStageCardProps {
  lead: Lead;
  index: number;
  onStageChange: () => void;
}

const PIPELINE_STAGES = [
  'New Lead',
  'Application',
  'Pre-Approval',
  'In Contract',
  'In Orders',
  'In Processing',
  'Final Underwriting',
  "Doc's to Title",
  'Funded',
  '1st Year Funded'
] as const;

export function PipelineStageCard({ lead, index, onStageChange }: PipelineStageCardProps) {
  const [isMoving, setIsMoving] = useState(false);

  const currentStageIndex = PIPELINE_STAGES.indexOf(lead.pipeline_status as typeof PIPELINE_STAGES[number]);

  const handleStageChange = async (newStage: string) => {
    try {
      setIsMoving(true);
      await updateLead(lead.id, { 
        pipeline_status: newStage,
        updated_at: new Date().toISOString()
      });
      onStageChange(); // Trigger refresh of pipeline view
    } catch (error) {
      console.error('Error updating stage:', error);
    } finally {
      setIsMoving(false);
    }
  };

  return (
    <Draggable draggableId={lead.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow ${
            snapshot.isDragging ? 'shadow-lg ring-2 ring-blue-500' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Link 
                to={`/leads/${lead.id}`}
                className="font-medium text-blue-600 hover:text-blue-800 block mb-2"
                onClick={(e) => e.stopPropagation()}
              >
                {lead.first_name} {lead.last_name}
              </Link>

              {/* Financial Information */}
              <div className="space-y-1 text-sm text-gray-600">
                <div>Purchase Price: {formatCurrency(lead.purchase_price)}</div>
                <div>Loan Amount: {formatCurrency(lead.loan_amount)}</div>
                <div>Rate: {lead.interest_rate}%</div>
              </div>

              {/* Referral Information */}
              <div className="mt-3 pt-3 border-t space-y-1 text-sm text-gray-600">
                <div>Referral: {lead.referral_contacts?.first_name} {lead.referral_contacts?.last_name}</div>
                <div>Buyer's Agent: {lead.buyers_agent || 'N/A'}</div>
                <div>Listing Agent: {lead.sellers_agent || 'N/A'}</div>
              </div>
            </div>

            {/* Stage Movement Controls */}
            <div className="flex flex-col items-center ml-4">
              <button
                onClick={() => handleStageChange(PIPELINE_STAGES[currentStageIndex - 1])}
                disabled={currentStageIndex === 0 || isMoving}
                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => handleStageChange(PIPELINE_STAGES[currentStageIndex + 1])}
                disabled={currentStageIndex === PIPELINE_STAGES.length - 1 || isMoving}
                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Created Date */}
          <div className="mt-2 text-xs text-gray-500">
            Created: {new Date(lead.created_at).toLocaleDateString()}
          </div>
        </div>
      )}
    </Draggable>
  );
}