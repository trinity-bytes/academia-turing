## Why

Before implementation, the user asked for four adjustments to the Figma landing: show the multi-activity promotion in the hero, separate the two desktop schedule groups, align the desktop teacher descriptions and order the desktop pricing tiers from 4 to 1 as on mobile.

## What Changes

- Both heroes show a mint pill below the facts: “Promociones por más cursos: ahorra hasta S/ 140” (S/ 140 is the full-package saving). On mobile it wraps to two lines.
- Desktop Horarios: table columns 128 / 184 / 120 px, so the gap between the Monday–Wednesday–Friday group and the Tuesday–Thursday group is clearly wider than the gap between columns.
- Desktop Docentes: both descriptions are justified. Implementation should pair `text-align: justify` with `hyphens: auto`.
- Desktop Precios: tiers run 4, 3, 2, 1 from left to right; the WhatsApp CTA sits on the left under the full package, with the urgency line beside it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the pricing ladder order applies to both layouts, and the hero shows the promotion line.

## Impact

Hero (`40:432` mobile, `40:656` desktop), desktop Horarios (`40:905`), desktop Docentes (`40:918`) and desktop Precios (`62:1952`). Prices are unchanged. Figma version `2432644454513293663`; backup `2432655616623442279`.
