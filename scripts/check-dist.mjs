// Asserts contact links, analytics attributes and SEO basics in the built page.
// Usage: npm run build && node scripts/check-dist.mjs
import { existsSync, readFileSync } from 'node:fs';

const dist = (path) => new URL(`../dist/${path}`, import.meta.url);
const html = readFileSync(dist('index.html'), 'utf8');
const failures = [];
const expect = (ok, message) => {
	if (!ok) failures.push(message);
};

const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

// S3: WhatsApp links.
const waLinks = anchors.filter((a) => attr(a, 'href')?.startsWith('https://wa.me/'));
expect(waLinks.length >= 5, `expected at least 5 WhatsApp links (hero, pricing, enrollment, menu, sticky), found ${waLinks.length}`);
for (const a of waLinks) {
	const href = attr(a, 'href').replaceAll('&amp;', '&');
	const url = new URL(href);
	expect(url.pathname === '/51986728682', `WhatsApp link with wrong number: ${href}`);
	expect((url.searchParams.get('text') ?? '').startsWith('Hola'), `WhatsApp link without a prefilled message: ${href}`);
	expect(attr(a, 'data-umami-event') === 'whatsapp-click', `WhatsApp link without the Umami event: ${a}`);
	expect(Boolean(attr(a, 'data-umami-event-location')), `WhatsApp link without a location: ${a}`);
}
const pricingLinks = waLinks.filter((a) => attr(a, 'data-umami-event-location') === 'pricing');
expect(pricingLinks.length >= 1, 'expected a pricing WhatsApp link');
for (const a of pricingLinks) {
	expect(Boolean(attr(a, 'data-umami-event-option')), `pricing link without an option: ${a}`);
}

// S3: phone links next to every WhatsApp CTA.
const telLinks = anchors.filter((a) => attr(a, 'href') === 'tel:+51986728682');
expect(telLinks.length >= 3, `expected a phone link in hero, pricing and enrollment, found ${telLinks.length}`);
for (const a of telLinks) {
	expect(attr(a, 'data-umami-event') === 'call-click', `phone link without the Umami event: ${a}`);
}
const lineCount = html.match(/WhatsApp y llamadas: <a/g)?.length ?? 0;
expect(lineCount === telLinks.length, `every phone link should sit in a "WhatsApp y llamadas:" line (${lineCount} lines, ${telLinks.length} links)`);
expect(!/WhatsApp: \+51/.test(html), 'old "WhatsApp: +51" text still present');

// S4: SEO basics.
const SITE = 'https://turing.jahattrinidad.com/';
const meta = (key, value) => html.match(new RegExp(`<meta[^>]*(?:name|property)="${key}"[^>]*content="([^"]*)"`))?.[1] ?? value;
expect(/<html lang="es-PE"/.test(html), 'html lang should be es-PE');
expect((html.match(/<h1[\s>]/g) ?? []).length === 1, `expected exactly one h1, found ${(html.match(/<h1[\s>]/g) ?? []).length}`);
expect(html.includes(`<link rel="canonical" href="${SITE}">`), 'missing canonical link to the site root');
expect(/<title>[^<]{20,65}<\/title>/.test(html), 'title should be 20-65 characters');
expect((meta('description') ?? '').length >= 70, 'meta description should be at least 70 characters');
// Local search term: Peruvian parents search "vacaciones útiles".
expect(/<title>[^<]*Vacaciones útiles[^<]*<\/title>/i.test(html), 'title should include "Vacaciones útiles"');
expect(/vacaciones útiles/i.test(meta('description') ?? ''), 'meta description should include "vacaciones útiles"');
expect(/class="[^"]*hero__eyebrow[^"]*"[^>]*>[^<]*VACACIONES ÚTILES/.test(html), 'hero eyebrow should include "VACACIONES ÚTILES"');
// The hero shows the animated mascot on every viewport, and it respects reduced motion.
const heroArt = html.match(/<img\b[^>]*class="hero__img"[^>]*>/)?.[0] ?? '';
const heroSrc = attr(heroArt, 'src') ?? '';
const heroSvg = heroSrc.endsWith('.svg') && existsSync(dist(heroSrc.slice(1))) ? readFileSync(dist(heroSrc.slice(1)), 'utf8') : '';
expect(/@keyframes/.test(heroSvg), 'hero alpaca should be the animated SVG');
expect(/prefers-reduced-motion: no-preference/.test(heroSvg), 'hero alpaca animation should respect reduced motion');
expect(!/<source\b/.test(html.match(/<picture class="hero__art"[\s\S]*?<\/picture>/)?.[0] ?? ''), 'hero should use one animated image on every viewport');
for (const key of ['og:title', 'og:description', 'og:url', 'og:locale', 'og:image', 'twitter:card']) {
	expect(Boolean(meta(key)), `missing ${key}`);
}
const ogImage = meta('og:image');
if (ogImage) {
	const local = new URL(ogImage).pathname.slice(1);
	expect(existsSync(dist(local)), `og:image file not found in dist: ${local}`);
}
const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
expect(Boolean(ldMatch), 'missing JSON-LD');
if (ldMatch) {
	const graph = JSON.parse(ldMatch[1])['@graph'] ?? [];
	const org = graph.find((node) => node['@type'] === 'EducationalOrganization');
	expect(org?.telephone === '+51986728682', 'JSON-LD organization should carry the phone');
	expect(org?.address?.streetAddress === 'Av. Ilo 510', 'JSON-LD organization should carry the address');
	expect(graph.filter((node) => node['@type'] === 'Course').length === 4, 'JSON-LD should list four courses');
}
expect(existsSync(dist('robots.txt')) && readFileSync(dist('robots.txt'), 'utf8').includes(`Sitemap: ${SITE}sitemap.xml`), 'robots.txt should point to the sitemap');
expect(existsSync(dist('sitemap.xml')) && readFileSync(dist('sitemap.xml'), 'utf8').includes(`<loc>${SITE}</loc>`), 'sitemap.xml should list the home page');
expect(!existsSync(dist('preview')), 'preview pages must not ship');
expect(!/url\(data:/.test(html), 'unquoted data URI in url(): quote it, or CSS drops the value');
expect(['favicon.svg', 'favicon.ico', 'apple-touch-icon.png'].every((f) => existsSync(dist(f))), 'missing favicon files');
expect(readFileSync(dist('favicon.svg'), 'utf8').includes('#FF6548'), 'favicon should be the brand mark');

// S8: no tracker unless configured.
if (!process.env.PUBLIC_UMAMI_WEBSITE_ID) {
	expect(!/data-website-id=/.test(html), 'Umami script present without configuration');
} else {
	expect(html.includes(`data-website-id="${process.env.PUBLIC_UMAMI_WEBSITE_ID}"`), 'Umami script missing its website id');
	expect(html.includes('data-domains="turing.jahattrinidad.com"'), 'Umami script should be limited to the site domain');
}

if (failures.length) {
	console.error(`FAIL (${failures.length})\n- ${failures.join('\n- ')}`);
	process.exit(1);
}
console.log('PASS check-dist');
