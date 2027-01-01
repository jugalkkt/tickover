import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { site } from '../src/data/site';
// Run `npm run build` first: these checks read the finished site.
const pages = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(`dist/${p}`, 'utf8')]));
const base = new URL(site.url).pathname.replace(/\/$/, '');
const pick = (h: string, r: RegExp) => h.match(r)?.[1];

test('all seven pages are built', () => expect(pages).toHaveLength(7));
test('titles and descriptions are unique', () => {
  for (const r of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/]) {
    const found = Object.values(html).map((h) => pick(h, r));
    expect(found.every(Boolean)).toBe(true);
    expect(new Set(found).size).toBe(pages.length);
  }
});
test.each(pages)('%s is labelled, unindexed and safe', (p) => {
  const h = html[p];
  expect(h.match(/<h1[\s>]/g)).toHaveLength(1);
  expect(h).toContain('Concept site. Tickover is not a real garage.');
  expect(h).toContain('<meta name="robots" content="noindex">');
  expect(h).not.toMatch(/tel:|wa\.me|aggregateRating/);
  expect(h).toContain('rel="canonical"');
});
test.each(pages)('%s has no broken internal links or files', (p) => {
  for (const [, url] of html[p].matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    expect(url.startsWith(`${base}/`), url).toBe(true);
    const path = url.slice(base.length).split(/[?#]/)[0];
    expect(existsSync(`dist${path.endsWith('/') ? `${path}index.html` : path}`), url).toBe(true);
  }
});
test('the home page has business data and the MOT page names the place and price', () => {
  expect(JSON.parse(pick(html['index.html'], /application\/ld\+json">(.*?)<\/script>/s)!)['@type']).toBe('AutoRepair');
  expect(pick(html['mot/index.html'], /<title>(.*?)<\/title>/)).toBe('£45 MOT in Bedminster, Bristol | Tickover');
});
test('prices and driving advice are readable without JavaScript', () => {
  for (const p of ['£129', '£149', '£179']) expect(html['servicing/index.html']).toContain(p);
  expect(html['noises/index.html'].match(/Stop driving/g)!.length).toBeGreaterThanOrEqual(4);
});
test('nobody is asked for a registration number', () => {
  for (const h of Object.values(html)) expect(h).not.toMatch(/name="(reg|registration|plate)"/i);
});
test('the share image exists', () => expect(existsSync('dist/share.png')).toBe(true));
