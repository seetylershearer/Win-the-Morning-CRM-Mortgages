import { User, Mail, Phone, Building } from 'lucide-react';
import type { Lead } from '../../../types';
import { formatPhone } from '../../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../../utils/contactHandlers';

interface ReferralPartnerProps {
  lead: Lead;
}

export function ReferralPartner({ lead }: ReferralPartnerProps) {
  const referralContact = lead.referral_contacts;

  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-lg font-medium text-blue-900 mb-6">Referral Partner</h2>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <User className="w-5 h-5 text-gray-400" />
          <div>
            <div className="text-sm text-gray-500">Name</div>
            <div className="font-medium">
              {referralContact ? (
                `${referralContact.first_name} ${referralContact.last_name}`
              ) : (
                '-'
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-gray-400" />
          <div>
            <div className="text-sm text-gray-500">Phone</div>
            {referralContact?.phone ? (
              <a
                href={`tel:${referralContact.phone}`}
                onClick={(e) => handlePhoneClick(referralContact.phone, e)}
                className="font-medium hover:text-brightBlue"
              >
                {formatPhone(referralContact.phone)}
              </a>
            ) : (
              <div className="font-medium">-</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-gray-400" />
          <div>
            <div className="text-sm text-gray-500">Email</div>
            {referralContact?.email ? (
              <a
                href={`mailto:${referralContact.email}`}
                onClick={(e) => handleEmailClick(referralContact.email, e)}
                className="font-medium hover:text-brightBlue"
              >
                {referralContact.email}
              </a>
            ) : (
              <div className="font-medium">-</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Building className="w-5 h-5 text-gray-400" />
          <div>
            <div className="text-sm text-gray-500">Company</div>
            <div className="font-medium">
              {referralContact?.company || '-'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}