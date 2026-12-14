## MODIFIED Requirements

### Requirement: Pricing ladder
Both layouts SHALL group prices by activity count in four tiers (1, 2, 3 and 4 activities), with visual emphasis increasing toward the full package.
The full package SHALL show “Recomendado”, the separate total S/ 460 struck through, S/ 320, “Ahorras S/ 140 · 30%” and “50 clases · S/ 6.40 por clase”.

#### Scenario: Comparing tiers
- **WHEN** a parent scans the pricing section
- **THEN** each tier shows its savings (S/ 30, S/ 60 or S/ 140) and its starting price, and each combination keeps its class count, final price and struck list price

#### Scenario: Recognizing activities in the package
- **WHEN** a parent reads the full package
- **THEN** each activity appears as a chip in the color of its activity card: “15 Matemática”, “15 Inglés”, “10 Oratoria” and “10 Videojuegos con IA”

#### Scenario: Reading the tiers
- **WHEN** the section is viewed on either layout
- **THEN** the tiers appear in descending order (4, 3, 2, 1 activities): top to bottom on mobile, left to right on desktop
- **AND** “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.” appears inside the 3-activity tier

#### Scenario: Seeing the promotion in the hero
- **WHEN** a parent reads the hero facts on either layout
- **THEN** a highlighted line below them reads “Promociones por más cursos: ahorra hasta S/ 140”
