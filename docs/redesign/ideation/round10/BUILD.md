# Round 10 · Build specification · “The Turn”, everywhere

**For GPT (implementation), from Opus, approved in concept by Bob on 3 December 2026.** Bob: *“I love the concept… I want it in every scenario, every part of the website interaction, as a way to further the aims of the website and to build audience awareness.”*

This is the complete specification. The *why* and the critique are in [README.md](README.md); the pictures are in [board.webp](board.webp). Build on the **live drawer-theatre site** (`v2/`, what bobshen.dev serves), not on the experiment branch. Keep its strengths:
- the paper building and the falling assembly;
- the room music;
- the honest panel copy and exact credits;
- the roof film;
- the articulated props.

Work on `proto/the-turn` (branched from `redesign/v2`), and open a draft PR. Production deploys only on Bob’s go.

> **Bob’s answers (3 Dec), which override any `TODO(Bob)` below:**
> 1. **Quotes approved:** quote Carry’s note and Jamie’s feedback verbatim; set `quote.approved: true`.
> 2. **Heat & Health:** GPT, dig. Read Bob’s Laidlaw research diary (Weeks 2–5, linked from the [report page](https://laidlawscholars.network/documents/heat-cold-and-first-hospitalisation-after-cardiovascular-diagnosis-in-hong-kong)) and write the Noticed / Changed lines from his own words. Show Bob the draft before it ships.
> 3. **Roles:** Bob is **the builder** of Six Flights, Asterwind, Pocket Rain and Glutamate Atlas. Add “Built by Bob” to each credit, keeping the collaborator credits.
> 4. **Eating Simulator is still being built and is secret.** No link, no name in public copy. See [MORE.md §Kitchen](MORE.md#kitchen--something-is-cooking).
> 5. **The subtitle is approved:** “I turn research and ideas into things people can explore.”
> 6. Bob’s mentor loved the vision board. **Bob wants this level of creativity on every part of the experience: also implement [MORE.md](MORE.md).**

---

## 0 · The baseline in one paragraph

Every surface of the site must do at least one of four jobs, and the best do two:

1. **Say what Bob does.**
2. **Show a decision:** what he noticed, what changed, whose call it was.
3. **Prove he respects evidence.**
4. **Make it easy to reach him, and say what to bring.**

Anything that does none of the four gets cut or demoted (that includes decorative hotspots and required scrubbing). The *visual* baseline is the paper world: if it isn’t paper, crayon or Bob’s real photograph, it doesn’t belong on screen. Each element below is tagged with the jobs it does: **[1] [2] [3] [4]**.

---

## 1 · Global systems (build these first; every room uses them)

### 1.1 Room types

| Type | Rooms | What a visit delivers |
| --- | --- | --- |
| **Lit** (featured; full three-act Turn; on the red thread) | Log cabin · Carryistic; Train · Crossing Lives; Library · Heat & Health | Act 1 first draft → Act 2 evidence → Act 3 change the visitor triggers and then uses. Lamp on in the building. **[1][2][3]** |
| **Decision** (compact Turn: one evidence beat) | Darkroom · Six Flights; Reading room · Glutamate Atlas; Meditation · the original room (the case study of Bob’s Room itself) | The play has one moment where the decision appears; the panel carries a What-changed card. **[2]** |
| **Personality** (play plus observation) | Gallery · Answer the museum; Kitchen · The museum fridge; Balcony · Travel; Gym · Asterwind; Finish line · Pocket Rain | The play is the joke; the panel says what the moment shows about how Bob sees things, in one line, and opens the work. **[1]** |
| **Utility** (always one tap) | Roof · About; Stage · CV | Who he is, how to reach him, his record. **[1][4]** |

Room count stays twelve plus the roof. Types are data (`type` in §1.3), so Bob can promote a room later.

### 1.2 Copy system (every room panel, same order)

1. **Kicker:** room name, small caps (*THE LOG CABIN*).
2. **Title:** the work (*Carryistic*).
3. **Why it matters:** one sentence, in Bob’s voice, that names the problem before the product. *Not* “I built X”, but “Carry asked for a way to choose…”.
4. **What changed** (lit and decision rooms only), three labelled lines:
   - **Noticed:** the evidence, concrete and countable where possible;
   - **Changed:** the decision, in five to eight words;
   - **Whose call:** whose request or research it was, and what Bob did.
5. **Credit:** exact roles (existing `credit` strings, corrected per §6).
6. **Actions:** one primary (the work, opened at the right place) and at most one secondary (evidence: poster, paper, earlier version).
7. **Evidence strip** (laptop right column, phone after the actions): the photo lens card (§2.6) and, where it exists, a before/after pair from the real archive.

**Voice rules:**
- First person.
- Short sentences; one idea per sentence.
- Name collaborators by name.
- No adjectives about Bob himself (“passionate”, “innovative”).
- Numbers beat claims.
- Every factual line must come from §5’s sources or Bob. Mark anything unconfirmed `TODO(Bob)` and don’t ship it.

### 1.3 Data: extend `v2/work/destinations.js` (one source of truth)

Add per room (keep the existing keys and addresses):

```js
'Log cabin': {
  // existing: title, bridge, action, credit, href
  type: 'lit',                       // lit | decision | personality | utility
  why: 'Carry asked for a way to choose. I replaced a 74-screen scroll with fifteen rays, one per work, so you can start anywhere.',
  turn: {
    noticed: '74 flicks to reach one work on a phone',
    changed: 'Choose first, then watch',
    call: 'Carry’s request · my design and build',
    before: 'board/…/carry-scroll.webp',   // real archive image, optional
    after:  'board/…/carry-rays.webp',
    quote:  { text: 'there’s so many steps to go through. and i cannot choose what i wanna go through', by: 'Carry', approved: false }
  },
  secondary: { label: 'See the alternatives we considered', href: 'https://github.com/bobshenruililin/Carryistic/blob/main/direction/next-paths.md' },
  photo: '76',                       // photo-lens source (round3/frames or originals)
  thread: 'first-view',              // red-thread membership
  tour: 1,                           // order in the 90-second tour (lit rooms only)
  bring: 'creative project',         // which contact object this room most relates to
},
```

- `quote.approved:false` hides the quote and shows a paraphrase until Bob confirms consent.
- `v2/theatre/plays.mjs` gains an `acts` array per play (§1.5); the `lines` captions stay as accessible narration.

### 1.4 The paper material kit (3D, applies to every set)

**Goal:** the drawer interior must look like a handmade miniature of the crayon room, not a photoreal diorama. Reference: `board/proposed-paper-cabin.webp`.

1. **Replace stock textures** in `v2/theatre/art/` (walnut, travertine, terrazzo, plywood, plaster, velour, linen, cork, glaze, asphalt) with **paper versions** of the same material:
   - kraft card with crayon wood grain;
   - grey card with crayon stone joints;
   - confetti paper for terrazzo;
   - red crepe paper for velour; and so on.
   - Generate each as a **seamless 1024² tile** with native image generation using this prompt: *“Seamless tileable texture, flat top-down, of [material] drawn in wax crayon on matte card stock, visible paper fibres, soft uneven crayon strokes, muted [palette], no lighting, no shadows, no text.”* Check tiling at 3×3 before committing.
2. **Material settings:** `MeshStandardMaterial` with `roughness 0.92`, `metalness 0`, no normal maps (paper is flat; the crayon carries the texture).
3. **White card core on cut edges:** in `Kit.surface()`, use `onBeforeCompile` to mix toward `#f4eee2` where the face UV is within `edge = 0.012` of any border. One shader chunk covers every box in every set. Skip it for floors that tile.
4. **Characters:** every paper cut-out (Bob, the goat, the duck, the statue, the pigeon…):
   - is **2 mm card**: an extruded plane with white sides;
   - stands on a **folded card stand** (a small triangular prism behind the feet);
   - gets alpha-tested shadows.
   - Bob’s height on stage is **35–45% of the set’s visible height**.
5. **Light rig** (one shared function):
   - warm key `SpotLight` `#ffd9ad`, intensity tuned per room, from top left at 35°;
   - `HemisphereLight` fill (`#e9e2ff` / `#3a2a1c`, 0.35);
   - room practicals (fire, lamp, safelight) as small `PointLight`s.
   - `PCFSoftShadowMap`; shadow map 1024 on laptops, 512 on phones; key light only casts.
6. **Miniature post** (custom passes, no new dependencies):
   - **tilt-shift:** a two-pass separable blur whose radius grows with screen-space distance from a horizontal focus band at Bob’s chest height; band height 28% of the stage; max radius 6 px on laptops, off on phones;
   - **film grain:** 3% luminance noise;
   - a slight **vignette**.
   - Keep a quality flag: `high` (laptop), `low` (phone, or when `navigator.deviceMemory <= 4`).
7. **Fire, light and rays** are layered tissue: emissive planes with soft alpha edges, flickering by noise. No particles of real-looking fire.

### 1.5 The Turn engine (shared act clock)

Each play declares acts with timings and triggers:

```js
acts: [
  { id:'draft',    from:0,   to:6,   auto:true,  caption:'Carry’s first portfolio was one long scroll.' },
  { id:'evidence', from:6,   to:10,  auto:true,  prop:'note',  waitForTap:true, caption:'A note under the door.' },
  { id:'turn',     from:10,  to:16,  auto:false, prop:'scroll', trigger:'tap', caption:'The log was the scroll.' },
  { id:'use',      from:16,  hold:true, prop:'rays' }
]
```

- **Autoplay** runs Act 1 and brings in the evidence prop. The evidence prop **pulses** (a scale of 1.00 → 1.04, every 1.6 s) and waits for a tap. After 6 s without a tap it opens by itself, so nobody is stuck.
- **Act 3** starts on the visitor’s tap (or the panel button “Make the change”), and on keyboard **Enter**.
- **The use state** holds forever; its props are the links.
- Personality rooms use one act, `play`, plus `use`. Decision rooms use `draft` plus a combined `evidence/turn`.
- **Captions** (the existing `lines` overlay) narrate every act for silent and screen-reader visitors.
- **Rule:** a prop with a marker must **reveal**, **change** or **open** something; otherwise remove the marker.

### 1.6 Stage framing (laptop and phone)

| Viewport | Stage | Panel | Evidence |
| --- | --- | --- | --- |
| ≥ 1200 px wide, landscape | centred, **height 66% of viewport**; camera close (≈ 35 mm equivalent; FOV ≈ 32°) | **left**, 28% width, type ≥ 15 px body / 40 px title | **right**, 24% width: photo-lens card and before/after |
| 768–1199 px | stage top 58% | below the stage, two columns | inside the panel |
| < 768 px (portrait phone) | **top 60%**, camera framed tight on the act’s key prop (per-act `focus` target in the play data); Bob ≥ 140 px tall on a 390 px screen | below, reading order: title → why → actions → what changed → credit | after the actions; evidence opens as a **bottom sheet** |

- The camera **dollies to the act’s `focus`** between acts (600 ms ease-in-out). On phones this is what makes small sets readable.
- The building behind the open room dims to 30% and blurs 6 px. The drawer’s brass handle stays visible on the set as the close affordance.

### 1.7 Music: one score

- The building waltz and the thirteen room cues (`v2/music/rooms/*.mp3`, MIDI in `round9/scores/`) become **one key and one tempo**. Read the tempo from `round8/room-waltz.mid` and conform every room arrangement to it in the MIDI sources; re-render the cues.
- **Beat clock:** a Web Audio scheduler that knows the bar position.
  - The **drawer pull starts on the next downbeat** (wait at most one beat, and never more than 400 ms, or skip quantising).
  - The **Act 3 turn lands on a bar line.**
- **Layering:** when a room opens, the building bed continues at −12 dB and the room’s cue enters on top. Closing fades the room cue over one bar.
- **Per-room sound cues** are specified in §3. Every cue has a visual twin (no information is carried by sound only).
- **Default muted.** A clear speaker chip; the first deliberate tap on any room or button unmutes if the visitor hasn’t chosen mute. The chosen state persists in `localStorage`, with try/catch.

### 1.8 Motion tokens

| Token | Value |
| --- | --- |
| `--t-hover` | 120 ms, `cubic-bezier(.2,.8,.2,1)` |
| `--t-pull` | 900 ms, overshoot 2% |
| `--t-dolly` | 600 ms, ease-in-out |
| `--t-turn` | 1.2–2.0 s (choreographed) |
| `--t-back` | 600 ms (1.5× the pull) |
| `--t-sheet` | 380 ms |

With reduced motion, every transition becomes a 150 ms cross-fade; plays show the `use` state with captions and a **Play the scene** button.

### 1.9 Accessibility and fallbacks
- The room view is a `<dialog>` (it already is). Focus goes to the title; Esc closes; focus returns to the room button.
- The canvas is `aria-hidden`. Every stage prop marker has a **button twin** in the panel (“Open the note”, “Throw the log”, “Pick a ray: Dusk til Dawn”).
- **No WebGL:** show the room painting full size with the panel (the existing 2D path).
- Contrast ≥ 4.5:1 for panel text. Tap targets ≥ 44 px.

### 1.10 Measuring (so the hypothesis gets tested)
- **Vercel Web Analytics custom events** (check the current plain-script API in Vercel’s docs; no PII in event data):
  - `room_open {room}`
  - `act_evidence_open {room}`
  - `act_turn {room}`
  - `work_open {room}`
  - `tour_start`
  - `thread_revealed`
  - `contact_open {from}`
  - `bring {object}`
- The **five-person, one-visit test** (README §2) runs on the live site before M1 and on the preview after M2. Record the answers in `round10/test-results.md`.

---

## 2 · Site-wide surfaces

### 2.1 First paint and landing **[1]**

| t | Laptop | Phone |
| --- | --- | --- |
| 0 ms | Paper background, “Bob’s Room” title already painted (no flash of empty). The speaker chip shows muted | same |
| 0–4 s | Blocks fall bottom floor first, on the waltz beats (existing); if audio is blocked, the visual timing still follows the beat clock | same |
| last 3 beats | **Lamps switch on** in the three lit rooms, one per beat (lamp click; a warm glow fades in over 300 ms; a brass nameplate slides up from the bottom edge of the tile) | same |
| +200 ms | **Subtitle writes itself** in crayon (stroke-dash animation of an SVG path or a per-letter reveal) under the title: *“I turn research and ideas into things people can explore.”* (approved) | under the title, wraps to two lines |
| +400 ms | A small row appears under the subtitle: **Hi, I’m Bob** (opens the roof film) · **3 rooms · 90 s** (tour) · **Say hello** | same row, wrapping as needed |
| rest | The roof Bob’s head turns slightly toward the cursor (±8°); on phones toward device tilt, after permission, else idle sway | — |

**Returning visitors** (session flag) skip the fall and land in the rest state with the lamps on.

### 2.2 The building at rest **[1]**
- **Lit rooms:** a warm interior glow (an inner radial gradient at 18% opacity over the painting), a brass nameplate with the work’s short name, and a 1 px gold inner border. Everything else stays daylight paper.
- **Hover/focus** (any room): the drawer nudges out 8 px with a paper scrape (`--t-hover`) and the label appears. On lit rooms, the lamp also brightens.
- **The red thread** (§2.8) appears only after it has been earned.
- **Phone:** the same 3-column building; the lamps are the only hierarchy; no hover step (tap opens).

### 2.3 The drawer pull (every room) **[visual baseline]**
**Phase A (ship in M1):**
- The tile lifts from its slot toward the camera, using the same crop on the 3D drawer front at t=0, then travels to the stage pose (`--t-pull`).
- On arrival, the front panel folds down like a drawer front opening, and the set’s walls unfold up from flat (staggered 80 ms).

**Phase B (M4, camera projection):**
- At t=0 the set renders **exactly the room painting** from the tile’s viewpoint; the camera then dollies 12° and depth appears. No unfold needed.
- Pipeline per room:
  1. **fSpy**: match the painting’s camera.
  2. **Blender**: block out the floor, walls and key props as low-poly shapes.
  3. **Project** the painting from the matched camera.
  4. **Inpaint clean plates** behind props (native image edit).
  5. **Bake** to UVs.
  6. **Export GLB** (meshopt, KTX2 textures; ≤ 1.5 MB per room).
- Keep the Phase A sets as the fallback.

### 2.4 Room view layout **[1–4]**
See §1.6 for sizes. Order on the laptop: panel left, stage centre, evidence right. The close control is the **brass handle on the drawer** (click to push the drawer back) plus the existing ← Building button. Bottom of the panel: **Next lit room →** (on lit rooms) or **Back to the building** (others).

### 2.5 Act captions **[2]**
The existing caption line sits under the stage in the room’s accent colour. Captions are the narrated story; write them as one short past- or present-tense sentence per act (copy in §3).

### 2.6 The photo lens **[3]**
- **Trigger:** tap Bob on stage, or the evidence card.
- **The card** flips in on the right (laptop) or as a full-width sheet (phone) with the **paper print** of the moment: the room composite in the photo’s pose.
- **Lens:** a circular lens (22% of card width, 24 px soft edge) shows the **real photograph** registered beneath, using a CSS `mask-image` radial gradient driven by pointer or touch. Double-tap toggles fully real or fully paper. Keyboard: **Show original** toggles; arrow keys move the lens.
- **Caption:** handwritten `№ 76 · log at sunset`, plus place and year when Bob supplies them.
- Only photos marked “okay to show”; originals stay out of the repo (web copies at 2400 px, EXIF stripped).

### 2.7 Next room and the tour **[1][2][4]**
- **Next lit room →** closes the drawer (`--t-back`) and pulls the next lit room’s drawer in one motion. Order: Carryistic → Crossing Lives → Heat & Health → the contact card.
- **3 rooms · 90 s** (landing row): runs the same path automatically:
  - each lit room plays Acts 1–3 with the evidence auto-opened (about 25 s each);
  - a slim progress bar at the top;
  - Space pauses, → skips, Esc exits;
  - ends on **the contact card** (§2.10).

### 2.8 The red thread **[2]**
- **Trigger:** the visitor has opened the `turn` act in **two of the three** `thread:'first-view'` rooms (counted in `sessionStorage`).
- **On the next return to the building:**
  - a red crayon thread draws itself (SVG stroke-dash animation, 1.4 s) from the first visited room’s window through the second to the third (unvisited) room’s window, along a gentle curve;
  - the unvisited lamp pulses twice.
- **Hover or focus the thread:** a paper tag shows *“In each of these, the first view hid something. The scroll hid the choice. The policy hid the daily life. The heat hid the cold.”*
- **Tapping the tag** opens the third room.
- **Phone:** the thread draws the same way; the tag appears on the next tap anywhere on the building.
- **One thread only in this round.** A second (“What changed my mind?”: Six Flights, Glutamate Atlas, the original room) waits until the first tests well.

### 2.9 The roof and About **[1][4]**
- Keep the roof film and the thermal-colour finale.
- **Hi, I’m Bob** (landing row) opens it directly.
- Finale card copy: *“Hi, I’m Bob. I study global health at HKU, and I turn research and ideas into things people can explore: interactive sites, games and tools.”* Then **What would you bring me?** (§2.10) and **CV**.
- The About page (`v2/work/about.html`) gains **How I work**, three lines each linking to a lit room (drafts; Bob approves the wording):
  - *“I start with what the first view hides.”* (Heat & Health)
  - *“I let the field lead the policy.”* (Crossing Lives)
  - *“I build the way in, not just the work.”* (Carryistic)

### 2.10 Contact: “What would you bring me?” **[4]**
- Replace the plain contact sheet with a paper card holding **three paper objects**:
  - a **data notebook** (dataset);
  - a **field folder** (field archive or report);
  - a **sketchbook** (creative project).
- Hover lifts an object; choosing one opens email with the subject prefilled: *“I have a dataset / a field archive / a creative project, from bobshen.dev”* and a one-line body prompt (*“What it is, who it’s for, what you hope people do with it:”*).
- WhatsApp, Instagram and the CV remain as plain links underneath.
- Fire the analytics event `bring {object}`.
- **Say hello** (fixed button) opens this card from anywhere.

### 2.11 The CV (Stage) **[1][4]**
- The play “The Interview” stays: a goat, a duck and a statue interview Bob.
- **Upgrade:** the three judges ask three questions whose answers are **real CV lines**, shown as speech bubbles:
  1. *“Where do you study?”* → Global Health and Development, HKU.
  2. *“What did you research?”* → Heat, cold and first hospitalisation in Hong Kong (Laidlaw).
  3. *“Anything else?”* → *Temple of Cement*, recognised at the 2026 City Literary Awards.
  - Use only lines from the published CV PDF; add others after Bob confirms them.
- The statue raises a **10** card; the goat eats the CV, which drops out of its mouth as the **Download CV (PDF)** button.
- **Panel:** a one-screen HTML summary (education, research, selected work, awards) with **Download CV (PDF)** as primary and **Say hello** as secondary.

### 2.12 Exit, return and deep links
- Every room has a URL (`?room=cabin`, existing). Act state isn’t in the URL; reopening a room replays from Act 1, but a `?room=cabin&act=use` link skips to the use state (for sharing).
- Browser Back closes the room.
- Outgoing links show a paper “departing…” stamp for up to 400 ms if the destination is slow (the round-9 traces show 0.3–0.5 s first bytes).

### 2.13 No-JS, errors, the original room
- `<noscript>`: title, subtitle, the room list as plain links with one-line `why` each, the contact links and the CV.
- On WebGL or asset failure: fall back to the 2D room view with the panel; never a blank stage.
- `original.html` (V1) stays reachable from the Meditation room and the footer.

---

## 3 · Room by room

Format: **type** · animation language (round 4) · acts or beats (laptop staging; the phone uses the same acts with `focus` framing) · panel copy draft · evidence · sound · assets. `TODO(Bob)` marks facts to confirm before shipping.

### 3.1 Log cabin · Carryistic: **lit, Turn** (M0 prototype)
- **Language:** 1970s psychedelic music video, but restrained until Act 3.
- **Act 1 · draft (0–6 s, auto):**
  - Bob unrolls an endless paper strip of thumbnails across the floor and up the walls;
  - a crayon tally on the wall ticks *12… 41… 74* on the beats;
  - Bob ends buried to the waist;
  - focus: Bob and the strip.
  - Caption: *“Carry’s first portfolio was one long scroll.”*
- **Act 2 · evidence (6–10 s):**
  - a folded note slides under the cabin door and pulses;
  - tap: it unfolds over the stage, with Carry’s words if `approved`, otherwise the paraphrase *“Carry wanted to choose a work without scrolling through all of them.”*;
  - focus: the door.
  - Caption: *“A note under the door.”*
- **Act 3 · turn (tap “Throw the log”):**
  - Bob rolls the strip into a log, lifts it (his real pose from photo 76) and throws it into the hearth;
  - the tissue fire flares, and on the bar line it blooms into **fifteen paper rays**, one per work, in Carry’s colours.
  - Caption: *“The log was the scroll.”*
- **Use:**
  - each ray is a link to **that** work on Carryistic. Add `#work-<slug>` anchors in the Carryistic repo if missing; Bob owns it;
  - hover a ray: it lifts and names the work;
  - the rays also appear as chips in the panel.
- **Panel:**
  - Why: *“Carry asked for a way to choose. I replaced a 74-screen scroll with fifteen rays, one per work, so you can start anywhere.”*
  - What changed: Noticed: 74 flicks to reach one work on a phone · Changed: choose first, then watch · Whose call: Carry’s request; my design and build.
  - Credit: *Design, build and interactive rays by Bob · Art and photography by Carry.*
  - Primary: **Pick a ray** (focuses the rays) / **Open Carryistic ↗**. Secondary: **See the alternatives we considered ↗** (`next-paths.md`).
- **Evidence:** before/after pair (a screenshot of the old 74-screen scroll, if archived, else the `path-D` mock-up from `next-paths.md`; and the live rays); photo lens on 76.
- **Sound:**
  - Act 1: paper rustle plus tally ticks;
  - Act 2: unfold; the music drops to guitar;
  - Act 3: whoosh, then the full band on the bar line;
  - each ray hover: one note, ascending the scale.
- **Assets:**
  - thumbnail strip (native image generation in paper style; it must *not* reproduce Carry’s artworks; use abstract colour blocks sampled from her palette);
  - the note (paper prop);
  - fifteen ray strips (code);
  - optional MAGI-2 alpha clip of Bob rolling the log.

### 3.2 Train · Crossing Lives: **lit, Turn**
- **Language:** hand-painted dusk anime.
- **Act 1:**
  - the carriage wall carries a pristine paper poster for a cross-border **healthcare programme**;
  - Bob eats his apple (existing);
  - the route display shows the line toward Sheung Shui.
  - Caption: *“The first draft started with a healthcare programme.”*
- **Act 2:**
  - at the station, a **parcel** is pushed through the doors onto the seat;
  - tap: Jamie’s field note opens (paraphrase until Jamie approves a quote): *“Start with what people actually carry across: parcels, paperwork, tuition.”* `TODO(Jamie/Bob)`: exact wording and permission.
  - Caption: *“Jamie’s note: start with daily life.”*
- **Act 3 (tap “Turn the poster”):**
  - Bob turns the poster around; its back is a collage of **the real field photographs** (licence sign, delivery, tuition) as small prints;
  - the doors open onto the services chapter.
  - Caption: *“Field first. Policy second, with its limits stated.”*
- **Use:** the doors link to `…/jamie-crossing-lives-site/#services` **at the chapter’s beginning**.
- **Panel:**
  - Why: *“A border crossing can be as ordinary as going for lunch. Jamie’s fieldwork showed that, so the visualisation had to start there.”*
  - What changed: Noticed: the chapter opened with policy, before any lived example · Changed: field observations first; every claim says what it does and doesn’t establish · Whose call: Jamie Ko’s research and feedback; my design and build.
  - Credit: *Research by Jamie Ko, AsiaGlobal Fellows · Interactive visualisation by Bob.*
  - Primary: **Follow a border crossing ↗**. Secondary: **See the 6 November version ↗** (the archive URL).
- **Evidence:** before/after screenshots of the services chapter (Nov 6 archive vs now); the caveat line *“Advertising, not completed applications.”* typeset as a pull quote (proof of respect for evidence); photo lens on 63.
- **Sound:** accordion over the guitar’s train rhythm (existing cue); door chime; on the poster turn, a single page flip on the bar line.

### 3.3 Library · Heat & Health: **lit, Turn**
- **Language:** educational cartoon timelapse.
- **Act 1:**
  - a heatwave: the paper sun arcs fast across the window and the room turns hot orange;
  - the thermometer (with a face) sweats and climbs;
  - Bob fans himself.
  - Caption: *“The first question was about heat.”*
- **Act 2:**
  - **snow begins to fall inside the hot library**;
  - the thermometer’s face goes from panic to confusion;
  - a diary on the desk glows; tap: it opens to *“Week 2: My Research Question Changed Its Mind.”* (Bob’s real Laidlaw post title).
  - Caption: *“Then the data asked about cold.”*
- **Act 3 (tap “Turn the page”):**
  - the diary page becomes a **calendar strip of 132 paper months** (2013–2023) laid across the floor; hot months glow orange, cold months blue;
  - Bob walks along it;
  - **no values, no fake data**: just the shape of the study period.
  - Caption: *“Eleven years, month by month, both ways.”*
- **Use:** the real **poster photograph** (52) and the poster image (from the project) appear in the evidence column.
- **Panel:**
  - Why: *“What counts as a hot month? I compared eleven years of Hong Kong weather with monthly counts of first hospital stays after a cardiovascular diagnosis, in both heat and cold.”*
  - What changed: Noticed: `TODO(Bob)`, what made the question change in week 2 · Changed: `TODO(Bob)` · Whose call: my study, supervised by Professor David Bishai, HKU.
  - Credit: existing.
  - Primary: **Read the research paper ↗** (`TODO(Bob)`: the paper URL he intends to share). Secondary: **The study design ↗** (Laidlaw report).
- **Integrity:** the stage never shows numbers, charts or results; scientific content only in the real poster image and real HTML. The weather toggle experiment is not used here.
- **Sound:** cicadas, then a hush and a single celesta note when the snow begins; page turn on the bar line.

### 3.4 Darkroom · Six Flights: **decision**
- **Language:** silent film (black and white, grain, iris).
- **Draft:** the safelight flickers; Bob lifts a blank print from the tray. Caption: *“A blank print.”*
- **Evidence and turn (tap the tray, or “Develop the print”):**
  - the print develops (CSS filter from blank to image) into the page of **Yan’s notebook** that held the decision;
  - an iris closes.
  - Caption: `TODO(Bob)`: one line on the chair-carrying decision (see the round 7 Darkroom note).
- **Use:** the notebook opens Six Flights.
- **Panel:**
  - Why: `TODO(Bob)`: one sentence on what the visitor decides in Yan’s notebook.
  - Credit: existing (*CCGL group project co-created with Bob · Workbook by Amanda, refined by Hannah*). `TODO(Bob)`: Bob’s specific part.
- **Sound:** projector rattle; the existing darkroom cue.

### 3.5 Reading room · Glutamate Atlas: **decision**
- **Language:** storybook watercolour.
- **Draft:** the goat noses the lamp; the lamp flares (existing).
- **Turn (tap the lamp, or “Start the clock”):**
  - the lamp splits into **two lamps under one paper clock**;
  - as the clock ticks, both glow and fade on the same beat but at different rates: the visual idea of a shared clock comparing two conditions;
  - no scientific claims on stage.
  - Caption: *“Two drawings, one clock.”*
- **Use:** opens `glutamate-atlas.vercel.app/#compare`.
- **Panel:**
  - Why (existing bridge, tightened): *“Our biochemistry poster asked what ends a signal. We gave two drawings a shared clock so you can compare the same pulse under different conditions.”*
  - What changed: Noticed: `TODO(Bob)` · Changed: one shared clock for both drawings · Whose call: the poster team (Boya Zhuang, Chen Yan Yiu, Lai Wei, Shen Ruililin). `TODO(Bob)`: whose idea the shared clock was, and his part.
  - Primary: **Open the full comparison ↗**. Secondary: **Open the full poster ↗**.
- **Evidence:** replace the two near-identical preview images with **one sharp screenshot of the full poster** (Bob’s request).
- **Sound:** existing clarinet to electric-piano cue; one tick per clock beat.

### 3.6 Meditation · the original Bob’s Room: **decision** (the flagship case study)
- **Language:** transformation power-up (approved exemplar).
- **Draft:** Bob meditates; golden rays sweep in from both sides; the shoji opens on the pixel room; Duoji runs out (existing).
- **Evidence (tap Duoji):** a paper sticky note with Bob’s feedback as recorded in the redesign notes: *“It is too heavy on looking generated. It has to sell him.”* (`claude/friendly-goldberg-hz1llh: direction/where-next.md`; a paraphrase recorded by Claude, so Bob should reword or approve it).
- **Turn:** the pixel room folds up like a cardboard box and becomes **one tile of the paper building**, sliding into this very building’s grid.
  - Caption: *“The first room became a building.”*
- **Use:** **Walk into the original room** (`original.html`); secondary **How this site was made** → `docs/redesign/ideation/README.md` or a new short case page.
- **Panel:**
  - Why: *“My first portfolio was a pixel room you explore by walking around. The work was hidden behind objects and twelve checkpoints. This building is my answer: every room is a way in.”*
  - What changed: Noticed: the work sat behind objects and twelve checkpoints, and the art looked generated · Changed: real photos, my paper character, every work one tap away · Whose call: mine. `TODO(Bob)`: name any mentor or feedback he wants credited.
- **Sound:** koto and flute (existing); a chiptune fragment when the pixel room appears.

### 3.7 Gallery · Answer the museum: **personality**
- **Language:** stop-motion.
- **Play:**
  - Bob poses; the statue copies him back (existing);
  - **new interaction:** three paper pose cards in the panel (*palms up*, *the offering*, *the discus*). Choose one: Bob strikes it, the statue mirrors after a beat, and the matching real photo flies in as a print.
- **Panel:**
  - one line on what this says about how Bob sees: *“I look for the pose that makes a sculpture seem to answer back.”*
  - Primary: **See the six photographs**.
- **Sound:** existing; a footstep echo; a soft “ahem” from the statue.

### 3.8 Kitchen · The museum fridge: **personality**
- **Language:** Saturday-morning cartoon (approved exemplar).
- **Play:** three knocks, a crack of light, the duck jumps to Bob’s palm (existing).
- **Use:** the photo lens on 26 (the real museum fridge with a duck on the top shelf).
- **Panel:**
  - *“I opened a fridge in a museum and found a duck on the top shelf. Naturally, I posed like I was about to serve dinner.”* (existing)
  - Secondary: **Eating Simulator** opens the contact card prefilled “Eating Simulator”, until `TODO(Bob)`: the public game URL.

### 3.9 Balcony · Travel: **personality**
- **Language:** pastoral wind.
- **Play:** a gust lifts the map from Bob’s face; he catches it (existing).
- **Use:** the map unfolds into **Travel notes**: each pin is one real photo plus **one observation in Bob’s words** (what he noticed, not where he went). Existing `travel-notes.mjs`; extend with an `observation` field per pin. `TODO(Bob)`: observations.
- **Panel:** *“I keep notes on what places make easy and what they make hard.”* `TODO(Bob)`: approve or rewrite.
- **Sound:** wind, paper flutter.

### 3.10 Gym · Asterwind: **personality with a point**
- **Language:** kung-fu training montage.
- **Play:**
  - Bob strains alone against the giant chains; the chains slip;
  - **interaction:** tap **“Call for help”** and characters from other rooms run in on their card stands (the goat, the duck, the marble statue, the paper crane) and grab the chain;
  - together they hold it; the chains turn into curtain ropes and lift the paper-theatre curtain.
  - Caption: *“It holds when you stop doing it alone.”*
  - The game is about leadership and needing other people, so the play enacts it.
- **Panel:**
  - existing bridge;
  - Credit: *Asterwind · a group project on leadership* plus `TODO(Bob)`: his role.
- **Sound:** smash hits on beats; a choir “hey” when the helpers arrive.

### 3.11 Finish line · Pocket Rain: **personality**
- **Language:** anime sports climax (approved exemplar; Bob’s idea).
- **Play:**
  - Bob runs; the finish line shifts down the screen as the track scrolls;
  - the tape breaks into confetti, the confetti becomes rain, and one drop lands in his hands as **Pip** (the crochet raindrop).
  - **No required scrubbing:** it plays by itself; dragging only speeds it up.
- **Panel:**
  - existing bridge;
  - Credit: *Crochet by DGS GX Club · Drinking-water project by GX Foundation* plus **`TODO(Bob)`: Bob’s role is missing from the current credit**.
- **Sound:** existing; a crowd swell; a water drip as Pip lands.

### 3.12 Roof · About: **utility** (see §2.9)

### 3.13 Stage · CV: **utility** (see §2.11)

---

## 4 · Assets and generation budget

| Asset | Rooms | How |
| --- | --- | --- |
| Paper texture set (10 tiles) | all | native image generation (prompt in §1.4) |
| Paper props (note, parcel, poster front/back, diary, clocks, pose cards, contact objects) | all | native image generation in the cut-paper style, plain background, then background removal |
| Supporting-cast cut-outs (reuse existing) | gym helpers | existing art: `panel-goat`, `panel-duck`, `panel-statue`, `paper-crane` |
| Character performances that code can’t fake | cabin (roll the log), gym (helpers run in) | **Higgsfield MAGI-2** on a plain background → `video_background_remover` → stacked-alpha MP4; 4–5 s; two takes; Bob picks |
| Camera-projection sets (Phase B) | lit rooms first | fSpy → Blender → GLB (§2.3) |
| Before/after screenshots | lit and decision rooms | Playwright captures of the real archives at 2× |
| Music re-arrangements | all | conform the MIDI in `round9/scores/` to one key and tempo, re-render |

Credits: native image generation for stills; Higgsfield only for motion and audio that earns its place (Bob’s rule).

---

## 5 · Sources for every factual line

- Carry’s quote and the “74 flicks”: `bobshenruililin/Carryistic/direction/next-paths.md`.
- Crossing Lives before/after:
  - the [6 Nov archive](https://bobshenruililin.github.io/jamie-crossing-lives-site/review/connected-20261106/);
  - the [current services chapter](https://bobshenruililin.github.io/jamie-crossing-lives-site/#services), including the caveat lines quoted above.
- Heat & Health: the [Laidlaw report and research diary](https://laidlawscholars.network/documents/heat-cold-and-first-hospitalisation-after-cardiovascular-diagnosis-in-hong-kong) (titles of weeks 2–5; study period 2013–2023; heat and cold; monthly).
- Glutamate Atlas: the existing destination copy and [the poster](https://glutamate-atlas.vercel.app/).
- Original room: `direction/where-next.md` on `claude/friendly-goldberg-hz1llh`.
- CV lines: `assets/Shen-Ruililin-CV.pdf`, and the existing Stage copy (*Temple of Cement*, 2026 City Literary Awards).

---

## 6 · File map

| Area | Files |
| --- | --- |
| Room data, copy, credits, turn fields | `v2/work/destinations.js` |
| Acts, captions, props per play | `v2/theatre/plays.mjs`, `rooms-inside.mjs`, `rooms-outside.mjs`, `rooms-places.mjs` |
| Paper material kit, edges, stands, light rig | `v2/theatre/kit.mjs`, `scenery.mjs`, `cutout-motion.mjs` |
| Post (tilt-shift, grain, vignette), quality tiers | `v2/theatre/world.mjs` (render loop) |
| Drawer pull, framing, dolly to focus | `v2/theatre/drawer-shell.mjs`, `v2/theatre/view.js`, `view.css` |
| Photo lens | `v2/theatre/magnifier.mjs`, `reveals.mjs`, `v2/reveal.css` |
| Landing, lamps, subtitle, landing row, thread | `v2/index.html`, `v2/arrival.js`, `v2/room-hovers.js` (new: `v2/thread.js`, `v2/tour.js`) |
| Music clock, layering, mute default | `v2/scene-music.js`, `v2/music/` |
| Contact card | `v2/index.html` (contact sheet), new `v2/work/bring.js` |
| CV panel | `v2/index.html` (Stage) or new `v2/work/cv.html` |
| Analytics | `v2/index.html` (script), calls from `view.js`, `tour.js`, `thread.js`, `bring.js` |
| Tests | `tests/` (data validation: every lit room has `why`, `turn`, `credit`, `href`; every `TODO(Bob)` blocks the production build) |

---

## 7 · Milestones

| # | Scope | Done when |
| --- | --- | --- |
| **M0** | **Prototype:** Carryistic Turn (§3.1) with the paper kit on that one set; landing subtitle, mute default and the Hi-I’m-Bob button | Bob plays it on his phone and laptop; the five-person test runs on the live site (baseline) and on the prototype |
| **M1** | Global systems: paper kit on all sets, light rig, post, framing and dolly, data fields, act engine, lamps, nameplates, landing row | Every room opens in paper; laptop stage ≥ 62% height; phone Bob ≥ 140 px |
| **M2** | Lit rooms: Train and Library Turns; red thread; tour; contact card | Thread appears after 2 of 3; tour runs end-to-end; contact events fire |
| **M3** | Decision and personality rooms (§3.4–3.11); CV interview; About “How I work” | No marker without a consequence; every `TODO(Bob)` resolved or hidden |
| **M4** | Camera projection for the three lit rooms; music conformed to one score | The tile-to-3D hand-off is seamless (no visible swap at t=0) |
| **M5** | QA, accessibility, performance; preview → 2–3 revision rounds → Bob’s go | §8 passes |

---

## 8 · Acceptance checklist

- [ ] **The test:** at least 3 of 5 visitors name one concrete thing Bob noticed or changed after one 90-second phone visit.
- [ ] Landing: the subtitle is visible within 2 s; the three lamps are distinguishable at 390 px.
- [ ] Every room: something moves within 300 ms; every marker reveals, changes or opens.
- [ ] Lit rooms: Acts 1–3 complete in ≤ 20 s including the evidence tap; the use state links to the exact place in the work.
- [ ] Paper look: no photoreal textures remain; white edges visible on cut card; characters have stands and shadows.
- [ ] Laptop 1440×900: stage ≥ 62% of height; panel body ≥ 15 px. Phone 390×844: Bob ≥ 140 px tall; the primary action is visible without scrolling below the stage.
- [ ] Silent: every sound cue has a visual equivalent. Default muted; mute persists.
- [ ] Reduced motion, keyboard-only, screen reader (VoiceOver on iOS, NVDA or VoiceOver on desktop), no WebGL: everything reachable.
- [ ] Performance: first contentful paint < 1.5 s on fast 4G; ≤ 2.5 MB before interaction; ≤ 4 MB per room; 60 fps on a 2021 MacBook Air, ≥ 45 fps on an iPhone 12.
- [ ] Integrity: no generated pixels on research artifacts, documents, screenshots or real people; collaborators’ quotes approved; credits exact; no `TODO(Bob)` visible in production.

---

## 9 · Questions for Bob (ask before M2)

1. **Consent:** may we quote Carry’s note verbatim? May we quote or paraphrase Jamie’s feedback?
2. **Heat & Health:** what was the question before week 2, what changed it, and which paper link should the button open?
3. **Roles:** your exact part in Six Flights, Asterwind, Pocket Rain and the Glutamate Atlas shared clock.
4. **Eating Simulator:** is there a public URL yet?
5. **Travel:** one observation per pin, in your words.
6. **Carryistic:** OK to add `#work-<slug>` anchors so each ray can open its work directly?
