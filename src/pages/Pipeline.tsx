import { useEffect, useState, useCallback } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { supabase } from '../lib/supabase';
import { PipelineHeader } from '../components/pipeline/PipelineHeader';
import { PipelineStage } from '../components/pipeline/PipelineStage';
import { updateLead } from '../services/leadService';
import type { Lead } from '../types';

const PIPELINE_STAGES = {
  'New Lead': { color: 'bg-gray-100', value: 0 },
  'Application': { color: 'bg-yellow-100', value: 0 },
  'Pre-Approval': { color: 'bg-green-100', value: 0 },
  'In Contract': { color: 'bg-blue-100', value: 0 },
  'In Orders': { color: 'bg-purple-100', value: 0 },
  'In Processing': { color: 'bg-orange-100', value: 0 },
  'Final Underwriting': { color: 'bg-red-100', value: 0 },
  "Doc's to Title": { color: 'bg-blue-200', value: 0 },
  'Funded': { color: 'bg-green-200', value: 0 },
  '1st Year Funded': { color: 'bg-emerald-100', value: 0 }
} as const;

export function Pipeline() {
  const [leads, setLeads] = useState<Record<string, Lead[]>>({});
  const [loading, setLoading] = useState(true);

  const fetchLeads = useCallback(async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.id) throw new Error('No authenticated user');

      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .eq('user_id', session.user.id)
        .not('pipeline_status', 'eq', 'Past Client')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Group leads by pipeline status
      const groupedLeads = data.reduce((acc, lead) => {
        const status = lead.pipeline_status || 'New Lead';
        if (!acc[status]) acc[status] = [];
        acc[status].push(lead);
        return acc;
      }, {} as Record<string, Lead[]>);

      setLeads(groupedLeads);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // Drop outside the list or same position
    if (!destination || 
        (destination.droppableId === source.droppableId && 
         destination.index === source.index)) {
      return;
    }

    try {
      // Update lead's pipeline status
      await updateLead(draggableId, {
        pipeline_status: destination.droppableId,
        updated_at: new Date().toISOString()
      });

      // Optimistically update UI
      const sourceLeads = Array.from(leads[source.droppableId] || []);
      const destLeads = Array.from(leads[destination.droppableId] || []);
      const [movedLead] = sourceLeads.splice(source.index, 1);
      
      if (movedLead) {
        movedLead.pipeline_status = destination.droppableId;
        destLeads.splice(destination.index, 0, movedLead);

        setLeads(prev => ({
          ...prev,
          [source.droppableId]: sourceLeads,
          [destination.droppableId]: destLeads
        }));
      }
    } catch (error) {
      console.error('Error updating lead status:', error);
      // Refresh leads on error to ensure consistency
      fetchLeads();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  // Calculate total value for each stage
  const stagesWithValue = Object.entries(PIPELINE_STAGES).reduce((acc, [stage, config]) => {
    const stageLeads = leads[stage] || [];
    const totalValue = stageLeads.reduce((sum, lead) => sum + (lead.loan_amount || 0), 0);
    return {
      ...acc,
      [stage]: {
        ...config,
        value: totalValue
      }
    };
  }, {} as typeof PIPELINE_STAGES);

  return (
    <div className="p-6">
      <PipelineHeader />
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="mt-6 flex space-x-4 overflow-x-auto pb-6 custom-scrollbar">
          {Object.entries(stagesWithValue).map(([stage, { color, value }]) => (
            <PipelineStage
              key={stage}
              title={stage}
              leads={leads[stage] || []}
              color={color}
              count={(leads[stage] || []).length}
              value={value}
              onStageChange={fetchLeads}
            />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}