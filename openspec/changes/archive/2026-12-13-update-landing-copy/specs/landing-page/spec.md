## MODIFIED Requirements

### Requirement: Personal attention in small groups
Both heroes SHALL lead with personalized teaching, not enrollment numbers.
The headline SHALL read “Atención personalizada para tus hijos.”
The subtitle SHALL explain how small groups support individualized teaching:
“Grupos reducidos de hasta 15 estudiantes para adaptar cada clase al ritmo de cada estudiante.”

#### Scenario: A parent checks group size
- **WHEN** a parent reads the hero subtitle
- **THEN** the copy states the confirmed maximum of 15 students per group, not the internal planning target
- **AND** the schedule note explains that groups may be combined only if very few students enroll in one of them

## ADDED Requirements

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
