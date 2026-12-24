# Landing playful redesign

Objective: implement the approved Figma landing v2 (campaign's playful style) in Astro, on desktop and mobile.
Branch: `feature/landing-playful-redesign` (from `develop`). Delivery strategy: `ask-on-risk`; push, PR, merge, release and deploy need the owner's approval.
Test runner: `npm run check`, `npm test` (build + `scripts/check-dist.mjs`), plus browser screenshots against Figma.

## Specs

Design source: Figma `8HG3mf0dm2sPlbW9CrPnFA`, page `40:383`, desktop `451:5582` (1440), mobile `451:6468` (390). The frames hold the approved copy verbatim.

- S1 Order: nav, hero, woven band, courses, schedules, prices, Miss Andrea, Profe Jahat, location, FAQ, enrollment, woven band, footer; sticky bar on mobile. The woven band is always one row.
- S2 Style: flat section colors, tilted headline strips, stickers, cream cards with ink stroke and solid drop shadow. "los destellos son demasiado. recordemos que no debemos causar sobrecarga cognitiva en la landing": rays only inside the hero circle.
- S3 Teachers: "un lenguaje mas facil de entender por los padres", "debe requerir poca comprension lectora": Miss Andrea first, then Profe Jahat, each with a framed photo and three proofs in plain words.
- S4 Schedules: "los horarios se confirmaran, como maximo un dia antes del inicio de las clases" → "a más tardar el domingo 10 de enero".
- S5 Location: "un dibujo croquis que sirva de guia desde el paque hasta el lugar y que ponga referencias tipo la avenida principal", with the walking steps as text. Replaces the OSM image; keeps the attribution.
- S6 FAQ: "incluye la nueva sesscion de faq", in the new style, first answer open, native `<details>`.
- S7 Final CTA and footer reworked ("se ve medio desordenada", "un rework del footer").
- S8 Keep: WhatsApp drafts and Umami attributes, animated hero and course mascots with reduced motion, one h1, structured data, no phone-call mentions. The laptop requirement stays out of the page.
- S9 Responsive from 320 px, no horizontal overflow, text contrast ≥ 4.5:1 (3:1 for large bold), targets ≥ 44 px, visible focus.

## Tasks

- [x] T0 (S6, S7) Commit the FAQ and social links that were in the working tree · inline
- [x] T1 (S1, S8) Update `check-dist.mjs` for the new page, RED · inline · 5e2ec75, RED: 8 expected failures; GREEN after T6
- [x] T2 (S2) Assets, shared strip, sticker and card styles · inline · fd4a42c
- [x] T3 (S1, S2, S8) Nav, hero, courses, sticky bar · inline · 7eb60c5
- [x] T4 (S2, S4) Schedules and prices · inline · d786abb
- [x] T5 (S3) Teachers · inline · 84eb608
- [x] T6 (S5, S6, S7) Location, FAQ, enrollment, footer · inline · e1af344, 5e2ec75
- [x] T7 (S9) Visual and accessibility verification at 320, 390, 768, 1024, 1440 · inline · screenshots at 320, 390, 768, 1024, 1200, 1366, 1440, 1920; no overflow, keyboard focus, menu and FAQ checked
- [x] T8 Update `openspec/` · inline · commit that holds this file

## Log

- L1 (2026-12-24) Original request, verbatim: "vamos a continuar. co lso nuevos datos estaria bueno revisar un rediseño de la seccion deprofes en la landing page, y ay que estamos un rediseño gneeral con la nueva estetica. y un rework del footer."
- L2 (2026-12-24) "mejor haz el rediseño en el figma" · "incluye la nueva sesscion de faq".
- L3 (2026-12-24) Blind audit by two agents; the agreed fixes were applied in Figma before approval.
- L4 (2026-12-24) "aprobado": the owner approved the design and its implementation in code.
- L5 Route: all tasks inline. The sections share tokens, strips and cards, so parallel writers would collide.
- L6 (2026-12-24) Differences from Figma: phones keep the 64 px navigation bar (Figma: 96); between 720 and 1279 px the full package takes its own row; below 1200 px the course cards use the compact layout; the 1366x768 hero has tighter padding so the WhatsApp button is above the fold.
- L7 (2026-12-24) Checks: `npm run check` 0 errors, `npm test` PASS. `openspec validate --all --strict`: 4 passed, 1 failed; the failure (WhatsApp requirement over 500 characters) also happens on 2a5f5fa. Publishing is pending the owner's decision.
