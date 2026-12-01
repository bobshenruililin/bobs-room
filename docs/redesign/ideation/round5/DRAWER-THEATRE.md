# Round 5 · The drawer theatre · master plan for Astra

**From Opus with Bob, 1 December 2026.** This is the implementation plan for Bob’s newest idea. Read it whole before building. It **replaces** the “expand to fill the screen” step of round 3 and **absorbs** the films of round 4 as live performances inside the theatre. Still in force: the grid layout, sizing rules, room set and growth rules (round3/PLAN.md, round3/ASTRA-BRIEF.md §2 and §4), and the integrity rules (round3/CODEX-HANDOFF.md §2).

> **Bob’s placement notes.** Start with the [existing landing page](https://bobshen.dev/v2/) and retain its slider and room controls. Clicking a room pulls its painted face forward as a WebGL drawer. The open theatre floats in the middle of the viewport. On a laptop the project title, explanation, credit and link sit to its left, around mid-screen. The phone layout puts them below the theatre. [Review the four slides for The Interview](interview/README.md).

---

## 0 · The idea in one breath

The painted building holds **twelve rooms and the roof**. Click a room and it **slides out like a drawer** in 3D, glides to the centre of the screen, and unfolds into a paper theatre with an arch, curtains and layered sets. A short, funny play performs inside it, starring the paper Bob. To its left, the project panel says what the work is, why it matters and Bob’s role, with the link. Click the star of the play and a paper-craft print of the original pose appears. Move the cursor over it and a lens reveals the **real photograph underneath**. Close it and the theatre folds back into the drawer, which slides home.

**The disconnect is the point.** The play doesn’t re-enact the photo; it riffs on it. In the CV room, the photo shows Bob holding a trophy; the play is **Bob being interviewed for a job by a goat, a duck and a marble statue**. Photo → paper → absurd play → real work. That gap is what makes it fun.

**One layer, never boring.** Everything happens on one screen, one drawer at a time. There are no page loads until the visitor chooses **Go to project**.

---

## 1 · Goals and non-goals

**Goals (measurable):**
1. First motion within **300 ms** of the click; the theatre is open and performing within **1.6 s**.
2. Every play has **≥ 3 story beats**, **≥ 2 things the visitor can poke**, a **distinct animation language** (round 4), and **one twist** that disconnects from the photo.
3. The side panel is **real HTML**: readable, selectable, accessible, with the project link above the fold on every screen size.
4. The photo reveal works with **mouse, touch and keyboard**.
5. **60 fps** on a 2021 MacBook Air and **≥ 45 fps** on an iPhone 12. One theatre in memory at a time. Total transfer per theatre **≤ 4 MB**.
6. **Reduced motion and no-WebGL** visitors get the same content as a beautiful static diorama plus the panel.

**Non-goals:**
- No 3D-rigged realistic Bob. Characters stay **flat paper cut-outs on rods**, like a toy theatre. That is the aesthetic, and it avoids the uncanny valley.
- No full-screen films any more. Films become performances on the stage (§5).
- No scrolling inside the theatre view on desktop.

---

## 2 · The experience, beat by beat

| t | Beat | What the visitor sees | Notes |
| --- | --- | --- | --- |
| hover | **Tease** | The hovered room’s drawer nudges out 8 px with a paper scrape, its brass handle glints, the label shows | CSS on the DOM grid; no WebGL yet |
| 0 ms | **Pull** | The room **slides out toward the camera** as a 3D drawer box: the room art on its front, paper-grain sides, a shadow. The rest of the cabinet dims to 35%, blurs 4 px and recedes | WebGL overlay; the box’s front face uses **the exact same crop** as the grid cell, so the hand-off is invisible |
| 300–900 ms | **Present** | The drawer rises, rotates to face the viewer and glides to the stage position (centred on landscape, upper on portrait) | Ease `cubic-bezier(.2,.8,.2,1)`, slight overshoot on arrival |
| 900–1600 ms | **Unfold** | Pop-up-book style: the drawer’s top edge flips up into a **proscenium arch**, side flaps fold out as **wings**, red paper **curtains** drop in and part | Hinged planes rotating on their edges, staggered 80 ms |
| 1.6 s → | **The play** | A 12–25 s play in three acts (§4), looping softly after the finale. The camera breathes ±2° and follows the pointer or gyro ±6° for parallax | Act timing choreographed in Theatre.js (§6) |
| any time | **Poke** | Hover makes props wobble; clicking a poke-point triggers a gag (the duck quacks, the statue raises an eyebrow) | ≥ 2 per play |
| any time | **Panel** | Project panel slides into the middle-left at 1.0 s with the title, why it matters, Bob’s role, 2–3 facts and the project link | HTML, with the link available as the stage opens |
| click star | **The photo** | A print card flips in beside the stage (or over it on phones): first the **paper-craft caricature** version of the moment; moving the cursor shows a **lens revealing the real photograph underneath** | §7 |
| Esc / × / swipe down | **Fold** | Curtains close, wings and arch fold down, the drawer slides back into the cabinet, and the grid restores focus on that room | Reverse at about 1.5× speed |

**Phones (portrait):** the drawer pulls out and the stage takes the top 56% of the screen; the panel becomes a **bottom sheet** (drag up for more); the photo reveal opens full-width over the stage; parallax uses the gyroscope after permission, otherwise slow auto-drift.

---

## 3 · The theatre (the set every play shares)

Build **one reusable theatre kit**. Every play is data plus assets dropped into it.

- **Proscenium:** a cut-paper arch with a small hand-lettered title plate (code sets the play’s title), gold-crayon trim, a footlight strip.
- **Curtains:** two red paper curtains made of vertically segmented planes, with a vertex-shader sway and a gather when opening.
- **Depth layers (z-planes inside the box):** `backdrop` → `far flats` → `mid set` → **`star`** (paper Bob on a rod) → `supporting cast` → `foreground props` → `footlights`. 5–8 layers, spaced 4–12 cm apart in scene units, lit by a warm key spotlight from top-left and a cool fill.
- **Shadows:** alpha-tested cut-outs cast real shadows onto the layers behind (this sells “paper on a stage”).
- **Rods:** each cut-out character stands on a thin wooden rod visible below the stage lip, like a Victorian toy theatre. Rod motion is part of the comedy: bobbing, sliding along tracks, flipping.
- **Paper physics:** light, floppy, slight overshoot; heavy props (log, chains) slow, with a small bounce.

---

## 4 · The plays (playbills)

Each play: **title** · **genre** (animation language from round 4) · **cast** · **three acts** · **the twist** (the disconnect with the photo) · **pokes** · **panel facts** (to fill from works.json with Bob). Rooms marked † are pairings to confirm with Bob.

### Roof → About · “Introducing…” (crime-caper intro)
- **Cast:** Bob; a spotlight operator (a paper pigeon).
- **Acts:** (1) The rooftop at night, Bob in the dome flashing his hand sign. (2) Freeze-frame; a name card slams in (*BOB · global health · builds things*). (3) A second card adds a third line, then a fourth, then a pile of cards buries him; he pokes his head out.
- **Twist:** the intro can’t keep up with how many things he does.
- **Pokes:** the pigeon (swings the spotlight onto you); the card pile (shuffles).

### Stage → CV · “The Interview” (old-Hollywood musical meets job interview)
- **Cast:** Bob in a suit jacket; the panel: **a goat, a duck and a marble statue** behind a desk.
- **Acts:** (1) Bob sits nervously; the duck asks the first question (a speech bubble with a scribble). (2) Bob answers with a tap-dance; CV pages rain down. (3) The statue slowly raises a scorecard reading “10”; the goat eats the CV.
- **Twist:** the real photo is a proud award-ceremony moment; the play is a ridiculous job interview.
- **Pokes:** the goat (chews faster); the statue (raises an eyebrow).
- **Panel:** education, research focus, awards (including City Literary Awards 2026), **Download CV (PDF)**.

### Kitchen → Eating Simulator · “Today’s Special” (Saturday-morning cartoon)
- **Cast:** Bob as host; a paper duck; the fridge (a character with a door-mouth).
- **Acts:** (1) Bob presents the fridge like a game-show prize. (2) The fridge burps out the duck; Bob does a double-take. (3) The duck sits on Bob’s head and orders from a tiny menu.
- **Twist:** the photo is a museum fridge full of taxidermy; the play is a cooking show where the ingredient is the guest.
- **Pokes:** the fridge door (opens to a random snack); the duck (quacks).

### Finish line → Pocket Rain · “The Last 100 Metres” (anime sports climax)
- **Cast:** Bob; a commentator cloud; Pip the raindrop.
- **Acts:** (1) The track scrolls under Bob as he runs (drag to run). (2) The tape breaks into confetti that turns into rain. (3) One drop lands in his hands: Pip, who waves.
- **Twist:** the race was never about the medal; it was about water.
- **Pokes:** the cloud (rains harder); Pip (bounces).

### Meditation → The original Bob’s Room · “Enlightenment, Briefly” (transformation power-up)
- **Cast:** Bob; two paper incense sticks; a pixel cat peeking from the doorway.
- **Acts:** (1) Hold to meditate: golden rays sweep in from both sides. (2) Bob levitates; the mandala spins. (3) The shoji opens on a pixel-art room; the pixel cat beckons.
- **Twist:** the highest state of enlightenment is… the old website.
- **Pokes:** the incense (smoke curls into a heart); the pixel cat (blinks).

### Gallery → Side quest · “Do Not Touch The Art” (stop-motion)
- **Cast:** Bob; a robed marble statue; a museum guard (a paper cone with eyes).
- **Acts:** (1) Bob mirrors the statue’s pose. (2) The statue copies Bob back, pose for pose, faster and faster. (3) The guard whistles; both freeze in the same pose.
- **Twist:** who’s imitating whom?
- **Pokes:** the guard (whistles); the statue (strikes a new pose; Bob copies).

### Darkroom → Six Flights · “Developing” (silent film)
- **Cast:** Bob; six tiny prints on a line.
- **Acts:** (1) Black and white, film grain; Bob dips a print. (2) The prints on the line come alive as a flip-book of six tiny films. (3) An intertitle in Bob’s handwriting: *“They took off.”* The prints fly away like paper planes.
- **Twist:** photos become films; films become flights.
- **Pokes:** the safelight (flickers to colour for a second); any print (plays its mini-film).

### Train → Crossing Lives · “Two Places, One Commute” (hand-painted dusk anime)
- **Cast:** Bob; a commuter umbrella; two city skylines.
- **Acts:** (1) Rain on the windows; Bob snacks. (2) The view scrolls (drag) from one city to the other. (3) The doors open onto a map where both cities are joined by one line.
- **Twist:** a quiet scene about everyday lives that cross a border, honouring the research.
- **Pokes:** the window (rain streaks follow the cursor); the umbrella (opens).
- **Panel:** research by **Jamie Ko** (AsiaGlobal Fellows); **interactive visualisation by Bob**, readable before the link.

### Gym → Asterwind · “Training Montage” (kung-fu montage)
- **Cast:** Bob; the chains; a paper sensei (a folded crane).
- **Acts:** (1) Smash-zoom training beats: Bob pulls the chains. (2) The sensei nods once. (3) The chains become curtain ropes that raise a tiny paper theatre inside the theatre (Asterwind *is* a paper theatre).
- **Twist:** the gym was a rehearsal room all along.
- **Pokes:** the chains (tug-of-war drag); the crane (unfolds and refolds).

### Library → Heat & Health · “It’s Getting Hot In Here” (educational-cartoon timelapse)
- **Cast:** Bob; a paper thermometer with a face; the sun through the window.
- **Acts:** (1) Hold to speed up time: the sun arcs, the room shifts cool to hot. (2) The thermometer sweats and climbs. (3) Bob opens a book whose pages fan out into a breeze. Calm returns.
- **Twist:** comedy about heat; the panel turns serious about who heat harms.
- **Pokes:** the thermometer (panics); the window (blinds drop).
- **Integrity:** no invented data or charts on stage; the real poster appears only in the photo reveal and the panel.

### Reading room → Glutamate Atlas † · “Storytime” (storybook watercolour)
- **Cast:** Bob; the goat; the lamp.
- **Acts:** (1) Bob reads aloud; the goat listens. (2) The goat eats the page; the lamp glow branches like neurons across the wall. (3) The glowing branches form an atlas-like map; the goat looks pleased.
- **Twist:** the goat understood the science better.
- **Pokes:** the goat (chews); the lamp (branches grow toward the cursor).

### Balcony → GX Board Counter † · “Gone With The Wind” (pastoral wind)
- **Cast:** Bob in the deckchair; the map; three leaves.
- **Acts:** (1) Bob naps under the map. (2) A gust takes the map; Bob chases it. (3) He catches it; it has become a tally board, counting.
- **Twist:** rest turned into counting.
- **Pokes:** the leaves (swirl); the board (adds a tally).

### Log cabin → Carryistic · “Carry That Weight” (1970s psychedelic)
- **Cast:** Bob; the log; the fire.
- **Acts:** (1) Bob drags the heavy log (drag to help). (2) He throws it in; the fire roars. (3) The flames bloom into Carryistic’s coloured rays and fill the stage.
- **Twist:** labour becomes light.
- **Panel:** *Designed and built by Bob (visual and interactive system, including the rays); art and photography by Carry.*
- **Pokes:** the fire (sparks); the log (rolls back, cheekily).

---

## 5 · How performances are made (the asset pipeline)

For **each play**:

1. **Storyboard (30 min):** three panel sketches with GPT Image 2.6, one per act, using the room still as reference. Show Bob before producing assets.
2. **Set layers:** generate each layer **separately on a plain flat background**, in the cut-paper style (reference: the room still and the character sheet), then `remove_background` → PNG/WebP with alpha. Backdrop opaque at 2048 px; flats and props at 1024–1536 px.
3. **Character performances:** make a still of each cast member on a plain background (the existing figure for Bob). Render the act’s motion with **MAGI-2** (start image = that still, camera locked, plain background, 4–5 s, no audio), then run **`video_background_remover`** to get a transparent clip. Export as a **stacked-alpha MP4** (colour on top, alpha below, decoded in a shader): it works on every browser including Safari, with one file per clip.
4. **3D props (selective):** for objects that need to turn in space (the fridge, the log, the trophy, the desk), run **Meshy image-to-3D** (`image_to_3d`, textured, `target_polycount` ≤ 8 000, remeshed) or **SAM 3 3D** for single objects. Keep characters flat paper. Optional: the **scene_builder_3d** Blender tool for blocking a complex set before building it in Three.js.
5. **Choreography:** in **Theatre.js Studio**, animate cameras, rods, curtains and props on the act timeline; trigger clips at keyframes; export the state JSON. Ship only `@theatre/core` at runtime.
6. **Photo pair:** the paper print (figure on the room crop, the round-3 composite) plus the **real photo**, registered so Bob’s pose lines up (rooms.json anchor and scale).
7. **Sound:** keep the existing short room cue and saved sound preference. Give each play a few distinct sounds for the actions, such as two soft foot taps before the dance in The Interview.

### Prompt pack (use these structures)

**Storyboard panel:**
> Three-panel storyboard sketch, pencil and marker on paper, of a toy paper theatre scene: [act 1] | [act 2] | [act 3]. Cut-paper puppets on rods, proscenium arch, footlights. Loose and clear, like a director’s storyboard. No text.

**Set layer:**
> Cut-paper theatre set piece for a toy theatre: [object/background], flat front view, torn paper edges, visible paper fibres, crayon texture, muted [room palette] colours, matching the reference style. Isolated on a plain flat light-grey background, no shadow, no people, no text.

**Supporting-cast puppet:**
> Cut-paper puppet character for a toy theatre: [a goat wearing a tiny tie / a marble statue with a scorecard / a paper duck], expressive, angular torn-paper construction, crayon texture, matching the reference style, full body, front three-quarter view, isolated on plain light-grey background, no text.

**Performance (MAGI-2):**
> [Animation language] puppet performance of a cut-paper character on a plain light-grey background. [Beat in 1–2 physical sentences]. Snappy timing, [holds/smears/slow motion as fits]. Camera locked, character stays fully in frame, background stays plain, paper texture unchanged. No text, no extra people.

**3D prop:** source = the set-layer image of the object; Meshy settings `should_texture: true`, `target_polycount: 6000`, `topology: quad`.

---

## 6 · Architecture

**Stack (no build step, matching the repo):** ES modules + import maps from a CDN: **three** (r17x), **@theatre/core**, **gsap**. DOM for the grid and all text; one WebGL canvas for the drawer and theatre, created on first open and disposed on close.

```
v2/
  theatre/
    engine.mjs        renderer, camera, lights, DPR cap 1.75, resize, visibility pause
    drawer.mjs        drawer box from grid-cell rect → stage pose (the FLIP into 3D)
    kit.mjs           proscenium, curtains (shader sway), wings, footlights, rods
    layers.mjs        builds z-planes from play data; alpha-tested shadows
    alphavideo.mjs    stacked-alpha video → ShaderMaterial (colour/alpha split)
    pokes.mjs         raycast hit-tests on alpha (pixel-accurate), gag triggers
    play.mjs          loads a play (data + assets), runs the Theatre.js sequence, loops
    fallback.mjs      CSS-3D diorama for no-WebGL; static image for reduced motion
  panel.mjs           side panel / bottom sheet (HTML), focus management
  reveal.mjs          paper print ↔ real photo lens (mouse, touch, keyboard)
  data/plays/<room>.json   layers, cast, clips, pokes, acts, panel copy, photo pair
```

**Key techniques:**
- **Drawer hand-off:** read the grid cell’s DOMRect, place the 3D box’s front face at exactly that screen rect (orthographic match at t=0), then tween to the stage pose. Hide the DOM cell during flight.
- **Stacked-alpha video:** `VideoTexture` sampled twice in the fragment shader (`uv.y*0.5+0.5` for colour, `uv.y*0.5` for alpha). One `<video muted playsinline>` per active clip, at most three at once.
- **Pixel-accurate pokes:** raycast to the plane, then read alpha from a small CPU copy of the texture (the round-3 grid already does this in 2D).
- **Budgets:** ≤ 12 textures per play, ≤ 4 MB per play, KTX2/Basis where supported, WebP fallback.
- **Accessibility:** the canvas is `aria-hidden`; the panel holds the play’s synopsis as text; every poke has a button equivalent in the panel (“Make the duck quack”).

**Layout of the open state:**

| Aspect | Stage | Panel |
| --- | --- | --- |
| ≥ 1.25 (landscape) | Centred in the viewport | Middle-left beside the floating drawer. Set the stage width so the link and text have room |
| 0.8–1.25 | Top 60% | Bottom 40% |
| < 0.8 (phones) | Top 56% | Bottom sheet, draggable |

---

## 7 · The photo reveal (paper print ↔ real photo)

- **Trigger:** click or tap the play’s star (paper Bob), or the panel’s **See the original photo** button.
- **Card:** a Polaroid-style print flips in (450 ms) beside the stage on desktop and over the stage on phones. It shows the **paper-craft caricature print** first: the room-crop composite in the same pose as the real photo.
- **Lens:** on pointer move, a circular lens (radius 22% of card width, 24 px soft edge) shows the **real photograph** underneath. Implementation: two stacked images; the top (paper) gets `mask-image: radial-gradient(circle at var(--x) var(--y), transparent R, black R+24px)`.
- **Touch:** press and drag the lens; a double-tap toggles fully real or fully paper.
- **Keyboard:** **Show original** toggles; arrow keys move the lens.
- **Caption:** handwritten *№ 26 · the fridge*, plus place and year if Bob provides them.
- **Registration:** both images aligned so the lens shows the same pose (from the anchor data in rooms.json).
- **Integrity:** the real photo is untouched apart from crop and grade. Only photos Bob marked **“okay to show”**.

---

## 8 · References to study (taste, not copies)

- **[Lumino City](https://mcvuk.com/development-news/crafting-the-lumino-city)** (State of Play): a game built from a real 10-foot paper-and-cardboard model city, lit and filmed. The gold standard for handmade warmth.
- **Victorian toy theatres** (paper proscenium, characters on rods, printed sheets): the staging grammar for §3.
- **Tearaway** (Media Molecule): paper that creases, folds and tears; celebrate the material.
- **Paper Mario** (staging and flat characters in 3D sets): flat cut-outs in a dimensional world.
- **[Messenger by Abeto](https://80.lv/articles/deliver-mail-on-tiny-colorful-planet-in-this-relaxing-web-game)**: a Three.js world built without a game engine, using GSAP. Proof that this level of craft runs in a browser.
- **[Theatre.js](https://theatrejs.com/)** ([GitHub](https://github.com/theatre-js/theatre)): the tool for choreographing the plays.
- **Florence** (Mountains): restraint and small interactions that carry emotion.
- **Carryistic**: Bob’s own bar for one device, one feeling, very few words.

---

## 9 · Milestones (one vertical slice first)

| # | Deliverable | Bob reviews |
| --- | --- | --- |
| **M0** | **Vertical slice: “The Interview” (CV)**, end to end: drawer pull → unfold → 3-act play with the goat, duck and statue → panel → photo lens → fold back. Desktop and phone. Real assets | The look, the comedy, the speed |
| M1 | Theatre kit generalised, plus 4 more plays with **static** layers (Kitchen, Finish line, Meditation, Carryistic) | The stories |
| M2 | Performances (MAGI-2 alpha clips, 3D props) for those 5; pokes | The life |
| M3 | Remaining 8 plays | Everything |
| M4 | Fallbacks, accessibility, performance budgets, 12-viewport test, Lighthouse | Quality |
| M5 | Vercel preview → 2–3 revision rounds → Bob’s go for production | Release |

**Start with M0.** Show Bob the [storyboard for “The Interview”](interview/README.md) before producing assets.

---

## 10 · The “never boring” checklist (every play must pass)

- [ ] Something moves within 300 ms of the click.
- [ ] Three acts, each with a visible change; the finale lands a joke or a payoff.
- [ ] A twist that plays against the original photo.
- [ ] At least two pokes, discoverable by hover wobble.
- [ ] Its own animation language, different from its neighbours in the grid.
- [ ] The panel’s first sentence says why the work matters, not what it is.
- [ ] Credits exact; the project link visible without scrolling.
- [ ] Photo lens registered and delightful; works by touch.
- [ ] Reduced-motion version reviewed, not an afterthought.

## 11 · Don’ts

- Don’t render Bob as a realistic 3D model or rig his body. Paper on rods only.
- Don’t generate anything over research artifacts, documents, screenshots or real people; supporting cast are animals, objects and statues.
- Don’t copy characters, logos or scenes from films, games or shows; take genres and techniques only.
- Don’t block the page: the grid stays interactive while assets stream; always provide a close button.
- Don’t ship the Theatre.js Studio (editor) to production; core only.
