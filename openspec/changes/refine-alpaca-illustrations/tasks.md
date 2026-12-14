Sections 1–4 record earlier iterations. See sections 5–6 for the approved artwork and integration.

## 1. Establish the comparison

- [x] 1.1 Confirm Figma edit authorization and capture the current collection and paired sections listed in design.md before edits.
  - Authorized by the user on 2026-12-13. Baseline saved as Figma version "Before alpaca scene corrections" (2432583938961827761).

## 2. Correct the masters

- [x] 2.1 Matemática: connect both grips and clear the muzzle without covering the equation.
  - Board scaled to 90% and centered on the chest; top edge at y 228 (smile ends at y 199). Wool sleeves "Manga izquierda/derecha" behind the board edges; paws grip the side edges.
- [x] 2.2 Matrícula: connect the waving limb to the shoulder and test without motion ticks.
  - Shared `Saludo` instance hidden in the master only (component 52:817 untouched). New local "Pata saludando" (wool foreleg from the right shoulder) and "Patita saludando" (same cream mitten paw). No motion ticks.
- [x] 2.3 Oratoria: separate the grip from the scarf and aim the microphone toward the mouth.
  - Mic instance rotated +72° and scaled to 90%; grille faces the muzzle below the glasses. Paw on the handle's midsection, away from the fringe. Sound rays hidden via override.
- [x] 2.4 Horarios: separate cheek and bell, support the rim and restore both feet against teal.
  - Clock scaled to ~77% and tilted −16°. Left bell clears the cheek, paw rests on the rim. Both feet are inside the "Contraste / Reloj" disk (farthest corner at 162 of ~170 master units).
- [x] 2.5 Videojuegos: clear the cross, reveal the scarf and compare desktop head scale.
  - Controller lowered 14 px to show the scarf diamonds; paws moved to the outer grips. Desktop instance 52:1331 scaled from 164 to 205 px (x 377, y 62); heading and paragraph stay clear.
- [x] 2.6 Inglés: check the greeting at mobile size and rebalance the visible bubble.
  - "Hi!" enlarged from 24 to 31 px and optically centered in the visible coral area, clear of the pencil and the mint bubble.

## 3. Verify and hand back

- [x] 3.1 Compare all twelve instances at the mapped widths with the six masters and approved portrait. Check silhouettes, contacts, text clearance and clipping.
  - Checked the collection 52:812, mobile activities 40:566, schedules 40:590/40:905, desktop activities 40:850 and enrollment 40:929. No text overlap or clipping found. Visible ink stays within the 400 × 380 masters.
3.2 Closed without approval: first pass rejected and superseded by stabilization.
  - Human review 2026-12-13: NOT APPROVED. User feedback (verbatim): "las correcciones no me convencen, las ilustraciones aun tienen un feeling extraño". The first pass was superseded.
  - Before/after: Figma versions 2432583938961827761 → 2432560449281635011.
  - Open: (a) the Matemática board still hides the scarf; lowering it further would push it out of the frame. (b) The standalone `Saludo` resource icon still shows the old tail-like shape (out of scope). (c) The Oratoria sleeve is mostly hidden behind the paw. Optional studies (mouth/gaze, hero) were not attempted.

## 4. Armless direction — superseded

Root cause of the rejection: the approved portrait is an armless bust, and each scene grafted on a different anatomy (tube arm, floating paws, chunky arms, a board covering the body). Inglés, with the bust intact and the prop beside it, was the only scene that read naturally. On 2026-12-13 the user chose "Sin brazos": keep the bust as approved and place each prop beside it. The grip and waving-foreleg scenarios in `specs/landing-page/spec.md` must be rewritten once the study is approved.

- [x] 4.1 Matemática study: hide sleeves and paws, align the bust with Inglés and place the prop beside the head.
  - Figma checkpoint "Before armless alpaca study" (2432594430516385971). Sleeves and paws hidden, not deleted. Bust at x −8 like Inglés. Pupils restored, glancing toward the board. `Pizarra` at 144 px (5.4 px outline) behind the alpaca at the upper right; the head overlaps its left edge, the equation stays whole. A board floating in front of the head left only tangents with the cheek and pencil.
- [x] 4.2 Human review of the Matemática study.
  - Approved by the user on 2026-12-13 ("sisi").
- [x] 4.3 Apply the approved pattern to Videojuegos, Oratoria and Horarios.
  - Rule: objects sit behind the head at the upper right; voice props float in front without touching it. Outlines 5.1–5.4 px, no rotations, paws and sleeves hidden.
  - Controller 162 px behind the head. Microphone 130 px in front; its sound rays had been lost to an instance override and were restored with `resetOverrides()`. Clock 136 px behind the head, inside the schedules contrast disk (farthest point 151 of ~170).
  - Figma version "Armless pattern: Videojuegos, Oratoria, Horarios" (2432575296957392158). Checked the collection, mobile activities and both schedules sections.
  - Note: on the mobile Videojuegos card (strong mint) the controller's mint fill nearly matches the background; the dark outline keeps it readable.
- [x] 4.5 Matrícula: define and apply a new gesture without arms.
  - User chose "Hoja con check". Generated with Figma AI as the `Inscripción` component (136:1919, 78 px, outline normalized to 2.925) in Saludo's strip slot. `Saludo` (52:817) was only used by a hidden layer, so it is archived next to the collection as "Saludo (archivado)". Master: wave limb and paw hidden, bust at x −8, wink aligned with Inglés, `Inscripción` at 144 px behind the head. Checked enrollment 40:614 / 40:929.
  - Note: the clipboard's mint frame matches the enrollment section's mint background; the dark outline, cream paper and coral check keep it readable.
4.6 Superseded without full-set approval. The user selected individual poses instead.
- [x] 4.4 Rewrite the grip and wave scenarios in the spec delta.
  - Requirement and both scenarios rewritten for the armless bust; proposal and design.md (Revision) updated.

## 5. Approved pose studies

- [x] 5.1 Compare Matrícula gestures and refine A at 400, 268 and 168 px. Approved: 140:2023.
- [x] 5.2 Back up the board, remove discarded studies and preserve the in-use reference beside A.
- [x] 5.3 Compare Oratoria with and without a standing microphone at 400, 205 and 147 px.
- [x] 5.4 Correct the glasses, far blush and temple across all six study views. Approved: 150:2527.
- [x] 5.5 Record the approved references and visual checks in design.md.
- [x] 5.6 Videojuegos: approve the arcade joystick scene (197:4916) over the frontal gamepad.
- [x] 5.7 Inglés: approve active listening (204:5007).
- [x] 5.8 Matemática: approve the thinking pose after aligning the hoof (207:5735).
- [x] 5.9 Horarios: approve the foreground arm and clock layering (213:6435).

## 6. Integrate the approved poses in Figma

- [x] 6.1 Obtain separate rollout approval, save the pre-integration version and preserve nine comparison references.
- [x] 6.2 Update all six masters in place and verify the twelve linked placements on desktop and mobile. See [design.md](design.md) for IDs, widths and both version checkpoints.
- [ ] 6.3 Resolve the remaining clock outline contrast on dark teal and verify the rim and feet at 252 and 142 px.
- [x] 6.4 Replace the arcade scene with the approved laptop study (254:7543) in 52:820 and verify linked desktop (205 px) and mobile (96 px) instances.
