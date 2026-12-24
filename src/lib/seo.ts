import { SOCIAL_PROFILES } from './social';

export const SITE_NAME = 'Academia Turing';
/** From `site` in astro.config.mjs, so canonical and JSON-LD URLs cannot drift. */
export const SITE_URL = new URL('/', import.meta.env.SITE ?? 'https://turing.jahattrinidad.com').href;

const PROGRAM_START = '2027-01-11';
const PROGRAM_END = '2027-02-12';

const ADDRESS = {
	'@type': 'PostalAddress',
	streetAddress: 'Av. Ilo 510',
	addressLocality: 'Desaguadero',
	addressRegion: 'Puno',
	addressCountry: 'PE',
} as const;

const CAMPUS = {
	'@type': 'Place',
	name: 'Colegio Adventista Luciano Chambi',
	address: ADDRESS,
	geo: { '@type': 'GeoCoordinates', latitude: -16.568344, longitude: -69.04408 },
} as const;

/** Activities and fees from openspec/specs/summer-program/spec.md and the landing copy. */
const ACTIVITIES = [
	{
		slug: 'matematica',
		name: 'Matemática',
		description: 'Usa la lógica y el pensamiento crítico para comparar soluciones a problemas de la vida diaria.',
		price: 120,
		classes: 15,
	},
	{
		slug: 'ingles',
		name: 'Inglés',
		description: 'Empieza desde cero o refuerza lo que sabes, hasta conversar en inglés con confianza.',
		price: 120,
		classes: 15,
	},
	{
		slug: 'videojuegos',
		name: 'Creación de videojuegos con inteligencia artificial',
		description:
			'Convierte tus ideas en un videojuego. Aprende a usar herramientas de IA de última generación y técnicas actuales de diseño.',
		price: 110,
		classes: 10,
	},
	{
		slug: 'oratoria',
		name: 'Oratoria',
		description: 'Aprende a expresar tus ideas, argumentar, exponer y debatir con seguridad frente a un grupo.',
		price: 110,
		classes: 10,
	},
] as const;

/** JSON-LD graph: the academy plus one Course per activity. */
export function structuredData() {
	const organization = {
		'@type': 'EducationalOrganization',
		'@id': `${SITE_URL}#academia`,
		name: SITE_NAME,
		url: SITE_URL,
		sameAs: SOCIAL_PROFILES.map(({ href }) => href),
		address: ADDRESS,
		location: CAMPUS,
		areaServed: 'Desaguadero, Puno',
	};
	const courses = ACTIVITIES.map((activity) => ({
		'@type': 'Course',
		name: activity.name,
		description: activity.description,
		inLanguage: 'es',
		provider: { '@id': organization['@id'] },
		offers: {
			'@type': 'Offer',
			category: 'Paid',
			price: activity.price,
			priceCurrency: 'PEN',
			url: `${SITE_URL}#${activity.slug}`,
		},
		hasCourseInstance: {
			'@type': 'CourseInstance',
			courseMode: 'Onsite',
			startDate: PROGRAM_START,
			endDate: PROGRAM_END,
			location: CAMPUS,
			courseWorkload: `${activity.classes} clases de 50 minutos`,
		},
	}));
	return { '@context': 'https://schema.org', '@graph': [organization, ...courses] };
}
