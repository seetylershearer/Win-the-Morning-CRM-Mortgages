// Utility functions for handling contact-related actions
export function handlePhoneClick(phone: string | null | undefined, e: React.MouseEvent) {
  e.preventDefault();
  if (!phone) return;
  
  const cleanPhone = phone.replace(/\D/g, '');
  window.location.href = `tel:${cleanPhone}`;
}

export function handleEmailClick(email: string | null | undefined, e: React.MouseEvent) {
  e.preventDefault();
  if (!email) return;
  
  window.location.href = `mailto:${email}`;
}