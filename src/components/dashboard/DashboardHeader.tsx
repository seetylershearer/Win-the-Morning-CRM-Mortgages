import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { NewLeadDialog } from '../leads/NewLeadDialog';
import { NewReferralDialog } from './NewReferralDialog';
import { NewTodoDialog } from './NewTodoDialog';

export function DashboardHeader() {
  const [isLeadDialogOpen, setIsLeadDialogOpen] = useState(false);
  const [isReferralDialogOpen, setIsReferralDialogOpen] = useState(false);
  const [isTodoDialogOpen, setIsTodoDialogOpen] = useState(false);

  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      <Button
        onClick={() => setIsLeadDialogOpen(true)}
        className="flex items-center justify-center gap-2 h-24 text-lg"
      >
        <Plus className="w-6 h-6" />
        New Lead
      </Button>

      <Button
        onClick={() => setIsReferralDialogOpen(true)}
        className="flex items-center justify-center gap-2 h-24 text-lg"
      >
        <Plus className="w-6 h-6" />
        New Referral Partner
      </Button>

      <Button
        onClick={() => setIsTodoDialogOpen(true)}
        className="flex items-center justify-center gap-2 h-24 text-lg"
      >
        <Plus className="w-6 h-6" />
        New To-Do
      </Button>

      <NewLeadDialog
        isOpen={isLeadDialogOpen}
        onClose={() => setIsLeadDialogOpen(false)}
      />

      <NewReferralDialog
        isOpen={isReferralDialogOpen}
        onClose={() => setIsReferralDialogOpen(false)}
      />

      <NewTodoDialog
        isOpen={isTodoDialogOpen}
        onClose={() => setIsTodoDialogOpen(false)}
      />
    </div>
  );
}