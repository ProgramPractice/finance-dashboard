export function toNum(value: string | number): number {
  return typeof value === 'number' ? value : parseFloat(value);
}

export function formatCurrency(value: string | number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(toNum(value));
}

export function formatDate(iso: string): string {
  const datePart = iso.slice(0, 10);
  return new Date(datePart + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
