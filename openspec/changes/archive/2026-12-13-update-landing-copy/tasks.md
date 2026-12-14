## 1. Prepare

- [x] 1.1 Save a Figma backup version before editing text.
  - Backup "Backup before landing copy update" (2432593580113092873), 2026-12-13.

## 2. Apply the copy (mobile `40:415` and desktop `40:635`)

- [x] 2.1 Hero: headline “Atención personalizada para tus hijos.”; subtitle “Grupos reducidos de hasta 15 estudiantes para adaptar cada clase al ritmo de cada estudiante.”; eyebrow “Cursos y talleres · Verano 2027 · Desaguadero”.
  - User change 2026-12-13: headline uses “tus hijos” instead of “tu hijo o hija”. Mobile eyebrow wraps to two lines inside the 342 px column.
- [x] 2.2 Activities intro: “Dos cursos de 15 clases y dos talleres de 10. Elige una actividad, combina varias o toma las cuatro en el paquete completo.”
- [x] 2.3 Schedule: note “Todas las clases son por la tarde (p. m.) y duran 1 hora pedagógica (50 minutos).”; headings “Matemática e Inglés” and “Videojuegos y Oratoria”; columns in that order.
- [x] 2.4 Teacher bios reordered (Andrea: MUN and C1 first; Jahat: teaching first).
- [x] 2.5 Pricing: heading “Elige una actividad o un paquete”; intro “…materiales y premios por participación o desempeño.”; rule “Descuento según la cantidad de actividades: …”; “S/ 6.40 por clase”.
- [x] 2.6 Enrollment heading “¿Qué quiere aprender tu hijo o hija este verano?”; footer “Desaguadero, Puno · Verano 2027”.

## 3. Verify

- [x] 3.1 Screenshots of every edited section on both breakpoints: no clipping or overlap.
- [x] 3.2 `npx @fission-ai/openspec@2.4.1 validate --all --strict` passes.

  - Result version: 2432597686638815553. openspec validate --all --strict: 5 passed, 0 failed.
