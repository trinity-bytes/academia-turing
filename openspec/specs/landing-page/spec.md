# Landing Page Specification

## Purpose

Guide Spanish-speaking parents from a campaign ad to an informed WhatsApp
inquiry. The criteria describe the design target, not implemented behavior.

## Faculty reference for landing copy

These profiles summarize the [academy brief](https://docs.google.com/document/d/1eEU2Au2XtFmly2mKXzo2xACoudkkUJ9LAkGln-taIQI/edit?usp=sharing); they do not assign additional teaching roles.

- **Andrea Céspedes:** Political scientist (UPC) with a bachelor's degree in Philosophy, Politics, Economics and Law from the University of Arizona. Four years at St. George's College in Lima as lead teacher and MUN debate program coordinator. Experience teaching English to schoolchildren and participating in international events. Cambridge C1 Advanced.
- **Jahat Trinidad:** Software Engineering student at UPC. Designed and taught an introductory web development and content creation course for secondary students in Madre de Dios. Built web and mobile applications, including Viora, an AI-assisted platform for olive growers in southern Peru. More than three years of prior graphic design experience.

## Requirements

### Requirement: Parent-first information
The mobile and desktop designs SHALL present the summer program in Spanish
for parents first and students second.

#### Scenario: Arriving from a digital ad
- **WHEN** a parent opens either layout
- **THEN** they can identify the season, dates and location, compare the four activities by age, review schedules and find teacher credentials
- **AND** the hero shows “Cursos y talleres” and “Av. Ilo 510, Desaguadero, Puno”
- **AND** the English and public speaking teacher's profile highlights Model United Nations (MUN) experience and Cambridge C1 Advanced certification

#### Scenario: Reviewing activities and teachers
- **WHEN** a family browses the activities
- **THEN** Matemática and Inglés appear together first, followed by Videojuegos con IA and Oratoria
- **AND** Jahat Trinidad is labeled “Matemática y Tecnología”; his bio covers teaching web development to secondary students, studying Software Engineering at UPC and developing web and mobile software such as Viora

#### Scenario: Comparing enrollment costs
- **WHEN** a parent compares individual activities and bundles
- **THEN** the class counts, prices and savings match the [program fees](../summer-program/spec.md#requirement-program-fees)
- **AND** the full package highlights 50 classes of 50 minutes (15 per course and 10 per workshop), averaging S/ 6.40 per class
- **AND** shared materials and incentives appear above the options, while the full package mentions a branded souvenir without specifying the item

#### Scenario: Comparing learning outcomes
- **WHEN** a family reads the activity cards
- **THEN** Matemática reads “Usa la lógica y el pensamiento crítico para comparar soluciones a problemas de la vida diaria.”
- **AND** Inglés reads “Empieza desde cero o refuerza lo que sabes, hasta conversar en inglés con confianza.”
- **AND** “Creación de videojuegos con inteligencia artificial” reads “Convierte tus ideas en un videojuego. Aprende a usar herramientas de IA de última generación y técnicas actuales de diseño.”
- **AND** Oratoria reads “Aprende a expresar tus ideas, argumentar, exponer y debatir con seguridad frente a un grupo.”

#### Scenario: Exploring the video game workshop
- **WHEN** a parent reviews the landing page
- **THEN** neither the workshop card nor the pricing section displays the prerequisites
- **AND** the [workshop requirements](../summer-program/spec.md#requirement-included-benefits-and-equipment) are reserved for the parent PDF and individual consultation

### Requirement: Mascot scenes
Both layouts SHALL use the six reusable alpaca illustrations as section-specific guides.

#### Scenario: Reviewing the illustration set
- **WHEN** a reviewer follows the page on mobile or desktop
- **THEN** one scene accompanies each of the four activities, one accompanies schedules and one accompanies enrollment

### Requirement: Personal attention in small groups
Both heroes SHALL lead with personalized teaching, not enrollment numbers.
The headline SHALL read “Atención personalizada para tus hijos.”
The subtitle SHALL explain how small groups support individualized teaching:
“Grupos reducidos de hasta 15 estudiantes para adaptar cada clase al ritmo de cada estudiante.”

#### Scenario: A parent checks group size
- **WHEN** a parent reads the hero subtitle
- **THEN** the copy states the confirmed maximum of 15 students per group, not the internal planning target
- **AND** the schedule note explains that groups may be combined only if very few students enroll in one of them

### Requirement: Schedule accuracy
Both layouts SHALL show the start and end of every [afternoon slot](../summer-program/spec.md#weekly-schedule)
and state “1 hora pedagógica (50 minutos)” per class in the schedule and full package.

#### Scenario: Reading the schedule note
- **WHEN** a parent checks pickup times
- **THEN** the only caveat is “Solo se unirán grupos si hay muy pocos inscritos. El horario se confirmará por WhatsApp.”

#### Scenario: Comparing video game groups
- **WHEN** a parent checks the proposed Tuesday and Thursday sessions
- **THEN** Videojuegos 1 is listed at 4:00–4:50 PM and Videojuegos 2 at 5:00–5:50 PM without guaranteeing either slot

### Requirement: Campus location
Both layouts SHALL show “Dónde encontrarnos” between pricing and enrollment,
with a reference map and the address in readable text.

#### Scenario: Finding the school
- **WHEN** a family checks the location
- **THEN** the section identifies Colegio Adventista Luciano Chambi, Av. Ilo 510, Desaguadero, Puno
- **AND** the marker on the attributed OpenStreetMap preview and the [Google Maps link](https://www.google.com/maps/search/?api=1&query=-16.568344%2C-69.04408) point to the same campus coordinates

### Requirement: WhatsApp enrollment
The primary enrollment action SHALL direct families to WhatsApp for an inquiry.
Both layouts SHALL display “Inscripciones hasta el 8 de enero de 2027 o hasta agotar vacantes.” next to the WhatsApp action.

The official number SHALL be +51 986 728 682 for WhatsApp only, shown as plain text “WhatsApp: +51 986 728 682” next to every primary WhatsApp action.
The site SHALL NOT offer phone calls: no `tel:` links and no mention of calls.

Each WhatsApp action SHALL prefill a message that matches its context:
- Hero, menu, mobile bar, desktop nav and footer: “Hola, quiero información sobre los cursos y talleres de verano.”
- Pricing (one action for every tier): “Hola, ¿me ayudan a elegir una actividad o un paquete para el verano?”
- Each activity card: “Hola, quiero información sobre <actividad>. ¿Hay vacantes para la edad de mi hijo o hija?”
- Schedule note: “Hola, quiero confirmar el horario para la edad de mi hijo o hija.”
- Enrollment: “Hola, quiero inscribir a mi hijo o hija en verano. Su edad: … Le interesa: …”

A WhatsApp action SHALL stay reachable while scrolling: the mobile bottom bar below 960 px, and the sticky top navigation from 960 px. The mobile bottom bar SHALL hide while at least half of the hero WhatsApp action is on screen, and SHALL show again once it scrolls away.

#### Scenario: Checking the live handoff
- **WHEN** a visitor activates the enrollment action
- **THEN** the conversation opens with +51 986 728 682 (`https://wa.me/51986728682`)
- **AND** that same number is visible as text next to the enrollment action for screenshots

#### Scenario: Asking about one activity
- **WHEN** a parent taps “Consultar Inglés” on the Inglés card
- **THEN** WhatsApp opens with a draft that names Inglés, and the click is recorded with location `course` and option `ingles`

#### Scenario: Asking from pricing
- **WHEN** a parent who compared single activities taps the pricing action
- **THEN** the draft asks for help choosing an activity or a package, without assuming the full package

### Requirement: Voice and address
Public copy SHALL address parents with “tú” and SHALL refer to children inclusively (“tus hijos”, “tu hijo o hija”, “cada estudiante”).
Notices, conditions, deadlines and disclaimers SHALL use impersonal phrasing.

#### Scenario: Reading an invitation
- **WHEN** the copy invites a parent to act or speaks to them directly
- **THEN** it uses “tú”, as in “Cuéntanos su edad y qué le interesa aprender.”

#### Scenario: Reading a condition
- **WHEN** the copy states a condition, deadline or caveat
- **THEN** it is impersonal, as in “Solo se unirán grupos si hay muy pocos inscritos. El horario se confirmará por WhatsApp.” and “Descuento según la cantidad de actividades”

#### Scenario: Comparing breakpoints
- **WHEN** a reviewer compares the mobile and desktop layouts
- **THEN** headings, notes and footer text read the same on both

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

### Requirement: Honest pricing persuasion
The pricing section SHALL state “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.”
Pricing copy SHALL NOT claim popularity or scarcity that is not confirmed.

#### Scenario: Reading urgency
- **WHEN** a parent reads the urgency line under the pricing tiers
- **THEN** it states only “Grupos de hasta 15 estudiantes · Inscripciones hasta el 8 de enero de 2027.”
