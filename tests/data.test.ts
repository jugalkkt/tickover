import { expect, test } from 'vitest';
import { services } from '../src/data/services';
import { symptoms } from '../src/data/symptoms';
import { garageSchema } from '../src/lib/seo';

test('the MOT costs £45 for every car, below the £54.85 legal maximum', () => {
  expect(Object.values(services.find((s) => s.id === 'mot')!.prices)).toEqual([45, 45, 45]);
});
test.each(['grinding', 'red-light', 'burning', 'overheating'])('%s means stop driving', (id) => {
  expect(symptoms.find((s) => s.id === id)?.advice).toBe('stop');
});
test('every symptom has causes and something to do', () => {
  for (const s of symptoms) { expect(s.causes.length).toBeGreaterThan(0); expect(s.action.length).toBeGreaterThan(20); }
  expect(new Set(symptoms.map((s) => s.id)).size).toBe(symptoms.length);
});
test('a noise is booked as a safety check, a warning light as a fault-code check', () => {
  for (const s of symptoms.filter((x) => x.advice === 'soon')) expect(s.book).toBe(s.id === 'amber-light' ? 'diagnostics' : 'check');
  expect(services.some((s) => s.id === 'check')).toBe(true);
});
test('business data is an AutoRepair in Bristol without ratings', () => {
  const s: any = garageSchema('https://example.com/t');
  expect(s['@type']).toBe('AutoRepair');
  expect(s.address.addressLocality).toBe('Bristol');
  expect(s.address.streetAddress).toBeUndefined();
  expect(s.openingHoursSpecification).toHaveLength(2);
  expect(JSON.stringify(s)).not.toMatch(/aggregateRating|review/i);
});
