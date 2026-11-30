# Round 3 · Kinetic Paper · a life in frames

> **Latest direction (Bob, 30 Nov): the building.** Real photos drop into twelve rooms and a roof. A paper Bob appears in each room. First tap: he does a funny action with his room. Second tap: into the work. Prototype: [`building.html`](building.html) · per-room actions and transitions: [transitions.md](transitions.md#update--the-building-bobs-pick-replacing-the-poster)
>
> ![The building at rest](boards/07-building-rest.webp)
>
> ![Drop → swap → rest → first tap → into the photo → the work](boards/08-building-sequence.webp)

**Status, 30 November 2026.** This is the direction Bob picked: “This is exactly what I want.” Exploration assets, generated from contact-sheet crops, so they are not production art. Builds on [Round 2 · The Table](../round-2-the-table.md).

**The idea in one line:** Bob’s real photographs land like Polaroids. In each one the real Bob is replaced by a cut-paper caricature of himself while the world around him stays photographic. The photos then dissolve, and the paper cast assembles into an ensemble movie poster that *is* the navigation.

Open the working sequence: [`sequence.html`](sequence.html) (autoplays; `?s=1` … `?s=4` freeze each state; hover a figure in the final state).

---

## What we tested and what won

![Four treatments of photo 40: original, ink graphic novel, geometric cut paper, real face + cut paper, watercolour](boards/00-four-treatments-of-40.webp)

| Treatment | Verdict |
| --- | --- |
| A · Ink graphic novel | Classy and accurate, but the face drifts generic |
| **B · Geometric cut paper** | **Chosen.** The most distinctive and the most like a character. Closest to the dumpling reference (angular, torn paper, crayon, real object) |
| C · Real face + cut paper | Honest, in the Juno spirit, but the pasted face reads uncanny |
| D · Watercolour | Pretty, but the most “AI-pretty”. Dropped |

![Mixed reality: the real statue photo and the paper Bob answering it; the real fridge and the paper host](boards/04-mixed-reality-statue-fridge.webp)

**The winning move is mixed reality:** a paper Bob inside a real place. The photo carries the truth; the paper carries the personality. Bob: *“replacing the human is honestly such a great bet.”*

### The rule this round taught us (non-negotiable)

When the model was asked to replace Bob in **52 (the Laidlaw poster photo)**, it also **rewrote the research poster**. It invented a new title, replaced the Laidlaw mark with a fake “LANCET” logo, and filled the results table with fabricated hazard ratios. That image is not kept.

> **Generation never touches research artifacts, documents, screenshots or other people.** Paper figures are generated **alone on a plain background**, cut out, and composited over the untouched photo in code. That is how every figure below was made.

---

## The cast · 14 characters

![The cast: fourteen cut-paper Bobs from fourteen real photos](boards/01-cast.webp)

All generated from Bob’s photos with figure **p40** (the climber) as the style anchor, then background-removed. They are consistent enough to read as one character drawn by one hand.

| Figure | From photo | Props kept | Opens (proposal) |
| --- | --- | --- | --- |
| p40 · the climber | 40 | blue climbing-frame arcs | **About Bob** (hero) |
| p76 · the log lift | 76 | the log | **Carryistic** (he *carries* it, designed and built by Bob) |
| p52 · arms folded | 52 | none; composited beside the **real** poster photo | **Heat & Health** (Laidlaw) |
| p63 · train floor snack | 63 | train door, red rail | **Crossing Lives** (research by Jamie Ko, visualisation by Bob) |
| p26 · the fridge host | 26 | (real fridge photo behind) | **Eating Simulator** |
| p54 · braced between chains | 54 | giant chain links | **Asterwind** |
| p34 · darkroom | 34 | red safelight, tray | **Six Flights** |
| p21 · 10K finisher | 21 | medal, red paper heart | **Pocket Rain** |
| p09 · the trophy | 09 | trophy | **Writing** (City Literary Awards) |
| p85 · meditating | 85 | logo-free mandala | **The safehouse** (V1 room) |
| p03 · answering the statue | 03 | the real statue | **Side quest** (answer the museum) |
| p19 · the leap | 19 | — | **All work** |
| p15 · deckchair, map over face | 15 | deckchair, map | **Where I’ve been** |
| p67 · the goat | 67 | the goat (scene-stealer) | **Say hello** (the goat is looking at you) |

---

## The sequence

![Four frames: real Polaroids land; paper Bobs replace the real Bobs; photos dissolve and the cast becomes the poster; hover a figure to navigate](boards/02-sequence-four-frames.webp)

| | What happens | Notes |
| --- | --- | --- |
| **1 · Photos land** (0–1.5 s) | Fourteen real Polaroids scatter onto cream paper, each labelled with its photo number and destination | Real photos only; this frame is the proof |
| **2 · The swap** (1.5–3 s) | On each Polaroid a paper Bob pops up over the real Bob in the same pose | Later: Higgsfield video for the *first* pop, from photo to paper; code for the rest |
| **3 · The assembly** (3–4.5 s) | Polaroids fall away; torn colour fields tear in; figures fly to their poster positions at different scales; **BOB** and the billing block land | The entrance creates the site |
| **4 · Navigate** | Hover or tap a figure: it lifts, the others quietly desaturate, a label names its destination. Click to enter | Every figure has a URL |

![The assembled ensemble poster](boards/03-ensemble-poster.webp)

Three earlier static layouts (pyramid, editorial dispatch, title-lockup sign) are in [`posters.html`](posters.html).

### Known issues to fix next

- The centre is crowded. The chains figure and the meditation figure collide with the hero’s arcs. Next pass: stronger scale steps (hero larger, background cast smaller) and a clear depth order.
- The hero figure’s T-shirt is red; Bob’s real tee is brown. Regenerate p40 with the brown costume.
- The caricature can go further toward the dumpling reference (wedge jaw, block teeth, paper eyes) once Bob confirms how far.
- On phone, the poster needs a vertical arrangement with thumb-sized targets (not yet built).
- Reduced motion: skip to frame 4.

---

## Next steps

1. **Originals.** Re-run the 14 figures from full-resolution photos and use the same anchor (or a better one Bob picks) to lock the style.
2. **Character sheet with GPT and Bob.** Iterate one model sheet (front, back, three-quarter, expressions, hands, glasses) until Bob says “that’s me”, then generate every figure against it.
3. **Composition pass.** Three ensemble layouts from the final cast: portrait (phone), landscape key art (desktop), and the title-lockup variant.
4. **The first transition.** One Higgsfield video: real Polaroid 26 → paper host steps out → lands in the poster. First and last frames prepared by us.
5. **Codex brief** for the sequence once the layout is locked (positions as data, figures as WebP or AVIF with alpha, CSS transforms, reduced motion, phone layout).

---

## Update · the world, the layout, the transitions (later on 30 Nov)

**Bob’s note on layout:** too dense in the middle and bottom, sparse on top, no real structure. **Fix:** a shared world for the cast to stand in, generated in Higgsfield in the same cut-paper style, empty of people.

![Two worlds: hill city with the blue ring (chosen) and the building cross-section (alternative)](boards/06-two-worlds.webp)

- **Chosen by Bob: the hill city** (left). Terraces stack like a poster pyramid, and the big blue ring echoes the climbing frame in photo 40. Figures get smaller the higher they stand, which gives depth.
- Alternative kept: the building cross-section (twelve rooms plus a roof, French Dispatch style). It is the clearest for navigation, since every room is a button.

![The ensemble poster on the hill city](boards/03-ensemble-poster.webp)

`sequence.html` now uses the hill city. `sequence-flat.html` keeps the earlier flat-colour version. **Selection is pixel-accurate**: hover picks the figure whose own pixels are under the pointer, so overlaps never steal clicks.

Next fixes: regenerate the hero (p40) **without** his own blue arcs, since they double the world’s ring, and in his real brown tee; give the statue figure a better perch; build the phone arrangement.

### Transitions: plan first, then MAGI-2

Plan and tools: [transitions.md](transitions.md). Options storyboard (every frame is a real prototype state or a real capture): [transitions-board.html](transitions-board.html)

![Transition options](boards/05-transition-options.webp)

| Moment | Options | My recommendation |
| --- | --- | --- |
| Entrance | A deal & swap · B develop · C pop-up book | **A**, with one MAGI-2 shot for the hero swap |
| Enter a project | A action cut · B back into the photo · C tear | **B** as the default for every work; **A** (MAGI-2) for the 2–3 heroes |
| Back | Reverse at double speed | — |
| Day → night | Code grade, plus a MAGI-2 glow loop for the safehouse window | — |

**No video generated yet**, by Bob’s request. Once he picks, the first MAGI-2 tests are: (1) hero swap on print 40, (2) log lift → Carryistic action cut, (3) a goat idle loop with the video background remover.
