## MODIFIED Requirements

### Requirement: WhatsApp enrollment
The primary enrollment action SHALL direct families to WhatsApp for an inquiry.
Both layouts SHALL display “Inscripciones hasta el 8 de enero de 2027 o hasta agotar vacantes.” next to the WhatsApp action.

The official number SHALL be +51 986 728 682 for both WhatsApp and phone calls, shown as “WhatsApp y llamadas: +51 986 728 682” next to every WhatsApp action.

#### Scenario: Checking the live handoff
- **WHEN** a visitor activates the enrollment action
- **THEN** the conversation opens with +51 986 728 682 (`https://wa.me/51986728682`)
- **AND** that same number is visible as text next to the enrollment action for screenshots

#### Scenario: Calling the academy
- **WHEN** a visitor on a phone taps the number in “WhatsApp y llamadas: +51 986 728 682”
- **THEN** the phone dialer opens with +51 986 728 682 (`tel:+51986728682`)
