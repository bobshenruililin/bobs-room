# Round 10 · Fresh eyes · vision board and directions

**From Opus, 3 December 2026.** Written after walking the live site (bobshen.dev) on a 1440×900 laptop and an iPhone 13 viewport, reading the `v2/` source, and checking Bob’s project archives. This answers Bob’s creative-direction brief and is the brief for GPT’s next build round. The vision board is [`board.html`](board.html) (rendered: [`board.webp`](board.webp)); its images are in [`board/`](board/), including two concept stills (paper-material cabin, and Act 1 “the scroll”) made with GPT Image 2.6 from the live cabin and Bob’s cut-paper figure.

**About the experiment (rounds 7–9):** it already found the right instinct. The Darkroom holds on Bob’s photo with one sentence about the chair-carrying decision in Yan’s notebook, and the Reading room lands on the poster’s real comparison. This round takes that instinct (one decision, in Bob’s voice) and makes it the *plot* of the room instead of a caption after the film.

**Implementation spec for every surface: [BUILD.md](BUILD.md).**

**The one-sentence verdict:** the building is charming and the room copy is honest, but the site shows Bob’s *outcomes* and hides his *thinking*. The rooms should stage the moment he changed his mind, and the 3D should look like the paper world it came from.

---

## 1 · First visit, candidly

Visiting cold, as someone who had just been sent the link:

**Laptop, first 6 seconds.** Blocks fall to music and a paper building assembles. It’s delightful. Then I see “Bob’s Room” and twelve equal tiles labelled *Side quest · Photos, Six Flights, The museum fridge, Crossing Lives, CV, Asterwind, Heat & Health, Glutamate Atlas, Travel, Pocket Rain, Carryistic, The original room*.

- **What I think Bob does:** I can’t tell. Nothing on the landing says “health”, “research” or “builds”. Seven of the twelve labels are project names that mean nothing to a stranger. The roof says “Meet Bob ↗” in 10 px type.
- **Which room I chose:** the Train, because “Crossing Lives” sounded like a story.

**Inside the Train.** A diorama slides out: a 3D MTR carriage on a terrazzo floor; the paper Bob eats an apple; the doors open on Sheung Shui. The left panel is genuinely good: *“A border crossing can be as ordinary as going for lunch. I built an interactive map of Jamie Ko’s field accounts… Research by Jamie Ko, AsiaGlobal Fellows · Interactive visualisation by Bob.”*

- **What I learned about his contribution:** exactly what he built, and for whom. The credits are precise, which is rare and good.
- **What I didn’t learn:** anything about *how he thinks*. I saw the result and a link. Nothing showed what he noticed, what he weighed or what he changed.
- **Where I’d go next:** I’d tap “Follow a border crossing ↗” and leave the site. Nothing invites me to a second room. The room is a dead end with an exit.

**The 3D.** The modelling is competent: articulated fridge, MTR rails, real station names. But it breaks the spell. The building is crayon on paper; the drawer opens into **photoreal walnut, travertine and terrazzo** with a small flat paper Bob standing on it like a sticker. Bob turns into an asset in someone else’s diorama at exactly the moment we should feel most inside his world. The set fills only about 30% of a laptop screen, floats over a blurred grid, and the panel type is about 11 px.

**Phone.**
- The building fits nicely in 3 columns.
- In a room, the set is a thin strip at the top and Bob is about 40 px tall. The play is unreadable at that size; the text below carries everything.
- Sound defaults to on. Someone opening a link in a meeting will hit Mute before anything else.

**The roof is the best thing on the site and it’s hidden.** The thermal-colour finale (“Hi, I’m Bob. I build websites, games and tools. I study global health at HKU.” with Email, WhatsApp, Instagram and CV) is a real personal introduction. Most visitors will never open it.

**What already works and must survive:** the paper building and its falling assembly; the honest, specific room copy (“The cartoon fits a hot day into three seconds. My study looks across eleven years.” is the best line on the site); exact credits; Carryistic’s fire-to-rays idea; the roof film.

---

## 2 · Who to design for first

**Primary visitor (hypothesis):** *a researcher, policy or health person who has material they care about (a dataset, field notes, a report, an archive) and was told “talk to Bob, he makes research explorable.” They open the link on a phone between meetings and give it about 90 seconds.*

They need, in this order:
1. **5 s:** what Bob does, in one line: *“I turn research and ideas into things people can explore.”*
2. **30 s:** one case where he **changed something after seeing new evidence**, and whose decision it was.
3. **60 s:** proof he respects evidence. Bob’s own caveats are the proof: *“Advertising, not completed applications.”* *“This is a policy intention, not evidence that pressure or waiting times have fallen.”* (both from the live Crossing Lives services chapter).
4. **90 s:** one tap to reach him, with a nudge about what to bring.

**What they’d bring:** a field archive or report that needs a public-facing explorable (Crossing Lives); a study that needs to be legible to non-specialists (Heat & Health); an artist or project that needs a way in (Carryistic).

**Secondary visitors:**
- **Evaluators** (roles, programmes) need the CV, role clarity and contact. Keep the stage room and the roof contacts one tap away.
- **Wanderers** get the building, the Easter eggs and the dog.

### Test it (small and real)

- **5-person, one-visit test.** Send the link to 2 researchers, 1 designer, 1 recruiter and 1 friend. Phone only, 90 seconds, no explanation. Then ask:
  1. What does Bob do?
  2. Name one thing he noticed or changed in a project.
  3. What would you bring him?
- **Pass:** at least 3 of 5 answer question 2 concretely. Run it on the live site now (the baseline), then on the prototype.
- **Built-in measure:** the “What would you bring me?” contact card (§4.6) records which object people pick. Add Vercel Web Analytics custom events for room open, decision opened, outbound click and contact chosen.

---

## 3 · The material Bob actually has (verified)

These are real, documented decisions. They are the substance the rooms should stage.

| Room | The moment Bob noticed something | What changed | Whose call | Source |
| --- | --- | --- | --- | --- |
| **Log cabin · Carryistic** | Carry: *“there’s so many steps to go through. and i cannot choose what i wanna go through.”* The first site was **one 74-screen scroll; about 74 flicks on a phone to reach *Proud Daddy*.** | From one long scroll to **choose first, then watch**: one coloured ray per work | Carry’s request; Bob’s design and build | `Carryistic/direction/next-paths.md`; live site |
| **Train · Crossing Lives** | The 6 November version led the services chapter with a **healthcare programme** (“care across the border”) | Jamie’s feedback put **field observations first**: parcels, paperwork, tuition. The policy comes second, with explicit caveats on what each claim does and doesn’t establish | Jamie led the research; Bob designed and built the change | [Nov 6 archive](https://bobshenruililin.github.io/jamie-crossing-lives-site/review/connected-20261106/) · [now](https://bobshenruililin.github.io/jamie-crossing-lives-site/#services) |
| **Library · Heat & Health** | Bob’s own research diary: *“Week 2: My Research Question Changed Its Mind”*, *“Week 3: How Many Ways Can a Month Be Hot?”*, *“Week 4: The Results Section Was Blank”*. The study is **heat *and* cold**; the cartoon shows only heat | **To confirm with Bob:** what the question was before and after week 2, and why cold entered | Bob’s, supervised by Prof. David Bishai | [Laidlaw report and diary](https://laidlawscholars.network/documents/heat-cold-and-first-hospitalisation-after-cardiovascular-diagnosis-in-hong-kong) |
| **Reading room · Glutamate Atlas** | Bob: the two preview images looked too similar to justify the magnifier | Show the **full poster** sharp, with “Open the full poster ↗”; one design decision only if the project supports it; keep the team credit | Group project | [glutamate-atlas.vercel.app](https://glutamate-atlas.vercel.app/) |

The other rooms (museum, fridge, travel, dog) earn their place through personality and play. That’s fine; not every room needs a case study.

**A thread runs through the three strongest rooms.** In each, **the first view hid something:**
- the scroll hid the choice;
- the policy hid the daily life;
- the heat hid the cold.

That pattern is Bob’s intersection, “question what we’re measuring and what the viewer is asked to do”, made visible. It becomes the cross-room connection (§4.5).

---

## 4 · Two directions

### Direction A · “Lights on” (small and sharp, about a week)

Keep everything; fix hierarchy, clarity and continuity.

1. **One line under the title:** *“I turn research and ideas into things people can explore.”* No other new labels.
2. **Lights on in three rooms.** Carryistic, Crossing Lives and Heat & Health get a warm lit window, like a lamp left on inside, and a small brass nameplate. Everything else stays daylight paper. Hierarchy without words. During the landing, the three lamps switch on one by one on the last three beats of the falling-blocks music.
3. **A “What changed” card in each lit room** (HTML, in the panel): *Noticed · Changed · Whose call*, with a before/after image pair from the real archive (§3).
4. **Next lit room →** at the end of every room, so a visit becomes a short path instead of a dead end.
5. **Sound starts muted** with a clear speaker toggle; it turns on at the first deliberate tap anywhere.
6. **Roof shortcut:** “Hi, I’m Bob” as a visible button in the title area on every screen.

### Direction B · “The Turn” (ambitious; the one I believe in)

**Every lit room is a three-act play whose plot is the real decision.**
- **Act 1:** the first draft, as it actually was.
- **Act 2:** the evidence arrives as a physical object on stage: Carry’s note under the door, Jamie’s parcel on the train, snow falling into the hot library.
- **Act 3:** the change, which the visitor triggers and can then use.

The cartoon *is* the case study. And the 3D finally looks like Bob’s world:

#### 4.1 The 3D becomes paper (biggest visual upgrade)
- **Camera-projection transition.** At the moment of the pull, the 3D set renders **exactly the room’s crayon painting** from the tile’s viewpoint. Then the camera dollies about 12° and the painting *gains depth*. The tile doesn’t get swapped for a different 3D room; it **becomes** 3D.
  - Workflow: match the camera to the painting’s perspective with **fSpy**; block simple geometry in **Blender** (floor, back wall, side walls, key props as extruded cut-outs); project the painting onto it; inpaint clean plates behind props with image editing; bake; export **GLB** with meshopt/Draco and KTX2 textures.
  - In Three.js: a projected-texture material (e.g. the open-source `three-projected-material` approach) or the baked result.
- **Paper material system, replacing PBR wood and stone:**
  - matte card stock, roughness about 0.9, with the crayon texture from the painting;
  - **visible white card core on every cut edge** (the giveaway of real papercraft);
  - layered planes for walls; tissue-paper fire lit from inside;
  - characters as **card cut-outs with 2 mm thickness on folded stands**.
- **Miniature photography look:**
  - warm key spot from top left, soft shadows (PCF soft), contact shadows, ambient occlusion;
  - **tilt-shift depth of field**, which is what makes a set read as a small handmade model;
  - fine film grain.
  - Phones keep the key light, shadows and grain and drop the depth of field.
- **Bigger stage:**
  - **laptop:** the set fills 62–70% of viewport height, with the camera closer (about a 35 mm look);
  - **phone:** framed tight on the prop or gesture that matters, filling the top 60% of the screen;
  - Bob at 35–45% of the set’s height.
- See `board.webp` §3, “Now vs proposed”: a concept still of the cabin restyled as papercraft.

#### 4.2 The turn (the decision, staged)
Every lit room runs on the same clock so the controls feel familiar while the stories vary:

| Beat | Time | Who drives it |
| --- | --- | --- |
| Act 1 · the first draft | 0–6 s | plays by itself |
| Act 2 · the evidence | 6–10 s | arrives by itself; the visitor **taps the object** to read it |
| Act 3 · the turn | on tap | the visitor triggers the change; the result is usable |

Pokes that don’t reveal, change or open something get cut, as Bob asked.

#### 4.3 Music that lands with the motion
The building already has a waltz and per-room signatures. Make them **one score**:
- every room is the same theme, in the same key and tempo, arranged in its room’s genre;
- **transitions are quantised to the beat:** the drawer starts on a downbeat and the turn lands on the bar line;
- opening a room brings that room’s instrument forward over the building’s bed (stem crossfade in Web Audio), rather than switching tracks.

Silence is still a full experience: every sound has a visual cue.

#### 4.4 The landing, rethought
- Blocks fall on the beat (keep).
- The last three beats switch on the three lit rooms.
- The roof figure turns his head to the cursor, or follows device tilt on phones.
- The subtitle line writes itself in crayon.

#### 4.5 The red thread (one cross-room connection that pays off)
After someone visits **two of the three** “first view hid something” rooms:
1. A **red thread** draws itself across the building between them, and on to the third room’s window.
2. Hovering the thread shows one sentence: *“In each of these, the first view hid something. The scroll hid the choice. The policy hid the daily life. The heat hid the cold.”*

Ship this one thread before considering a whole network.

#### 4.6 “What would you bring me?”
The contact card offers three paper objects: **a dataset**, **a field archive**, **a creative project**. Choosing one opens email with the subject prefilled (e.g. “I have a field archive”). WhatsApp and Instagram stay alongside. The card works as a call to action and as a live test of the audience hypothesis (§2).

#### 4.7 Tour mode for the 90-second visitor
A small **“3 rooms · 90 s”** button runs the three lit rooms back to back (about 25 s each, decision beat included) and ends on the contact card. Wanderers ignore it; busy visitors love it.

**Why B over A:** A makes the site clearer; B makes it *argue*. Bob’s difference isn’t that he makes pretty things. It’s that he notices what a view hides and changes it. B puts that on stage, in his visual language, in rooms people want to open. Ship A’s fixes 1, 5 and 6 immediately regardless; they’re cheap and they unblock the test.

---

## 5 · Storyboard of one complete visit (Direction B, the Carryistic room)

Frames are on `board.webp` §4–5. Copy is final draft. **Carry must approve the quote before it ships.**

| # | Moment | Laptop | Phone (portrait) | Movement | Sound |
| --- | --- | --- | --- | --- | --- |
| 1 | **Landing** | Building assembles; subtitle writes in crayon: *“I turn research and ideas into things people can explore.”*; three lamps switch on | Same 3-column building; lit rooms glow; subtitle under the title | Blocks on beats; lamps on the last 3 beats | Waltz; three soft lamp clicks |
| 2 | **Hover / tap the cabin** | Its drawer nudges out 8 px; the nameplate reads *Carryistic* | Tap = open (no hover step) | 120 ms nudge | Wood creak |
| 3 | **The pull** | The tile lifts from its slot; the 3D set *is* the painting; the camera dollies and depth appears; the set settles centre-right at 66% height; the panel slides in on the left | The set fills the top 60%; the panel rises below | Camera-projection reveal, 900 ms, overshoot 2% | Drawer slide; the guitar enters on the downbeat |
| 4 | **Act 1 · The scroll** | Paper Bob unrolls an endless strip of thumbnails across the floor and up the walls; a crayon tally on the wall counts *12… 41… 74*; Bob is buried to the waist | Tight on Bob and the scroll | Scroll unrolls 4 s; tally ticks on beats | Paper rustle; tally ticks |
| 5 | **Act 2 · The note** | A folded note slides under the door and glows. Tap: it opens over the stage: *“there’s so many steps to go through. and i cannot choose what i wanna go through.” — Carry* | Note opens as a bottom sheet | Note slides 1.2 s; unfold 400 ms | Music drops to guitar alone |
| 6 | **Act 3 · The log was the scroll** | Bob rolls the scroll into a log, lifts it (his real pose from photo 76) and throws it into the hearth. Fire. The flame blooms into **fifteen coloured paper rays**, one per work | Same, framed on the hearth | Roll 1 s; throw arc 0.8 s; rays fan on the bar line | Whoosh; full-band hit on the downbeat |
| 7 | **Use it** | Hover a ray: it fills and names a work. Click: opens that work on Carryistic directly (deep links; add `#work-slug` anchors to Carryistic if missing) | Rays also listed as tappable chips below | Ray lift 150 ms | One note per ray, up the scale |
| 8 | **The panel** (left on laptop, below on phone) | **Carryistic.** *Carry asked for a way to choose. I replaced a 74-screen scroll with fifteen rays, one per work, so you can start anywhere.* **What changed:** Noticed: 74 flicks to reach one work on a phone. Changed: choose first, then watch. Whose call: Carry’s request; my design and build. *Design, build and interactive rays by Bob · Art and photography by Carry.* **Pick a ray** / **Open Carryistic ↗** | Same, in reading order | — | — |
| 9 | **The photo** (right on laptop, when the star is tapped) | Paper print of the log lift → the cursor lens reveals the real photo 76 (sunset, log overhead) | Full-width card; drag the lens | Print flips in 450 ms | Camera shutter |
| 10 | **Next** | *Next lit room → Crossing Lives*: the drawer slides home, the train drawer slides out | Same | Reverse pull, then pull | The guitar hands the melody to the train’s instrument |

**The same pattern for the other lit rooms:**
- **Train.** Act 1: a pristine healthcare-programme poster on the carriage wall. Act 2: a delivery parcel lands on the seat; tap to read Jamie’s field note. Act 3: Bob turns the poster around; the back is a collage of parcels, paperwork and tuition flyers (the real field photos). The doors open on the services chapter **at its beginning**.
- **Library.** Act 1: a heatwave; the thermometer bursts. Act 2: snow starts falling *inside* the hot library. Act 3: Bob opens the diary at “Week 2: My Research Question Changed Its Mind”; the real photo and the **real poster** sit side by side; links: **Read the research paper ↗** and **The study design ↗**. *No invented data on stage.*

---

## 6 · Precedents (with the exact mechanism to learn)

1. **[Lumino City](https://mcvuk.com/development-news/crafting-the-lumino-city)** (State of Play). The game is a real 10-foot paper-and-cardboard city, lit and filmed. **Mechanism:** warmth comes from *real material and real light*, not detail. Hence the paper material system, key light and tilt-shift depth of field (§4.1).
2. **Bartosz Ciechanowski’s interactive explainers** (ciechanow.ski, e.g. *Mechanical Watch*). **Mechanism:** every control changes exactly one variable the reader needs to understand; nothing is decorative. Hence: every poke must reveal, change or open (§4.2), and Act 3 is the one variable that matters (scroll → choose).
3. **Bruno Simon’s portfolio** (bruno-simon.com). Visitors drive a toy car through a 3D world to reach the projects. **Mechanism:** play *is* navigation, and a plain escape hatch is always present. Hence: tour mode plus the always-visible plain contact and CV routes (§4.6–4.7).

Also worth studying: [Messenger by Abeto](https://80.lv/articles/deliver-mail-on-tiny-colorful-planet-in-this-relaxing-web-game), a Three.js world built without a game engine, as a craft and performance benchmark.

---

## 7 · Skills and workflows, by the problem they solve

| Problem | Workflow |
| --- | --- |
| The 3D looks like a generic diorama, not Bob’s drawing | **fSpy** (match the painting’s camera) → **Blender** block-out → **camera projection** of the painting → inpaint clean plates (native image edit) → bake → **GLB** (meshopt + KTX2) |
| Hero props need detail (the fridge, the hearth, the carriage) | Blender model, or Higgsfield **Meshy image-to-3D** from a paper-style still for one-off props; keep characters flat card |
| Paper must read as paper | Material kit: matte card, white-core cut edges (bevel + vertex colour), tissue emissive for light, crayon texture projected from the room painting |
| Miniature feel | Post stack: soft shadows, contact shadows, AO (e.g. N8AO), tilt-shift DOF, grain; phone tier without DOF |
| New still art (notes, parcels, scroll thumbnails, posters on stage) | Native image generation in the paper style |
| Motion worth paying for | **Higgsfield MAGI-2** only for character performances that code can’t do convincingly (e.g. Bob rolling the scroll); always on plain backgrounds, then background removal |
| Music that matches motion | One theme, stems per room, Web Audio crossfades, transitions quantised to the beat; Higgsfield audio for foley if needed |
| Knowing if it works | Playwright filmed walkthroughs at 390×844 and 1440×900; Vercel Web Analytics events; the 5-person test |

---

## 8 · Build this first (the prototype)

**One room: “The Turn” in the Carryistic cabin, on a separate branch (`proto/the-turn`).**

1. A **paper-material restyle** of the cabin set (no camera projection yet): card materials, white edges, tissue fire, key light, tilt-shift, bigger stage.
2. **Act 1 → Act 2 → Act 3** as storyboarded in §5, with Carry’s quote (after her OK) and fifteen rays that deep-link to her works.
3. The panel with the **What changed** card.
4. Direction A’s fixes 1, 5 and 6 on the building.

**The test:** run the 5-person, one-visit test (§2) on the live site, then on the prototype.

| Outcome | Decision |
| --- | --- |
| The prototype gets ≥ 3/5 concrete answers to “what did he change?” and the live site doesn’t | Roll The Turn out to Crossing Lives and Heat & Health, then add camera projection |
| A plain before/after screenshot in the panel works as well as the play | Let the screenshot win, as Bob said, and keep the theatre for delight |

---

## 9 · Rules that still hold

- Real photos stay real. Nothing generated touches research artifacts, posters, documents, screenshots or real people.
- Quotes from collaborators (Carry, Jamie) need their OK before publishing.
- Credits stay exact. Group work keeps its team credit.
- Every room works in silence, with keyboard, with touch, and with reduced motion.
- Production deploys only on Bob’s go.
