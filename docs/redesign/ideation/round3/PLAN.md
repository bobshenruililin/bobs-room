# Bob’s Room V2 · the build plan

[Current picture and transition review for Opus](../round5/README.md)

> **Motion direction after Bob’s lab review.** Opus directed the [thirteen room films](../round4/FILMS.md). The [screening notes](../round4/REVIEW.md) connect each cut to its work and record which takes Bob has approved.

> **Also read [ASTRA-BRIEF.md](ASTRA-BRIEF.md):** creative interactive transitions per room, sizing rules, the demo lab workflow and the rules for adding or retiring projects.

**One document to implement from.** It supersedes the layout parts of [CODEX-HANDOFF.md](CODEX-HANDOFF.md), whose rules (§2), asset recipes (§6) and room-assignment workshop (§7) still apply. **Implementer:** Codex / Astra, in one pass, on `redesign/v2`. **Creative owner:** Bob. **Direction:** Opus. 1 December 2026.

---

## 1 · The concept, final (revised 1 Dec: rooms, not a book)

**Bob’s Room is a building of twelve rooms and a roof that always fills the screen.** Each room holds a paper Bob made from one of his real photographs. **All twelve rooms are visible on one screen at every size**: no scrolling, no book, no page turning. Tap a room and it **expands to fill the screen** (the Carryistic feeling: one full-bleed image, very few words). Its character acts. Tap “Go in” and you are inside the work.

Bob’s notes: the book felt crowded and the page-turn didn’t work on the web; keep the rooms; fill whatever interface people use; every room must appear on the page; 12 is divisible (2×6, 3×4, 4×3, 6×2); the roof can flex; write “Bob’s Room” in spare space when there is some, otherwise on the roof, in white or black depending on what it sits on.

![Every screen: laptop 1440 and 1920, ultra-wide, expanded room, tablet, phone, phone landscape](boards/10-rooms-every-screen.webp)

Prototype: [`rooms.html`](rooms.html). Resize the window: the layout recomputes live. `?open=2` shows the expanded kitchen. The rooms are crops of one 1000 px image here, so they look soft; production rooms are individual high-resolution images (§6).

### 1.1 The layout algorithm (`layout.mjs`)

Inputs are the viewport W×H, the 12 rooms and the rooms’ natural aspect (≈ 1.21, width/height). Search every split `c×r ∈ {2×6, 3×4, 4×3, 6×2}` and, for each, flex:

- **Roof height:** 10–30% of H (portrait minimum 10%, landscape minimum 12%).
- **An optional paper side margin:** 14–32% of W, **landscape only**.

Cost = `|ln(cellAspect / 1.21)| + 0.25·(roofH/H − 0.12) + 0.02·hasSide`. Pick the minimum. Recompute on resize (debounced) and orientation change.

| Viewport | Result |
| --- | --- |
| 1440×900 | 4×3 · roof 128 · side 202 · aspect 1.21 |
| 1920×1080 | 4×3 · roof 130 · side 398 · aspect 1.21 |
| 1280×800 | 4×3 · roof 108 · side 179 · aspect 1.20 |
| 2560×1080 | 6×2 · roof 324 · aspect 1.14 |
| 820×1180 (tablet) | 3×4 · roof 275 · aspect 1.21 |
| 390×844 (phone) | 2×6 · roof 84 · aspect 1.56 (rooms crop wider) |
| 844×390 (phone landscape) | 4×3 · roof 47 · side 270 · aspect 1.28 |

**Cropping:** each room is drawn with *cover* scaling, horizontally biased toward its character’s anchor and bottom-aligned so the floor and the feet never crop. Rooms are generated with bleed (§6) so ±30% aspect changes stay safe.

**Title:** if there is a side margin, “Bob’s Room” sits there in **black ink on paper**. Otherwise it sits on the roof in **white over the sky**, sized to the roof height. The roof art keeps a clear sky zone for it (§6). There are no secondary labels. The title links to the All work index; Say hello is the one fixed button (§1.3).

### 1.2 The expanded room: paper becomes real

The grid is paper. Opening a room makes it real.

1. **Expand (380 ms).** The room’s cell FLIP-animates to fill the viewport, still as paper, with the character and his line.
2. **The action (1–3 s).** The character plays his action (§4).
3. **The tear (900 ms).** The paper **tears away upward** along a ragged edge and reveals the **real photograph** the character came from, full-bleed, with a slow 9 s push-in. **Register the photo to the figure**: crop and scale the photo so the real Bob sits where the paper Bob stood. The reveal should read as the same moment becoming real.
4. **Reality steps through.** If the room has several real photos (e.g. the gallery: 03 · 64 · 69 · 65), they crossfade every 2.6 s, with dots for position.
5. **Bottom bar:** title (display face), one credit line and **Go in →**. Go in plays the room’s transition into the work (§4).
6. **Back** (Esc, back button or swipe down) closes to the paper grid with focus on the same room.

![Grid · expanded paper · the tear · the real photograph](boards/11-paper-to-photo.webp)

Real photographs here must be originals marked “okay to show”. They are shown untouched apart from crop and grade. Rooms whose real photo isn’t suitable (no clean photo, other people central) skip the tear and stay paper.

### 1.3 Always one tap away

- **Say hello:** a small fixed pill, bottom-right on the grid. In an expanded room it moves to the top bar next to Back, so it never collides with **Go in**. It opens a contact sheet (email, LinkedIn, GitHub) rather than a bare mailto.
- **CV:** a room of its own (the stage, the formal room; §4) and also linked from the contact sheet.
- **All work:** a text index reachable from the title (“Bob’s Room” → index) and from the `<noscript>` list.

### 1.4 The room set (12 + roof)

Bob: About on the roof; the CV in a formal room; keep the original room, Carryistic and Pocket Rain; remove Where I’ve been and Say hello as rooms (Say hello becomes the fixed button). Pairings marked † are proposals to confirm with Bob; Codex knows his projects better (handoff §7).

| Room | Character | Destination |
| --- | --- | --- |
| **Roof** (dome) | `p40b`, hand sign; `p19` the leap is decorative | **About** |
| Gallery | `p03b`, answering the statue | **Side quest: answer the museum** |
| Darkroom | `p34` | **Six Flights** |
| Kitchen | `p26b`, host at the fridge | **Eating Simulator** |
| Train | `p63` | **Crossing Lives** (Jamie Ko’s research; Bob’s visualisation) |
| **Stage** (formal room) | `p09`, trophy | **CV**: education, research, awards including the City Literary Awards 2026; PDF |
| Gym | `p54`, chains | **Asterwind** |
| Library | `p52`, arms folded | **Heat & Health** (Laidlaw) |
| Reading room | `p67b`, goat | **Glutamate Atlas** † |
| Balcony | `p15`, map over face | **GX Board Counter** † |
| Finish line | `p21`, medal and heart | **Pocket Rain** |
| Log cabin | `p76`, log | **Carryistic** |
| Meditation | `p85` | **The original Bob’s Room (V1)** |

### 1.5 The roof: one image, only the figures move

Bob: don’t cut the roof into pieces. The roof is **one whole image**, cover-cropped like the rooms. **Only the figures move.** Each is anchored to a landmark in the roof art: the hero (`p40b`) sits in the climbing dome; the leap (`p19`) jumps off the water-tower roof. Then each is **collision-checked** against the title, the Say hello pill and each other: slide right, then left, then shrink by 15% and retry; never overlap the title. **Production roof:** generate it wide (about 8:1) with the tower and dome in the bottom 60% and plain sky above, so short laptop roofs crop sky only. Full sizing rules: [ASTRA-BRIEF.md §2](ASTRA-BRIEF.md#2--sizing-and-placement-rules-bob-my-head-gets-cut-off).

![The roof at laptop, 1280, ultra-wide, tablet and phone: one image, figures placed and kept off the title](boards/13-roof-figures-only.webp)

### 1.6 Drag Bob into a room (an Easter egg, not the main path)

The roof hero can be **picked up and dropped into any room**. On drop he shrinks into the room and that room opens. Taps still work everywhere; dragging is a bonus for the curious.

- **Pointer events:** a ghost clone follows the pointer (tilted −8°, scale 1.08). The room under the pointer shows a dashed paper outline. On drop over a room the ghost flies into it (350 ms) and the room opens. Anywhere else, he snaps back. A tap without movement opens About.
- **Touch:** same behaviour with `touch-action:none` on the hero only; scrolling is unaffected (the grid doesn’t scroll anyway).
- **Keyboard:** not required (every room is a button); the hero is `aria-hidden` for dragging but the roof itself is the About button.
- **Production upgrade:** while dragging, the hero plays a short dangling-legs loop (MAGI-2 → background removal); on landing, the room’s own character steps aside for a beat.

![Drag the roof Bob over a room; drop; the room opens](boards/12-drag-into-room.webp)

## 2 · Architecture (fixed)

Match the repository’s conventions: **vanilla ES modules, no build step, no framework**, served statically on GitHub Pages under `/bobs-room/`. V1 stays untouched at the root during development; V2 lives in `v2/` until Bob’s release decision.

```
v2/
  index.html            shell: <main id="building">, skip link, <noscript> contents list
  app.mjs               boot · router · state machine · reduced-motion and session flags
  layout.mjs            the 12-room fit algorithm (§1.1) · resize/orientation
  building.mjs          renders roof + 12 room <button>s from data · cover-crop · hover · expand (FLIP)
  roof.mjs              roof image · figure anchors + collision avoidance (§1.5) · drag-into-room (§1.6)
  intro.mjs             Polaroid drop (blue-noise) · registered slide-in · torn-paper swap
  card.mjs              expanded-room bar (title · credit · Go in) · work pages · postcard
  media.mjs             lazy video for room clips · poster stills · reduced-motion fallbacks
  transitions/          one module per technique (see §5), each export { play(ctx), reverse(ctx) }
    zoom-through.mjs  develop.mjs  curtain.mjs  fold-map.mjs  paper-tear.mjs
    door-swing.mjs  parallax-window.mjs  rain.mjs  pixel-dissolve.mjs  clip.mjs
  data/
    rooms.json          rooms, characters, actions, lines, destinations (schema §2.2)
    works.json          every work: title, one line, role and credit, links, captures, notes
  styles/
    tokens.css          palette, type, spacing, motion durations and easings
    building.css  room.css  transitions.css
  assets/
    rooms/              room-<id>@{1x,2x,4k}.avif|webp (each room its own image, with bleed) · roof panorama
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

- `armed` expands the room to full screen, plays the **action**, then the **paper tear** into the real photograph (§1.2).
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

- **Everything fits one screen** at every size (§1.1). `body{overflow:hidden}` while on the building.
- **Slabs:** a 6 px paper gap between rooms and around the building. It reads as floors and walls.
- **Hover/focus:** slight brighten, a 3 px paper outline and the destination name in a small ink tag. Tap targets on phone are about 180×120 px, well above 44 px.
- **Expanded room:** full-bleed with object-fit cover and the same anchor-biased crop. The bottom bar holds the title (display face), the credit (Inter 14 px) and **Go in →**. A back button sits top right.
- **Phone:** the same building, 2×6, with no scroll on the building. The expanded room and the work pages scroll normally.

## 4 · Room storyboards (beats, lines and techniques)

Every room follows the same four beats so the site feels coherent. Each room’s **content** is different.

| Beat | Duration | What happens |
| --- | --- | --- |
| **0 · Rest** | — | Character still in its room |
| **1 · Action** | 2–3 s | First tap. Room clip or code trick, plus a speech bubble |
| **2 · Card** | concurrent | The expanded room’s bottom bar shows the title, credit and Go in |
| **3 · Into the work** | 0.8–4 s | **Go in** or a second tap. The room’s transition, then the work |

**Back** reverses beat 3 at about 2× speed and lands on beat 2.

Speech lines are placeholders in Bob’s voice; Bob picks the finals. Rooms and destinations are reassignable in `rooms.json` (see the handoff, §7).

**Key:** **M** = MAGI-2 clip (full-room video, start and end on the room still). **C** = code trick. Every M has a C fallback.

### Roof · dome → About

1. **Rest:** perched in the climbing dome (`p40b`).
2. **Action (M):** hand sign, then he swings once round the bar and lands back in his pose. Line: *“hi, I’m Bob.”*
3. **Card:** About in three lines plus a portrait Polaroid (40) and a CV link.
4. **Into (C · `sky-peel`):** the paper sky above the roof peels away from the left page like a sticker (CSS 3D curl on a torn-edge mask) and the About page is underneath.

### Gallery → Side quest: answer the museum

1. **Rest:** back view, palms up before the gallery’s own statue (`p03b`).
2. **Action (M):** the statue slowly lowers one stone hand onto his head; he freezes. Line: *“the statue is not impressed.”*
3. **Card:** “Six statues, six answers”, with Polaroid 03 taped in.
4. **Into (C · “zoom-through”):** the arch becomes a frame; the camera pushes through it; behind it hangs the collection, a grid of real photos 03 · 64 · 69 · 65 · 81 · 70, each opening to its pair.

### Darkroom → Six Flights

1. **Rest:** reaching for the safelight (`p34`).
2. **Action (M):** he lifts a print from the tray; the pegged prints sway; the safelight flickers. Line: *“developing…”*
3. **Card:** the bar turns safelight red; a blank print is taped beside the title.
4. **Into (C · “develop”):** the blank print develops like instant film (CSS filter from blank to image over 1.4 s) into the first frame of the Six Flights trailer, which plays. Credit: course group project, Bob’s role.

### Kitchen → Eating Simulator

1. **Rest:** game-show host beside the open fridge (`p26b`).
2. **Action (M):** he opens the fridge wider; a paper duck pops out; he presents it. A nod to the real photo, which had animals in the fridge. Line: *“today’s special: one duck.”*
3. **Card:** Eating Simulator (complete), Polaroid 26.
4. **Into (C · “door-swing”):** the fridge door is a separate cut layer. It swings toward camera in 3D, its interior light floods white, and the game is inside.

### Train carriage → Crossing Lives

1. **Rest:** snacking on the carriage floor (`p63`).
2. **Action (M):** the doors close, the carriage lurches, he wobbles and keeps eating. Line: *“next stop: the other side.”*
3. **Card:** *When Lives Span a Border*. Research: Jamie Ko (AsiaGlobal Fellows). Interactive visualisation: Bob. Credit readable before leaving.
4. **Into (C · “parallax-window”):** the train windows scroll a two-city skyline left (three layers); the window widens to full page and lands on the Crossing Lives map. **Remove the “Work in progress” modal on that site first** (Bob: it’s done).

### Stage → CV (the formal room)

1. **Rest:** holding the trophy (`p09`).
2. **Action (M):** the spotlight swings onto him; he bows; one paper page flutters down from the flies. Line: *“I’d like to thank the fridge.”*
3. **Card:** CV, with one line on education and research focus. The real photo 09 (City Literary Awards 2026 ceremony) is the reveal.
4. **Into (C · “curtain”):** the stage’s red curtains close across the screen and reopen on a beautifully set one-page CV (HTML, readable and selectable), with **Download PDF**.

### Gym → Asterwind

1. **Rest:** braced between giant chains (`p54`).
2. **Action (M):** he hauls on the chains; the room’s hanging rings swing. Line: *“holding it together.”*
3. **Card:** Asterwind (leadership paper theatre), group project, Bob’s role.
4. **Into (M · signature V3):** the chains go slack and become curtain ropes; a paper-theatre curtain rises onto the real Asterwind first frame (start = room still, end = capture).

### Library → Heat & Health (Laidlaw)

1. **Rest:** arms folded (`p52`).
2. **Action (C):** he pulls a book; an SVG paper thermometer climbs the shelf beside him, and the room warms with a subtle hue overlay. Line: *“it’s getting hot in here.”*
3. **Card:** the **real** poster photograph 52 taped in, the research question in one sentence, supervisor and credits as Bob specifies.
4. **Into (C · “turn”):** the pulled book flies toward camera and opens; its spread is the real poster photograph, then the project page. **Never generate over the poster.**

### Reading room → Glutamate Atlas †

1. **Rest:** the goat over his shoulder, looking at you (`p67b`).
2. **Action (M):** the goat hops off into the armchair and starts eating the lamp’s paper shade. Line: *“baa.”*
3. **Card:** Glutamate Atlas, its one-line purpose and Bob’s role (from Bob).
4. **Into (C · “zoom-through”, provisional):** the camera pushes through the lamp’s glow into the atlas. **Codex + Bob:** design a transition from the atlas’s own visual language (e.g. a neuron drawn in pencil expanding into the real visualisation).

### Balcony → GX Board Counter †

1. **Rest:** deckchair, map over face (`p15`).
2. **Action (M):** a gust lifts the map off his face; he grabs at air. Line: *“do not disturb.”*
3. **Card:** GX Board Counter, what it counts and for whom, and Bob’s role.
4. **Into (C · “fold-map”, provisional):** the map flies toward camera and unfolds panel by panel (CSS 3D folds) into the tool. **Codex + Bob:** replace with a transition that grows out of the tool’s own interface.

### Finish line → Pocket Rain (provisional pairing)

1. **Rest:** medal and red heart (`p21`).
2. **Action (C · “rain”):** paper raindrops begin to fall in the room (DOM particles, 20 drops); he looks up. Line: *“10K. heart full.”*
3. **Card:** Pocket Rain (GX Foundation drinking-water story), Bob’s role.
4. **Into (C):** one drop falls toward camera and splashes into Pip, the crochet raindrop from the real site, which then opens.

### Log cabin → Carryistic (Bob’s proudest)

1. **Rest:** log overhead (`p76`).
2. **Action (M):** he tosses the log into the fireplace; the fire roars. Line: *“carry-istic.”*
3. **Card:** Carryistic. *Designed and built by Bob: visual and interactive system, including the rays. Art and photography by Carry.*
4. **Into (M · signature V3):** the fire bursts outward into Carryistic’s coloured rays (Bob’s design) and lands on the real Carryistic first frame, then the live site.

### Meditation room → The original Bob’s Room (V1)

1. **Rest:** levitating cross-legged (`p85`).
2. **Action (M or C):** he rises; the shoji door slides open (a separate layer in C). Line: *“ommm… the old room is through here.”*
3. **Card:** the case study, from the first walkable pixel room to this building.
4. **Into (C · “pixel-dissolve”):** zoom through the shoji doorway while the image steps down in resolution (`image-rendering: pixelated`, scale 1/16) and lands on V1 at its own URL.

---

## 5 · Global transitions and the intro

### The intro (first visit only, ≤ 4.5 s, skippable)

1. **Drop.** Big real Polaroids (about 34% of the short side on laptop, 60% of width on phone) fall onto **the whole screen** in a seeded blue-noise scatter, with ±9° rotation and slight air drag. Order is roughly top to bottom.
2. **Register.** Each Polaroid slides and shrinks onto its own room cell, with the photo’s Bob aligned to the character anchor (`polaroid.crop` + `character.anchor`).
3. **Swap.** A torn-paper mask wipe from the real photo to the room composite, 450 ms. The hero room (roof dome) uses MAGI-2 clip **V1** instead.
4. **Title develops.** “Bob’s Room” fades up like ink soaking into paper.

### Expand

The signature move. The room grows from its cell to full screen (FLIP); the rest of the building scales back slightly behind it.

### Reduced motion

No drop, swap or clips. The rest state shows at once, rooms cross-fade, and actions show the speech line only.

---

## 6 · Asset list (what Astra must produce)

| Asset | Count | Method |
| --- | --- | --- |
| **12 individual rooms**, 4K each, with bleed | 12 | One generation per room, all against the same style references and a **shared spec**: frontal orthographic cutaway, camera height at mid-wall, floor line at 82% of the height, side walls visible in the outer 8%, 3:2 canvas with the character safe zone in the centre 60%. The current `world-building.webp` rooms are the composition references |
| **Roof** | 1 | One wide image (about 8:1), tower and dome in the bottom 60%, extendable sky above (§1.5) |
| Night set *(optional, later)* | 13 | Night versions of each room plus the roof with Easter eggs (everyone asleep their own way) |
| Character sheet | 1 | Iterate with Bob until “that’s me” |
| Characters from originals | 14 | Recipe in handoff §6.2, against the sheet |
| Room composite stills (room + figure) | 12 + roof | Code (`sharp` or canvas script), used as MAGI-2 start/end frames and as posters |
| Room action clips (M) | ~11 | MAGI-2, start/end = composite still, 4 s → trim 2–3 s, no audio |
| Signature transitions (M) | 2–3 | MAGI-2, start = room still after action, end = real capture |
| Hero swap clip V1 | 1 | MAGI-2, start = Polaroid 40, end = composite |
| Cut layers for code tricks | as needed | Fridge door, curtain halves, shoji panel, sky, map, thermometer (image edit + background removal, or SVG) |
| Work captures | per work | Playwright at 2×, real sites only |

**MAGI-2 guidelines:** describe only the physical action; always add *“camera locked, no zoom, paper stays paper, no new people, no text”*. Draft first, pick with Bob, then finalise; record the seed. Trim to frame-match the still, encode H.264 and VP9 at 24 fps, ≤ 600 KB per room clip, and keep the still as `poster`.

---

## 7 · Build order (one pass, in this order)

1. **Scaffold:** `v2/` structure, tokens, `rooms.json` and `works.json` with the current fourteen rooms. Validation tests.
2. **Layout:** `layout.mjs` (§1.1) with resize/orientation, roof, title placement, room buttons, keyboard and focus. Reduced motion first.
3. **States:** rest → armed → opening → work → back, with **code fallbacks only**.
4. **Expand** (FLIP to full screen) and the expanded-room bar; swipe down / Esc back.
5. **Intro:** blue-noise drop, registered slide-in, torn swap.
6. **Code transitions:** `paper-tear` (the reveal, used by every room), `zoom-through`, `develop`, `curtain`, `door-swing`, `parallax-window`, `fold-map`, `rain`, `pixel-dissolve`, `sky peel`.
7. **Assets:** room spec → 12 rooms + roof (§1.5) → Bob, character sheet → Bob, cast → Bob, composites.
8. **MAGI-2:** three tests (kitchen, log cabin V3, train) → Bob → the rest.
9. **Work pages** and captures; credits verified with Bob.
10. **Polish:** sound (off by default), performance budgets, cross-browser checks.

---

## 8 · Acceptance criteria

- **Every viewport from 360×640 to 2560×1440:** all 12 rooms and the roof are visible with no scrollbars, the gap between rooms is 6 px, and no character’s head or feet are cropped in any cell. Check at minimum 1440×900, 1280×800, 1920×1080, 2560×1080, 820×1180, 390×844, 360×740 and 844×390.
- **Expand:** every room fills the screen sharply (no visible upscaling at 2× DPR on a 1440 laptop); the action plays; Go in works; back restores the grid with focus on the same room.
- **Reduced motion:** everything reachable, nothing animates beyond cross-fades.
- **Keyboard:** Tab through rooms in reading order; Enter arms, Enter again opens, Esc returns. The skip link reaches All work.
- **No JS:** the `<noscript>` contents list links to every work, CV and email.
- **Performance:** first contentful paint < 1.5 s on fast 4G; ≤ 2.5 MB before interaction; clips lazy-loaded; no layout shift on clip load.
- **Integrity:** no generated pixels on research artifacts, screenshots, documents or other people. Credits match `works.json` and Bob’s sign-off.
- **Tests:** `node --test` validates `rooms.json` and `works.json` (every room has figure, photo, line, destination and credit; every referenced file exists). A Playwright smoke script captures the five states at both sizes. `npm run check` stays at its baseline (24 of 25 passing; the known CV-checksum failure).
- **V1 untouched:** the root site still works exactly as before.

---

## 9 · Decisions still open (ask Bob)

1. Final pairings for the † rooms and the speech lines (handoff §7). Photo sets for each room’s reveal.
2. Originals and Live Photos for the fourteen photos, marked “okay to show” or “reference only”.
3. Display face for “Bob’s Room”: Abril Fatface (prototype) or a commissioned or licensed alternative. Which two works earn the roof (currently About and All work)?
4. Night building with Easter eggs: launch or later.
5. Release URL map: V2 at `/` and V1 at `/room` or `/archive/v1`.

---

## 10 · Transition cookbook (how to build each one)

Shared rules: every transition is a module `transitions/<name>.mjs` exporting `play(ctx)` and `reverse(ctx)` that return Promises. `ctx` holds `{ room, cellRect, viewport, layers, reducedMotion }`. Use **WAAPI** (`element.animate`) for anything that must be reversible and interruptible; use CSS only for hover. Durations live in `tokens.css` (`--t-expand: 380ms`, `--t-tear: 900ms`, `--t-in: 800ms`, `--t-back: 400ms`). Easing: `cubic-bezier(.2,.8,.2,1)` for moves and `cubic-bezier(.3,1.4,.5,1)` for landings. With reduced motion every `play` becomes a 150 ms cross-fade.

| Name | Used by | Layers needed | Recipe |
| --- | --- | --- | --- |
| `expand` | all rooms | room cell | FLIP: measure the cell rect, place a full-viewport clone with `transform` from the cell rect to identity, 380 ms. The grid behind scales to 0.96 and dims 20%. Reverse on back |
| `paper-tear` | all rooms with real photos | paper layer over photo layer | Animate `clip-path: polygon(...)` with a ragged bottom edge (24 points, seeded jitter ±3%) from 100% to 0% height over 900 ms. Add a 2 px paper-fibre edge: an SVG strip following the same path with `feTurbulence`. The photo underneath runs a 9 s push-in (`scale 1.08 → 1`) |
| `photo-step` | rooms with several photos | photo layer ×2 | Crossfade 600 ms every 2.6 s; dots show position; pause on hover/focus; arrow keys step |
| `zoom-through` | gallery, reading room | room + a mask shape (arch, lamp glow) | Scale the room around the mask’s centre to 6× over 700 ms while the mask’s inside fades to the destination. Use `transform-origin` at the mask centre |
| `develop` | darkroom | blank print + target frame | Print starts `filter: brightness(2.2) contrast(.3) sepia(.4)` and animates to `none` over 1.4 s, while scaling up to full screen; then crossfade to the trailer `<video>` |
| `door-swing` | kitchen | fridge-door cut layer (transparent PNG) + its hinge x | Wrap the door in a `perspective: 900px` parent and animate `rotateY(0 → −100deg)` around the hinge (`transform-origin: left`). A white radial gradient from the fridge interior grows to cover the screen (600 ms), then the game loads under it |
| `parallax-window` | train | 3 skyline layers (far, mid, near) + window mask | Inside the window mask, translate layers left at speeds 0.2 / 0.5 / 1.0 over 1.2 s; scale the window mask to full screen; land on a still of the Crossing Lives map, then the live page |
| `curtain` | stage (CV) | left and right curtain cut layers | Translate each half from off-screen to centre (500 ms, slight overshoot), hold 150 ms with the CV page swapped underneath, then open (500 ms) |
| `book-open` | library | book cover + two page textures | The pulled book scales toward camera; 3D `rotateY` opens the cover (preserve-3d); the inner spread shows the **real** poster photo 52, then crossfades to the project page |
| `fold-map` | balcony (provisional) | the map cut layer + 6 panel textures | The map flies along a Bézier path (WAAPI keyframes) to centre, then unfolds panel by panel (`rotateX/rotateY` with `backface-visibility: hidden`) |
| `rain` | finish line | none (DOM) | 20 paper drops (absolutely positioned divs with a drop clip-path) fall with randomised duration 0.8–1.6 s; one larger drop falls toward camera (`scale 1 → 12`) and resolves into Pip from the real Pocket Rain site |
| `pixel-dissolve` | meditation → V1 | shoji door layer | Slide the shoji open (`translateX`), then zoom through the doorway while switching the image to `image-rendering: pixelated` and stepping the render scale 1 → 1/16 (canvas `drawImage` at small size, scaled up) over 700 ms; navigate to V1 |
| `sky-peel` | roof → About | sky layer | A corner peel: animate a CSS 3D page curl (two layers: front sky, back paper) from the top-right corner across the roof, revealing the About page |
| `clip` | MAGI-2 actions and signatures | room composite still + video | Preload on hover/focus; on play, swap the still for the `<video>` on its first frame (`poster` = still) so nothing jumps; on `ended`, show the end still. No video on reduced motion |

### 10.1 MAGI-2 shot list (exact inputs)

Start and end frames are the **room composite stills** the build script makes (room image + figure, same crop as the expanded view, 1920×1280). Settings: duration 4 s, 1080p, audio off, fixed seed recorded in `clips/manifest.json`. Draft first, choose with Bob, then finalise. Trim to frame-match the stills.

| Clip | Start | End | Prompt (always append: *camera locked, no zoom, paper stays paper, cut-paper texture unchanged, no new people, no text*) |
| --- | --- | --- | --- |
| kitchen-action | kitchen still | kitchen still | “The paper man swings the fridge door wider; a small paper duck pops out of the fridge; he presents it with an open palm and a grin, then the duck hops back in.” |
| train-action | train still | train still | “The train doors slide shut behind him; the carriage lurches; he sways and keeps eating his snack; the hand rails swing slightly.” |
| darkroom-action | darkroom still | darkroom still | “He lifts a wet print from the tray and holds it up to the red light; the pegged prints on the line sway; the red lamp flickers once.” |
| stage-action | stage still | stage still | “The spotlight swings onto him; he bows with the trophy; a single paper page flutters down from above.” |
| gym-action | gym still | gym still | “He hauls on the two giant chain links, straining; the hanging gym rings behind him swing.” |
| gallery-action | gallery still | gallery still | “The marble statue slowly lowers one stone hand and pats him on the head; he freezes, palms still raised.” |
| reading-action | reading still | reading still | “The baby goat hops off his shoulder into the armchair, turns around twice and settles.” |
| balcony-action | balcony still | balcony still | “A gust of wind lifts the paper map off his face; he grabs at the air; the map flutters back down.” |
| cabin-action | cabin still | cabin still with a roaring fire | “He tosses the log into the fireplace; the paper flames roar up.” |
| meditation-action | meditation still | still with shoji open | “He rises slowly off the floor, cross-legged; the sliding paper door to the right opens.” |
| roof-action | roof still | roof still | “He flashes a hand sign, swings once around the dome bar and lands back in his pose.” |
| cabin → Carryistic (signature) | cabin still with fire | real Carryistic first-screen capture | “The paper flames burst outward into broad coloured rays filling the frame and resolve into the website image.” (Check the last 0.5 s matches the capture; otherwise crossfade in code.) |
| gym → Asterwind (signature) | gym still after action | real Asterwind first-screen capture | “The chains go slack and turn into curtain ropes; a paper theatre curtain rises to reveal the scene.” |
| hero swap (intro) | real Polaroid 40, centred | composite of the same Polaroid with paper Bob in place | “The man in the photograph turns into a cut-paper version of himself in the same pose, from the feet up.” |

### 10.2 Photo intake (Bob will send clearer photos to GPT)

1. For each room, Bob provides the originals for its photo set (§1.4) and labels each **“okay to show”** or **“reference only”**.
2. Keep originals out of the public repo. Commit only processed web versions of “okay to show” photos (long edge 2400 px, stripped EXIF and GPS, sRGB, AVIF + WebP).
3. For each room, record in `rooms.json`: the photo crop that registers the real Bob to the paper figure (anchor point and scale), so the paper tear lands on the same pose.
4. Rerun the character recipe (handoff §6.2) from the originals; regenerate any figure whose likeness or costume doesn’t match.
