# Landing conversion (Figma)

Objective: make the WhatsApp inquiry reachable and the prices understandable at the moments parents decide (audit findings F1–F7, F20), on top of the visual system from `odd/tasks/landing-visual-system.md`.
Branch: none (work happens in Figma file `8HG3mf0dm2sPlbW9CrPnFA`). Delivery: single pass in Figma. Test runner: none; checks are Figma screenshots and read-only `use_figma` scans.

## Specs

Frames: mobile `40:415`, desktop `40:635` (page `40:383`). System to reuse: variables `Turing / Color` (`VariableCollectionId:169:1940`), text styles `Mobile/*` and `Desktop/*`, component set `CTA / WhatsApp` (`170:3020`, variants Compact, Mobile, Desktop, Desktop Nav; text property `Label`). Backup before this feature: version `2432617216398396965`.

Global constraints:
- Every existing copy string stays verbatim unless a spec below changes it. Prices, class counts and dates come from `openspec/specs/summer-program/spec.md`; do not invent others.
- Use only the existing variables and text styles for new elements; keep the 4/8 spacing grid and auto-layout.
- Do not show the Videojuegos requirements, a WhatsApp number or a fabricated link.

S1 — One WhatsApp action (F3, F4).
- Component `CTA / WhatsApp`: default label "Consultar por WhatsApp"; add the official WhatsApp glyph (monochrome, `color/paper`, about 20 px, left of the label, 8 px gap) behind a boolean property `Ícono` (default on) in every variant.
- Instance labels: every CTA reads "Consultar por WhatsApp", except the mobile nav (Compact), which reads "WhatsApp". This changes the two hero CTAs from "Matrícula por WhatsApp".
- Number slot: directly under the hero CTA, the pricing CTA (S2) and the Matrículas CTA, on both breakpoints, a `Small` line reading "WhatsApp: número por confirmar".

S2 — The action where parents decide (F1, F2, F5).
- Pricing: at the end of Precios on both breakpoints, a CTA (`Mobile` / `Desktop`) followed by the S1 number line. Desktop: in the right column under the price list.
- Mobile sticky bar: a 390 × 72 bar component `Barra fija / WhatsApp` (fill `color/paper`, top stroke `color/ink` at 12% opacity, 24 px side padding): left two lines, "Inscripciones hasta" in `Small` and "el 8 de enero" in `Body Bold`; right a `Compact` CTA "WhatsApp". Place one instance in `40:415` as an absolute child at the bottom of the first 844 px viewport (y = 772) with scroll behavior fixed, so the prototype keeps it on screen.
- Desktop Matrículas: the CTA and its number line move into the left column directly under "Inscripciones hasta el 8 de enero de 2027 o hasta agotar vacantes."; the alpaca stays in the right column.

S3 — Prices that explain themselves (F6, F7).
- Under the "PRECIOS CON DESCUENTO" eyebrow on both breakpoints, a `Small` line: "Descuento según cuántas actividades elijas: 2 actividades −S/ 30 · 3 actividades −S/ 60 · las 4 −S/ 140."
- Each discount row keeps its label and final price, and adds a second `Small` line on the left with class count and savings, and the list price struck through under the final price on the right:
| Row | Left second line | Struck list price |
| --- | --- | --- |
| 2 cursos | 30 clases · ahorras S/ 30 | S/ 240 |
| 1 curso + 1 taller | 25 clases · ahorras S/ 30 | S/ 230 |
| 2 talleres | 20 clases · ahorras S/ 30 | S/ 220 |
| 2 cursos + 1 taller | 40 clases · ahorras S/ 60 | S/ 350 |
| 1 curso + 2 talleres | 35 clases · ahorras S/ 60 | S/ 340 |

S4 — Price in the first screen (F20). Add a third line to the hero facts on both breakpoints, same style as the other two: "Cursos S/ 120 · Talleres S/ 110".

Implementation note for the live site (not designed in Figma): the pricing CTA should open WhatsApp with a prefilled message naming the option, e.g. "Hola, quiero información sobre el paquete completo."

## Tasks

| ID | Specs | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| T1 | S1, S2 | delegated (context backstop) | done | L4–L6; parent spot check of pricing, Matrículas and sticky bar passed |
| T2 | S3, S4 | delegated (context backstop) | done | L7–L8 |
| T3 | all | parent: screenshot check of both frames | done | L9; Figma version `2432580962021198687` |

## Log

- L1 (2026-12-13, user): "va. ahora si, cual es el siguiente paso en la lista de cosas a corregir" — answered with the conversion front (button, placement, prices); user replied "dale".
- L2: Figma backup before this feature: version `2432617216398396965`.
- L3: Decision: one pricing CTA at the end of the section instead of two (card + list) to avoid two identical buttons a few hundred pixels apart on mobile.
- L4 (2026-12-13) T1: S1 done. `CTA / WhatsApp` (`170:3020`): default label "Consultar por WhatsApp"; Simple Icons WhatsApp glyph (CC0, `createNodeFromSvg`, 20 px, fill bound to `color/paper`, gap 8) as first child `Ícono / WhatsApp` in all four variants, boolean property `Ícono#186:0` (default on). Heights unchanged (48/52/60/56). Labels: hero CTAs (`170:3023` mobile, `170:3029` desktop), Matrículas CTAs (`170:3025`, `170:3031`), nav desktop and pricing CTAs read "Consultar por WhatsApp"; mobile nav `170:3021` reads "WhatsApp". Number line "WhatsApp: número por confirmar" (`Small`, bound color) in stacks "CTA + número" (gap 8): hero mobile `187:3039` (line `187:3040`), hero desktop `187:3049` (`187:3050`, stack wraps the CTA + "Ver cursos" row), Matrículas mobile `187:3041` (`187:3042`), Matrículas desktop `187:3058` (`187:3059`), pricing mobile `187:3047` (`187:3048`), pricing desktop `187:3055` (`187:3056`).
- L5 (2026-12-13) T1: S2 done. Pricing CTA instances `187:3043` (mobile, end of Precios) and `187:3051` (desktop, right column under the price list, 16 px extra top padding). Precios is a dark section, so these two instances override fill to `color/mint` with `color/ink` label and glyph and the number line uses `color/paper`. Sticky bar component `Barra fija / WhatsApp` `187:3060` (390 x 72, fill `color/paper`, top stroke `color/ink` 12%, padding 24, text "Inscripciones hasta" Small / "el 8 de enero" Body Bold, Compact CTA "WhatsApp"), off-canvas at x=6856, y=200; instance `187:3068` in `40:415`, absolute, x=0, y=772. `scrollBehavior` does not exist in this API; fixed behavior is set with `numberOfFixedChildren = 1` on `40:415`, which required `overflowDirection = VERTICAL` on that frame (prototype scroll was NONE). Desktop Matrículas: new column wrapper `187:3057` "Cierre y CTA" in the left `Texto` column holds the deadline line, then the CTA stack; the right column keeps only the alpaca; section grew 515 -> 607.
- L6 (2026-12-13) T1: side fixes after screenshots. Mobile Matrículas alpaca `52:1984` rescaled 104 -> 72 px and row gap 0, because the CTA now hugs 267 px and clipped the alpaca. Brand manual sheet 07 specimen row `182:465` set to wrap (width 656, row gap 16) because the Desktop CTA (291) overflowed into the spacing column; its labels still read "WhatsApp", "Consultar por WhatsApp", "Consultar por WhatsApp". Four stale CTA instance layer names renamed. Risk: none (design file only; restorable from version `2432617216398396965`).
- L7 (2026-12-13) T2: S3 done. Rule line `Small` (cloned from the section's Small note, so text style and `color/paper` binding carry over) right under the "PRECIOS CON DESCUENTO" eyebrow: mobile `191:3055` (in `62:1919`), desktop `191:3076` (in `62:1963`), exact S3 string with U+2212. Each of the five discount rows (mobile `62:1929`, `62:1932`, `62:1935`, `62:1938`, `62:1941`; desktop `62:1973`, `62:1976`, `62:1979`, `62:1982`, `62:1985`) now holds two vertical stacks "Etiqueta" (existing label + new `Small` detail) and "Precio" (existing final price + new `Small` list price, `STRIKETHROUGH`, right aligned), gap 4, row stays SPACE_BETWEEN with gap 16 to the next row (mobile row 48 px, desktop 53 px). Existing label and price nodes were moved, not recreated. New detail ids mobile `191:3056`, `191:3060`, `191:3064`, `191:3068`, `191:3072`, desktop `191:3077`, `191:3081`, `191:3085`, `191:3089`, `191:3093`; struck ids mobile `191:3057`, `191:3061`, `191:3065`, `191:3069`, `191:3073`, desktop `191:3078`, `191:3082`, `191:3086`, `191:3090`, `191:3094`. All ten secondary lines use `color/paper` (11:1 on `color/ink`). Known cosmetic: the rule line wraps with "−S/" at the end of a line and "140." alone on the last line on both breakpoints (string kept exact).
- L8 (2026-12-13) T2: S4 done. Hero facts `62:1898` (mobile) and `62:1899` (desktop) now read "8 a 17 años · 11 ene – 12 feb" / "Av. Ilo 510, Desaguadero, Puno" / "Cursos S/ 120 · Talleres S/ 110" (same node, same `Body Bold` style). Screenshots `/tmp/claude-1000/s/110066307507/scratchpad/shots/t2_m_hero.png`, `t2_d_hero.png`, `t2_m_precios.png`, `t2_d_precios.png` checked: no clipping or overlap. Risk: none (design file only; restorable from version `2432617216398396965`).
- L9 (2026-12-13) T3: parent checked screenshots of mobile and desktop Precios, mobile hero, desktop Matrículas and the sticky bar: no clipping or overlap. Fixed the discount rule line (`191:3055`, `191:3076`) so it only wraps at the " · " separators (non-breaking spaces inside each chunk; visible text unchanged). Figma version saved: `2432580962021198687`. Follow-ups, not in scope: the pricing CTA uses an instance fill override (mint) instead of a component variant for dark sections; mobile frame `40:415` now has vertical overflow with one fixed child for the sticky bar; FAQ on payment, safety and the school relationship (F22) needs facts from the academy. Risk: none (design file only; backup `2432617216398396965`).
