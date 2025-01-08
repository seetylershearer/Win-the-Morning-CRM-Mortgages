import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { AutomationForm } from '../components/automations/AutomationForm';
import { TaskList } from '../components/automations/TaskList';
import { AutomationLogs } from '../components/automations/AutomationLogs';
import { fetchAutomations, updateAutomation } from '../services/automationService';
import type { Automation } from '../types/automation';

export function Automations() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | undefined>();

  useEffect(() => {
    loadAutomations();
  }, []);

  const loadAutomations = async () => {
    try {
      const data = await fetchAutomations();
      setAutomations(data);
    } catch (error) {
      console.error('Error loading automations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (automation: Automation) => {
    try {
      await updateAutomation(automation.id, { active: !automation.active });
      await loadAutomations();
    } catch (error) {
      console.error('Error toggling automation:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brightBlue" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Automations</h1>
        <Button 
          className="flex items-center gap-2"
          onClick={() => {
            setSelectedAutomation(undefined);
            setIsFormOpen(true);
          }}
        >
          <Plus className="w-4 h-4" />
          New Automation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Automations List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Active Automations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {automations.map((automation) => (
                <div 
                  key={automation.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {automation.status_trigger || automation.pipeline_trigger}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      automation.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {automation.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-4">
                    <div>Type: {automation.task_type}</div>
                    <div>Delay: {automation.time_offset}</div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setSelectedAutomation(automation);
                        setIsFormOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className={automation.active ? 'text-red-600' : 'text-green-600'}
                      onClick={() => handleToggleActive(automation)}
                    >
                      {automation.active ? 'Disable' : 'Enable'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tasks and Logs */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Pending Tasks</h2>
            <TaskList />
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
            <AutomationLogs />
          </div>
        </div>
      </div>

      <AutomationForm
        automation={selectedAutomation}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedAutomation(undefined);
        }}
        onSubmit={loadAutomations}
      />
    </div>
  );
}