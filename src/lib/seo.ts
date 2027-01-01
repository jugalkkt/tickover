import { garage } from '../data/garage';
import { site } from '../data/site';

/** Google's structured data. A real garage would add a phone number, street address and photos. */
export const garageSchema = (siteUrl: string): object => ({
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: site.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/share.png`,
  priceRange: '££',
  currenciesAccepted: 'GBP',
  address: { '@type': 'PostalAddress', addressLocality: garage.city, addressCountry: 'GB' },
  areaServed: `${garage.area}, ${garage.city}`,
  openingHoursSpecification: garage.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
});
