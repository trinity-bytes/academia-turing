/** Official academy WhatsApp number (openspec/specs/landing-page/spec.md). The site offers no phone calls. */
export const PHONE_E164 = '+51986728682';
export const PHONE_DISPLAY = '+51 986 728 682';

const WHATSAPP_BASE = `https://wa.me/${PHONE_E164.slice(1)}`;

export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, quiero información sobre los cursos y talleres de verano.';

/** Drafts for CTAs whose context tells what the parent wants. */
export const WHATSAPP_MESSAGES = {
	pricing: 'Hola, ¿me ayudan a elegir una actividad o un paquete para el verano?',
	enrollment: 'Hola, quiero inscribir a mi hijo o hija en verano. Su edad: … Le interesa: …',
	schedules: 'Hola, quiero confirmar el horario para la edad de mi hijo o hija.',
	course: (name: string) => `Hola, quiero información sobre ${name}. ¿Hay vacantes para la edad de mi hijo o hija?`,
} as const;

/** Builds a wa.me link with a prefilled message. */
export function whatsappHref(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
	return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

/** Where a contact link sits on the page; sent to Umami as event data. */
export type CtaLocation =
	| 'nav'
	| 'hero'
	| 'course'
	| 'schedules'
	| 'pricing'
	| 'enrollment'
	| 'menu'
	| 'sticky'
	| 'footer';
