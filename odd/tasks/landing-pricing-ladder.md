# Landing pricing ladder

Objective: rebuild the Precios section (mobile `62:1908`, desktop `62:1952`) as a savings ladder by activity count, so a parent sees the full package as the obvious deal without doing arithmetic.
Branch: none (Figma file `8HG3mf0dm2sPlbW9CrPnFA`, page `40:383`). Delivery: Figma versions plus openspec README. Checks: screenshots at 1x, read-only node scans.

## Specs

Global constraints:
- Prices, class counts and savings must match `openspec/specs/summer-program/spec.md` (Program fees, bundle breakdown) exactly. No other numbers except the derived ones listed below.
- Keep the section heading “Elige una actividad o un paquete” and the intro “Todas las actividades incluyen materiales y premios por participación o desempeño.” above the options (landing spec requirement).
- The package must still mention 50 classes, 1 hora pedagógica (50 minutos), S/ 6.40 per class, 15 per course and 10 per workshop, and “Incluye un recuerdo de Academia Turing.”
- Only existing variables (`color/*`, `surface/*`) and text styles (`Mobile/*`, `Desktop/*`); opacity on bound paints is allowed. Every new fill bound to a variable, every new text styled. Auto-layout everywhere, 4/8 grid.
- No invented claims: no “más elegido”, no fake counters or scarcity. Contrast: text ≥ 4.5:1 against its own background (coral text on paper or ink is not allowed for small text).
- Section background stays `color/ink`.

S1. Ladder intro, under the section intro: “Descuento según la cantidad de actividades.” (`Small`, `color/mint`).

S2. Four tiers, ordered by activity count. Color intensifies with the tier:
- Tiers 1–3: card on ink, fill `color/mint` at 8%, 16% and 24% opacity respectively, 1 px stroke `color/paper` at 16%, radius 20 mobile / 28 desktop, text in `color/paper`.
- Tier 4 (package): fill `color/paper`, text `color/ink`. It is the brightest element of the section.
- Savings pills (tiers 2, 3, 4): fill `color/mint`, text `color/ink`, fully rounded, `Small` bold style or `Label`.

S3. Tier contents (exact strings):
- Tier 1: eyebrow “1 ACTIVIDAD”; rows “Curso · 15 clases” / “S/ 120” and “Taller · 10 clases” / “S/ 110”; note “Cursos: matemática e inglés. Talleres: oratoria y videojuegos con IA.”; per-class line “S/ 8 por clase en cursos · S/ 11 en talleres”.
- Tier 2: eyebrow “2 ACTIVIDADES”; pill “Ahorras S/ 30”; lead price “desde S/ 190”; combo rows (label, class count, final price, struck list price):
  “2 cursos” · “30 clases” · “S/ 210” · “S/ 240”; “1 curso + 1 taller” · “25 clases” · “S/ 200” · “S/ 230”; “2 talleres” · “20 clases” · “S/ 190” · “S/ 220”.
- Tier 3: eyebrow “3 ACTIVIDADES”; pill “Ahorras S/ 60”; lead price “desde S/ 280”; combo rows:
  “2 cursos + 1 taller” · “40 clases” · “S/ 290” · “S/ 350”; “1 curso + 2 talleres” · “35 clases” · “S/ 280” · “S/ 340”.
- Tier 4: ink pill “Recomendado” (fill `color/ink`, text `color/paper`); eyebrow “LAS 4 · PAQUETE COMPLETO”; anchor line “Por separado” + struck “S/ 460”; price “S/ 320” (`Price` style); pill “Ahorras S/ 140 · 30%”; “50 clases · S/ 6.40 por clase”; “1 hora pedagógica (50 minutos)”; activity chips “15 Matemática” (`surface/math`), “15 Inglés” (`surface/english`), “10 Oratoria” (`surface/oratory`), “10 Videojuegos con IA” (`color/mint`), each chip with ink text and a 1 px `color/ink` stroke at 20%; closing line “Incluye un recuerdo de Academia Turing.”
- Struck prices use `textDecoration = STRIKETHROUGH`.

S4. Bridge line after the ladder: “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.” (`Body Bold` or `Lead`, `color/mint`). Urgency line: “Grupos de hasta 15 estudiantes · Inscripciones hasta el 8 de enero de 2027.” (`Small`, `color/paper`).

S5. Layout:
- Mobile (342 content width): heading block; ladder intro; package card (tier 4) first, full width; then tiers 1, 2, 3 stacked full width; bridge line; urgency line; CTA (`CTA / WhatsApp`, Size=Mobile, Fondo=Oscuro, label “Consultar por WhatsApp”) and the existing line “WhatsApp: número por confirmar”.
- Desktop (1216 content width): heading block; ladder intro; one row with tiers 1→4 left to right, equal height (stretch), the package column at least as wide as each of the others (e.g. 3 × 272 + 328 with 24 gaps); under it a row with bridge line + urgency line on the left and CTA (Size=Desktop, Fondo=Oscuro) + number line on the right.
- Combo labels must not wrap or clip; use `Small` for combo labels on desktop if `Body` does not fit.

S6. Remove what the ladder replaces: the old package card, the “POR ACTIVIDAD” and “PRECIOS CON DESCUENTO” blocks, the old discount rule line. Reuse existing CTA and number-line nodes where possible.

## Tasks

| ID | Specs | Route | Status | Evidence |
|---|---|---|---|---|
| T1 | S1–S6 | delegated (context backstop) | done | L5 |
| T2 | all | parent: screenshot check, spec delta, README | done | L6; Figma `2432616777213320793` |

## Log

- L1 (2026-12-13) User: “una cosa mas. en la seccion de precios, creo qu edeberiamos colorcodear y hacer la imfo mas legible y facil de entender. esa e la seccion donde el papa tiene que decir "puta que oferton" asi que debemos ponerselo facil a el. usemos psicologia del consumidor pes”
- L2 (2026-12-13) Parent proposed the four-tier ladder (savings ladder with intensifying color, S/ 460 anchor, “Ahorras S/ 140 (30%)”, per-class comparison S/ 8–11 vs S/ 6.40, bridge line “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.”, activity color chips, real urgency only, “Recomendado” label, no “más elegido”). User: “si”.
- L3 (2026-12-13) Derived numbers checked: 120/15 = 8; 110/10 = 11; 140/460 = 30.4% → “30%”; 320 − 290 = 30; 320 − 280 = 40.
- L4 (2026-12-13) Figma backup before the rebuild: `2432638394343404545`.
- L5 (2026-12-13) T1: S1-S6 built in Figma. Desktop `62:1952` (1133 -> 1090): ladder `240:7543` (tiers `240:7544`, `240:7555`, `240:7582`, package `240:7602`; widths 248/248/248/400, gaps 24, all 498 tall), closing row `240:7624` (bridge + urgency `240:7625`, CTA stack `187:3055` reused, its 16 px top padding set to 0). Mobile `62:1908` (1446 -> 1939): ladder `240:7629` (package `240:7688` first, then `240:7630`, `240:7641`, `240:7668`), closing `240:7710`, CTA stack `187:3047` moved to the end. Old "Tarifas" frames `62:1912` / `62:1956` deleted. Ladder intro appended to the heading frames. Tier fills mint 8/16/24%, strokes paper 16%, chip strokes ink 20%, all bound; paint opacity only sticks when a bound paint is built with the variable's real rgb, cloned via JSON, and assigned to a node that already had a fill (first assignment on a fresh frame dropped it). Judgment calls: mobile heading `62:1911` set to FILL width (was 520 px wide and clipped), per-class line uses non-breaking spaces after "S/" (visible text unchanged), desktop widths 248/400 instead of the example 272/328 to cut empty space.
- L6 (2026-12-13) T2 parent: desktop tiers were stretched to the package height with large empty bottoms. Changed the ladder row to bottom alignment with hugging tiers (276/347/394/498 px), so the cards rise toward the package, and moved the bridge line into tier 3 (Desktop/Body Bold, color/paper, above a paper 16% divider) next to the package; the closing row keeps urgency + CTA. Checked screenshots of desktop Precios and the mobile heading (now 2 lines). Spec: change `add-pricing-ladder` archived into `openspec/specs/landing-page/spec.md` (requirements "Pricing ladder" and "Honest pricing persuasion"); `openspec validate --all --strict` 4 passed. Figma version `2432616777213320793`. Risk: none (design file; backup `2432638394343404545`).
- L7 (2026-12-13) User asked why mobile showed the package first and then 1→3; parent noted the inconsistency with descending price-order effects (Suk, Lee & Lichtenstein 2012) and proposed 4→3→2→1 on mobile. User: “va”. Applied: mobile ladder `240:7629` reordered to package, 3, 2, 1; bridge line `240:7712` moved into tier 3 (`Mobile/Body Bold`, paper, above a paper 16% divider `242:7542`). Landing spec mobile scenario updated. Figma version saved after the change (see README).

