# Bob’s Room V2 · the build plan

**One document to implement from.** It supersedes the layout parts of [CODEX-HANDOFF.md](CODEX-HANDOFF.md), whose rules (§2), asset recipes (§6) and room-assignment workshop (§7) still apply. **Implementer:** Codex / Astra, in one pass, on `redesign/v2`. **Creative owner:** Bob. **Direction:** Opus. 1 December 2026.

---

## 1 · The concept, final

**Bob’s Room is a book.** The left page is a cut-paper building: twelve rooms and a roof, each holding a paper Bob made from one of his real photographs. The right page is the page about whatever you are looking at. Tap a room and its character acts. Turn the page and you are inside the work.

- **Laptop: an open spread.** Building on the left, context page on the right.
- **Phone: one page at a time.** The building is page 1; you flip to the next page.
- **Title: “Bob’s Room”**, singular. It keeps the brand and the continuity with V1. **No secondary labels** (no “fourteen photographs · twelve rooms”, no “tap someone, tap again”). The interface teaches itself: a lifted room on hover and a page corner that curls.

![Laptop rest: the spread](boards/09-layout-book.webp)

![Laptop: a room selected; the right page becomes the kitchen’s page](boards/09-layout-booksel.webp)

![Phone: the building page, the contents page, rooms decomposed into cards](boards/09-layout-phone.webp)

Layout study: [`layouts.html`](layouts.html) (`?v=book`, `booksel`, `scrap`, `floors`, `pbook1`, `pbook2`, `pfloors`). Rejected: scrapbook margins (decoration without a job) and the floor-by-floor strip (loses the building).

---

## 2 · Architecture (fixed)

Match the repository’s conventions: **vanilla ES modules, no build step, no framework**, served statically on GitHub Pages under `/bobs-room/`. V1 stays untouched at the root during development; V2 lives in `v2/` until Bob’s release decision.

```
v2/
  index.html            shell: <main id="book">, skip link, <noscript> contents list
  app.mjs               boot · router · state machine · reduced-motion and session flags
  book.mjs              spread vs single-page layout · page turning (CSS 3D) · focus management
  building.mjs          renders rooms from data · hover/arm/open · hit targets as <button>s
  intro.mjs             Polaroid drop (blue-noise) · registered slide-in · torn-paper swap
  page.mjs              right-page templates: contents · room page · work page · postcard
  media.mjs             lazy video for room clips · poster stills · reduced-motion fallbacks
  transitions/          one module per technique (see §5), each export { play(ctx), reverse(ctx) }
    turn.mjs  zoom-through.mjs  develop.mjs  curtain.mjs  fold-map.mjs  riffle.mjs
    door-swing.mjs  parallax-window.mjs  rain.mjs  pixel-dissolve.mjs  clip.mjs
  data/
    rooms.json          rooms, characters, actions, lines, destinations (schema §2.2)
    works.json          every work: title, one line, role and credit, links, captures, notes
  styles/
    tokens.css          palette, type, spacing, motion durations and easings
    book.css  building.css  page.css  transitions.css
  assets/
    world/              building-day@{1x,2x}.avif|webp (ink band cropped off), optional night
    figures/            p**.webp (alpha) · rooms/*.webp (room crop + figure composited stills)
    clips/              room actions and signature transitions (.mp4 h264 + .webm vp9) + poster stills
    photos/             the real Polaroid photos (only “okay to show” images; originals stay private)
    captures/           work screenshots at 1× and 2×
tests/v2.*.test.mjs     data validation + smoke checks (node --test), see §8
```

### 2.1 State machine (`app.mjs`)

```
intro ──skip/done──▶ rest ──tap room──▶ armed(room) ──tap again / turn──▶ opening(room) ──▶ work(room)
  ▲                    ▲   ◀─tap elsewhere / Esc──┘                                            │
  └─(first visit only) └────────────────────────── back (Esc · browser back · swipe down) ◀─────┘
```

- `armed` plays the room’s **action** and fills the right page with the **room page**.
- `opening` plays the room’s **transition** (§4) and lands on the **work page** or an external link.
- Only one room can be armed at a time. All states are reachable by keyboard.

### 2.2 `rooms.json` schema (all layout and copy live here)

```json
{
  "id": "kitchen",
  "rect": [655, 285, 945, 525],
  "floor": 1, "col": 3,
  "character": {
    "figure": "p26b",
    "photo": "26",
    "anchor": [95, 228],
    "height": 205,
    "flip": true
  },
  "polaroid": { "crop": [0.12, 0.05, 0.88, 0.95], "caption": "№ 26 · the fridge" },
  "action": {
    "clip": "kitchen-action",
    "fallback": "slide",
    "line": "today’s special: one duck."
  },
  "page": {
    "kicker": "Room 1·3 · the kitchen",
    "title": "Eating Simulator",
    "body": "…",
    "credit": "…",
    "ctas": [["Play", "…"], ["How it was made", "#…"]]
  },
  "transition": { "type": "door-swing", "clip": null, "to": "/work/eating-simulator" }
}
```

`works.json` holds the work pages: hero capture, a three-line story, the role or credit line, links, and a “how it was made” section with two or three notes for builders.

### 2.3 Routing

Use the History API with `v2/404.html` as a copy of `index.html` (the GitHub Pages fallback). Base path comes from `<base href>`.

| URL | Shows |
| --- | --- |
| `/v2/` | Rest |
| `/v2/room/kitchen` | Armed (shareable) |
| `/v2/work/eating-simulator` | Work page |
| `/v2/contents` | Phone page 2 |

---

## 3 · Layout spec

### Laptop (aspect ≥ 1.2)

- The spread is centred on a dark desk (`#2a2420`): height `min(92vh, 900px)`, aspect ≈ 1.33. Two pages with gutter shading and a 6 px corner radius.
- **Left page:** the building. Crop the ink band off the world image; the title lives on the right page.
- **Right page states:**
  1. **Contents:** “Bob’s Room” (Abril Fatface or the final display face), a two-sentence lede, a contents list (room → work, with dotted leaders) and footer links (All work · CV · Say hello).
  2. **Room page:** kicker, taped real Polaroid, title, one line, credit, CTAs.
  3. **Work page:** after the turn.
- The **page corner** curls on hover as the turn affordance. The turn is a real CSS 3D page (front and back faces, `rotateY` around the spine, shadow gradient on both faces), 700 ms.

### Phone (aspect < 1.2)

- Single page, full height. Page 1 is the building with “Bob’s Room” above it; its rooms are about 120 px wide and still tappable.
- **Tap a room:** that room zooms into its own crop (decomposed: room rect → full width, 450 ms) and the action plays. A page below slides up with the room page.
- **Swipe left:** next page (contents → contact). **Swipe right:** back. **Swipe down** from a work page returns to the building.
- Tap targets ≥ 44 px. Test at 390×844, 360×740 and landscape 844×390 (use the spread at reduced scale).

### Tablet

Portrait uses the phone model with larger pages. Landscape uses the spread.

---

## 4 · Room storyboards (beats, lines and techniques)

Every room follows the same four beats so the site feels coherent. Each room’s **content** is different.

| Beat | Duration | What happens |
| --- | --- | --- |
| **0 · Rest** | — | Character still in its room |
| **1 · Action** | 2–3 s | First tap. Room clip or code trick, plus a speech bubble |
| **2 · Page** | concurrent | The right page shows the room page |
| **3 · Into the work** | 0.8–4 s | Second tap or page turn. The room’s transition, then the work |

**Back** reverses beat 3 at about 2× speed and lands on beat 2.

Speech lines are placeholders in Bob’s voice; Bob picks the finals. Rooms and destinations are reassignable in `rooms.json` (see the handoff, §7).

**Key:** **M** = MAGI-2 clip (full-room video, start and end on the room still). **C** = code trick. Every M has a C fallback.

### Roof · dome → About

1. **Rest:** perched in the climbing dome (`p40b`).
2. **Action (M):** hand sign, then he swings once round the bar and lands back in his pose. Line: *“hi, I’m Bob.”*
3. **Page:** About in three lines plus a portrait Polaroid (40) and a CV link.
4. **Into (C · “sky peel”):** the paper sky above the roof peels away from the left page like a sticker (CSS 3D curl on a torn-edge mask) and the About page is underneath.

### Roof · the leap → All work

1. **Rest:** mid-air above the roof (`p19`).
2. **Action (C · “arc”):** the cut-out flies a real parabola (WAAPI path) across to the water-tower roof, squash on landing. Line: *“all work, this way →”*
3. **Page:** a short list of all works.
4. **Into (C · “riffle”):** the book riffles through every work page like a flip-book (24 pages at 40 ms each) and stops on the index.

### Gallery → Side quest: answer the museum

1. **Rest:** back view, palms up before the gallery’s own statue (`p03b`).
2. **Action (M):** the statue slowly lowers one stone hand onto his head; he freezes. Line: *“the statue is not impressed.”*
3. **Page:** “Six statues, six answers”, with Polaroid 03 taped in.
4. **Into (C · “zoom-through”):** the arch becomes a frame; the camera pushes through it; behind it hangs the collection, a grid of real photos 03 · 64 · 69 · 65 · 81 · 70, each opening to its pair.

### Darkroom → Six Flights

1. **Rest:** reaching for the safelight (`p34`).
2. **Action (M):** he lifts a print from the tray; the pegged prints sway; the safelight flickers. Line: *“developing…”*
3. **Page:** the right page turns safelight red; a blank print is taped on.
4. **Into (C · “develop”):** the blank print develops like instant film (CSS filter from blank to image over 1.4 s) into the first frame of the Six Flights trailer, which plays. Credit: course group project, Bob’s role.

### Kitchen → Eating Simulator

1. **Rest:** game-show host beside the open fridge (`p26b`).
2. **Action (M):** he opens the fridge wider; a paper duck pops out; he presents it. A nod to the real photo, which had animals in the fridge. Line: *“today’s special: one duck.”*
3. **Page:** Eating Simulator (complete), Polaroid 26.
4. **Into (C · “door-swing”):** the fridge door is a separate cut layer. It swings toward camera in 3D, its interior light floods white, and the game is inside.

### Train carriage → Crossing Lives

1. **Rest:** snacking on the carriage floor (`p63`).
2. **Action (M):** the doors close, the carriage lurches, he wobbles and keeps eating. Line: *“next stop: the other side.”*
3. **Page:** *When Lives Span a Border*. Research: Jamie Ko (AsiaGlobal Fellows). Interactive visualisation: Bob. Credit readable before leaving.
4. **Into (C · “parallax-window”):** the train windows scroll a two-city skyline left (three layers); the window widens to full page and lands on the Crossing Lives map. **Remove the “Work in progress” modal on that site first** (Bob: it’s done).

### Stage → Writing (City Literary Awards 2026)

1. **Rest:** holding the trophy (`p09`).
2. **Action (M):** the spotlight swings onto him; he bows; one paper page flutters down. Line: *“I’d like to thank the fridge.”*
3. **Page:** the award, with the real photo 09 as documentary evidence and the exact work title once Bob confirms it.
4. **Into (C · “curtain”):** two red curtain halves cut from the room close across the right page, then reopen on the text, set as a beautiful reading page.

### Gym → Asterwind

1. **Rest:** braced between giant chains (`p54`).
2. **Action (M):** he hauls on the chains; the room’s hanging rings swing. Line: *“holding it together.”*
3. **Page:** Asterwind (leadership paper theatre), group project, Bob’s role.
4. **Into (M · signature V3):** the chains go slack and become curtain ropes; a paper-theatre curtain rises onto the real Asterwind first frame (start = room still, end = capture).

### Library → Heat & Health (Laidlaw)

1. **Rest:** arms folded (`p52`).
2. **Action (C):** he pulls a book; an SVG paper thermometer climbs the shelf beside him, and the room warms with a subtle hue overlay. Line: *“it’s getting hot in here.”*
3. **Page:** the **real** poster photograph 52 taped in, the research question in one sentence, supervisor and credits as Bob specifies.
4. **Into (C · “turn”):** the pulled book *is* the next page; a straight page turn lands on the project. **Never generate over the poster.**

### Reading room → Say hello

1. **Rest:** the goat over his shoulder, looking at you (`p67b`).
2. **Action (M):** the goat hops off into the armchair and settles. Line: *“baa.”*
3. **Page:** becomes a **postcard** (stamp, handwriting: *Building something? Write to me.*) with email, CV, GitHub and LinkedIn.
4. **Into:** none. The postcard *is* the destination. The flip side has a form or mailto.

### Balcony → Where I’ve been (field notes)

1. **Rest:** deckchair, map over face (`p15`).
2. **Action (M):** a gust lifts the map off his face; he grabs at air. Line: *“do not disturb.”*
3. **Page:** field notes. Real travel Polaroids (43, 57, 74, 87…) with Bob’s one-line memories.
4. **Into (C · “fold-map”):** the map flies from the balcony to the right page and unfolds panel by panel (CSS 3D folds) into the field-notes spread. Personal photos never claim to be fieldwork.

### Finish line → Pocket Rain (provisional pairing)

1. **Rest:** medal and red heart (`p21`).
2. **Action (C · “rain”):** paper raindrops begin to fall in the room (DOM particles, 20 drops); he looks up. Line: *“10K. heart full.”*
3. **Page:** Pocket Rain (GX Foundation drinking-water story), Bob’s role.
4. **Into (C):** one drop falls onto the right page and splashes into Pip, the crochet raindrop from the real site, which then opens.

### Log cabin → Carryistic (Bob’s proudest)

1. **Rest:** log overhead (`p76`).
2. **Action (M):** he tosses the log into the fireplace; the fire roars. Line: *“carry-istic.”*
3. **Page:** Carryistic. *Designed and built by Bob: visual and interactive system, including the rays. Art and photography by Carry.*
4. **Into (M · signature V3):** the fire bursts outward into Carryistic’s coloured rays (Bob’s design) and lands on the real Carryistic first frame, then the live site.

### Meditation room → The original Bob’s Room (V1)

1. **Rest:** levitating cross-legged (`p85`).
2. **Action (M or C):** he rises; the shoji door slides open (a separate layer in C). Line: *“ommm… the old room is through here.”*
3. **Page:** the case study, from the first walkable pixel room to this book.
4. **Into (C · “pixel-dissolve”):** zoom through the shoji doorway while the image steps down in resolution (`image-rendering: pixelated`, scale 1/16) and lands on V1 at its own URL.

---

## 5 · Global transitions and the intro

### The intro (first visit only, ≤ 4.5 s, skippable)

1. **Drop.** Big real Polaroids (about 34% of the short side on laptop, 60% of width on phone) fall onto **the whole spread** in a seeded blue-noise scatter, with ±9° rotation and slight air drag. Order is roughly top to bottom.
2. **Register.** Each Polaroid slides and shrinks onto its own room on the left page, with the photo’s Bob aligned to the character anchor (`polaroid.crop` + `character.anchor`).
3. **Swap.** A torn-paper mask wipe from the real photo to the room composite, 450 ms. The hero room (roof dome) uses MAGI-2 clip **V1** instead.
4. **Right page develops.** The contents page fades up like ink soaking into paper.

### Page turn

The signature move. Laptop: right page turns over the spine. Phone: the page slides and curls at the edge.

### Reduced motion

No drop, swap, clips or curls. The rest state shows at once, pages cross-fade, and actions show the speech line only.

---

## 6 · Asset list (what Astra must produce)

| Asset | Count | Method |
| --- | --- | --- |
| World, day, 4K, ink band removed | 1 | Regenerate from `world-building.webp` (same composition) |
| World, night *(optional, later)* | 1 | Redrawn night building with Easter eggs (everyone asleep their own way) |
| Character sheet | 1 | Iterate with Bob until “that’s me” |
| Characters from originals | 14 | Recipe in handoff §6.2, against the sheet |
| Room composite stills (room crop + figure) | 13 | Code (`sharp` or canvas script) |
| Room action clips (M) | ~11 | MAGI-2, start/end = composite still, 4 s → trim 2–3 s, no audio |
| Signature transitions (M) | 2–3 | MAGI-2, start = room still after action, end = real capture |
| Hero swap clip V1 | 1 | MAGI-2, start = Polaroid 40, end = composite |
| Cut layers for code tricks | as needed | Fridge door, curtain halves, shoji panel, sky, map, thermometer (image edit + background removal, or SVG) |
| Work captures | per work | Playwright at 2×, real sites only |

**MAGI-2 guidelines:** describe only the physical action; always add *“camera locked, no zoom, paper stays paper, no new people, no text”*. Draft first, pick with Bob, then finalise; record the seed. Trim to frame-match the still, encode H.264 and VP9 at 24 fps, ≤ 600 KB per room clip, and keep the still as `poster`.

---

## 7 · Build order (one pass, in this order)

1. **Scaffold:** `v2/` structure, tokens, `rooms.json` and `works.json` with the current fourteen rooms. Validation tests.
2. **Layout:** spread and single-page models, contents page, room buttons, keyboard and focus. Reduced motion first.
3. **States:** rest → armed → opening → work → back, with **code fallbacks only**.
4. **Page turn**, and the phone swipe and decomposed-room zoom.
5. **Intro:** blue-noise drop, registered slide-in, torn swap.
6. **Code transitions:** `turn`, `zoom-through`, `develop`, `curtain`, `door-swing`, `parallax-window`, `fold-map`, `riffle`, `rain`, `pixel-dissolve`, `sky peel`.
7. **Assets:** world 4K, character sheet → Bob, cast → Bob, composites.
8. **MAGI-2:** three tests (kitchen, log cabin V3, train) → Bob → the rest.
9. **Work pages** and captures; credits verified with Bob.
10. **Polish:** sound (off by default), performance budgets, cross-browser checks.

---

## 8 · Acceptance criteria

- **Laptop 1440×900 and 1280×800:** the spread fills the screen with no scrollbars. Contents is legible. Every room has hover lift, focus ring and an accessible name.
- **Phone 390×844 and 360×740:** the building page fits; room tap → decomposed zoom → room page; swipe pages; back works. Targets ≥ 44 px.
- **Reduced motion:** everything reachable, nothing animates beyond cross-fades.
- **Keyboard:** Tab through rooms in reading order; Enter arms, Enter again opens, Esc returns. The skip link reaches All work.
- **No JS:** the `<noscript>` contents list links to every work, CV and email.
- **Performance:** first contentful paint < 1.5 s on fast 4G; ≤ 2.5 MB before interaction; clips lazy-loaded; no layout shift on clip load.
- **Integrity:** no generated pixels on research artifacts, screenshots, documents or other people. Credits match `works.json` and Bob’s sign-off.
- **Tests:** `node --test` validates `rooms.json` and `works.json` (every room has figure, photo, line, destination and credit; every referenced file exists). A Playwright smoke script captures the five states at both sizes. `npm run check` stays at its baseline (24 of 25 passing; the known CV-checksum failure).
- **V1 untouched:** the root site still works exactly as before.

---

## 9 · Decisions still open (ask Bob)

1. Final room list, pairings and speech lines (handoff §7).
2. Originals and Live Photos for the fourteen photos, marked “okay to show” or “reference only”.
3. Display face for “Bob’s Room”: Abril Fatface (prototype) or a commissioned or licensed alternative.
4. Night building with Easter eggs: launch or later.
5. Release URL map: V2 at `/` and V1 at `/room` or `/archive/v1`.
