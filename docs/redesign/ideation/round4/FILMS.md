# Round 4 · Thirteen short films · direction for Astra

[Current picture and transition review for Opus](../round5/README.md)

**From Opus, 1 December 2026, after Bob’s review of Astra’s first build.** Bob’s verdict: the transitions are not creative enough. They lean on still images and code tweens, so they feel static, and they don’t use the video models we have. He wants the site dynamic, cartoon-like, and full of the things he loves to watch and play. **This document supersedes the per-room transition ideas in round3/ASTRA-BRIEF.md §1.** The layout, sizing rules, room set and growth rules there still apply.

Working exemplars (real MAGI-2 renders from the room stills, wired into the prototype) are in [`exemplars/`](exemplars/) and playable in [`../round3/rooms.html`](../round3/rooms.html) (open the kitchen, finish line or meditation room). The gallery uses a newly drawn, robed statue. The [screening notes](REVIEW.md) describe the current cuts and the next action in each work.

---

## 1 · The idea

> **Bob’s Room is an anthology: thirteen short films, one per room plus the roof, each made in a different animation language that Bob loves, each ending as the cartoon tears open into his real photograph.**

- The **building** stays the index: twelve paper rooms and a roof, always on one screen.
- Each **room is a film set.** Tap it and its film plays full-screen: 5–8 seconds of real motion, made with **MAGI-2** from the room’s own still.
- Each film is made in **its own animation language**: Saturday-morning cartoon, anime sports climax, stop-motion, silent film, musical number, kung-fu training montage, and so on. That variety is the portfolio’s personality: one person who has absorbed many worlds and plays in all of them.
- Each film **exaggerates the moment in Bob’s real photo**: the fridge he presented, the statue he answered, the finish he crossed. **The photos are the scripts.**
- The film ends on the **paper tear into the real photo** (already built). Cartoon becomes reality.
- Then **Go in** opens the work.

## 2 · Bob’s references

The languages below are Opus’s guesses from what we know: GTA, Persona 5, Florence, Doraemon, SpongeBob, Carryistic’s film reel, anime, Saturday-morning cartoons. Bob named Mickey Mouse, Doraemon, GTA, Minecraft and Lego as examples of familiar worlds. He invited us to extrapolate from the objects in each room and keep the genres below.

**Rule:** homage to a *genre or animation technique*, never a copy. No copyrighted characters, logos, title cards, theme music or recognisable scenes. A “Saturday-morning cartoon double-take” is a technique; a specific sponge in a specific pineapple is not.

## 3 · The films (one per room)

| Room → work | Animation language | The beat (exaggerating Bob’s real photo) | Visitor interaction | Status |
| --- | --- | --- | --- | --- |
| **Roof → About** | **Crime-caper intro**: freeze-frame character introduction with a name card | He swings round the dome, lands, freeze-frame; a hand-lettered card slams in: *BOB · global health · builds things* | Hover the roof: he glances at you. Tap: the freeze-frame | A/B for review |
| **Kitchen → Eating Simulator** | **Saturday-morning rubber-hose cartoon** | Fridge swings open, a paper duck shoots out, cartoon double-take (eyes on springs), the duck lands on his head like a hat | Tap starts it; tap again during the clip and the duck quacks (an audio sprite) | ✅ exemplar |
| **Finish line → Pocket Rain** ★ | **Anime sports climax** (Bob’s idea) | He sprints at camera, the banner slides down, the tape bursts into confetti that becomes rain, heroic freeze-frame | **Scrub to run:** drag horizontally to drive the clip (`video.currentTime` follows the pointer) | ✅ exemplar |
| **Meditation → the original room** ★ | **Transformation / power-up sequence** (Bob’s divine-light idea) | Palms together, golden rays sweep in from both sides, the mandala spins, he levitates, the door blazes open | **Hold to charge:** the clip plays only while held; release early and it rewinds (`playbackRate`, reverse via `currentTime` steps) | ✅ exemplar |
| **Gallery → Side quest** | **Stop-motion claymation** | The statue comes alive, looks down and pats his head; he side-eyes the camera | Tap again for a second take: the statue does it again, slower | robed set · A/B for review |
| **Darkroom → Six Flights** | **Silent film / 1920s** (black and white, grain, iris-in, intertitle in Bob’s handwriting) | The safelight flickers, the print develops into a moving silent-film scene, iris closes | Rock the tray (drag) to develop faster | A/B for review |
| **Train → Crossing Lives** | **Hand-painted anime commute** (rain on glass, dusk light, city reflections) | The carriage lurches, the city slides past the window and becomes a second city; he looks out | Scrub the journey (drag) between the two cities | A/B for review |
| **Stage → CV** | **Old-Hollywood musical number** | Spotlight, jazz hands, he tap-dances; pages of the CV rain down like confetti | Tap in rhythm for a bigger finish | A/B for review |
| **Gym → Asterwind** | **Kung-fu training montage** (smash zooms, sweat, the chains as training gear) | He hauls the chains in a montage of fast cuts; the chains become curtain ropes of a paper theatre | Tug-of-war: drag the chain | A/B for review |
| **Library → Heat & Health** | **Educational cartoon / documentary timelapse** (thermometer, heat shimmer, hours passing) | Sun arcs across the window, the room heats, he sweats, the thermometer bursts | Hold to raise the heat | A/B for review. **Never draw data**; the real poster appears only in the photo reveal |
| **Reading room → Glutamate Atlas** † | **Storybook watercolour** (page-turn animation) | The goat hops into the armchair and nibbles the lamp; the lamp glow blooms into branching neurons | Pointer as a magnifying glass over the glow | A/B for review |
| **Balcony → GX Board Counter** † | **Hand-painted pastoral wind animation** | A gust lifts the map off his face, it sails away, he chases it, leaves swirl | Catch the map (pointer) | A/B for review |
| **Log cabin → Carryistic** | **1970s psychedelic music-video animation** | He hurls the log into the fire; the flames bloom into coloured rays (Bob’s Carryistic rays) that fill the frame | Drag the heavy log into the fire to trigger | A/B for review |

★ = Bob’s idea. † = pairing to confirm with Bob.

## 4 · How to make each film (MAGI-2 recipe)

1. **Start frame:** the expanded paper room at 16:9, UI hidden. In the prototype this is `rooms.html?open=<i>&stay=paper&clean=1`; production uses the 4K room plus figure composite. Also make a 9:16 start frame for phones.
2. **Prompt structure** (this produced the exemplars):
   `<Animation language> in a cut-paper world.` + **one sentence per beat** in physical terms (who moves, what reacts, how the room joins in) + **timing words** (snappy holds, slow motion, freeze-frame, 12 fps) + **camera** (locked / tracking / slow push-in) + `Paper texture and torn edges stay visible. No text, no extra people.`
3. **Settings:** `magi_2`, 5 s, 1080p, `generate_audio: true` (keep the sound; the site starts muted with one sound toggle), aspect 16:9 and 9:16, record the seed.
4. **Takes:** render 2 takes per room, show Bob both in the lab, then finalise.
5. **End frame (optional, test it):** MAGI-2 accepts `end_image`. Try `end_image` = the **real photo** composed to 16:9 (registered to the paper pose). If the model morphs cartoon into reality convincingly, use that instead of the code tear for hero rooms. Keep the code tear as the default and fallback.
6. **Encode:** H.264 MP4 plus VP9 WebM, CRF about 28, ≤ 1.2 MB per clip. For **scrubbable** clips (finish line, train, darkroom) encode **all-intra** (`-g 1`) so seeking is smooth.
7. **Poster:** the start frame is the `<video poster>` so nothing jumps.

## 5 · How the films play (code)

- **Tap a room:** expand (FLIP), then the video plays over the paper still from its first frame. On `ended`: the paper tear into the real photo, then **Go in**.
- **Interaction modes** (per room in `rooms.json`, `film.mode`):
  - `play`: tap to play.
  - `scrub`: horizontal drag maps to `currentTime`; release lets it finish.
  - `hold`: plays while held, rewinds on release (step `currentTime` back with requestAnimationFrame).
  - `rhythm`: taps within a beat window speed it up or add an audio sprite.
- **Sound:** off by default; one toggle in the top bar. Each film has its own sound (the MAGI-2 audio, cleaned and trimmed).
- **Reduced motion:** no film; show the start frame, then cross-fade to the real photo.
- **Performance:** preload the clip `metadata` on hover/focus and the full clip on tap; never more than one film decoding at a time.

## 6 · The intro can be a film too

On first visit, an 8–10 s **cold open** in Bob’s favourite style (to choose with Bob): the camera falls from the sky past the roof, past every floor, glimpsing each room mid-action, and lands on the full building as the title appears. Render it as two or three MAGI-2 shots chained via end frames and cut on motion. Skippable; returning visitors skip it.

## 7 · Rules that don’t change

- Real photos stay real. Nothing generated touches research artifacts, documents, screenshots or other people. In films, Bob is the only person.
- All twelve rooms and the roof on one screen; head-safe sizing; Say hello is always one tap away.
- Credits exact (Carryistic: designed and built by Bob, art by Carry; Crossing Lives: research by Jamie Ko, visualisation by Bob).
- Every film has a code fallback and a reduced-motion version.

## 8 · Order of work for Astra

1. **Push your current build to `redesign/v2`** so Opus and Bob can review it. The screening build and source are on GitHub.
2. Ask Bob for his **media diet** (§2) and re-map the languages.
3. Wire the three approved exemplars into the building (kitchen plays, finish line scrubs, meditation charges). Render the gallery against the newly robed set.
4. Render the remaining nine rooms (2 takes each) plus the roof; review with Bob in the lab.
5. Test the `end_image` = real photo morph on two rooms.
6. Cold open (§6) last.

---

## 9 · Exemplars: what Bob approved (“I love these”)

![Three exemplar films, five frames each: kitchen, finish line, meditation](exemplars/contact-sheet.jpg)

| Film | File | Mode in prototype | What makes it work |
| --- | --- | --- | --- |
| Kitchen (Saturday-morning cartoon) | `exemplars/kitchen.mp4` / `.webm` | `play` | Real cartoon physics (double-take, eyes on springs, squash), a clear punchline (the duck lands as a hat), ends on Bob presenting to camera |
| Finish line (anime sports climax) | `exemplars/finish.mp4` / `.webm` | `scrub`: drag to run | Camera energy (speed lines, tracking), the room *becomes* the action (tape → confetti → rain), heroic freeze-frame ending |
| Meditation (power-up) | `exemplars/meditation.mp4` / `.webm` | `hold`: hold to meditate, release rewinds | Light as the story (rays from both sides), slow push-in, ends on the door blazing open, which leads into V1 |

**The quality bar for every other film is these three.** Each has a clear joke or payoff, motion that uses the room’s own objects, a distinct animation language, and an ending pose that hands off to the photo reveal.

The gallery exemplar was **blocked by the provider’s content filter** (the room’s statue is a classical nude). The screening build uses a regenerated **robed** statue and two new takes in each orientation.

Prototype notes: films that need seeking (`scrub`, `hold`) must be served with HTTP range support. Vercel does this. The local dev server also accepts byte ranges. The player buffers gesture-driven films for accurate scrubbing on static hosts.

## 10 · The prompts, room by room (render these)

Use **exactly** this structure. Start frame = the room’s expanded paper still (16:9; also 9:16 for phones). `magi_2`, 5 s, 1080p, `generate_audio: true`. Two takes each; record the seeds. Prompts below are final drafts. Keep their beats; adjust wording only if a take fails.

**Kitchen (approved, re-render from the final room art):**
> Saturday-morning cartoon energy in a cut-paper world. The paper man in the brown shirt swings the open fridge door wide; a small paper duck shoots out of the fridge with a QUACK; he does a classic cartoon double-take: his eyes pop out on springs, his body squashes and stretches, smear frames and speed lines; the duck lands on his head and settles like a hat; he grins proudly at the camera and presents it with an open palm. Bouncy rubber-hose animation timing, snappy holds, paper texture and torn-paper edges stay visible, flat colours. Camera locked, no zoom. No text, no extra people.

**Finish line (approved):**
> Anime sports-show climax in a cut-paper world. The paper runner in the blue shirt turns and sprints toward the camera; dramatic speed lines streak across the frame, the background blurs into motion lines; the checkered finish banner slides down from above toward him; he bursts through a white finish tape in slow motion, the tape explodes into paper confetti which turns into falling paper raindrops; he freeze-frames mid-air, fist raised, in a heroic pose with a flash of light. Dynamic tracking camera, then freeze frame. Paper textures and torn edges remain visible. No text, no extra people.

**Meditation (approved):**
> A divine power-up, like a hero transformation sequence, in a cut-paper world. The paper man meditating with palms pressed together slowly rises into the air; golden god-rays sweep in from both sides of the frame and converge on him; the coloured mandala beneath him lights up and spins; his paper shirt and hair flutter upward; glowing paper petals swirl around him; the sliding paper door on the right glides open and brilliant white light pours out. Reverent, epic, slow push-in camera. Paper texture visible throughout. No text, no extra people.

**Roof → About (crime-caper intro):**
> Stylish crime-caper character introduction in a cut-paper world. On the rooftop, the paper man sitting in the blue climbing dome flicks a hand sign at the camera, swings once around the dome bar like a gymnast, and lands crouched on the roof; the camera whips in; at the moment he looks up into the lens the frame freezes, the colours shift to bold saturated duotone, and a blank paper name-card slides in from the left. Punchy, confident timing with a whip-pan. Paper textures stay visible. No text, no letters, no extra people.
*(The name card stays blank; code sets “BOB · global health · builds things” over it.)*

**Gallery → Side quest (stop-motion; regenerate the room with a robed statue first):**
> Stop-motion claymation comedy. The whole scene animates at a choppy 12 frames per second like handmade stop-motion. The paper man raises both palms to the robed marble statue; the statue slowly comes alive, turns its stone head to look down at him, then reaches down and gently pats him on the head twice; he freezes, palms still up, eyes darting sideways at the camera. Deadpan comedy timing. Camera locked. Paper and stone textures stay handmade. No text, no extra people.

**Darkroom → Six Flights (silent film):**
> A 1920s silent film in a cut-paper world: black-and-white, flickering film grain, slightly sped-up motion. In the red-lit darkroom the paper man lifts a wet print from the tray and holds it up; the print comes alive as a tiny moving film scene; the pegged prints on the line flap like a flip-book; he looks at the camera, astonished, and an iris closes around his face. Camera locked, then iris-out. No text, no extra people.
*(An intertitle in Bob’s handwriting can be added in code afterwards.)*

**Train → Crossing Lives (hand-painted anime commute):**
> Hand-painted anime commute scene in a cut-paper world at dusk. Inside the train carriage the paper man sits on the floor eating a snack; rain streaks the windows; the train lurches, the hand-straps swing, he sways and keeps chewing; through the windows one city skyline slides past and gradually becomes a different city skyline with warm lights reflecting on the glass; he looks out of the window, calm. Gentle camera drift, soft light leaks. Paper texture visible. No text, no extra people.
*(Credit card in code: research by Jamie Ko; interactive visualisation by Bob.)*

**Stage → CV (old-Hollywood musical number):**
> An old-Hollywood musical number in a cut-paper world. The spotlight snaps onto the paper man on stage holding a small trophy; he does a smooth tap-dance step, spins, and finishes with jazz hands; the red curtains on both sides sway in rhythm; dozens of paper pages flutter down from above like confetti; he takes a deep, theatrical bow. Warm stage light, slow push-in. Paper textures stay visible. No text, no extra people.

**Gym → Asterwind (kung-fu training montage):**
> Kung-fu film training montage in a cut-paper world. Fast cuts and smash zooms: the paper man braced between two giant black chain links pulls with all his strength; sweat drops fly; the gym rings behind him swing wildly; dust bursts from the floor; on the final pull the chains go slack and rise upward like theatre curtain ropes, lifting a paper stage curtain at the back of the room. Dramatic, rhythmic editing. Paper texture visible. No text, no extra people.

**Library → Heat & Health (educational-cartoon timelapse):**
> Educational cartoon timelapse in a cut-paper world. In the library the paper man stands with arms folded; through the window the paper sun arcs across the sky faster and faster; the room’s colours shift from cool blue to hot orange; a big paper thermometer on the bookshelf climbs to the top; heat shimmer rises from the floor; he fans himself with a book, then pops his collar and looks at the camera, sweating. Camera locked. Paper texture visible. No text, no numbers, no charts, no extra people.
*(Never generate data. The real poster appears only in the photo reveal.)*

**Reading room → Glutamate Atlas (storybook watercolour):**
> A storybook watercolour animation in a cut-paper world. In the cosy reading room the man in the denim jacket stands while the little white goat on his shoulder hops down into the red armchair; the goat nibbles the paper lamp shade; the lamp’s warm glow blooms and branches outward like glowing tree roots or neurons, spreading softly across the wall; the man and the goat both look up at it in wonder. Soft camera drift, painterly light. No text, no extra people.

**Balcony → GX Board Counter (hand-painted pastoral wind):**
> Hand-painted pastoral animation in a cut-paper world. On the sunny balcony the paper man lounging in the deckchair with a map over his face; a big gust of wind sweeps through, leaves swirl, the plants bend; the map lifts off his face and sails into the air; he scrambles up, reaching for it, and catches it at the last second with a triumphant grin. Gentle breeze sounds, sunlit, soft camera follow. Paper texture visible. No text, no extra people.

**Log cabin → Carryistic (1970s psychedelic music video):**
> A 1970s psychedelic music-video animation in a cut-paper world. In the log cabin the paper man heaves the big log overhead and hurls it into the stone fireplace; the fire roars up; the flames burst out of the fireplace and bloom into broad rays of colour (red, orange, yellow, blue, violet, pink) fanning out to fill the whole frame; he stands silhouetted in the centre of the rays, arms wide. Groovy, rhythmic timing, colour cycling. Paper texture visible. No text, no extra people.

**Cold open (first visit; three chained shots, each `start_image` = the previous shot’s last frame):**
1. > Opening shot of an animated film in a cut-paper world: the camera falls from a crayon-blue paper sky with torn-paper clouds toward the rooftop of a cut-paper building with a water tower and a blue climbing dome; the paper man on the dome waves as the camera passes him. Smooth falling camera. No text.
2. > The camera keeps falling down the front of the cut-paper building past rooms seen in cross-section (a red darkroom, a yellow kitchen, a train carriage, a stage with red curtains, a library), each with the same paper man doing something funny inside, glimpsed for a moment. Continuous vertical camera move. No text.
3. > The camera pulls back to reveal the whole cut-paper building with twelve lit rooms and a rooftop against the paper sky, settling still. No text.

## 11 · How the story reads

The site is one story told in three movements:

1. **Who he is (cold open + roof).** We fall through Bob’s life and land on him: the caper-style introduction freeze-frame with his name. Tone set: playful, confident, a lot going on.
2. **What he makes (the rooms, in any order).** Each room is one real moment from his photos, *exaggerated in the style of something he loves*, then **revealed as real** (the paper tears into the photograph), then **proved** (Go in → the work, with exact credits). Cartoon, reality, evidence: that rhythm is the portfolio’s argument. He plays, the play is real, and it produces real work.
3. **Say hello.** Always one tap away. The last thing a visitor remembers is a person they’d like to talk to.

Every film follows the same internal arc: **setup (the pose from the photo) → escalation (the room reacts) → payoff (a punchline or a blaze of light) → hand-off pose** that the paper tear can cut from.

## 12 · Definition of done (ready to deploy on Vercel)

- [ ] All 12 rooms plus the roof have a film at the exemplar quality bar, with two takes reviewed by Bob.
- [ ] Every film: 16:9 and 9:16 versions, H.264 and VP9, ≤ 1.5 MB (play) or ≤ 2.5 MB (scrub/hold), poster = start frame, sound muted by default.
- [ ] Interaction modes per `rooms.json` (`play` / `scrub` / `hold` / `rhythm`) and reduced-motion fallbacks.
- [ ] The paper tear to the real photo after each film; Go in to the work; credits verified.
- [ ] Layout, head-safe sizing and roof collision rules (round3/ASTRA-BRIEF.md §2) pass the 12-viewport test.
- [ ] Lighthouse: performance ≥ 85 on mobile, accessibility ≥ 95.
- [ ] V1 still reachable through the meditation room; Say hello works from every state.
- [ ] Deployed as a Vercel preview for Bob’s 2–3 revision rounds; production only on Bob’s go.
