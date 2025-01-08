export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          user_id: string;
          first_name: string;
          last_name: string;
          co_first_name: string | null;
          co_last_name: string | null;
          email: string | null;
          co_email: string | null;
          phone: string | null;
          co_phone: string | null;
          status: string;
          lead_source: string;
          pipeline_status: string;
          purchase_price: number | null;
          loan_amount: number | null;
          current_mortgage: number | null;
          desired_payment: number | null;
          interest_rate: number | null;
          loan_type: string | null;
          income: number | null;
          income_notes: string | null;
          down_payment: number | null;
          assets_notes: string | null;
          credit_score: number | null;
          credit_notes: string | null;
          estimated_close_date: string | null;
          referral_contact_id: string | null;
          buyers_agent: string | null;
          sellers_agent: string | null;
          insurance_agent: string | null;
          title_company: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      referral_contacts: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          contact_type: string;
          company: string | null;
          contact_status: string | null;
          phone: string | null;
          email: string | null;
          last_reached: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      activity_logs: {
        Row: {
          id: string;
          lead_id: string;
          user_id: string;
          type: 'text' | 'call' | 'email' | 'note';
          content: string;
          scheduled_for: string | null;
          created_at: string;
          updated_at: string;
        };
      };
    };
  };
}