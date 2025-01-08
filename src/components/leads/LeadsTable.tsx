import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Lead } from '../../types';

interface LeadsTableProps {
  leads: Lead[];
}

export function LeadsTable({ leads }: LeadsTableProps) {
  const [sortField, setSortField] = useState<keyof Lead>('created_at');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const headers = [
    { key: 'first_name', label: 'First Name' },
    { key: 'last_name', label: 'Last Name' },
    { key: 'status', label: 'Lead Status' },
    { key: 'updated_at', label: 'Modified Date' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'lead_source', label: 'Lead Source' },
    { key: 'pipeline_status', label: 'Pipeline Status' },
    { key: 'referral_partner_id', label: 'Referral Partner' },
    { key: 'purchase_price', label: 'Purchase Price' },
    { key: 'loan_amount', label: 'Loan Amount' },
    { key: 'interest_rate', label: 'Interest Rate' },
    { key: 'loan_type', label: 'Loan Type' },
    { key: 'property_address', label: 'Property Address' },
    { key: 'income', label: 'Income' },
    { key: 'assets', label: 'Assets' },
    { key: 'credit_score', label: 'Credit Score' },
    { key: 'estimated_close_date', label: 'Est. Closing Date' }
  ] as const;

  const handleSort = (field: keyof Lead) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatValue = (value: any, field: keyof Lead) => {
    if (value === null || value === undefined) return '-';
    
    switch (field) {
      case 'purchase_price':
      case 'loan_amount':
      case 'income':
      case 'assets':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0
        }).format(value);
      case 'interest_rate':
        return `${value}%`;
      case 'updated_at':
      case 'estimated_close_date':
        return new Date(value).toLocaleDateString();
      default:
        return value;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            {headers.map(({ key, label }) => (
              <th
                key={key}
                onClick={() => handleSort(key)}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center space-x-1">
                  <span>{label}</span>
                  <div className="flex flex-col">
                    <ChevronUp className={`w-3 h-3 ${sortField === key && sortDirection === 'asc' ? 'text-indigo-600' : 'text-gray-400'}`} />
                    <ChevronDown className={`w-3 h-3 ${sortField === key && sortDirection === 'desc' ? 'text-indigo-600' : 'text-gray-400'}`} />
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-gray-50">
              {headers.map(({ key }) => (
                <td key={key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatValue(lead[key], key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}