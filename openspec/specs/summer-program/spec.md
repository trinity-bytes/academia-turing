# Summer Program Specification

## Purpose

Define the seasonal offer families should be able to evaluate in Desaguadero.

## Weekly schedule

Tentative local times, subject to enrollment. Activities in the same cell are planned concurrently.

| Time (PM) | Monday, Wednesday, Friday | Tuesday, Thursday |
| --- | --- | --- |
| 3:00–3:50 | Inglés A | — |
| 4:00–4:50 | Inglés B + Matemática A | Videojuegos 1 + Oratoria 2 |
| 5:00–5:50 | Inglés C + Matemática B | Oratoria 1 + Videojuegos 2 |
| 6:00–6:50 | Matemática C | — |

## Bundle breakdown

| Combination | Courses | Workshops | Activities | List price | Final price | Savings |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 curso | 1 | 0 | 1 | S/ 120 | S/ 120 | S/ 0 |
| 1 taller | 0 | 1 | 1 | S/ 110 | S/ 110 | S/ 0 |
| Mate + Inglés | 2 | 0 | 2 | S/ 240 | S/ 210 | S/ 30 |
| 1 curso + 1 taller | 1 | 1 | 2 | S/ 230 | S/ 200 | S/ 30 |
| Videojuegos + Oratoria | 0 | 2 | 2 | S/ 220 | S/ 190 | S/ 30 |
| 2 cursos + 1 taller | 2 | 1 | 3 | S/ 350 | S/ 290 | S/ 60 |
| 1 curso + 2 talleres | 1 | 2 | 3 | S/ 340 | S/ 280 | S/ 60 |
| Todo (4 actividades) | 2 | 2 | 4 | S/ 460 | S/ 320 | S/ 140 |

## Requirements

### Requirement: Campaign scope
The campaign SHALL describe a vacation program in Desaguadero, Puno, Peru,
from January 11 through February 12, 2027.

#### Scenario: A parent checks availability
- **WHEN** a parent reads the program overview
- **THEN** the location and both dates identify a summer session rather than year-round enrollment

### Requirement: Learning offer
The program SHALL distinguish mathematics and English classes from public
speaking and AI-assisted video game development workshops.

#### Scenario: A family compares activities
- **WHEN** a family reviews the four activities
- **THEN** it can identify how mathematics uses logic and critical thinking to compare solutions to real-world problems
- **AND** the hands-on “Taller de creación de videojuegos con inteligencia artificial” develops creativity as students learn to use modern AI tools and current development standards to build their own games
- **AND** English helps beginners and students with prior knowledge build confidence in conversation
- **AND** public speaking develops confidence in expressing ideas, making arguments, presenting and debating before a group

### Requirement: Age groups
The program SHALL plan separate groups using these activity-specific age bands, inclusive of both endpoints.

| Activities | Groups and ages |
| --- | --- |
| Matemática, Inglés | A: 8–10 · B: 11–13 · C: 14–17 |
| Oratoria, Videojuegos con IA | 1: 8–12 · 2: 13–17 |

#### Scenario: Different group boundaries
- **WHEN** a parent compares activities for a 13-year-old
- **THEN** the planned class group is B and the planned workshop group is 2

### Requirement: Personalized teaching
The academy SHALL aim for 5–8 students per group to give each student
individual attention. This is an internal target. No group SHALL exceed 15 students, including after a merger.

#### Scenario: Forming groups
- **WHEN** enrollment supports separate groups
- **THEN** the academy keeps them separate, splitting larger groups to pursue the target size

#### Scenario: Very low enrollment
- **WHEN** very few students enroll in a group
- **THEN** the academy may combine that group with another only if the resulting group has at most 15 students

### Requirement: Enrollment options
The offer SHALL allow each activity to be purchased separately or in a bundle.
Enrollment SHALL close on January 8, 2027, or earlier if all places are filled.

#### Scenario: Choosing one activity
- **WHEN** a family is interested in one workshop
- **THEN** the offer makes clear that buying a bundle is optional

### Requirement: Included benefits and equipment
All activities SHALL include learning materials and incentives for participation or performance.
The full package SHALL also include academy merchandise, with the specific item undecided.

#### Scenario: Informing families before enrollment
- **WHEN** a family considers the video game workshop separately or in a bundle
- **THEN** the planned parent PDF and one-to-one consultation shall explain: “Cada estudiante debe traer su propia laptop y saber usar una computadora a nivel básico. No se requiere experiencia previa en programación.”

#### Scenario: Enrolling in Videojuegos con IA
- **WHEN** a student enrolls individually or through a bundle
- **THEN** the student must bring their own laptop and have basic computer skills
- **AND** no prior programming experience is required

### Requirement: Afternoon timetable
The program SHALL treat the [weekly schedule](#weekly-schedule) as a proposal
that may change with demand. The academy SHALL confirm each family's schedule on WhatsApp
no later than Sunday, January 10, 2027, one day before classes start.

#### Scenario: Planning both courses for group B
- **WHEN** a parent checks the Monday, Wednesday and Friday schedule
- **THEN** the proposed starts are 4 PM for English B and 5 PM for Mathematics B

### Requirement: Program fees
The offer SHALL price each course (Matemática or Inglés) at S/ 120 for
15 classes and each workshop (Videojuegos or Oratoria) at S/ 110 for
10 classes. Apply one discount by activity count as shown in the [bundle breakdown](#bundle-breakdown): S/ 30 for two,
S/ 60 for three or S/ 140 for four.

#### Scenario: Comparing mixed bundles
- **WHEN** a family chooses one course and one workshop
- **THEN** the total is S/ 200 after a single S/ 30 discount
- **AND** adding a second workshop brings the total to S/ 280 after a single S/ 60 discount

#### Scenario: Choosing the full program
- **WHEN** a family selects all four activities
- **THEN** the total is S/ 320 instead of S/ 460, saving S/ 140
