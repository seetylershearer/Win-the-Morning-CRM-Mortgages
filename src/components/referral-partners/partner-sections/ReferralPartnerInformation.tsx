import { useState } from 'react';
import { User, Mail, Phone, MapPin, Pencil } from 'lucide-react';
import { UpdateReferralPartnerDialog } from '../UpdateReferralPartnerDialog';
import type { ReferralPartner } from '../../../types';
import { formatPhone } from '../../../utils/formatters';
import { handlePhoneClick, handleEmailClick } from '../../../utils/contactHandlers';

interface ReferralPartnerInformationProps {
  partner: ReferralPartner;
  onUpdate?: () => void;
}

export function ReferralPartnerInformation({ partner, onUpdate }: ReferralPartnerInformationProps) {
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium">Partner Information</h2>
          <button
            onClick={() => setIsUpdateDialogOpen(true)}
            className="flex items-center gap-2 text-sm text-brightBlue hover:text-deepBlue"
          >
            <Pencil className="w-4 h-4" />
            Update
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 flex-shrink-0 text-gray-400" />
            <div className="min-w-0 flex-1">
              <div className="text-sm text-gray-500">Name</div>
              <div className="font-medium truncate">
                {partner.first_name} {partner.last_name}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 flex-shrink-0 text-gray-400" />
            <div className="min-w-0 flex-1">
              <div className="text-sm text-gray-500">Phone</div>
              {partner.phone ? (
                <a
                  href={`tel:${partner.phone}`}
                  onClick={(e) => handlePhoneClick(partner.phone, e)}
                  className="font-medium hover:text-brightBlue truncate block"
                >
                  {formatPhone(partner.phone)}
                </a>
              ) : (
                <div className="font-medium">-</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 flex-shrink-0 text-gray-400" />
            <div className="min-w-0 flex-1">
              <div className="text-sm text-gray-500">Email</div>
              {partner.email ? (
                <a
                  href={`mailto:${partner.email}`}
                  onClick={(e) => handleEmailClick(partner.email, e)}
                  className="font-medium hover:text-brightBlue truncate block"
                >
                  {partner.email}
                </a>
              ) : (
                <div className="font-medium">-</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 flex-shrink-0 text-gray-400" />
            <div className="min-w-0 flex-1">
              <div className="text-sm text-gray-500">Address</div>
              <div className="font-medium truncate">
                {partner.address || '-'}
              </div>
            </div>
          </div>

          {partner.notes && (
            <div className="pt-4 border-t">
              <div className="text-sm text-gray-500 mb-2">Notes</div>
              <div className="text-sm whitespace-pre-wrap">
                {partner.notes}
              </div>
            </div>
          )}
        </div>
      </div>

      <UpdateReferralPartnerDialog
        partner={partner}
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