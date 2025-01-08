// Contact type definitions with colors
export const CONTACT_TYPES = {
  'top_10_realtor': { title: 'Top 10 Realtors', color: 'bg-green-50' },
  'top_50_realtor': { title: 'Top 50 Realtors', color: 'bg-blue-50' },
  'top_200_realtor': { title: 'Top 200 Realtors', color: 'bg-purple-50' },
  'financial_advisor': { title: 'Financial Advisors', color: 'bg-orange-50' },
  'insurance_agent': { title: 'Insurance Agents', color: 'bg-yellow-50' },
  'past_client': { title: 'Past Clients', color: 'bg-pink-50' },
  'user_contacts': { title: 'User Contacts', color: 'bg-teal-50' },
  'title_rep': { title: 'Title Reps', color: 'bg-blue-100' }
} as const;

export const CONTACT_STATUS_OPTIONS = [
  { value: 'New Referral Partner', label: 'New Referral Partner', color: 'bg-gray-100' },
  { value: 'Hot - Referred Now or last 3 months', label: 'Hot - Referred Now or last 3 months', color: 'bg-red-100' },
  { value: 'Nurt - Referred 3 to 6 months', label: 'Nurt - Referred 3 to 6 months', color: 'bg-green-100' },
  { value: 'Qual - No reach in 6+ months', label: 'Qual - No reach in 6+ months', color: 'bg-yellow-100' }
] as const;

export type ContactType = keyof typeof CONTACT_TYPES;
export type ContactStatus = typeof CONTACT_STATUS_OPTIONS[number]['value'];

// Default values
export const DEFAULT_CONTACT_TYPE = 'user_contacts';
export const DEFAULT_CONTACT_STATUS = 'New Referral Partner';