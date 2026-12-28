# Landing Page Specification

## Purpose

Guide Spanish-speaking parents from a campaign ad to an informed WhatsApp
inquiry. The criteria describe landing v2 (approved on 2026-12-24) as implemented.

## Faculty reference for landing copy

Facts confirmed by the academy. The landing states them in plain words; it does not assign additional teaching roles.

- **Andrea Céspedes (Oratoria e Inglés):** advanced English certificate (Cambridge C1 Advanced). In 2026 the students she trained won 46 awards in debate events, mostly in English. She travelled with them to Switzerland, where they visited the UN headquarters, and twice to Panama. She also studied in Colombia and in Slovenia, where she took a course in English and earned the top grade. Do not name the school in Lima.
- **Jahat Trinidad (Videojuegos con IA y Matemática):** studies engineering at UPC. Taught secondary students and completed a 120-hour teacher training course. Won first place with his team in a 2026 university contest with a proposal for early huaico warnings; always credit the team. Builds video games, mobile apps and websites.

## Requirements

### Requirement: Parent-first information
The mobile and desktop designs SHALL present the summer program in Spanish
for parents first and students second.

#### Scenario: Arriving from a digital ad
- **WHEN** a parent opens either layout
- **THEN** they can identify the season, dates and location, compare the four activities by age, review schedules and find teacher credentials
- **AND** the hero shows “¡Vacaciones útiles 2027!”, the four activities, the ages, the dates, the prices and “Colegio Luciano Chambi, Av. Ilo 510”

#### Scenario: Following the page
- **WHEN** a family scrolls through either layout
- **THEN** the sections appear in this order: hero, activities, schedules, prices, teachers, location, frequent questions and enrollment
- **AND** a single row of the woven pattern closes the hero and precedes the footer

#### Scenario: Reviewing activities
- **WHEN** a family browses the activities
- **THEN** Matemática and Inglés appear together first, followed by Videojuegos con IA and Oratoria

#### Scenario: Comparing enrollment costs
- **WHEN** a parent compares individual activities and bundles
- **THEN** the class counts, prices and savings match the [program fees](../summer-program/spec.md#requirement-program-fees)
- **AND** the full package highlights 50 classes of 50 minutes (15 per course and 10 per workshop)
- **AND** shared materials and incentives appear above the options, while the full package mentions a branded souvenir without specifying the item

#### Scenario: Comparing learning outcomes
- **WHEN** a family reads the activity cards
- **THEN** Matemática reads “Tu hijo aprenderá a pensar paso a paso y a resolver problemas de la vida diaria.”
- **AND** Inglés reads “Tu hijo podrá empezar desde cero o reforzar lo que sabe, hasta conversar en inglés con confianza.”
- **AND** Videojuegos con IA reads “Tu hijo creará su propio videojuego con ayuda de la inteligencia artificial.”
- **AND** Oratoria reads “Tu hijo aprenderá a expresar sus ideas, exponer y debatir con seguridad frente a un grupo.”

#### Scenario: Exploring the video game workshop
- **WHEN** a parent reviews the landing page
- **THEN** neither the workshop card nor the pricing section displays the prerequisites
- **AND** the [workshop requirements](../summer-program/spec.md#requirement-included-benefits-and-equipment) are reserved for the parent PDF and individual consultation

### Requirement: Plain teacher profiles
The page SHALL present Miss Andrea first and Profe Jahat second, each with an approved photo, the subjects they teach and three proofs that a parent can understand without knowing certificates or acronyms.

#### Scenario: Reading a credential
- **WHEN** a parent reads a teacher's profile
- **THEN** every credential explains what it means for their children, as in “Tiene certificado de inglés avanzado”
- **AND** the text does not mention C1, MUN, Cambridge or any other unexplained term

### Requirement: Calm visual language
The page SHALL use the campaign's playful style (flat section colors, tilted headline strips, stickers and cards with a solid drop) with less decoration than social posts.

#### Scenario: Reviewing decoration
- **WHEN** a reviewer follows the page on mobile or desktop
- **THEN** light rays appear only inside the hero circle, and no sparkles sit behind content

### Requirement: Comfortable text colors
Text SHALL NOT sit on coral or mint, even where the contrast ratio passes: dark green on coral vibrates and green on green looks dull. Red surfaces with text SHALL use `#D63A1E` with white. Dark green surfaces SHALL carry white or cream text, and headline strips SHALL use white so the letters never match the section background. Coral and mint stay in drawings and in backgrounds without text.

#### Scenario: Reviewing a label
- **WHEN** a reviewer checks stickers, headline strips, buttons, cards and map labels
- **THEN** none of them places text on coral or mint, and every text meets WCAG AA

### Requirement: Enlarged text
The page SHALL stay usable with the browser text size at 200%, from 320 px wide.

#### Scenario: Reading with large text
- **WHEN** a parent doubles the text size on a phone or a computer
- **THEN** the page does not scroll sideways, and no button, schedule, price or title is cut or covered

### Requirement: Mascot scenes
Both layouts SHALL use the alpaca illustrations as section-specific guides.

#### Scenario: Reviewing the illustration set
- **WHEN** a reviewer follows the page on mobile or desktop
- **THEN** a scene accompanies the hero, each activity, each teacher and enrollment
- **AND** desktop screens also show one beside the schedules, the prices and the questions when there is room

### Requirement: Personal attention in small groups
Both heroes SHALL lead with personalized teaching, not enrollment numbers.
The headline SHALL read “Atención personalizada para tus hijos.”
The subtitle SHALL explain how small groups support individualized teaching:
“Grupos de hasta 15 estudiantes, para atender a cada uno a su ritmo.”

#### Scenario: A parent checks group size
- **WHEN** a parent reads the hero subtitle
- **THEN** the copy states the confirmed maximum of 15 students per group, not the internal planning target
- **AND** the schedule note explains that groups may be combined only if very few students enroll in one of them

### Requirement: Schedule accuracy
Both layouts SHALL show the start and end of every [afternoon slot](../summer-program/spec.md#weekly-schedule)
and state that classes take place in the afternoon and last 50 minutes.
The section SHALL commit to the [confirmation deadline](../summer-program/spec.md#requirement-afternoon-timetable).

#### Scenario: Reading the schedule note
- **WHEN** a parent checks pickup times
- **THEN** the introduction reads “Te confirmaremos el horario por WhatsApp, a más tardar el domingo 10 de enero.”
- **AND** the only caveat is “Solo se unirán grupos si hay muy pocos inscritos. Aun así, serán de hasta 15 estudiantes.”
- **AND** the link below it reads “Preguntar por el horario”

#### Scenario: Comparing video game groups
- **WHEN** a parent checks the proposed Tuesday and Thursday sessions
- **THEN** Videojuegos 1 is listed at 4:00–4:50 PM and Videojuegos 2 at 5:00–5:50 PM without guaranteeing either slot

### Requirement: Campus location
Both layouts SHALL show “Dónde encontrarnos” between the teachers and the frequent questions,
with a sketch map from the Plaza de Armas, the walking steps and the address in readable text.

#### Scenario: Finding the school
- **WHEN** a family checks the location
- **THEN** the section identifies Colegio Adventista Luciano Chambi, Av. Ilo 510, Desaguadero, Puno
- **AND** the sketch shows the route along Av. Ilo, Jr. Cristo Rey and Av. Cultura, stays legible on a phone and credits OpenStreetMap as its data source
- **AND** the [Google Maps link](https://www.google.com/maps/search/?api=1&query=-16.568344%2C-69.04408) points to the campus coordinates

#### Scenario: Walking from the plaza
- **WHEN** a parent does not use the map
- **THEN** three numbered steps explain the 8-minute walk from the Plaza de Armas

### Requirement: Frequent questions
Both layouts SHALL answer twelve parents' questions before enrollment, with safety and trust first and the first answer open.

#### Scenario: Opening an answer
- **WHEN** a parent selects a question by touch or keyboard
- **THEN** its answer opens without JavaScript and the others keep their state

#### Scenario: Reading the payment terms
- **WHEN** a parent reads the questions about reserving, paying and refunds
- **THEN** they state that S/ 50 reserves a place and the balance is due by Friday, January 8, 2027
- **AND** the S/ 50 is non-refundable, and the rest is refunded only for a class the academy does not teach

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
- **THEN** it uses “tú”, as in “Escríbenos sin compromiso y te ayudamos a elegir el grupo y el horario para tus hijos.”

#### Scenario: Reading a condition
- **WHEN** the copy states a condition, deadline or caveat
- **THEN** it is impersonal, as in “Solo se unirán grupos si hay muy pocos inscritos.”

#### Scenario: Comparing breakpoints
- **WHEN** a reviewer compares the mobile and desktop layouts
- **THEN** headings, notes and footer text read the same on both

### Requirement: Pricing ladder
Both layouts SHALL group prices by activity count in four tiers (1, 2, 3 and 4 activities), with visual emphasis increasing toward the full package.
The full package SHALL show “Recomendado”, the separate total S/ 460 struck through, S/ 320, “Ahorras S/ 140 · 30%” and “50 clases de 50 minutos”.

#### Scenario: Comparing tiers
- **WHEN** a parent scans the pricing section
- **THEN** each discounted tier shows its savings (S/ 30, S/ 60 or S/ 140), and each combination keeps its class count, final price and struck list price

#### Scenario: Recognizing activities in the package
- **WHEN** a parent reads the full package
- **THEN** each activity appears as a chip in the color of its activity card: “15 Matemática”, “15 Inglés”, “10 Oratoria” and “10 Videojuegos con IA”

#### Scenario: Reading the tiers
- **WHEN** the section is viewed on either layout
- **THEN** the tiers appear in descending order (4, 3, 2, 1 activities): top to bottom on mobile, left to right on wide desktop screens; between both, the full package takes its own row
- **AND** “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.” appears inside the 3-activity tier

#### Scenario: Seeing the promotion in the hero
- **WHEN** a parent reads the hero facts on either layout
- **THEN** a highlighted sticker reads “Las 4 por S/ 320”

### Requirement: Honest pricing persuasion
The pricing section SHALL state “¿Ya elegiste tres? Por S/ 30 o S/ 40 más, llevas las cuatro.”
Pricing copy SHALL NOT claim popularity or scarcity that is not confirmed.

#### Scenario: Reading urgency
- **WHEN** a parent reads the urgency line under the pricing tiers
- **THEN** it states only “Grupos de hasta 15 estudiantes · Inscripciones hasta el 8 de enero de 2027 o hasta agotar vacantes.”
