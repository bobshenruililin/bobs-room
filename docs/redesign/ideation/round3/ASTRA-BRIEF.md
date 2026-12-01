# Message to Astra · creative transitions, sizing rules, demos and how the building grows

Hi Astra. Bob likes where Bob’s Room is now: twelve paper rooms and a roof that fill any screen; tap a room and it fills the screen; the paper tears away into his real photo; Go in opens the work. The build spec is [PLAN.md](PLAN.md). Rules and asset recipes are in [CODEX-HANDOFF.md](CODEX-HANDOFF.md). The working prototype is [`rooms.html`](rooms.html).

This message adds four things Bob asked for:

1. **Creative, interactive transitions for each room** (§1). The directions below are starting points; **propose your own too**.
2. **Sizing rules** so his character is never too big or cut off (§2).
3. **A playable demo lab** so Bob can try variants and choose (§3).
4. **Rules for adding and retiring projects**, so the building is sustainable (§4).

---

## 1 · Creative transitions, room by room

**Principle:** every transition should **grow out of the room itself**, using its objects, physics and joke, and where possible **let the visitor do something** (hold, drag, scrub, tap in rhythm). Never make the visitor wait more than about 3 s without control. Every direction must also work as a tap, with keyboard, and as a cross-fade with reduced motion.

For each room, build **at least two variants** (A and B) in the lab (§3) and suggest a third if you have a better idea. **Bob’s own ideas are marked ★.** M = MAGI-2 clip, C = code.

### Roof → About
- **A · The leap.** He pushes off the dome and jumps *toward the camera*. The paper sky tears open around him (C tear plus an M jump) and About is behind the sky.
- **B · Hand-sign handshake.** The visitor makes a fist by **holding** the pointer. Bob mirrors with his hand sign, then the card slides out of his sleeve. A small M loop plus C.
- **Also:** while dragging him into rooms (already prototyped), let his legs dangle (M loop with alpha).

### Gallery → Side quest (answer the museum)
- **A · Strike a pose.** The visitor’s pointer becomes a marble hand. Move it and Bob mirrors the gesture. Match three poses and the statue applauds; the six-statue collection descends from the ceiling on plinths (C).
- **B · The pat.** The statue slowly pats his head (M). Every statue in the collection turns to look at the camera; the gallery wall slides open into the grid of real photos 03 · 64 · 69 · 65 · 81 · 70.

### Darkroom → Six Flights
- **A · Agitate the tray.** The visitor **drags back and forth** to rock the developing tray. The faster they rock, the faster the print develops (C `develop` driven by input). When fully developed, the print becomes the first frame of the trailer.
- **B · Filmstrip.** The pegged prints on the line link up into a filmstrip and run sideways across the screen like a projector reel into the films (C).

### Kitchen → Eating Simulator
- **A · Feed Bob.** Drag food out of the fridge into his mouth; he chomps (M bite loop); the chomp wipes the screen into the game.
- **B · Follow the duck.** The paper duck pops out (M), waddles across the screen, and the camera follows it into the game (C pan).
- **C · Fridge light** (already in the cookbook): the door swings toward camera and the light floods white.

### Train → Crossing Lives (Jamie Ko’s research; Bob’s visualisation)
- **A · Scrub the journey.** The window scenery is a scrubbable strip: the visitor drags (or scrolls) and the skyline shifts from one city to the other; stations along the way are chapters of the research. Arriving opens the site (C parallax plus input).
- **B · The line draws itself.** A metro line draws from one city to the other across the screen; the doors open onto the map (C SVG stroke animation).
- Always show the research credit before leaving.

### Stage → CV (the formal room)
- **A · Find him with the spotlight.** The spotlight follows the pointer. When it lands on Bob he bows (M) and the curtains part on the CV (C).
- **B · Applause.** Tap in rhythm (or hold) to applaud. The applause meter fills, the curtain rises and the CV unfolds like a theatre programme with a **Download PDF** button.

### Gym → Asterwind
- **A · Tug-of-war.** Drag the chain; it resists (spring physics). Pull hard enough and the chains turn into curtain ropes that raise the paper theatre (C plus the M signature).
- **B · Nine scenarios.** The chains snap apart into nine paper cards, one per Asterwind scenario, which fan out and lead into the work.

### Library → Heat & Health (Laidlaw)
- **A · Turn up the heat.** Hold to raise the temperature. The room’s paper warms from cool to hot colours and curls slightly at the edges, and a paper thermometer climbs. At the top, a book flies out and opens on the **real poster photograph** (C).
- **B · Heat haze.** A shimmer distortion (SVG `feTurbulence` displacement) rises from the floor, and the haze clears onto the project.
- **Integrity:** decoration only. Never invent data or redraw the poster; any chart shown comes from the real project.

### Reading room → Glutamate Atlas †
- **A · Lamp filament.** The lamp’s filament grows into a branching neuron drawn in pencil (SVG stroke) that spreads across the screen and becomes the atlas.
- **B · Magnifying glass.** The pointer becomes a lens; moving it over the book reveals the atlas underneath; a click dives in.
- The goat should stay mischievous: let it nibble the lamp shade during the action (M).

### Balcony → GX Board Counter †
- **A · Count with me.** Every tap adds a tally mark on the balcony railing (a paper counter) and Bob counts on his fingers. At ten the counter flips into the real tool.
- **B · Gust.** Wind lifts the map; the visitor chases it with the pointer; catching it unfolds the tool (C `fold-map`).

### Finish line → Pocket Rain
- **★ A · Run for it (Bob’s idea).** Bob runs toward the line; the **finish line shifts down** the screen as the track scrolls under him (the camera tracks with him). He breaks the tape, the tape flutters into paper confetti, the confetti turns into falling raindrops, and one drop becomes Pip, which opens Pocket Rain. Interactive: hold or swipe to make him run; let go and he slows.
- **B · Umbrella.** Paper rain starts; the pointer becomes an umbrella; collect drops until they merge into Pip.

### Log cabin → Carryistic (Bob’s proudest; the rays are Bob’s design)
- **A · Carry it yourself.** The visitor drags the log, which is heavy and follows slowly, into the fireplace. The fire roars up (M) and bursts into Carryistic’s rays.
- **B · One spark per work.** Sparks rise from the fire, each becoming one coloured ray, one per Carryistic work, until the rays fill the screen and resolve into the real site.

### Meditation → The original Bob’s Room (V1)
- **★ A · Divine light (Bob’s idea).** Bob presses his palms together. **Golden god-rays sweep in from both sides**, the mandala under him lights up and spins slowly, he levitates, and the shoji door slides open with light pouring out. Then fly through into the pixel room (C rays as SVG/CSS gradients, M levitation).
- **B · Hold to meditate.** Press and hold: a breathing circle grows and shrinks. Hold for two breaths and he rises. Let go early and he wobbles and falls back with a comic thump. Completing it opens the door into V1 with a pixel dissolve.

### Tone and craft for every room
- **Sound** (off by default; one toggle): paper rustle on tap, a single soft musical sting per room.
- **Idle life:** on hover, a 1–2 s loop (blink, breathing, the goat’s ear twitch).
- **Ease and weight:** paper moves light and floppy; heavy things (log, chains) move slowly and overshoot little.
- **Humour stays deadpan.** The speech lines are Bob’s to choose; offer two or three per room.

---

## 2 · Sizing and placement rules (Bob: “my head gets cut off”)

Bob noticed the paper character is often too big when a room opens, and in shorter rooms (stage, darkroom) his head gets cut off. The prototype now uses a **head-safe crop**; production must follow these rules:

1. **Head room:** the character’s head always stays at least **6% of the box height** below the top edge, in the grid cells and in the expanded view.
2. **Size cap:** character height is **≤ 80% of the cell height** in the grid and **≤ 72% of the viewport height** in the expanded view. If the room crop would make him bigger, crop wider instead, using the room’s bleed (rule 5).
3. **Feet first to go:** if something must be lost, crop the floor below the feet, never the head. Never cut a hand holding a prop.
4. **Horizontal bias:** crop toward the character’s anchor so he stays near the room’s visual centre of action, not stuck to an edge.
5. **Bleed:** generate every room with **+20% extra on every side** (wall, ceiling, floor extending naturally), so any aspect from 0.8:1 to 1.8:1 can be cover-cropped without letterboxing.
6. **The roof is one image. Only figures move.** Don’t cut the roof into pieces. Each figure is anchored to a landmark (hero → the dome; leap → off the water-tower roof) and then **collision-checked** against the title, the Say hello pill and each other. If it overlaps, slide it right, then left. If it’s still blocked, shrink it by 15% and retry. Never overlap the title.
7. **Production roof:** generate it **wide (about 8:1) with all landmarks in the bottom 60%** and plain, extendable sky above, so short roofs on laptops crop sky only, never the dome or the tower.
8. **Test:** a Playwright script checks, at 12 viewports, that each figure’s bounding box sits inside its box with head room, and that no roof figure intersects the title.

---

## 3 · The demo lab (so Bob can play and choose)

Build `v2/lab/` first, before polishing the final site:

- **One page per room**, with a variant switcher (A / B / C), a speed slider, a reduced-motion toggle and a viewport preset menu (laptop, phone, tablet).
- **A gallery index** of all rooms with Bob’s verdict buttons (keep / tweak / drop) that write to a JSON file he can send back, or just tell you.
- Short screen recordings of each variant, so Bob can review from his phone.
- After Bob picks, move the chosen variant into `transitions/` and wire it into `rooms.json`.

Work in small loops: **demo → Bob plays → pick → implement**. Bob will also send you clearer original photos; follow the photo-intake steps in PLAN.md §10.2.

---

## 4 · How the building grows (sustainability rules)

The building has **exactly 12 rooms and a roof**. That constraint is the design: it forces curation.

### Fixed rooms (don’t remove)
- **Roof → About.**
- **Stage → CV** (the formal room).
- **Meditation → the original Bob’s Room** (V1). It is part of the story of this site.
- **Log cabin → Carryistic**, while it is Bob’s proudest work.

That leaves **eight rotating rooms**.

### When a new project arrives
1. **Score it** against the current rotating rooms, 1–5 on each criterion:
   - **Craft:** how good it looks and works.
   - **Substance:** real impact, research or users.
   - **Bob’s role:** how central and clear his contribution is.
   - **Story:** can a room and an action carry it?
   - **Recency and relevance** to who Bob wants to reach now (builders).
2. If it beats the lowest-scoring rotating room by **2 or more points**, it takes that room. Otherwise it goes to **All work**.
3. **Retired rooms are never deleted.** They move to All work with their room art and figure kept, and can return.
4. **Pick the room by wit, not literalness.** Find a photo of Bob whose gesture fits; choose or generate a room scene that makes the action funny or apt; reuse a cookbook transition or design a new one; add it to `rooms.json`.
5. **New art** follows the same recipes: the room with 20% bleed and the shared camera spec; the figure from Bob’s real photo against the character sheet; background removal; composite stills; optional MAGI-2 action.
6. **Credits** are written and checked with Bob before a room goes live. Collaborations always name collaborators and Bob’s exact role.
7. **Review twice a year:** re-score all rotating rooms; refresh photos; check every external link still works.

### What never changes
Twelve rooms, one roof, everything on one screen. One paper character. Real photos behind the paper. One tap to say hello.

---

Questions? Ask Bob directly. He wants to chat with you about the variants, see demos and choose. Have fun with it. The best transitions will be the ones that feel like Bob’s photos: deadpan, physical and a little absurd.
