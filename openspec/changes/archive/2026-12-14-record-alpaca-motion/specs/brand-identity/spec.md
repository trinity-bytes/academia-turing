## ADDED Requirements

### Requirement: Alpaca motion and silhouette
Animated campaign artwork SHALL preserve the original pose, proportions and visible anatomy of the curious inventor. Express playfulness, intelligence, curiosity and a little mischief through gaze, ears, paws and expression. A cropped bust SHALL stay grounded: do not lift it, add a jump shadow or invent a lower body to hide the crop.

#### Scenario: Celebrating at the laptop
- **WHEN** the alpaca earns an extra life in `campaign/alpaca-videojuegos.svg` (5.6 s)
- **THEN** it pauses after typing, notices the pixel heart, raises its paws, closes its eyes with a smile and resumes typing
- **AND** the seated torso keeps the original outline and position throughout; the keyboard remains between the body and paws, with the screen in front

#### Scenario: Following the hero icons
- **WHEN** the hero plays the approved `campaign/alpaca-hero-v2.svg` loop (8 s)
- **THEN** the chat dots, turning cube, shaking controller with lit buttons and tilted microphone with sound waves take turns, in that order
- **AND** the alpaca follows each cue with its eyes; the glasses glint and the alpaca winks at the viewer before resetting

#### Scenario: Moving the scarf
- **WHEN** the head tilts or straightens
- **THEN** the collar follows subtly and the loose end trails from the same moving attachment point, never swinging independently of a frozen collar

#### Scenario: Reviewing an animated SVG
- **WHEN** checking a new loop against its source illustration
- **THEN** compare the resting pose, transitions, extreme poses and loop boundary for exposed cuts, detached parts, overlaps and abrupt resets
- **AND** check that the action reads at the intended display size and that reduced motion shows the resting illustration without transient effects
