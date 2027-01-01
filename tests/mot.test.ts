import { expect, test } from 'vitest';
import { earliestMotDate, motStatus } from '../src/lib/mot';

test.each([
  ['2027-05-15', '2027-04-16'], // the example on GOV.UK
  ['2027-03-31', '2027-03-01'],
  ['2028-03-29', '2028-03-01'],
  ['2027-01-10', '2026-12-11'],
])('an MOT ending %s can be renewed from %s', (expiry, earliest) => {
  expect(earliestMotDate(expiry)).toBe(earliest);
});
test('status changes on the right days', () => {
  expect(motStatus('2027-05-15', '2027-04-15')).toBe('too-early');
  expect(motStatus('2027-05-15', '2027-04-16')).toBe('test-now');
  expect(motStatus('2027-05-15', '2027-05-15')).toBe('test-now');
  expect(motStatus('2027-05-15', '2027-05-16')).toBe('expired');
});
