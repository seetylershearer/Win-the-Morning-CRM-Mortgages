import { Tag, DollarSign, Calendar, ListChecks, User, Mail, Phone } from 'lucide-react';
import type { Lead } from '../../../types';

interface LeadDetailsProps {
  lead: Lead;
}

export function LeadDetails({ lead }: LeadDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Status Section */}
      <div className="bg-red-50 rounded-lg p-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <Tag className="w-5 h-5 text-red-600" />
            <div>
              <div className="text-sm text-red-600">Lead Status</div>
              <div className="font-medium">{lead.status}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-red-600" />
            <div>
              <div className="text-sm text-red-600">Loan Amount</div>
              <div className="font-medium">
                {lead.loan_amount?.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  minimumFractionDigits: 0
                })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-red-600" />
            <div>
              <div className="text-sm text-red-600">Est. Close Date</div>
              <div className="font-medium">
                {lead.estimated_close_date ? new Date(lead.estimated_close_date).toLocaleDateString() : 'Not set'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ListChecks className="w-5 h-5 text-red-600" />
            <div>
              <div className="text-sm text-red-600">Pipeline Status</div>
              <div className="font-medium">{lead.pipeline_status}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lead Information */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-lg font-medium mb-6">Lead Information</h2>
        <div className="space-y-6">
          {/* Primary Contact */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Name</div>
                <div className="font-medium">{lead.first_name} {lead.last_name}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Email</div>
                <div className="font-medium">{lead.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Phone</div>
                <div className="font-medium">{lead.phone}</div>
              </div>
            </div>
          </div>

          {/* Co-Borrower */}
          {(lead.co_first_name || lead.co_last_name) && (
            <div className="grid grid-cols-2 gap-6 pt-6 border-t">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Co-Borrower</div>
                  <div className="font-medium">{lead.co_first_name} {lead.co_last_name}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium">{lead.co_email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="font-medium">{lead.co_phone}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}