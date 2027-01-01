export const carSizes = { small: 'Small car', family: 'Family car', large: 'Large car or van' } as const;
export type CarSize = keyof typeof carSizes;
export interface Service { id: string; name: string; summary: string; prices: Record<CarSize, number>; includes: string[] }
const s = (id: string, name: string, small: number, family: number, large: number, summary: string, includes: string[]): Service =>
  ({ id, name, summary, includes, prices: { small, family, large } });

export const services: Service[] = [
  s('mot', 'MOT', 45, 45, 45, 'The yearly safety test. Same price for cars and vans up to 3,000kg.', ['About an hour', 'Results explained in plain English']),
  s('interim', 'Interim service', 129, 149, 179, 'Every six months or 6,000 miles, if you drive a lot.', ['Engine oil and filter', 'Fluids topped up', 'Brake and tyre check']),
  s('full', 'Full service', 199, 229, 269, 'Once a year for most cars.', ['Everything in an interim service', 'Air and cabin filters', 'Battery, steering and suspension checks']),
  s('brakes', 'Front brake pads', 119, 139, 169, 'Parts and fitting for both front wheels.', ['New pads', 'Discs measured', 'Road test']),
  s('check', 'Safety check', 39, 39, 39, 'For a noise, a knock or a smell. We find it and price the fix.', ['Brakes, steering and suspension checked', 'Photos of anything worn']),
  s('diagnostics', 'Warning light check', 48, 48, 48, 'We read the fault, find the cause and price the fix.', ['Fault codes read', 'A written price before any repair']),
  s('aircon', 'Air con recharge', 69, 69, 79, 'For when cold air turns lukewarm. R134a systems.', ['Leak test', 'Gas and oil refilled']),
];
