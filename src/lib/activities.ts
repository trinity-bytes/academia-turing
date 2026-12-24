/** The four activities. Fees, days and class counts come from openspec/specs/summer-program/spec.md. */
export const ACTIVITIES = [
	{
		slug: 'matematica',
		kind: 'Curso',
		name: 'Matemática',
		days: 'Lun, mié y vie',
		classes: 15,
		price: 120,
		description: 'Tu hijo aprenderá a pensar paso a paso y a resolver problemas de la vida diaria.',
	},
	{
		slug: 'ingles',
		kind: 'Curso',
		name: 'Inglés',
		days: 'Lun, mié y vie',
		classes: 15,
		price: 120,
		description: 'Tu hijo podrá empezar desde cero o reforzar lo que sabe, hasta conversar en inglés con confianza.',
	},
	{
		slug: 'videojuegos',
		kind: 'Taller',
		name: 'Videojuegos con IA',
		days: 'Mar y jue',
		classes: 10,
		price: 110,
		description: 'Tu hijo creará su propio videojuego con ayuda de la inteligencia artificial.',
	},
	{
		slug: 'oratoria',
		kind: 'Taller',
		name: 'Oratoria',
		days: 'Mar y jue',
		classes: 10,
		price: 110,
		description: 'Tu hijo aprenderá a expresar sus ideas, exponer y debatir con seguridad frente a un grupo.',
	},
] as const;

/** "S/" is followed by a non-breaking space so a price never splits across lines. */
export const money = (amount: number) => `S/\u00a0${amount}`;
