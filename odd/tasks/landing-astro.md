# Landing in Astro

Objective: build the approved Figma landing (v1 plus adjustments, latest version `2432659916408478544`) as a static Astro site with strong SEO, deployed on Cloudflare at `turing.jahattrinidad.com`.
Branch: `feat/landing-astro`. Delivery strategy: `ask-on-risk`. Test runner: `astro check` + `astro build`, plus a Node script that asserts the built HTML (links, meta, JSON-LD).

## Specs

S1 — Stack. "pensaba en astro para la Landing". Astro 7 with `output: 'static'`, no UI framework, zero client JS except what a feature needs (mobile menu, sticky bar). Project lives at the repository root.

S2 — Fidelity. The page matches the Figma frames mobile `40:415` and desktop `40:635` (page `40:383`, file `8HG3mf0dm2sPlbW9CrPnFA`) and the requirements in `openspec/specs/landing-page/spec.md`, `openspec/specs/summer-program/spec.md` and `openspec/specs/brand-identity/spec.md`. Copy is taken verbatim from Figma. Colors come from the Figma collection `Turing / Color` as CSS custom properties; type from the `Mobile/*` and `Desktop/*` text styles. Fonts are self-hosted.

S3 — Contact. "ya tenemos el numero de WhatsApp y teléfonico". Every WhatsApp CTA opens `https://wa.me/51986728682` with a prefilled message; the pricing CTA names the option (e.g. "Hola, quiero información sobre el paquete completo."). The text "WhatsApp y llamadas: +51 986 728 682" sits next to every CTA, with the number linked to `tel:+51986728682`. Both links are tested on a phone before publishing.

S4 — SEO. "pensnar muchisimo en el SEO". Per page: `lang="es-PE"`, title, meta description, canonical `https://turing.jahattrinidad.com/`, Open Graph and Twitter tags with a 1200×630 share image (to design in Figma), JSON-LD (`EducationalOrganization` with address and phone, plus `Course` entries for the four activities), `sitemap.xml`, `robots.txt`, favicon set. Semantic headings (one `h1`), alt text on illustrations that carry meaning, `aria-hidden` on decorative ones.

S5 — Performance and accessibility. Lighthouse mobile ≥ 95 in Performance, Accessibility, Best Practices and SEO. Illustrations as inline or optimized SVG; images via `astro:assets`. Tap targets ≥ 48 px.

S6 — Deploy. "el deploy hacerlo con cloudflare en el subdominio turing.jahattrinidad.com". Cloudflare Workers static assets (Astro docs: "Cloudflare recommends using Cloudflare Workers for new projects"), configured with the `cf` CLI, custom domain `turing.jahattrinidad.com` (the DNS zone `jahattrinidad.com` is already on Cloudflare, confirmed by the user on 2026-12-13). Login and every deploy need explicit user authorization.

S7 — After the deadline. From 2027-01-09 (America/Lima) the enrollment copy must not invite enrollments that are closed. Assumption: a build-time date switch plus a redeploy; the exact copy is an open decision.

S8 — Measurement. "dale a umami". Umami tracker loaded only when `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_WEBSITE_ID` are set, with `data-domains="turing.jahattrinidad.com"`. Every WhatsApp and phone link carries `data-umami-event` ("whatsapp-click" or "call-click") and `data-umami-event-location` (hero, pricing, enrollment, menu, sticky); pricing CTAs add `data-umami-event-option`. Hosting (Umami Cloud or self-hosted) is decided before T6.

## Tasks

| ID | Specs | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| T1 | S1, S2 | inline | done | Scaffold, tokens, fonts, base layout; L5, L6 |
| T2 | S2, S3 | delegated: 4 parallel writers (W1 nav, menu, band, footer, sticky bar; W2 hero, Talleres; W3 Horarios, Docentes, Ubicación; W4 Precios, Matrículas) | in progress | Writer trigger (a): independent sections with disjoint files, each several hundred lines |
| T3 | S3 | inline | in progress | Shared `WhatsAppButton`, `ContactLine`, `WhatsAppCta`, `src/lib/contact.ts`; `scripts/check-dist.mjs` RED (L8) |
| T4 | S4 | inline | in progress | Head tags, JSON-LD, robots, sitemap, share image done (L9); favicon from the brand mark pending |
| T5 | S5 | inline | todo | Lighthouse and accessibility pass |
| T6 | S6 | inline, needs user auth | todo | `cf` config, preview, custom domain |
| T7 | S7 | inline | blocked | Post-deadline copy decision |
| T8 | S8 | inline | in progress | Tracker in `Base.astro` behind env vars (L9); events come from the shared CTA components |

## Log

- L1 (2026-12-13) User: "ahora si pensemos en la implementación. antes que nada, ya tenemos el numero de WhatsApp y teléfonico. asi que lo puedes aplicar al figma. pensaba en astro para la Landing y pensnar muchisimo en el SEO. el deploy hacerlo con cloudflare en el subdominio turing.jahattrinidad.com y eso. que mas hay que considerar"
- L2 (2026-12-13) Same number for calls ("si, es el mismo"); Figma lines updated to "WhatsApp y llamadas: +51 986 728 682" (change `add-phone-calls`). DNS of `jahattrinidad.com` is on Cloudflare ("si").
- L3 (2026-12-13) Verified with Astro docs (context7 `/withastro/docs`, guide `deploy/cloudflare.mdx`): Workers recommended for new projects; static sites need only a Cloudflare config file and the `cf` CLI (`npx cf deploy`). Latest versions on npm: astro 7.5.1. Tooling: Node 26.12.1, npm 11.20.0 (no pnpm).
- L4 (2026-12-13) Enrollment closes 2027-01-08: organic ranking has little time, so S4 prioritizes WhatsApp share previews; a Google Business Profile for the campus is recommended outside this repo.
- L5 (2026-12-13) T1 done. `web/` scaffolded with the minimal template (astro 7.5.1). `astro.config.mjs`: `site`, `output: static`, Fonts API with Fontsource (Bricolage Grotesque 800, DM Sans 400/700, IBM Plex Mono 700, latin), self-hosted and preloaded. `src/styles/tokens.css` holds the 11 Figma colors and both type scales (desktop from 960 px; margins 24/112, section padding 48/88); `global.css` maps the Figma text styles to `.t-*` classes; `Base.astro` sets `lang="es-PE"`, title, description, theme color. Placeholder `index.astro`. Checks: `astro check` 0 errors, 0 warnings; `astro build` 1 page, two font preloads in `dist/index.html`. Note: `astro check` prompts to install `@astrojs/check` if missing, so it is a dev dependency now. Risk: none.
- L6 (2026-12-13) User: "pero bro, no era necesario meterlo a una subcarpeta. podria estar todo en la raiz sin problemas. nadie te lo pidio xd". Moved the Astro project from `web/` to the repository root; merged `web/.gitignore` into the root `.gitignore`. S1 updated.
- L7 (2026-12-13) User chose Umami ("hmmm dale a umami"). Verified with Umami docs (context7 `/websites/umami_is`, track-events and tracker-configuration): `data-umami-event="{event-name}"`, extra `data-umami-event-*` properties saved as strings, `data-domains` restricts the tracker by hostname.
- L8 (2026-12-13) T3 shared pieces: `src/lib/contact.ts` (number, `tel:`, `whatsappHref(message)`, default message "Hola, quiero información sobre los cursos y talleres de verano." — assumption, not approved copy), `WhatsAppButton.astro` (sizes compact 48 / regular 52→60 / nav 56; tones light ink and dark mint; Umami `whatsapp-click` with location and option), `ContactLine.astro` ("WhatsApp y llamadas: " + `tel:` link, Umami `call-click`), `WhatsAppCta.astro` (Figma "CTA + número", gap 8). Glyph `src/assets/icons/whatsapp.svg` from Figma `186:3021` with `currentColor`. `scripts/check-dist.mjs` (`npm test`) observed RED: 0 WhatsApp links, 0 phone links. Section stubs in `src/components/sections/`, composed in `index.astro`. Dev server shared at http://127.0.0.1:4321 (auto background; stop with `npx astro dev stop`).
- L9 (2026-12-13) While T2 writers run: `Base.astro` gained canonical, Open Graph (es_PE), Twitter card, optional `noindex`, JSON-LD slot and the Umami script (`PUBLIC_UMAMI_SRC` + `PUBLIC_UMAMI_WEBSITE_ID`, typed in `src/env.d.ts`; `.env.example` could not be written because a local deny rule blocks `.env*` files, so the variables are documented in the README). `src/lib/seo.ts` builds the graph: `EducationalOrganization` (phone, address, campus geo) and four `Course` entries with PEN offers and `CourseInstance` 2027-01-11 → 2027-02-12. `robots.txt` and `sitemap.xml` are endpoints. Share image designed in Figma as frame `284:7826` "OG / Compartir 1200×630" (version `2432676601820830179`) and exported to `public/og.png`. `scripts/check-dist.mjs` extended with S4 and S8 asserts (lang, one h1, canonical, title length, description length, OG/Twitter tags, og:image file, JSON-LD content, robots, sitemap, no preview pages, tracker only when configured).
