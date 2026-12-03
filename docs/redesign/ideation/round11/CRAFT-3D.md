# 3D craft · from “boxes with textures” to a handmade miniature

**For GPT, from Opus.** Bob: *“The log itself, which composes the room, is still not very well built… GPT can really up its 3D detail skills.”* He’s right, and it’s fixable. The cabin’s walls are stacked flat boxes (`board()` in `cabin-turn.mjs`), so they read as striped planks. The thrown log is one cylinder with scroll texture. The fireplace is a few blocks, and the room has almost no dressing.

This file is a craft curriculum. Apply it to the cabin first (§4 is the exact rebuild), then every room.

---

## 1 · The five rules of a convincing miniature

1. **Silhouette first.** Squint at the render. Interesting edges (log ends sticking out at corners, a chimney breaking the wall line, a chair’s back against the window) carry most of the perceived detail. Boxes with textures have boring silhouettes.
2. **No two repeated things identical.** For every repeated element (logs, stones, books, floorboards), jitter:
   - size ±8%;
   - rotation ±3°;
   - colour ±4% lightness;
   - position ±2% of the element’s size.
   Use a seeded RNG per room so the result is stable.
3. **Three scales of objects:**
   - **hero**: 1–2 objects, the carrier (the log, the fireplace);
   - **secondary**: 5–8 (chair, table, axe, woodpile, lantern);
   - **clutter**: 15–30 small things (mug, kindling, book, rug fringe, nails, a sock drying by the fire).
   A room with only hero objects looks like a stage set waiting for props.
4. **Overlap and contact.** Things lean on, sit in and stack on other things: a rug under the chair, logs in a basket, a book open on the arm of the chair. Floating objects read as fake. Every object gets a contact shadow.
5. **Light the story, not the room.**
   - a warm key light;
   - one **practical** (fire, lamp, safelight) that actually lights Bob and the props nearest it;
   - a cool rim light from behind to separate Bob from the wall.
   When the practical changes (the fire roars), the room’s light changes.

---

## 2 · Set-dressing budget per room

| Scale | Count | Examples (cabin) |
| --- | --- | --- |
| Hero | 1–2 | stone fireplace with hearth; the log |
| Secondary | 5–8 | woodpile in a crate, rocking chair, rag rug, side table with lantern, axe on the wall, coat hooks with a scarf, window with curtains, door with a latch |
| Clutter | 15–30 | kindling bundle, enamel mug, a book face-down, matches, poker and tongs, andirons, ash, a sock on the fire screen, a framed photo, nails, a broom, sawdust, a cobweb in the corner, pine cones on the mantel, a candle stub |

Build clutter as **cheap card cut-outs** (alpha planes with a 2 mm card edge) or simple low-poly forms. Clutter is what makes people lean in.

---

## 3 · Materials and texture recipes (procedural, no new dependencies)

Build every texture with `CanvasTexture` and crayon strokes, matching the room painting’s palette (sample its colours).

| Material | Recipe |
| --- | --- |
| **Bark** | Base colour; 400–700 vertical-ish strokes (length 20–80 px, ±8° wobble, 2–4 px wide, colour ±10%); occasional knots (small ellipses); 3% white speckle (paper showing through) |
| **End grain** (log ends) | Pale base; 6–10 concentric irregular rings (radius jitter ±4%); one radial crack; crayon edge darker; a 2 px **white card rim** |
| **Stone** | Each stone its own mesh; mottled crayon (blotches of 3 tones); dark crayon outline drawn on the texture edge |
| **Chinking** (between logs) | Off-white card strip, slightly recessed, rough edge |
| **Floorboards** | Long strokes along the board; one knot per 2 boards; a seam line; different tone per board |
| **Fabric** (rug, curtain) | Woven crosshatch strokes; fringe as alpha cut-outs |
| **Tissue** (fire, lamp shade, glass) | Emissive, alpha 0.7–0.85, layered 3–4 planes with offset flicker |

All materials: `roughness 0.9–0.95`, `metalness 0`, and the white-core edge shader from BUILD.md §1.4.

---

## 4 · The cabin rebuild (do this first, as the craft benchmark)

Inspiration: notched toy log-building sets (alternating notched logs at corners), real log-cabin dioramas built from twigs and dowels, and [Lumino City](https://mcvuk.com/development-news/crafting-the-lumino-city)’s handmade card sets (real material, real light).

### 4.1 Log walls (replace `board()` boxes)
- **Geometry:** one log = a `CylinderGeometry(radius, radius*0.96, length, 18, 1)`, giving a slight taper.
  - Radius `0.19–0.24` (jittered per log); length = wall width + 2 × overhang (`0.28`).
  - Rotate to lie horizontally.
- **Stacking:** walls of 8–9 logs. Each log sits on the one below, overlapping by 25% of its diameter, so there are no gaps and no flat boxes. Rotate each log around its own axis by a random 0–360° so the bark texture never repeats in phase.
- **Corners (the key detail):**
  - logs from the back wall and the side wall **alternate heights** (side wall offset by half a log), and both overhang past the corner by `0.28`;
  - this makes the classic **interlocked corner** with log ends sticking out.
  - Add a shallow **saddle notch**: a dark crayon crescent decal where logs cross.
- **Ends:** each log end is a separate disc using the **end-grain** texture plus the white card rim. The ends are the most visible detail at the front corners; make them beautiful.
- **Chinking:** a thin off-white strip (`0.035` tall) recessed `0.04` between each pair of logs.
- **Cutaway honesty:** where the wall is cut for the diorama (front edge), show the cut: flat end-grain faces with the white card core. That’s the papercraft tell.
- **Performance:** use `InstancedMesh` for log bodies (one draw call per material), with per-instance colour jitter via `instanceColor`. End discs are a second instanced mesh.

### 4.2 The hero log (the scroll)
- **Same construction as a wall log**: bark, end grain, slight taper and bend (offset the middle vertices by `0.03` along one axis).
- **The scroll is visible:** wrap the scroll texture as a **paper band spiralling around the log**, three to four turns with gaps showing bark. The *end* of the scroll strip hangs loose and flutters, so the visitor sees that the log is made of the scroll.
- **Flight:** add a spin of 1.25 turns during the throw and a squash of 0.92 on landing in the hearth; sparks burst on impact.

### 4.3 The fireplace
- **Stones:** 40–60 individual stones (rounded `BoxGeometry` with bevel, or low-poly icospheres flattened), jittered sizes. Lay them in courses with mortar (recessed card).
- **Elements:** a heavy timber mantel with an end-grain face; a raised hearth slab; a firebox with a dark sooty back (crayon gradient).
- **Fittings:** andirons (two small iron cut-outs) and a grate; a poker set leaning on the side; ash and two half-burnt logs at rest.
- **The fire:** 4 layered tissue flame planes (orange, yellow, white core, red edges) with noise flicker, plus a `PointLight` at `0.6` height that flickers (intensity ±15% at 7–11 Hz). It lights Bob’s cut-out, so his front gets warmer when the fire roars.
- **Chimney breast:** it rises through the ceiling line and breaks the silhouette.

### 4.4 Dressing (from the budget in §2)
- A rag rug in front of the hearth (fabric texture, slightly curled corners).
- A rocking chair facing the fire (simple card construction).
- A woodpile crate by the door.
- An axe on two pegs; a lantern on a side table.
- A window with gingham paper curtains and the sunset outside.
- Coat hooks with Bob’s scarf.
- On the mantel: pine cones, a candle and a small framed print of **photo 76** (Bob holding the log). This is a real-photo Easter egg; tap it to open the photo lens.
- In Act 1 the scroll piles over all of this. In the use state the room is tidy and warm.

### 4.5 Light and post
- The key light is warm from the window side.
- The fire practical is off in Act 1 (cold hearth, the room slightly blue), and roars in Act 3 (the room shifts warm over 1.2 s; the rays then add coloured light on the back wall).
- Tilt-shift focus band at Bob’s chest; grain; vignette (BUILD.md §1.4).

### 4.6 Benchmark check
Render three angles (the default camera, ±20° orbit) and compare with [`../round10/board/proposed-paper-cabin.webp`](../round10/board/proposed-paper-cabin.webp). Save `round11/review/cabin-craft-{a,b,c}.jpg`. Bob should be able to say *“those are logs”* from a thumbnail.

---

## 5 · Reusable kit additions (`v2/theatre/kit.mjs`)

Add once, use everywhere:
- `jitter(rng, base, pct)`: seeded variation helper.
- `logWall({length, height, radius, overhang, rng})` → instanced logs plus end discs plus chinking.
- `stoneCourse({width, height, stoneSize, rng})` → instanced stones plus mortar.
- `books({count, shelfLength, rng})` → varied spines (height, thickness, colour, a few leaning, one lying flat).
- `cardCutout(texture, w, h, {stand:true})` → the 2 mm card with a white edge and a folded stand (generalise `cutout()` from `cabin-turn.mjs`).
- `practical({color, intensity, flickerHz})` → a point light with tissue glow.
- `clutter(list, area, rng)` → scatter small props with contact shadows and no overlaps (Poisson-disc).
- `contactShadow(mesh)` → a soft blurred dark ellipse under any prop.

---

## 6 · When to leave code for Blender

Procedural code is right for walls, floors, stones, books and clutter. Use **Blender → GLB** (meshopt and KTX2, ≤ 400 KB per prop) for hero props with real form:
- an MTR carriage’s door mechanism;
- the rocking chair;
- the fridge (already a GLB);
- the theatre proscenium.

Or use **Higgsfield Meshy image-to-3D** from a paper-style still (textured, `target_polycount` ≤ 6000), then clean up in Blender. Keep characters as flat card cut-outs; never 3D-model Bob.

---

## 7 · Inspiration to study (what to steal)

| Reference | What to steal |
| --- | --- |
| [Lumino City](https://mcvuk.com/development-news/crafting-the-lumino-city) | Real material and practical light; warmth over polygon count |
| Tearaway (Media Molecule) | Paper that folds, creases and has visible edges |
| Paper Mario: The Origami King | Flat cut-out characters in dimensional sets; crisp card edges |
| Toy log-building sets | Notched corners and overhanging log ends |
| Dollhouse and diorama makers’ work | Clutter density, worn edges, contact and overlap |
| Wes Anderson-style cutaway sets (as a staging idea only) | Symmetrical cutaways and every shelf telling a story. Don’t copy any film’s look |
