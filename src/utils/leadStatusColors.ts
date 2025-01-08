export const LEAD_STATUS_COLORS = {
  'New Lead': 'bg-gray-50',
  'Qual - No Reach': 'bg-yellow-50',
  'Hot - Now to 3 Months': 'bg-red-50',
  'Nurt - 3 to 6 Months': 'bg-green-50',
  'Watch - 6+ Months': 'bg-blue-50',
  'Pend - in contract': 'bg-purple-50',
  'Close - Funded': 'bg-green-100',
  'Arch - Not Interested': 'bg-gray-200'
} as const;

export type LeadStatus = keyof typeof LEAD_STATUS_COLORS;