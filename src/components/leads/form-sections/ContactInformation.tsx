import { Input } from '../../ui/Input';
import type { NewLead } from '../../../types';

interface ContactInformationProps {
  lead: NewLead;
  onChange: (field: keyof NewLead) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ContactInformation({ lead, onChange }: ContactInformationProps) {
  return (
    <section className="bg-white p-6 rounded-lg shadow-sm w-full">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Contact Information</h3>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input
            label="First Name"
            required
            value={lead.first_name}
            onChange={onChange('first_name')}
          />
          <Input
            label="Last Name"
            required
            value={lead.last_name}
            onChange={onChange('last_name')}
          />
          <Input
            label="Phone"
            type="tel"
            value={lead.phone}
            onChange={onChange('phone')}
          />
          <Input
            label="Email"
            type="email"
            value={lead.email}
            onChange={onChange('email')}
          />
        </div>
        <div className="space-y-4">
          <Input
            label="Co-Borrower First Name"
            value={lead.co_first_name}
            onChange={onChange('co_first_name')}
          />
          <Input
            label="Co-Borrower Last Name"
            value={lead.co_last_name}
            onChange={onChange('co_last_name')}
          />
          <Input
            label="Co-Borrower Phone"
            type="tel"
            value={lead.co_phone}
            onChange={onChange('co_phone')}
          />
          <Input
            label="Co-Borrower Email"
            type="email"
            value={lead.co_email}
            onChange={onChange('co_email')}
          />
        </div>
      </div>
    </section>
  );
}