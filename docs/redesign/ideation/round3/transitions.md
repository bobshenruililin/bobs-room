# Transitions · plan, then experiments

Rule of thumb: **code for anything the visitor controls or repeats** (it must be instant, reversible and work with reduced motion). **Higgsfield for moments that are watched once** and benefit from real physical motion. Every Higgsfield shot starts and ends on frames *we* prepare, so the site can cut in and out of it seamlessly.

## Available Higgsfield tools (checked 30 Nov)

| Tool | Use here |
| --- | --- |
| **Seedance 2.5** (omni reference: `start_image` + `end_image`) | Default for first/last-frame transitions, 4–30 s, up to 4K |
| **FLUX 3 Video** (`start_image`, ordered intermediate frames, `end_image`) | Multi-keyframe transitions where we control the middle beats |
| **MiniMax H3 / MAGI-2** | Second opinions on the same keyframes |
| **Video background remover** | Turns any figure clip into a transparent loop that can sit inside the poster |
| **Genjutsu motion transfer** | A **real video of Bob** drives the paper character, so the motion is genuinely his |
| Image remove-background (already used) | Figures and props |

## The transition set

| # | Moment | Visitor sees | How |
| --- | --- | --- | --- |
| **T0a** | Polaroids land | 14 real prints fly in and settle | **Code** (spring physics, slight paper flutter) |
| **T0b** | The swap | On each print, a paper Bob replaces the real Bob in the same pose | **Hero print (40): Higgsfield**, start = the real print, end = the same print with the composited paper Bob, 2 s. **The other 13: code**, a torn-paper mask wipe from the real photo to the composite |
| **T0c** | The assembly | Prints fall away; torn colour fields rip in; figures fly to their poster positions in depth order (back tier first, hero last); BOB lands | **Code** (FLIP animation, staggered 60 ms per figure) |
| **T1** | Idle life | Each figure makes one small loop: a blink, the goat chewing, the deckchair rocking | **Higgsfield or Genjutsu, then video background remover**, giving transparent WebM/HEVC loops of 2–3 s. Hover plays the loop; otherwise it stays a still |
| **T2** | Select | The hovered figure lifts, gets a white paper edge and a label; the rest ease back | **Code** (pixel-accurate hit testing is already in `sequence.html`) |
| **T3** | Enter a project | The figure *does its thing* and that action opens the work (table below) | **Higgsfield**, start = the figure in its poster pose (prepared still), end = a real capture of the project, 3–4 s, played once per visit, then the live page takes over. **Code fallback**: zoom plus torn-paper wipe |
| **T4** | Back | The project folds back into its figure, which returns to its place | **Code** (reverse FLIP, 400 ms) |
| **T5** | Day → night | Same poster; paper colours deepen, a lamp lights, the safehouse window glows | **Code** (palette swap and lighting overlay) plus an optional Higgsfield loop for the window |

### T3 · signature transitions per work

| Figure → work | The action that opens it |
| --- | --- |
| Log lift → **Carryistic** | He hoists the log; it unrolls like a scroll into Carryistic’s rays |
| Fridge host → **Eating Simulator** | He swings the fridge door toward camera; inside the door is the game |
| Arms folded → **Heat & Health** | He steps aside; the **real** poster photo zooms to full screen, then the real project page. *Nothing generated touches the poster* |
| Train floor → **Crossing Lives** | The train doors close, the carriage slides across, and the doors open on the map of two cities |
| Darkroom → **Six Flights** | The print in the tray develops into the first frame of the films |
| Chains → **Asterwind** | The chains go slack and become curtain ropes; the paper-theatre curtain opens |
| Meditating → **the safehouse (V1 room)** | He floats up; the mandala becomes the room’s round window; we fly through it into the pixel room |
| Statue → **side quest** | The statue answers back with a wave; small, comic |
| Goat → **Say hello** | The goat turns to camera and bleats; a contact card slides up |

## Experiments, in order

1. **E1 · the swap (T0b):** real print 40 → paper Bob on the same print, Seedance 2.5, 2 s. Pass: Bob’s pose holds, and the paper reads as replacing him rather than morphing.
2. **E2 · idle loop (T1):** the goat figure, start = end, a gentle chew and blink; then the video background remover. Pass: clean alpha, no swimming paper texture.
3. **E3 · a project transition (T3):** train figure → Crossing Lives (real capture), Seedance 2.5, 4 s. Pass: the last frame matches the real capture closely enough to cut to the live page.
4. **E4 · Genjutsu:** once Bob sends a short real clip (a wave, a jump), drive one paper figure with it.

Each experiment is about 1 credit per second of video at 720p for testing. Final renders at 1080p happen only after Bob approves the take.

---

## Update · the building (Bob’s pick, replacing the poster)

Bob: “the photos are gonna drop into each of the frames … my caricature’s gonna be in each one of those boxes … when you touch the caricature it can move a bit, do some action … funny and interact with the environment … when you press again it’s gonna transition to one of the projects.” Rooms don’t have to match their character exactly; the mismatch can be the joke.

**Key production insight:** every room is a rectangle, so each action can be a **full-room MAGI-2 clip** that replaces the room still. No alpha channel is needed, and the room itself can react (the fridge opens, the statue moves, the train lurches). Start frame = the composited room still we already render. End frame = the same still (a clean loop back) or a reacted end state.

Prototype: [`building.html`](building.html). The actions in it are code placeholders (hop, wobble, lift, strain); the second tap runs the “back into the photo” transition.

| Room → work | First tap: the action (and the line) | Second tap: the transition |
| --- | --- | --- |
| Roof dome → **About** | He flashes the hand sign, swings round the dome bar and lands in a pose (*hi, I’m Bob*) | Camera tilts up into the paper sky; the sky becomes the About page |
| Roof leap → **All work** | He leaps the gap from the water-tower roof (*all work, this way →*) | He lands on the first line of the project index |
| Statue gallery → **Side quest** | He raises his palms; the statue slowly lowers a hand onto his head (*the statue is not impressed*) | The plinth slides open like a door into the six-statue collection |
| Darkroom → **Six Flights** | He lifts a print from the tray; the pegged prints flutter (*developing…*) | The print grows into the first frame of the films |
| Kitchen → **Eating Simulator** | He opens the fridge; a paper duck pops out (*today’s special: one duck*); the real photo had a duck in the fridge | Dive into the fridge light; the game is inside |
| Train → **Crossing Lives** | The doors close, the carriage lurches, he wobbles mid-snack (*next stop: the other side*) | The window slides past and becomes the two-city map; credit to Jamie Ko’s research |
| Stage → **Writing** | The spotlight swings to him; he bows; a page flutters down (*I’d like to thank the fridge*) | Curtain closes, then opens on the text |
| Gym → **Asterwind** | He hauls on the chains; the hanging rings swing (*holding it together*) | The chains turn into curtain ropes; the paper theatre opens |
| Library → **Heat & Health** | He pulls a book; a paper thermometer climbs the shelf (*it’s getting hot in here*) | The book opens onto the **real** poster photograph, then the project page. Nothing generated touches the poster |
| Reading room → **Say hello** | The goat hops off his shoulder into the armchair (*baa*) | The goat looks at the camera; a postcard slides in |
| Balcony → **Where I’ve been** | Wind lifts the map off his face; he grabs for it (*do not disturb*) | Follow the flying map; it unfolds into the places map |
| Finish line → **Pocket Rain** | He crosses the line; paper raindrops start to fall (*10K. heart full.*) | One raindrop falls toward camera: Pip, then Pocket Rain |
| Log cabin → **Carryistic** | He lifts the log and tosses it in the fireplace; the fire bursts into the rays Bob designed (*carry-istic*) | The rays fill the screen and land on Carryistic |
| Meditation → **The safehouse (V1)** | He levitates; the shoji door slides open on the pixel room (*ommm…*) | Walk through the door into the original Bob’s Room |

**Night (later, optional).** Not a lighting change: a **regenerated night building** with Easter eggs. Everyone asleep in their own way: the goat asleep on Bob in the armchair, the darkroom still glowing red, the runner collapsed at the finish line, the statue awake.

**First MAGI-2 tests once Bob approves:** (1) the kitchen fridge action, (2) the log-cabin fireplace → rays, (3) the train lurch. Each is about 4 s at 1080p, starting and ending on the composited room still.
