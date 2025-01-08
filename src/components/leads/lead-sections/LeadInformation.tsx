import { useState } from 'react';
import { User, Mail, Phone, Pencil } from 'lucide-react';
import { UpdateLeadDialog } from '../UpdateLeadDialog';
import type { Lead } from '../../../types';
import { formatPhone } from '../../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../../utils/contactHandlers';

interface LeadInformationProps {
  lead: Lead;
  onUpdate?: () => void;
}

export function LeadInformation({ lead, onUpdate }: LeadInformationProps) {
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium">Lead Information</h2>
          <button
            onClick={() => setIsUpdateDialogOpen(true)}
            className="flex items-center gap-2 text-sm text-brightBlue hover:text-deepBlue"
          >
            <Pencil className="w-4 h-4" />
            Update
          </button>
        </div>

        <div className="space-y-6">
          {/* Primary Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 flex-shrink-0 text-gray-400" />
              <div className="min-w-0 flex-1">
                <div className="text-sm text-gray-500">Name</div>
                <div className="font-medium truncate" title={`${lead.first_name} ${lead.last_name}`}>
                  {lead.first_name} {lead.last_name}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 flex-shrink-0 text-gray-400" />
              <div className="min-w-0 flex-1">
                <div className="text-sm text-gray-500">Phone</div>
                <a 
                  href={`tel:${lead.phone}`}
                  onClick={(e) => handlePhoneClick(lead.phone, e)}
                  className="font-medium hover:text-brightBlue truncate block"
                  title={formatPhone(lead.phone)}
                >
                  {formatPhone(lead.phone)}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 flex-shrink-0 text-gray-400" />
              <div className="min-w-0 flex-1">
                <div className="text-sm text-gray-500">Email</div>
                <a 
                  href={`mailto:${lead.email}`}
                  onClick={(e) => handleEmailClick(lead.email, e)}
                  className="font-medium hover:text-brightBlue truncate block"
                  title={lead.email || ''}
                >
                  {lead.email}
                </a>
              </div>
            </div>
          </div>

          {/* Co-Borrower */}
          {(lead.co_first_name || lead.co_last_name) && (
            <div className="space-y-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 flex-shrink-0 text-gray-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-gray-500">Co-Borrower</div>
                  <div className="font-medium truncate" title={`${lead.co_first_name} ${lead.co_last_name}`}>
                    {lead.co_first_name} {lead.co_last_name}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-gray-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-gray-500">Phone</div>
                  <a 
                    href={`tel:${lead.co_phone}`}
                    onClick={(e) => handlePhoneClick(lead.co_phone, e)}
                    className="font-medium hover:text-brightBlue truncate block"
                    title={formatPhone(lead.co_phone)}
                  >
                    {formatPhone(lead.co_phone)}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-gray-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-gray-500">Email</div>
                  <a 
                    href={`mailto:${lead.co_email}`}
                    onClick={(e) => handleEmailClick(lead.co_email, e)}
                    className="font-medium hover:text-brightBlue truncate block"
                    title={lead.co_email || ''}
                  >
                    {lead.co_email}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <UpdateLeadDialog
        lead={lead}
        isOpen={isUpdateDialogOpen}
        onClose={() => setIsUpdateDialogOpen(false)}
        onUpdate={() => {
          onUpdate?.();
          setIsUpdateDialogOpen(false);
        }}
      />
    </>
  );
}