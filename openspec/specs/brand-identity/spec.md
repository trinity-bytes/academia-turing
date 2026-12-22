# Brand Identity Specification

## Purpose

Preserve the approved Trama viva identity across the local summer campaign.

## Requirements

### Requirement: Approved signature
Campaign materials SHALL use the approved Tejido algorítmico symbol and
Academia Turing wordmark when displaying the complete logo.

#### Scenario: Reviewing the full logo
- **WHEN** a designer compares a placement with the approved manual
- **THEN** the woven symbol retains its proportions and crossings, ACADEMIA remains visible, and Turing uses Bricolage Grotesque ExtraBold with the approved spacing

### Requirement: Supporting graphics
The visual language SHALL draw on the Altiplano through the approved
pattern and curious inventor alpaca, keeping the mascot separate from the logo.

#### Scenario: Extending the campaign
- **WHEN** the alpaca appears in a new illustration
- **THEN** it remains recognizable as the original character and does not replace the woven symbol

### Requirement: Alpaca motion and silhouette
Animated campaign artwork SHALL preserve the original pose, proportions and visible anatomy of the curious inventor. Express playfulness, intelligence, curiosity and a little mischief through gaze, ears, paws and expression. A cropped bust SHALL stay grounded: do not lift it, add a jump shadow or invent a lower body to hide the crop.

#### Scenario: Drawing and animating a raised foreleg
- **WHEN** the alpaca gestures with either foreleg, use [Enrollment V5](../../../src/assets/enrollment/alpaca.svg) as the approved waving reference
- **THEN** match the reach and wool volume of the other poses. Taper gradually from the elbow to a small split hoof. Humanize the gesture, not the anatomy: a bulky wrist and oversized hoof read as a claw.
- **AND** continue the shoulder outline into the upper arm. A torso outline crossing the root makes the arm look like a tail. Keep the underarm crease short and open, away from the scarf, so the arm does not appear to start at the chest.
- **AND** articulate the shoulder and elbow separately. In V5 the shoulder lifts once, then the elbow stays nearly still as the forearm waves twice. Rotating the whole limb from its base reads as a wagging tail.
- **AND** check the attachment in still frames and the bend in motion at display size. A convincing elbow cannot compensate for an arm drawn behind the shoulder.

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

### Requirement: Narrated campaign ads
Narrated ads SHALL use the [approved Videojuegos V4 mix](../../../campaign/videojuegos-ad/brief.md)
as a listening reference, not a fixed preset. Speech leads, music remains audible
under speech, effects support the action, and the four-note ¡Ajá! closes gently.

#### Scenario: Mixing a new activity
- **WHEN** fitting narration to the approved animation
- **THEN** keep narration, music, effects and signature on separate tracks
- **AND** make room for speech with selective EQ before lowering the entire background
- **AND** check that key words remain clear during the loudest effects and the music is still audible during sentences

#### Scenario: Approving the closing sound
- **WHEN** reviewing the encoded ad
- **THEN** let the voice and music finish before ¡Ajá! and listen through the last note at the same playback volume
- **AND** compare the transition with V4; check loudness and true peak, but do not infer listening approval from meters alone

### Requirement: Female narration voice style
Generated female narration SHALL use this official style instruction verbatim
(approved 2026-12-17, first used for the Matemática reel in Google AI Studio):

> Speak in natural Latin American Spanish with a neutral Peruvian accent. Sound warm, playful and genuinely excited, as if sharing a wonderful discovery with a parent. Start with curiosity, build excitement, and finish with confidence. Keep a lively rhythm without rushing. Avoid exaggerated advertising tones or cartoonish delivery

#### Scenario: Generating a female voice take
- **WHEN** generating female narration for a campaign ad
- **THEN** paste the style instruction above unchanged and generate each script line as a separate take
- **AND** reject takes that sound like an announcer, a cartoon or rushed against the visual beats
