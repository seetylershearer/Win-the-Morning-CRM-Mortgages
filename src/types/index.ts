// Lead Types
export interface Lead {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  co_first_name?: string;
  co_last_name?: string;
  email?: string;
  co_email?: string;
  phone?: string;
  co_phone?: string;
  status: string;
  lead_source: string;
  pipeline_status: string;
  purchase_price?: number;
  loan_amount?: number;
  current_mortgage?: number;
  desired_payment?: number;
  interest_rate?: number;
  loan_type?: string;
  income?: number;
  income_notes?: string;
  down_payment?: number;
  assets_notes?: string;
  credit_score?: number;
  credit_notes?: string;
  estimated_close_date?: string;
  referral_contact_id?: string;
  buyers_agent?: string;
  sellers_agent?: string;
  insurance_agent?: string;
  title_company?: string;
  created_at: string;
  updated_at: string;
  referral_contacts?: ReferralContact;
}

export type NewLead = Omit<Lead, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

// Update ReferralContact type
export interface ReferralContact {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  contact_type: string;
  contact_status: string;
  last_reached: string | null;
  notes: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
}

// Update NewReferralContact type
export interface NewReferralContact {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  company?: string;
  contact_type: string;
  contact_status?: string;
  notes?: string;
  address?: string;
}

// Add ActivityLog type
export interface ActivityLog {
  id: string;
  user_id: string;
  lead_id?: string;
  partner_id?: string;
  type: 'text' | 'call' | 'email' | 'note';
  content: string;
  scheduled_at: string | null;
  completed: boolean;
  points: number;
  created_at: string;
  updated_at: string;
}

// Add ReferralPartner type alias
export type ReferralPartner = ReferralContact;