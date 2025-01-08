import { supabase } from '../lib/supabase';
import { DEFAULT_CONTACT_TYPE, DEFAULT_CONTACT_STATUS } from '../utils/referralPartnerTypes';
import type { ReferralPartner, ActivityLog } from '../types';

export async function fetchReferralContacts() {
  const { data, error } = await supabase
    .from('referral_contacts')
    .select('*')
    .order('first_name', { ascending: true });

  if (error) throw error;
  return data;
}

export async function fetchReferralPartnerDetails(partnerId: string) {
  const { data, error } = await supabase
    .from('referral_contacts')
    .select('*')
    .eq('id', partnerId)
    .single();

  if (error) throw error;
  
  // Ensure default values are set
  return {
    ...data,
    contact_type: data.contact_type || DEFAULT_CONTACT_TYPE,
    contact_status: data.contact_status || DEFAULT_CONTACT_STATUS
  };
}

export async function createReferralContact(contact: {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  company?: string;
  contact_type: string;
}) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) throw new Error('No authenticated user');

  const { data, error } = await supabase
    .from('referral_contacts')
    .insert([{
      ...contact,
      user_id: session.user.id,
      contact_status: DEFAULT_CONTACT_STATUS,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateReferralPartner(
  partnerId: string, 
  updates: Partial<ReferralPartner>
) {
  const { error } = await supabase
    .from('referral_contacts')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', partnerId);

  if (error) throw error;
}

export async function fetchPartnerActivities(partnerId: string): Promise<ActivityLog[]> {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('partner_id', partnerId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}