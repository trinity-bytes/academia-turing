// Asserts contact links, analytics attributes and SEO basics in the built page.
// Usage: npm run build && node scripts/check-dist.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';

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
const byLocation = (location) => waLinks.filter((a) => attr(a, 'data-umami-event-location') === location);
const draft = (a) => new URL(attr(a, 'href').replaceAll('&amp;', '&')).searchParams.get('text') ?? '';
const defaultDraft = 'Hola, quiero información sobre los cursos y talleres de verano.';

// The pricing CTA serves every tier: its draft must not assume the full package.
const pricingLinks = byLocation('pricing');
expect(pricingLinks.length === 1, `expected one pricing WhatsApp link, found ${pricingLinks.length}`);
for (const a of pricingLinks) {
	expect(!/paquete completo/i.test(draft(a)), `pricing draft assumes the full package: ${draft(a)}`);
	expect(!attr(a, 'data-umami-event-option'), `pricing link should not record a package option: ${a}`);
}

// Each activity card has its own WhatsApp link that names the activity.
const courseLinks = byLocation('course');
const courses = { matematica: 'Matemática', ingles: 'Inglés', videojuegos: 'Videojuegos con IA', oratoria: 'Oratoria' };
expect(courseLinks.length === 4, `expected four activity WhatsApp links, found ${courseLinks.length}`);
for (const [slug, name] of Object.entries(courses)) {
	const link = courseLinks.find((a) => attr(a, 'data-umami-event-option') === slug);
	expect(Boolean(link), `missing WhatsApp link for ${slug}`);
	if (link) expect(draft(link).includes(name), `${slug} draft should name "${name}": ${draft(link)}`);
	expect(new RegExp(`<li[^>]*id="${slug}"`).test(html), `activity card #${slug} missing`);
	const card = html.match(new RegExp(`<li[^>]*id="${slug}"[^>]*>[\\s\\S]*?</li>`))?.[0] ?? '';
	const image = card.match(/<img\b[^>]*>/)?.[0] ?? '';
	const src = attr(image, 'src') ?? '';
	const svg = src.endsWith('.svg') && existsSync(dist(src.slice(1))) ? readFileSync(dist(src.slice(1)), 'utf8') : '';
	expect(/@keyframes\s/.test(svg) && /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{[^@]*animation\s*:/.test(svg),
		`${slug} alpaca should animate only when motion is allowed`);
}

// The schedule note links to WhatsApp to confirm the time.
expect(byLocation('schedules').length === 1, 'expected a WhatsApp link in the schedule note');
// The enrollment draft asks for the age and interest the copy requests.
for (const a of byLocation('enrollment')) {
	expect(/edad/i.test(draft(a)) && /interesa/i.test(draft(a)), `enrollment draft should ask for age and interest: ${draft(a)}`);
}
// The footer offers WhatsApp too.
expect(byLocation('footer').length === 1, 'expected a WhatsApp link in the footer');
expect(waLinks.filter((a) => draft(a) === defaultDraft).length >= 1, 'expected the default draft on generic CTAs');

// No phone calls anywhere: no tel: links, no call events, no "llamadas" copy.
expect(!anchors.some((a) => attr(a, 'href')?.startsWith('tel:')), 'phone (tel:) links must not ship');
expect(!html.includes('call-click'), 'call-click events must not ship');
expect(!/llamad/i.test(html), 'the page must not mention phone calls');
const text = html.replace(/<[^>]+>/g, '');
const lineCount = text.match(/WhatsApp: \+51 986 728 682/g)?.length ?? 0;
expect(lineCount >= 3, `expected the number as text next to hero, pricing and enrollment CTAs, found ${lineCount}`);

// Navigation: every in-page link resolves, and the menu reaches the location.
const hashLinks = [...new Set(anchors.map((a) => attr(a, 'href')).filter((h) => h?.startsWith('#') && h.length > 1))];
for (const hash of hashLinks) {
	expect(new RegExp(`\\sid="${hash.slice(1)}"`).test(html), `in-page link ${hash} has no target`);
}
expect(/<nav class="site-nav__links"[\s\S]*?href="#ubicacion"/.test(html), 'desktop nav should link to #ubicacion');
expect(/class="[^"]*hero__address[^"]*"[^>]*href="#ubicacion"|href="#ubicacion"[^>]*class="[^"]*hero__address/.test(html), 'hero address should link to #ubicacion');
expect(/class="[^"]*hero__deadline[^"]*"[^>]*>Inscripciones hasta el 8 de enero de 2027/.test(html), 'hero should show the enrollment deadline');

// Section order follows the approved design: prices before the teachers, questions before enrolling.
const order = ['inicio', 'talleres', 'horarios', 'precios', 'docentes', 'ubicacion', 'preguntas-frecuentes', 'matriculas'];
const positions = order.map((id) => html.search(new RegExp(`<section[^>]*\\sid="${id}"`)));
expect(positions.every((at, i) => at > (positions[i - 1] ?? 0)), `sections missing or out of order: ${order.map((id, i) => `${id}@${positions[i]}`).join(', ')}`);

// Teachers: Miss Andrea first, credentials in plain words, photos described.
const teachers = text.slice(text.indexOf('quiénes son?'), text.indexOf('encontrarnos'));
expect(teachers.includes('Miss Andrea!') && teachers.indexOf('Miss Andrea!') < teachers.indexOf('Profe Jahat!'), 'teachers should introduce Miss Andrea and then Profe Jahat');
expect(/46 premios/.test(teachers) && /con su equipo/.test(teachers), 'teachers should show their proofs');
expect(!/\bC1\b|\bMUN\b|Cambridge|politóloga/i.test(teachers), 'teachers should not use credentials parents cannot decode');
for (const name of ['Andrea Céspedes', 'Jahat Trinidad']) {
	expect(new RegExp(`<img[^>]*alt="[^"]*${name}`).test(html), `missing described photo of ${name}`);
}

// Times are confirmed at most one day before classes start.
expect(/a más tardar el\s+domingo 10 de enero/.test(text), 'schedules should state when the time is confirmed');

// The sketch map is decorative help: the directions also exist as text, with the data attribution.
const location = html.match(/<section[^>]*id="ubicacion"[\s\S]*?<\/section>/)?.[0] ?? '';
expect(/Desde la Plaza de Armas: 8 minutos a pie/.test(location) && (location.match(/<li\b/g) ?? []).length === 3, 'location should give the walking steps as text');
expect(/<img\b[^>]*alt="Croquis[^"]+"/.test(location), 'the sketch map needs a text alternative');
expect(/openstreetmap\.org\/copyright/.test(location), 'the sketch map should credit OpenStreetMap');

// The laptop requirement is explained by WhatsApp and in the PDF, not on the page.
expect(!/laptop/i.test(text), 'the page should not mention the laptop requirement');

// Parents can read the answers without JavaScript.
const answers = [...html.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)]
	.map(([, body]) => body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
expect(/Preguntas\s+frecuentes/.test(text), 'missing FAQ heading');
expect(/<details\b[^>]*\sopen/.test(html.match(/<details\b[^>]*>/)?.[0] ?? ''), 'the first answer should be open');
expect(answers.some((a) => /Oratoria/i.test(a) && /experiencia/i.test(a)), 'missing Oratoria prerequisites');
expect(answers.some((a) => /personal del colegio/i.test(a) && /profesor|docente/i.test(a)), 'missing staff clarification');
expect(answers.some((a) => /diploma/i.test(a) && /físico/i.test(a) && /digital/i.test(a)), 'missing diploma formats');
// Payment terms: a S/ 50 deposit holds the place, the balance is due by the enrollment deadline.
for (const [question, answer] of Object.entries({
	'¿Cómo separo un cupo?': 'Escríbenos por WhatsApp al +51 986 728 682 con los datos de tu hijo y separa su cupo con S/ 50. El saldo se paga hasta el viernes 8 de enero.',
	'¿Cuándo y cómo puedo pagar?': 'Separas el cupo de tu hijo con S/ 50 y pagas el saldo hasta el viernes 8 de enero de 2027. Puedes pagar por Yape, Plin, transferencia bancaria o en efectivo.',
	'¿En qué casos hay devolución del dinero?': 'Los S/ 50 no se devuelven. Si la academia no dicta una clase, te devolvemos lo que vale. Si tu hijo deja de ir, no hay devolución.',
	'¿Mi hijo puede salir solo?': 'Hasta los 13 años sale con un adulto, salvo que tú pidas que salga solo. Desde los 14, puede salir solo.',
})) {
	expect(answers.some((a) => a.includes(question) && a.includes(answer)), `missing or outdated answer: ${question}`);
}

// Legibility: prices say what they cover, and the deadline reads the same everywhere.
expect(/Todo el verano: cursos S\/\s120 · talleres S\/\s110/.test(text), 'hero prices should say they cover the whole summer');
expect(/Inglés o Matemática \+ Videojuegos u Oratoria/.test(text), 'the course and workshop combination should name its activities');
const deadlines = text.match(/Inscripciones hasta el 8 de enero de 2027(?: o hasta agotar vacantes)?/g) ?? [];
expect(deadlines.length >= 5 && deadlines.every((d) => d.endsWith('vacantes')), `every full deadline should mention the places: ${deadlines.join(' | ')}`);
// Color: text never sits on coral or mint (ink on them passes the ratio but vibrates or looks dull).
expect(!/(sticker|headline__strip)--(coral|mint)/.test(html), 'stickers and headline strips should not use coral or mint');
// Breakpoints in em follow the reader's text size, so enlarged text gets the roomier layout.
const css = html + readdirSync(dist('_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(dist(`_astro/${f}`), 'utf8')).join('');
const pxQueries = css.match(/@media[^{]*\d(?:px)[^{]*\{/g) ?? [];
expect(pxQueries.length === 0, `width breakpoints should use em: ${[...new Set(pxQueries)].join(' ')}`);

expect(!answers.some((a) => /Matemática/i.test(a) && /muestra|presentación final/i.test(a)), 'Matemática showcase is not confirmed');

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
expect(/class="[^"]*hero__sticker[^"]*"[^>]*>[^<]*Vacaciones útiles 2027/.test(html), 'hero sticker should include "Vacaciones útiles 2027"');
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
	expect(!('telephone' in (org ?? {})), 'JSON-LD organization should not advertise a phone for calls');
	expect(org?.address?.streetAddress === 'Av. Ilo 510', 'JSON-LD organization should carry the address');
	const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? '';
	for (const [label, profile] of Object.entries({
		Facebook: 'https://www.facebook.com/academiaturing.desaguadero',
		TikTok: 'https://www.tiktok.com/@turing.desaguadero',
	})) {
		const link = footer.match(/<a\b[^>]*>[\s\S]*?<\/a>/g)?.find((a) => attr(a, 'href') === profile) ?? '';
		const handle = label === 'Facebook' ? '@academiaturing.desaguadero' : '@turing.desaguadero';
		expect(attr(link, 'aria-label') === `${label}: ${handle}` && /<svg\b[^>]*aria-hidden="true"/.test(link), `missing accessible ${label} icon link`);
		expect(link.replace(/<[^>]+>/g, '').trim() === handle, `missing visible ${label} handle`);
		expect(org?.sameAs?.includes(profile), `missing organization profile: ${profile}`);
	}
	const courseNodes = graph.filter((node) => node['@type'] === 'Course');
	expect(courseNodes.length === 4, 'JSON-LD should list four courses');
	for (const node of courseNodes) {
		const hash = new URL(node.offers?.url ?? SITE).hash;
		expect(hash.length > 1 && new RegExp(`\\sid="${hash.slice(1)}"`).test(html), `course offer should point to its card: ${node.offers?.url}`);
	}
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
