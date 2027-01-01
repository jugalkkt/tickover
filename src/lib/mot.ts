/** GOV.UK: you can test up to one month minus a day early and keep the same renewal date. */
export function earliestMotDate(expiry: string): string {
  const [y, m, d] = expiry.split('-').map(Number);
  const daysInPreviousMonth = new Date(Date.UTC(y, m - 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 2, Math.min(d, daysInPreviousMonth) + 1)).toISOString().slice(0, 10);
}
export const motStatus = (expiry: string, today: string): 'expired' | 'test-now' | 'too-early' =>
  today > expiry ? 'expired' : today >= earliestMotDate(expiry) ? 'test-now' : 'too-early';
