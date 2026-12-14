# Landing visual system (Figma)

Objective: give the Figma landing a real visual system (variables, text styles, CTA component, spacing grid, auto-layout, mobile targets) without changing its identity or copy.
Branch: none (work happens in Figma file `8HG3mf0dm2sPlbW9CrPnFA`; this document is the only repository artifact). Delivery: single pass in Figma. Test runner: none; checks are Figma screenshots and read-only `use_figma` scans.

## Specs

Frames: mobile `40:415` (Móvil / 390), desktop `40:635` (Escritorio / 1440), illustration components in `52:812`.
Backup version before any edit: `2432567124178220355` ("Backup before landing visual-system refactor").

Global constraints for every spec:
- Preserve every visible copy string exactly, except the hero facts line casing in S4. The strings are requirements in `openspec/specs/landing-page/spec.md`.
- Do not change section order, illustrations' artwork, the logo artwork, colors' hex values, or CTA labels.
- Do not remove eyebrows or section numbers (out of scope; tracked as audit finding F41).
- Never touch frames outside `40:415`, `40:635` and the components they instantiate.

S1 — Color variables (audit F30). Create collection `Turing / Color` (one mode) with these variables and explicit scopes, then bind every solid fill and stroke that uses these hex values in `40:415`, `40:635` and the local main components they instantiate:
| Variable | Hex | Use |
| --- | --- | --- |
| `color/ink` | #073F3D | text, CTA fill, dark sections, strokes |
| `color/paper` | #FFF7E8 | page background, text on dark |
| `color/mint` | #8AE4C4 | mint surfaces, eyebrows on dark |
| `color/coral` | #FF6548 | accents, illustration |
| `surface/math` | #DDF6EA | Matemática card |
| `surface/english` | #FFE1CD | Inglés card |
| `surface/oratory` | #FFE8B0 | Oratoria card |
| `surface/white` | #FFFFFF | map container |
| `illustration/cream` | #FFF3D9 | illustration |
| `illustration/sand` | #E9D7AF | illustration |
| `illustration/highlight` | #FFF9EB | illustration |

S2 — Text styles (audit F30, F19). Replace the 19 (mobile) and 24 (desktop) ad-hoc sizes with these local text styles and apply them to every text node in both frames (logo-internal text and illustration text excluded). Keep the current families: Bricolage Grotesque ExtraBold (display, headings, prices), DM Sans Regular/Bold (body, labels, table), IBM Plex Mono Bold (eyebrows, 5% tracking). Letter spacing never tighter than -4%.
| Style | Mobile | Desktop | Family / weight | Line height |
| --- | --- | --- | --- | --- |
| `Display` (hero H1) | 44 | 80 | Bricolage ExtraBold | 96% |
| `H2` (section titles) | 36 | 56 | Bricolage ExtraBold | 104% |
| `H3` (card titles, teacher names) | 24 | 32 | Bricolage ExtraBold | 112% |
| `H4` (sub-headings: schedule groups, campus name, "Ahorras…") | 20 | 24 | DM Sans Bold | 125% |
| `Lead` (hero subtitle, section intros) | 18 | 20 | DM Sans Regular | 150% |
| `Body` | 16 | 18 | DM Sans Regular | 150% |
| `Body Bold` (table data, emphasis, hero facts) | 16 | 18 | DM Sans Bold | 150% |
| `Small` (notes, legend, map credit) | 14 | 15 | DM Sans Regular | 145% |
| `Eyebrow` | 12 | 14 | IBM Plex Mono Bold | 130% |
| `Label` (CTA, nav links, text links) | 16 | 18 | DM Sans Bold | 120% |
| `Price` (package price) | 64 | 80 | Bricolage ExtraBold | 100% |
Name styles `Mobile/<Style>` and `Desktop/<Style>`.

S3 — CTA component (audit F32, F34). Build one component set `CTA / WhatsApp` with auto-layout (horizontal, centered, padding 24 × 0, pill radius, fill `color/ink`, label `color/paper` with `Label` style) and a text property for the label. Variants `Size=Compact` (height 48, mobile nav), `Size=Mobile` (height 52), `Size=Desktop` (height 60), with `Size=Desktop` nav at height 56 kept as `Size=Desktop Nav`. Replace the six CTA frames (`40:430`, `40:436`, `40:618`, `40:654`, `40:660`, `40:933`) with instances that keep their current labels and positions. No WhatsApp glyph yet (audit F4 is in the conversion front).

S4 — Hero facts line (audit F19). Set `62:1898` and `62:1899` to `Body Bold` in DM Sans with sentence case: "8 a 17 años · 11 ene – 12 feb" / "Av. Ilo 510, Desaguadero, Puno". Remove the mono uppercase.

S5 — Spacing grid and alignment (audit F31, F42, F17, F44). All spacing values on a 4/8 scale.
- Horizontal margin: mobile 24 (was 22), desktop 112.
- Section padding: mobile 48 top / 48 bottom; desktop 88 / 88. Hero top padding equals section padding. Illustrations that bleed to an edge may stay flush.
- Vertical gaps: eyebrow → title 16 mobile / 24 desktop; title → intro 16 / 24; intro → content 32 / 48; card-to-card 16 / 24; card padding 24 / 32.
- Desktop two-column grid: columns 596 wide, gutter 24, second column starts at x=732 in Horarios, Docentes, Talleres and Ubicación.
- Desktop intros and notes max width 640 (`40:853`, `40:908`, `40:917`, `65:1903` and equivalents).
- Hero H1 at the same x as the rest (24 mobile, 112 desktop). Desktop "Ver cursos y talleres ↓" vertically centered on the hero CTA.
- Desktop Oratoria card content top-aligned like its row neighbour.

S6 — Auto-layout (audit F32). Convert section text stacks, activity cards, teacher blocks, the schedule tables, the Matrículas block and the footer to auto-layout using S5 values. Illustrations and decorative shapes become absolute-positioned children where they overlap content. Precios and Ubicación already use auto-layout: align their values to S5.

S7 — Mobile adaptation (audit F34, F24).
- All mobile tap targets at least 48 px tall: nav CTA uses `Size=Compact`; "Abrir en Google Maps ↗" gets a 48 px tall hit area.
- Mobile activity cards: alpaca at about 96 px in the top-right next to eyebrow and title; description spans the full card width below.

S8 — Logo legibility (audit F33). The mobile nav and mobile footer logos use the same scale, as large as the nav allows with a 48 px CTA and 24 px margins; report the resulting "ACADEMIA" cap height. Desktop nav and footer keep 208 px.

S9 — Cleanup (audit F28). Delete the four hidden layers `40:882`, `40:868`, `40:855`, `40:892`.

S10 — Brand manual connected to the system. In the brand manual frame `35:466` (page `0:1`), bind every solid fill and stroke whose hex matches a `Turing / Color` variable to that variable. Apply a `Desktop/*` text style only where the text node already matches that style's family, weight and size; otherwise leave the text unstyled. No visible change.

S11 — Sheet 07 "Sistema web". Add a seventh 1280 × 900 sheet to `35:466`, matching the existing sheets' header, rule, margins, title style and background. Content in Spanish, built from the real system (instances, styles and variables, not drawn copies):
- "Escala tipográfica": one row per text style (Display, H2, H3, H4, Lead, Body, Body Bold, Small, Eyebrow, Label, Price) with a sample set in its `Mobile/*` style and the sizes "móvil / escritorio".
- "Colores del sistema": the 11 variables as swatches bound to them, grouped Marca (ink, coral, mint, paper), Superficies (math, english, oratory, white) and Ilustración (cream, sand, highlight), each with its hex and use.
- "Botón": instances of `CTA / WhatsApp` in Compact, Mobile and Desktop with their heights.
- "Espaciado": the 4/8 scale and the layout values in use: margins 24 móvil / 112 escritorio, section padding 48 / 88, desktop columns 596 with a 24 gutter, minimum tap target 48 px, mobile nav logo 172 px wide.
State facts as current usage; do not invent brand rules.

S12 — Sheet counters. Every sheet counter changes from "0N / 06" to "0N / 07".

## Tasks

| ID | Specs | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| T1 | S1, S2, S3, S4 | delegated (context backstop) | done | L6–L10; parent spot check of mobile hero screenshot passed |
| T2 | S5, S6, S7, S8, S9 | delegated (context backstop) | done | L11–L13; parent fixes in L14 |
| T3 | all | parent: screenshot check of both frames against the audit | done | L14–L15; Figma version `2432585077127752661` |
| T4 | S10, S11, S12 | delegated (context backstop) | done | L18–L21; Figma version `2432590028715400878` |

## Log

- L1 (2026-12-13, user, original request): "necesito que le hagas una auditoria al diseño de la landing. carga las skills que mecesites. revisa euristicas, layout, spacing, patrones. principios de diseño y uso de color. tono y comunicacion etc. quiero la mas comometa que puedas en relacion al diseño de la landing"
- L2 (2026-12-13, user): chose priority "Sistema visual en Figma" — "Estilos de texto y variables de color, grilla de 4/8, auto-layout, componente de CTA, tamaño del logo, touch targets (F30–F34, F17, F42)."
- L3 (2026-12-13, user): "dale" — authorizes the proposed action plan (extract → typeset → layout → adapt → polish) on the Figma file.
- L4: audit baseline 20/32. Mechanical scan: 0 styles, 0 variables; 19/24 font sizes; mobile margin 22; only Precios and Ubicación use auto-layout; mobile nav CTA 43 px; Maps link 23 px; "ACADEMIA" 6.9 px on mobile; 4 hidden layers in desktop cards.
- L5: Figma backup saved as version `2432567124178220355` before any edit. No repository commits: the change lives in Figma.
- L6 (2026-12-13) T1: S1 done. Collection `Turing / Color` (`VariableCollectionId:169:1940`, one mode `Default`, 11 variables, explicit scopes). Bound 129/13 (fills/strokes) in mobile, 137/19 in desktop, plus 15 local main components (`25:451`, `1:181`, `1:182`, `52:964`, `52:895`, `52:820`, `52:1041`, `52:1109`, `52:1193`, `40:581`, `40:576`, `40:571`, `40:586`). Only unbound solids left: `#D9D9D9` (not in the S1 table) in `52:964` (8), `52:1041` (2), `52:1193` (5).
- L7 (2026-12-13) T1: S2 done. 22 text styles `Mobile/*` and `Desktop/*` created and applied to all 87 (mobile) and 92 (desktop) own text nodes; logo and illustration text excluded. Letter spacing kept per role: Display/H2/H3/Price -3.5%, H4/Body Bold -2%, Label -1%, Lead/Body/Small -0.6%, Eyebrow 5%. Distinct sizes: mobile 19 -> 9, desktop 24 -> 8. Fixed-size text boxes (`65:1899`, `65:1900`, `62:1918`, `62:1927`, `65:1903`, `65:1904`, `62:1962`, `62:1971`) switched to auto height so restyled text is not cut.
- L8 (2026-12-13) T1: S3 done. Component set `CTA / WhatsApp` (`170:3020`, off-canvas at x=5612,y=200) with variants Compact 48, Mobile 52, Desktop 60, Desktop Nav 56 and text property `Label`. Six CTA frames replaced by instances `170:3021`, `170:3023`, `170:3025`, `170:3027`, `170:3029`, `170:3031` at the same x/y; widths now hug the label.
- L9 (2026-12-13) T1: S4 done. `62:1898` and `62:1899` set to Body Bold, text "8 a 17 años · 11 ene – 12 feb" / "Av. Ilo 510, Desaguadero, Puno".
- L10 (2026-12-13) T1: nudges after restyle: mobile hero facts `62:1898` y 265->290 and CTA `170:3023` y 323->346 (subtitle grew to 3 lines); mobile activity cards `40:580`, `40:575`, `40:570`, `40:585` +16 y (intro covered by first card); map credit chips `95:1914` and `95:1932` widened (178->220, 178->234, right edge kept) because Small text no longer fit.
- L11 (2026-12-13) T2: S5/S6 done. Mobile frame 5879 -> 6165, desktop 4744 -> 5035. All sections except Trama andina are auto-layout (nav, hero, Talleres, Horarios, Docentes, Precios, Ubicación, Matrículas, footer); margins 24 / 112, section padding 48/48 mobile and 88/88 desktop, gaps 16/24 (header), 32/48 (intro to content), card padding 24/32, desktop second column x=732 in Talleres, Horarios, Docentes, Ubicación; desktop intros and notes max 640. Illustrations kept as ABSOLUTE children: hero alpaca (desktop), Talleres card alpacas (desktop), Horarios alpaca and circle, Matrículas alpaca (mobile). Documented exceptions: nav 80 / 108 fixed bars; footer padding 32 mobile / 40 desktop; hero mobile has 0 bottom padding (alpaca flush) and desktop hero right padding 0; map label chip padding 7 (illustration internals); desktop Matrículas keeps the right column (alpaca + CTA) and the left column at 640.
- L12 (2026-12-13) T2: S7 done. Mobile CTA nav = Compact 48; "Abrir en Google Maps" frame 48 tall; mobile activity cards: alpaca rescaled to 96 wide beside eyebrow + title, description full width below. Desktop cards keep the alpaca at the right, content top-aligned, equal heights per row. S8 done: mobile nav and footer logos both 196 x 67.8 (scale 0.458 vs 0.346 before); "ACADEMIA" font size 9.16 px (was 6.9), cap height about 6.4 px (0.7 x font size), still small because the 80 px nav with a 130 px CTA caps the width. S9 done: 40:882, 40:868, 40:855, 40:892 were hidden "Ilustración / ..." layers and are deleted.
- L13 (2026-12-13) T2: known leftovers: mobile Precios package card line "10 de Oratoria · 10 de Videojuegos con IA" wraps with an orphan "IA" at the 24 px card padding; bounding boxes of desktop card alpacas overlap the 364 px text column by 17 px (artwork itself does not overlap text); mobile Matrículas alpaca bbox overlaps the title box by a few px (no visual overlap).
- L14 (2026-12-13) T3: parent screenshot check found three visible defects after T2 and fixed them inline: mobile nav and footer logos rescaled from 196 to 172 px wide (nav and footer set to space-between; "ACADEMIA" about 8 px font, still small; see S8); mobile card headers (`174:1688`, `174:1690`, `174:1692`, `174:1694`) center the eyebrow+title against the alpaca; package text `62:1918` keeps "10 de Videojuegos con IA" together with non-breaking spaces; mobile Matrículas intro `40:617` now spans the full width and the alpaca `52:1984` (104 px) sits beside the CTA in new row `178:691`.
- L15 (2026-12-13) T3: verified by screenshots of mobile nav, hero, Talleres, Tarifas, Matrículas and footer, and desktop hero, Talleres and Matrículas: no clipped or overlapping text. Figma version saved: `2432585077127752661`. Not in scope and still open: desktop Matrículas deadline far from the CTA (audit F5), CTA labels (F3), WhatsApp glyph (F4), eyebrows and section numbers (F41), leftover #D9D9D9 fills inside illustration components `52:964`, `52:1041`, `52:1193`. Risk: none (design file only; restorable from backup version `2432567124178220355`).
- L16 (2026-12-13, user): "actualiza la pagina del brnading" — then, asked what to update in the brand manual, answered "todo lo necesario ". Interpreted as S10–S12 plus refreshing the Figma version references in `openspec/README.md`.
- L17: Figma backup before the manual update: version `2432616871709576308`.
- L18 (2026-12-13) T4: S10 done. In `35:466` (page `0:1`) 111 solid paints bound to `Turing / Color` variables (110 fills, 1 stroke; 95 were already bound inside instances/earlier work); 0 solid fills or strokes left unbound outside instance internals. Text styles: 0 applied, because the manual uses presentation sizes (17, 22, 27, 39, 64, 73) that match no `Desktop/*` style; all manual text stays unstyled. No visible change.
- L19 (2026-12-13) T4: S12 done. Counters now "02    /    07" to "06    /    07" (same text nodes `35:589`, `35:631`, `35:661`, `35:674`, `35:768`). Sheet 01 `35:467` is a cover with no counter, so there are five existing counters, not six.
- L20 (2026-12-13) T4: S11 done. Sheet `182:383` "07 / Sistema web" (1280 x 900 at x=0, y=2844, child of `35:466`), cloned header, rule and title from sheet 03; body `Cuerpo` in auto-layout: type scale (11 rows, `Mobile/*` samples, "móvil / escritorio" sizes; Price sample is "Pensar" to fit), 11 color swatches grouped Marca / Superficies / Ilustración, 3 `CTA / WhatsApp` instances (`182:466` Compact, `182:470` Mobile, `182:474` Desktop; main components `170:3012`, `170:3014`, `170:3016`), spacing values. 0 unbound fills/strokes; 88 of 91 text nodes use text styles (the 3 exceptions are the cloned header, counter and title, which match sheet 03). Frame `35:466` grown 2608 x 2796 -> 2608 x 3744. Screenshots checked: no clipping or overlap. Risk: none (design file only).
- L21 (2026-12-13) T4: parent screenshot check of sheet 07 passed; fixed caption alignment under the CTA specimens (row `182:465` bottom-aligned). Sheet 01 has no counter, so five counters changed. Figma version saved: `2432590028715400878`. `openspec/README.md` Figma handoff now points to manual `2432590028715400878` and landing `2432585077127752661`, and notes that sheet 07 is not one of the approved sheets. Risk: none.
