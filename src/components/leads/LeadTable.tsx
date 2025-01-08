import { Link, useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate, formatPhone } from '../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../utils/contactHandlers';
import type { Lead } from '../../types';

interface LeadTableProps {
  leads: (Lead | null)[];
}

export function LeadTable({ leads }: LeadTableProps) {
  const navigate = useNavigate();

  const handleRowClick = (leadId: string) => {
    navigate(`/leads/${leadId}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">First Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lead Source</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pipeline Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {leads.map((lead, index) => (
            <tr 
              key={lead?.id || index}
              onClick={() => lead?.id && handleRowClick(lead.id)}
              className={`${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              } cursor-pointer hover:bg-gray-100`}
            >
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead?.first_name || '-'}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead?.last_name || '-'}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {lead?.phone ? (
                  <a
                    href={`tel:${lead.phone}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePhoneClick(lead.phone, e);
                    }}
                    className="text-brightBlue hover:text-deepBlue hover:underline"
                  >
                    {formatPhone(lead.phone)}
                  </a>
                ) : '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {lead?.email ? (
                  <a
                    href={`mailto:${lead.email}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEmailClick(lead.email, e);
                    }}
                    className="text-brightBlue hover:text-deepBlue hover:underline"
                  >
                    {lead.email}
                  </a>
                ) : '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead?.status || '-'}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead?.lead_source || '-'}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead?.pipeline_status || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}