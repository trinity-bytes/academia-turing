# Academia Turing · Verano 2027

Landing page for the Academia Turing summer program in Desaguadero, Puno, built with Astro as a static site and published at https://turing.jahattrinidad.com.

Design and content decisions live in [`openspec/`](openspec/README.md); the implementation plan and log in [`odd/tasks/landing-astro.md`](odd/tasks/landing-astro.md). The Figma file is the visual source of truth.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:4321 |
| `npm run check` | Type-check `.astro` and TypeScript files |
| `npm test` | Build the site and assert links, SEO tags and analytics in `dist/` |
| `npm run build` | Build the static site into `dist/` |

## Contact links

The official number takes WhatsApp messages and phone calls. It is defined once in `src/lib/contact.ts`. Every WhatsApp or phone link comes from `WhatsAppButton`, `ContactLine` or `WhatsAppCta` in `src/components/`, so the prefilled message and the analytics attributes stay consistent.

## Analytics

[Umami](https://umami.is) loads only when both variables are set at build time:

| Variable | Example |
| --- | --- |
| `PUBLIC_UMAMI_SRC` | `https://cloud.umami.is/script.js` |
| `PUBLIC_UMAMI_WEBSITE_ID` | The website ID from the Umami dashboard |

The tracker is limited to `turing.jahattrinidad.com`, so local builds and previews do not send data. Clicks are recorded as `whatsapp-click` events with the CTA `location` (nav, hero, course, schedules, pricing, enrollment, menu, sticky, footer) and, on activity cards, the activity `option`. The site offers no phone calls.
