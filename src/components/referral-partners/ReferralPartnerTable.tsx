import { Link } from 'react-router-dom';
import { formatPhone } from '../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../utils/contactHandlers';
import type { ReferralPartner } from '../../types';

interface ReferralPartnerTableProps {
  partners: ReferralPartner[];
}

const TABLE_HEADERS = [
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'company', label: 'Company' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email' },
  { key: 'contact_status', label: 'Status' },
  { key: 'last_reached', label: 'Last Reached' },
  { key: 'notes', label: 'Notes' }
] as const;

export function ReferralPartnerTable({ partners }: ReferralPartnerTableProps) {
  const formatValue = (value: any, key: string, partner: ReferralPartner) => {
    if (value === null || value === undefined) return '-';

    switch (key) {
      case 'first_name':
        return (
          <Link
            to={`/referral-partners/${partner.id}`}
            className="text-brightBlue hover:text-deepBlue hover:underline"
          >
            {value}
          </Link>
        );
      case 'phone':
        return (
          <a
            href={`tel:${value}`}
            onClick={(e) => handlePhoneClick(value, e)}
            className="text-brightBlue hover:text-deepBlue hover:underline"
          >
            {formatPhone(value)}
          </a>
        );
      case 'email':
        return (
          <a
            href={`mailto:${value}`}
            onClick={(e) => handleEmailClick(value, e)}
            className="text-brightBlue hover:text-deepBlue hover:underline"
          >
            {value}
          </a>
        );
      case 'last_reached':
        return value ? new Date(value).toLocaleDateString() : '-';
      default:
        return value;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50/50">
          <tr>
            {TABLE_HEADERS.map(({ key, label }) => (
              <th 
                key={key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {partners.map((partner) => (
            <tr key={partner.id} className="hover:bg-gray-50">
              {TABLE_HEADERS.map(({ key }) => (
                <td 
                  key={key}
                  className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap"
                >
                  {formatValue(partner[key as keyof ReferralPartner], key, partner)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}