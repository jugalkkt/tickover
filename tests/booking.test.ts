import { expect, test } from 'vitest';
import { firstOpenDate, slotsFor, validateBooking } from '../src/lib/booking';

const now = new Date('2027-01-08T10:10:00Z'); // a Friday
const ok = { service: 'mot', size: 'small', date: '2027-01-08', time: '14:00' };

test('weekday, Saturday and Sunday hours', () => {
  expect(slotsFor('2027-01-08')[0]).toBe('08:00');
  expect(slotsFor('2027-01-08').at(-1)).toBe('17:00');
  expect(slotsFor('2027-01-09')[0]).toBe('08:30');
  expect(slotsFor('2027-01-09').at(-1)).toBe('12:30');
  expect(slotsFor('2027-01-10')).toEqual([]);
});
test('the form opens on the next day with space', () => {
  expect(firstOpenDate(now)).toBe('2027-01-08');
  expect(firstOpenDate(new Date('2027-01-09T12:45:00Z'))).toBe('2027-01-11');
  expect(firstOpenDate(new Date('2027-07-09T16:30:00Z'))).toBe('2027-07-10'); // 17:30 in British summer time
});
test('a good booking passes', () => expect(validateBooking(ok, now)).toEqual([]));
test('Sundays name the next open day', () => {
  expect(validateBooking({ ...ok, date: '2027-01-10', time: '' }, now)).toEqual(['We are closed on Sundays. The next open day is Monday 11 January.']);
});
test('past times, past dates and bad dates are refused', () => {
  expect(validateBooking({ ...ok, time: '09:00' }, now)).toHaveLength(1);
  expect(validateBooking({ ...ok, date: '2027-01-07' }, now)).toEqual(['That date has passed. Choose a later one.']);
  expect(validateBooking({ ...ok, date: '' }, now)).toEqual(['Choose a date.']);
  expect(validateBooking({ ...ok, date: '2027-02-30' }, now)).toEqual(['Choose a date.']);
});
test('unknown services and sizes are refused', () => {
  expect(validateBooking({ ...ok, service: 'x' }, now)).toHaveLength(1);
  expect(validateBooking({ ...ok, size: 'x' }, now)).toHaveLength(1);
});
test('a day with no times left names the next open day', () => {
  const late = new Date('2027-01-09T14:00:00Z'); // Saturday, after closing
  expect(validateBooking({ ...ok, date: '2027-01-09', time: '' }, late)).toEqual(['There are no times left that day. The next open day is Monday 11 January.']);
});
test.each(['2027-01-01', '2027-03-26', '2027-12-25', '2027-12-27'])('%s is a holiday', (d) => expect(slotsFor(d)).toEqual([]));
test('holidays name the next open day', () => {
  expect(validateBooking({ ...ok, date: '2027-03-26', time: '' }, now)).toEqual(['We are closed that day. The next open day is Saturday 27 March.']);
});
