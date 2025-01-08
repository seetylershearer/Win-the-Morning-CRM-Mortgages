export function formatPoints(value: number): string {
  // Convert common decimals to fractions
  if (value === 0.33 || value === 0.34) return '1/3';
  if (value === 0.66 || value === 0.67) return '2/3';
  if (value === 0.25) return '1/4';
  if (value === 0.5) return '1/2';
  if (value === 0.75) return '3/4';
  
  // For whole numbers or other decimals
  return value.toFixed(0);
}