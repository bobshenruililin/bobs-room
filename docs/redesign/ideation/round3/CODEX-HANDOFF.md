# Codex handoff · Bob’s Room V2 · “the building”

> **Implement from [PLAN.md](PLAN.md)** (1 Dec): twelve paper rooms that fill any screen, the paper-to-photo reveal, fixed architecture, per-room storyboards and build order. This handoff’s rules (§2), asset recipes (§6), room workshop (§7) and failure list (§9) still apply.

**From:** Opus (creative direction) · **For:** Codex (implementation and asset production, with Higgsfield) · **Owner:** Bob · **Branch:** `redesign/v2` · **Date:** 30 November 2026

Bob approved the visual direction. This document sets the goals, the rules and a detailed plan. Decisions marked **Codex + Bob** are yours to make together, because you know Bob’s projects better than this session does.

---

## 0 · Read first (10 minutes)

1. Open the prototype: `npm run dev`, then go to http://127.0.0.1:4175/docs/redesign/ideation/round3/building.html. Watch the intro, tap a figure once (action), tap again (transition), press Esc.
2. Skim [`README.md`](README.md) (how we got here) and [`transitions.md`](transitions.md) (the per-room actions and transitions).
3. Look at [`boards/08-building-sequence.webp`](boards/08-building-sequence.webp): the six states you are productionising.

![The building at rest](boards/07-building-rest.webp)

The prototype is a **reference for behaviour and taste**, not code to ship. Rewrite it properly.

---

## 1 · The idea in one paragraph

Bob’s Room becomes a cut-paper building with twelve rooms and a roof. On arrival, Bob’s **real photographs** drop onto the page like Polaroids. Each photo belongs to one room. In each room the real Bob is replaced by a **cut-paper caricature of himself in the same pose**, while the room around him is a paper world. **First tap** on a room: the character does a short, funny action that plays with his room. **Second tap:** the camera dives back into the real photo the character came from, then lands on the project, story or page that room stands for. The original pixel room (V1) is one of the rooms: the “safehouse”.

**Audience: builders.** People who make things should feel the craft: precise interactions, fast loads, honest credits, real work one tap away.

---

## 2 · Non-negotiable rules

1. **Edit, don’t fake.** Generated pixels may depict Bob’s *paper character* and the *paper world*. They must never stand in for real people, real places shown as documentary, or real work.
2. **Never generate over research artifacts, documents, screenshots or other people.** In testing, a model asked to “replace Bob” in the Laidlaw poster photo **rewrote the poster**: invented title, fake “LANCET” logo, fabricated hazard ratios. Always generate figures **alone on a plain background**, remove the background, and composite them in code over untouched photos.
3. **Real photos stay real.** The Polaroids show Bob’s actual photos, cropped and graded only.
4. **Credits are exact.**
   - Carryistic: *designed and built by Bob; art and photography by Carry*. Bob designed the whole visual and interactive system, including the rays.
   - When Lives Span a Border / Crossing Lives: *research by Jamie Ko (AsiaGlobal Fellows); interactive visualisation by Bob*.
   - Group projects (Asterwind, Six Flights, …): say so and name Bob’s role.
5. **Navigation is always obvious.** Every room has a visible label on hover or focus. A plain “All work” list, Contact and CV are reachable in one step from anywhere, with or without the animation.
6. **Don’t touch:** `main`, production deploys, V1 files (`index.html`, `app.mjs`, `assets/art/*` …), `careers/`, `link-s/`. V1 must keep working at its own URL. Don’t merge. Bob decides releases.
7. **No GTA, Wes Anderson or other trademarked look-alikes:** no borrowed logos, fonts or characters. Our references are for structure and feel.

---

## 3 · Assets already made (exploration grade)

All are under `docs/redesign/ideation/round3/`.

| Path | What | Status |
| --- | --- | --- |
| `world-building.webp` | The paper building, 1000×1506 (empty rooms + roof + ink band) | Keep the composition; **regenerate at 4K** for production (see §6.1) |
| `world-hillcity.webp` | Alternative world (hill city with blue ring) | Not used now; keep for later |
| `figures/*.webp` | 18 transparent paper figures (current cast plus earlier variants) | Exploration. **Regenerate from Bob’s originals** using the recipe in §6.2 |
| `frames/*.jpg` | Real photos, small crops from the contact sheets | Placeholder. Bob will provide originals; low-res copies are acceptable where shown small |
| `captures/*.webp` | Live-site captures: Carryistic, Crossing Lives, Six Flights, Asterwind | Refresh at 2× when you build case pages |
| `building.html` | Behaviour prototype | Reference only |
| `../../photo-sourcebook/catalog.md` | All 90 photos with IDs and readings | Use the IDs everywhere |

Current room map, as in the prototype; **revisit it with Bob in §7**:

| Room (row, col) | Character (figure ← photo) | Proposed destination |
| --- | --- | --- |
| Roof · dome (climbing frame) | `p40b` ← 40, hand sign | About |
| Roof · leap | `p19` ← 19 | All work |
| 1·1 Statue gallery | `p03b` ← 03, palms up to the room’s statue | Side quest: answer the museum |
| 1·2 Darkroom | `p34` ← 34 | Six Flights |
| 1·3 Kitchen (open fridge) | `p26b` ← 26, game-show host | Eating Simulator |
| 2·1 Train carriage | `p63` ← 63, snack on the floor | Crossing Lives |
| 2·2 Stage | `p09` ← 09, trophy | Writing (City Literary Awards) |
| 2·3 Gym (chains, rings) | `p54` ← 54, braced between chains | Asterwind |
| 3·1 Library | `p52` ← 52, arms folded | Heat & Health (Laidlaw) |
| 3·2 Reading room | `p67b` ← 67, goat over shoulder | Say hello |
| 3·3 Balcony | `p15` ← 15, map over face in a deckchair | Where I’ve been |
| 4·1 Finish line | `p21` ← 21, medal and heart | Pocket Rain (guess) |
| 4·2 Log cabin | `p76` ← 76, log overhead | Carryistic |
| 4·3 Meditation room | `p85` ← 85 | The safehouse (V1 room) |

---

## 4 · Experience spec

### 4.1 The drop (Bob’s latest notes: bigger Polaroids, random but evenly spread, consistent with the characters)

- **Size:** Polaroids are **big**, about **32–38% of the viewport’s shorter side** on desktop (the prototype’s are too small) and about 60% of width on phones. White border, deeper bottom margin, a handwritten frame number (`№ 26`) in the margin.
- **Placement: random but uniform.** Use **blue-noise / Poisson-disc** sampling over the building area (minimum spacing ≈ 0.55 × Polaroid width) so the prints cover the page evenly with no clumps and no holes. Add rotation jitter of ±9°. Use a **seeded** RNG so a given visit is reproducible and screenshots are stable; reseed per session.
- **Order:** drop roughly top to bottom with jitter (roof first). Stagger 90–130 ms. Each print falls with slight air drag, lands with a small overshoot and settles. Sound is optional, off by default (a soft paper slap).
- **Consistent with the characters.** Each Polaroid **is the photo its room’s character comes from**, cropped so Bob in the photo matches the character’s pose, scale and facing. After landing, the print **slides and shrinks into its room**, ending exactly where the character will stand, with the photo’s Bob registered over the character’s silhouette. Then the swap.
- **The swap:** inside the room, the real photo dissolves via a **torn-paper mask wipe** from the photo to the composite (room plus paper Bob), 450 ms. For the **hero print (40)** use a MAGI-2 clip instead (see §6.3, V1).
- **Timing budget:** the whole intro is ≤ 4.5 s. Any key, tap or scroll skips to the rest state. Returning visitors get the rest state (session flag).

### 4.2 Rest state

All rooms populated. A gentle idle on hover only (cheap transforms, or a 2–3 s clip if available). Title band: “BOB’S ROOM” plus one line (*Tap someone. Tap again to go in.*) plus small persistent links: All work · Contact · CV.

### 4.3 First tap: the action

Plays the room’s action clip (§6.3) or a code fallback, shows a speech bubble in Bob’s voice, and marks the room as **armed** (lifted room, label visible). Tapping a different room disarms the first. Bubble copy is **Bob’s to write**; the prototype lines are placeholders.

### 4.4 Second tap: the transition

Default for every room: **“back into the photo”**. The room zooms to full screen (FLIP), the real photo crossfades in, then the work. Hero rooms get signature transitions (see `transitions.md`; e.g. log tossed into the fireplace → fire becomes Carryistic’s rays). Every destination has its own **URL** (e.g. `/room/kitchen` → `/work/eating-simulator`). Back = Esc / browser back / swipe down, returning to the building with that room still armed. Back must take under 400 ms.

### 4.5 Phone

The building scales to width; rooms stay three across (each about 120 px wide), plus pinch or tap-to-zoom on a floor. **Alternative, Codex + Bob:** a vertical stack of room “cards”, one floor at a time. Tap targets ≥ 44 px. Test at 390×844 and 360×740.

### 4.6 Accessibility and reduced motion

Rooms are `<button>`s in DOM order (roof → floor 4), with visible focus, labels and a skip link to “All work”. With `prefers-reduced-motion`: no drop, no swap animation, no clips. The rest state shows immediately and transitions become cross-fades. Every video has a still poster frame.

---

## 5 · Architecture (suggested, Codex decides)

- **Data-driven.** `rooms.json` holds, per room: rect in world coordinates, character figure, photo ID, photo crop, character anchor point, action clip(s), bubble text, destination slug, credit line and transition type. All layout comes from data so Bob can reassign rooms without touching code.
- **Rendering:** DOM plus CSS transforms are enough (the prototype proves it). Use a GSAP-style timeline or WAAPI for the intro. Use canvas only if you need per-pixel masks.
- **Room clips:** play `<video muted playsinline>` inside the room rect, lazy-loaded on first hover or focus, with the still as `poster`.
- **Assets:** AVIF/WebP, `srcset` at 1× and 2×. The world image at 4K is tiled or split by floor. Video is H.264 MP4 plus WebM/VP9, ≤ 600 KB per room clip, 24 fps, 2–4 s.
- **Budgets:** first contentful paint < 1.5 s on fast 4G; total transferred before interaction ≤ 2.5 MB; clips load on demand.
- Keep the GitHub Pages `/bobs-room/` base path in mind.

---

## 6 · Asset production plan (Higgsfield)

### 6.1 The world

Regenerate `world-building` at 4K with the same composition (12 rooms plus roof plus ink band) using it as the reference, so room rects stay stable. If a room changes (see §7), edit **only that room** with an inpainting edit (GPT Image 2.6 or Nano Banana 2.1 with a mask) and keep the others untouched. Optional later: a **night building** (Bob: not a lighting change; a redrawn night version with Easter eggs, such as everyone asleep in their own way).

### 6.2 The characters: style recipe that worked

- **Model:** GPT Image 2.6, quality high, 2K, aspect 2:3 or 3:4.
- **References:** `[Bob’s original photo for that pose]` plus `[style anchor]`. The anchor is the cut-paper climber we used; Bob may pick a new anchor from the cast. Always pass the same anchor.
- **Prompt skeleton:**
  > STYLE: exactly match the cut-paper caricature in the second image (same character, angular torn-paper construction, visible paper fibres, crayon scratches, spiky black hair, rectangular black glasses, oversized hands, flat muted paper colours). SUBJECT: the young man from the first photo, FULL BODY head to feet, same pose: … Clothing: … (true to the photo; his usual outfit is a brown tee, khaki trousers and white sneakers). Props: only … No other props. Isolated on a plain flat light-grey background, no text, no logos.
- Then **background removal**, a crop to the bounding box, and export at 1200 px tall.
- **Consistency loop with Bob:** first make a **character sheet** (front, back, three-quarter, hands, three expressions) and iterate with Bob until he says “that’s me”, then generate the cast against the sheet. Bob suggested iterating this with GPT first.
- **Never** ask the model to put the figure into a photo that contains text, data or other people.

### 6.3 Video (Bob: use **MAGI-2**)

MAGI-2 on Higgsfield takes `start_image` plus optional `end_image`, 4–30 s, 1080p, optional audio (turn it off) and a seed.

| Clip | Start frame | End frame | Length | Notes |
| --- | --- | --- | --- | --- |
| **V1 · hero swap** | Real Polaroid 40, centred | Same Polaroid with paper Bob composited in place | 4 s → trim to 1.5–2 s | Plays once per session |
| **V2 · room actions** (×14) | Composited room still (room crop plus figure) | Same still, for a clean loop, *or* a reacted end state | 4 s → trim to 2–3 s | Full-room clips, **no alpha needed**; the room can react (fridge opens, train lurches) |
| **V3 · signature transitions** (heroes: Carryistic, Crossing Lives, one more) | Room still after the action | Real capture of the destination’s first screen | 4–5 s | Must end close enough to cut to the live page |
| **V4 · idle loops** (optional) | Figure on flat bg | Same | 4 s | Video background remover → alpha WebM/HEVC if used outside rooms |

**Guidelines:**
- Prompt **the action only**, in plain physical terms: “he opens the fridge door with his left hand; a paper duck pops out; he presents it with a grin; camera locked; paper texture and colours unchanged”.
- Always say **“camera locked, no zoom, paper materials stay paper, no new people, no text”**.
- **Draft cheaply, finalise selectively:** test at the lowest cost, choose a take with Bob, then render the final. Keep the seed so a good take can be reproduced.
- **Trim, then encode:** cut the first and last frames to match the still exactly, and check the loop seam.
- **Fallback:** every clip has a code-only fallback (transform animation) so the site works without video.
- **First three tests**, before doing all fourteen: **kitchen fridge** (V2), **log cabin → Carryistic rays** (V3), **train lurch** (V2). Show Bob all three before continuing.

---

## 7 · Room assignments: decide together (Codex + Bob)

This session doesn’t know Bob’s full portfolio. Revisit the map in §3 with Bob using these prompts:

1. **Which 8–10 works deserve a room?** Strong candidates mentioned so far:
   - Carryistic (Bob’s proudest)
   - When Lives Span a Border / Crossing Lives
   - Laidlaw Heat & Health
   - Glutamate Atlas
   - Eating Simulator (complete)
   - Asterwind
   - Six Flights
   - Pocket Rain
   - GX Board Counter
   - The Day the Letter Came
   - Project Contraband
   - *off the clock* (GTA-ASCII)
   - writing (City Literary Awards 2026)
   - the 10K
   - travel field notes

   Links for Glutamate Atlas, Eating Simulator and GX Board Counter weren’t findable publicly; ask Bob.
2. **Which non-work rooms stay?** About, Say hello, Where I’ve been, the side quest and the safehouse are candidates.
3. **Match on wit, not literalness.** Bob: rooms *don’t* have to match their character 100%; a creative mismatch is fine. Good pairings make the action meaningful (a fridge → a food game; a darkroom → films; a library → research).
4. **Swap rooms if a work deserves a better stage.** Regenerate that room only (§6.1). Ideas: a lab bench for Glutamate Atlas, a cross-border bus stop for Crossing Lives, a print studio for Carryistic.
5. **Bubble copy:** draft 2–3 options per room in Bob’s voice (short, deadpan, slightly absurd) and let him pick.
6. **Credit line per room:** one line saying what it is and Bob’s exact role.

Output of this step: an updated `rooms.json` and a one-page table Bob signs off.

---

## 8 · Milestones and acceptance criteria

| # | Deliverable | Done when |
| --- | --- | --- |
| **M1** | Room map plus copy signed off by Bob | The table from §7 is approved |
| **M2** | Production world (4K) and character sheet approved | Bob says “that’s me”; room rects unchanged or remapped in data |
| **M3** | Full cast regenerated from originals | 14 figures, consistent, clean alpha, true costumes, no fabricated text anywhere |
| **M4** | Interactive building (no video) | Drop (big Polaroids, blue-noise spread, registered landing) → swap → rest → action fallback → transition → back, at 1440×900 and 390×844; reduced motion; keyboard; skip; budgets met |
| **M5** | Three MAGI-2 test clips | Bob picks takes; loops seamless; fallbacks retained |
| **M6** | All room clips plus hero transitions | Each clip ≤ 600 KB; lazy-loaded; no layout shift |
| **M7** | Case pages for heroes | Real captures, credits, “how it was made” notes for builders |

For each milestone, return to Bob: the commit, a preview URL or steps, before/after screenshots at desktop and phone, and a list of generated assets with model, prompt, seed and source IDs.

---

## 9 · Things that already failed (save yourself the credits)

- **Repainting the real photos into a painted GTA style** read as “AI slop” to Bob.
- **Duotone poster of real photos:** too poppy and too extreme.
- **Generated world maps** invent geography. Use real data in code if a map is ever needed.
- **Free-floating ensemble poster:** too dense in the middle, sparse at the top, no clear divisions. The rooms fixed that.
- **Editing a person inside a photo that contains text or data** fabricated research content.

---

## 10 · Open questions for Bob (ask early)

1. Originals for all 14 photos, plus any Live Photos or short videos (they could drive Genjutsu motion transfer for authentic gestures).
2. Final room list and destinations (§7).
3. Speech-bubble lines: Bob writes or picks.
4. Night building with Easter eggs: now or after launch?
5. Final URL map. Earlier proposal: `/` building, `/room` V1, `/archive/v1`, `/work/*`.
