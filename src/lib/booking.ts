import { garage } from '../data/garage';
import { carSizes, services } from '../data/services';

const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export function parseDate(date: string): Date | null {
  const d = new Date(`${date}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(d.getTime()) && d.toISOString().startsWith(date) ? d : null;
}
export const longDate = (date: string): string =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).replace(',', '');
/** "YYYY-MM-DD HH:MM" on the garage's own clock. */
export const garageNow = (now: Date): string =>
  now.toLocaleString('sv-SE', { timeZone: 'Europe/London', dateStyle: 'short', timeStyle: 'short' });

/** Half-hourly drop-off times, the last one half an hour before closing. */
export function slotsFor(date: string): string[] {
  const day = parseDate(date)?.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
  const hours = garage.hours.find((h) => day && h.days.includes(day));
  const slots: string[] = [];
  if (hours && !garage.closed.includes(date)) for (let m = toMinutes(hours.opens); m < toMinutes(hours.closes); m += 30) slots.push(toTime(m));
  return slots;
}
export const openSlots = (date: string, now: Date): string[] =>
  slotsFor(date).filter((t) => `${date} ${t}` > garageNow(now));

/** First day with a free slot, from today or from `after` if that is later. */
export function firstOpenDate(now: Date, after = ''): string {
  const today = garageNow(now).slice(0, 10);
  const d = new Date(`${after > today ? after : today}T00:00:00Z`);
  while (!openSlots(d.toISOString().slice(0, 10), now).length) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function validateBooking(input: { service: string; size: string; date: string; time: string }, now: Date): string[] {
  const errors: string[] = [];
  if (!services.some((s) => s.id === input.service)) errors.push('Choose a service.');
  if (!Object.hasOwn(carSizes, input.size)) errors.push('Choose a car size.');
  if (!parseDate(input.date)) errors.push('Choose a date.');
  else if (input.date < garageNow(now).slice(0, 10)) errors.push('That date has passed. Choose a later one.');
  else if (!openSlots(input.date, now).length) {
    const why = parseDate(input.date)!.getUTCDay() === 0 ? 'We are closed on Sundays' : slotsFor(input.date).length ? 'There are no times left that day' : 'We are closed that day';
    errors.push(`${why}. The next open day is ${longDate(firstOpenDate(now, input.date))}.`);
  }
  else if (!openSlots(input.date, now).includes(input.time)) errors.push('Choose one of the times shown.');
  return errors;
}
