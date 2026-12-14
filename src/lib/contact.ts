/** Official academy number: WhatsApp and phone calls (openspec/specs/landing-page/spec.md). */
export const PHONE_E164 = '+51986728682';
export const PHONE_DISPLAY = '+51 986 728 682';
export const TEL_HREF = `tel:${PHONE_E164}`;

const WHATSAPP_BASE = `https://wa.me/${PHONE_E164.slice(1)}`;

export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, quiero información sobre los cursos y talleres de verano.';

/** Builds a wa.me link with a prefilled message. */
export function whatsappHref(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
	return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

/** Where a contact link sits on the page; sent to Umami as event data. */
export type CtaLocation = 'nav' | 'hero' | 'pricing' | 'enrollment' | 'menu' | 'sticky' | 'footer';
