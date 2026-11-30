# Bob’s Room 2.0 · ideation, round 1

> **Superseded as the lead direction by [Round 2 · The Table](round-2-the-table.md).** Round 1 stays as the record: the photo analysis (§1–2) still applies, and the poster taught us what to avoid.

**Status, 30 November 2026.** Exploration only. Nothing here is production art and nothing is wired into the site. This is the creative discussion for Bob to react to before any brief goes to Codex.

Contents: [the rule we learned the hard way](#0--the-rule) · [what the photos say](#1--what-the-photos-say) · [shortlist](#2--shortlist-by-job) · [concepts](#3--concepts) · [storyboards](#4--storyboards) · [references](#5--references) · [Higgsfield, honestly](#6--higgsfield-honestly) · [the work](#7--the-work-curated) · [decisions for Bob](#8--decisions-for-bob)

Working prototype: [`prototype/poster.html`](prototype/poster.html) (open it with `npm run dev`, then go to `/docs/redesign/ideation/prototype/poster.html`; hover any panel).

---

## 0 · The rule

In this session we first tested GTA-style *repainting* of Bob’s photos in Higgsfield: a nine-panel key-art poster, a painted character portrait, a two-beat statue comic and a painted world map. Technically they were good. Bob’s verdict: **“this is so AI.”** He was right, and the map invented its own geography. None of those images are kept.

Carryistic shows why. Opened and used, not just screenshotted, it is made of:

1. **One real photograph of the person.** Grainy, untouched, full bleed.
2. **One graphic device that comes from the work itself.** Each ray is one work. Hover a ray and it fills with that work’s own image.
3. **Hard edits of real material.** Each work gets one flat colour field. Its photos are pushed through halftone, threshold, duotone and cut-outs. Nothing is invented; everything is edited hard.
4. **Very few words.** One italic line, *All works*, *Play the film*.

So the rule for V2:

> **Edit, don’t generate.** Every pixel of Bob, his places and his work comes from a real photo, video or capture. Cuts, crops, colour, type, grain, masks and motion can be as wild as we like. Generated pixels never stand in for Bob, other people, places or the work.

GTA’s influence therefore lives in **structure, type, colour and attitude**: the key-art poster built from panels, the loading-screen pause, the minimap, day and night, the safehouse. It never lives in a painted rendering of Bob.

---

## 1 · What the photos say

![Board 01: the 90 photos grouped by what they can do on screen](boards/01-what-the-photos-say.webp)

I looked at all six contact sheets before reading the existing shortlist. Grouped by what a photo can *do* on screen:

| | Pattern | Frames | What it means for the site |
| --- | --- | --- | --- |
| **A** | **Tiny Bob, huge world.** You keep putting yourself at map-pin scale. | 01 02 04 14 20 42 49 60 68 79 86 90 | This is the open-world zoom. A “you are here” marker on a tiny figure is a ready-made Wanderer mechanic. |
| **B** | **Answering the inanimate.** The statue moves first; you answer. | 03 11 12 31 64 65 69 81 82 70 46 26 | Your clearest, most specific humour. Nobody else’s portfolio has this. Erwin Wurm’s *One Minute Sculptures* is the art-world cousin. |
| **C** | **Altar and boss intro.** Dead centre, symmetrical, radiating light. | 78 37 85 59 38 83 76 22 | These are already character-select screens. 85 (cross-legged in a tech-logo shrine) is genuine satire. |
| **D** | **The body as punchline.** Jumping, bracing, climbing, hoisting. | 19 54 40 30 77 15 10 61 | “Overdo, not overthink”, literally. These make the best cut-outs because the silhouette carries the joke. |
| **E** | **Frames within frames.** Arches, windows, van doors, gateways. | 38 62 28 06 87 51 55 53 25 13 | Natural transitions between chapters. Use them as cuts, not as a world of doors. |
| **F** | **Receipts.** Real evidence. | 52 09 21 33 74 16 88 56 | Never stylised beyond a crop and a grade. Titles, charts and names stay legible. |
| **G** | **The costume.** Brown tee, khaki trousers, white sneakers, glasses. | 03 12 17 26 64 65 69 70 82 85 + about ten more | A playable character’s default outfit. It unifies cut-outs from different trips without any illustration. |

**Palette, sampled from the photos rather than invented:** cobalt sky (40, 59, 19), signal red (10’s boots, 59’s ropes, 70’s deckchair), sodium amber (48, 41), khaki (03, 64), the brown tee, shrine green (85), blue-hour navy (41, 78) and paper. It is distinct from Carry’s yellow and violet.

Corrections to the catalog worth noting:
- **40** isn’t a hand reaching toward camera. It’s a hand sign while you hang off the frame, legs akimbo. It is a better character introduction than the catalog makes it sound.
- **78 and 37** both have searchlight rays fanning from behind your head. Carryistic’s signature is rays fanning from behind Carry’s. That match is a gift and a risk. See decision 4.
- **36 / 45** are catalogued as whittling a branch. At contact-sheet size it looks more like a dog at the log by your feet. Which is it?

---

## 2 · Shortlist by job

| Job | Frames | Why |
| --- | --- | --- |
| **Opening composition** | 40 (hero panel), 19 (cut-out leaping across the gutter), 03 (cut-out with its statue) | Face, humour and motion in one glance. They survive a phone crop. |
| **Invite interaction** | 78, 85, 26, 34, 17→26 | Each has an object or light source that “wants” a tap: the rays, the shrine, the fridge, the safelight. |
| **Match cuts** | 55→22 (sunlit steps → night steps, same seated pose), 07↔08 (same overlook), 36→45 (eyes down → looking up), 76→47 (silhouette → the friend filming it), 03→64→69→65 (statue sequence) | Real pairs from the same place. They need no generated in-betweens. |
| **Cut-outs** (replace “painted portraits”) | 19, 03, 54, 40, 59, 77, 30, 76, 21 | Clean silhouettes and big gestures. Higgsfield background removal kept real pixels even on 250-pixel crops. |
| **Quiet, emotional, funny stories** | 57, 58, 72, 39 (quiet) · 74, 88, 63 (people, intimacy) · 15, 56, 67, 46, 70 (funny) | Single-image stories with one line of Bob’s own words. |
| **Documentary evidence** | 52, 09, 21+33, 74, 16 | Captions are factual and verified by Bob. |
| **Environments, textures, transitions** | 13 (spiral stair), 42/49 (patterned roof), 41 (blue hour), 89 (projection), 22 (night stair), 06/28 (window light), 53 (blue→yellow seam) | Backgrounds, colour references and wipe shapes. |

---

## 3 · Concepts

### I · THE POSTER (central) · Bob’s own idea, made honestly

**Bob’s photos assemble into a movie poster, and each panel is one work.** This is the Carryistic logic (one device, one work per element) translated into Bob’s language.

![Prototype: desktop rest state](boards/02-poster-desktop.webp)

![Prototype: hover on 78; the panel drops its duotone and the real photo jumps forward](boards/03-poster-hover-78.webp)

- **Visual identity.** A hard-edged collage of real photographs. Each panel is tilted 2–4°, framed in a thick ink border with a hairline paper edge. Every panel is pushed into a single duotone from the palette. A few cut-outs break their frames: the jumper from 19 leaps across the gutter toward the title, and the statue and Bob in 03 stand taller than their panel. White sticker outlines, flat offset shadows and film grain over everything.
- **The device: colour means “here”.** At rest the poster is a set of duotones. Hover (desktop) or tap (phone) a panel and it snaps to its real, full-colour photograph, scales up and names its work. This is Bob’s equivalent of Carry’s rays, and it is built entirely in CSS on real images.
- **Type.** A condensed grotesk for the title (Anton is in the prototype; try Druk or Tusker if licensing allows, and avoid anything resembling the GTA logotype). A monospace for labels and credits (JetBrains Mono, or IBM Plex Mono). One italic serif for Bob’s own voice (Newsreader). The red sticker label nods to Barbara Kruger’s bars.
- **The billing block is the CV.** Movie posters credit everyone. Ours credits Carry, Jamie Ko and collaborators, and states Bob’s role in each work: funny and professionally exact at once.
- **Interaction language.** Snap, not float: 150–250 ms, overshoot, then settle, as in Persona 5’s menus. Panels have numbers. Keys 0–9 select panels. Esc returns. Every panel has its own URL.
- **Mood.** A summer blockbuster made by one person with a phone and a sense of humour.
- **Phone.** The poster becomes a vertical stack of tilted panels, two per row with heroes full width, plus a fixed thumb bar (Work · Play · About · Contact). Tap = colour plus label; a second tap enters. See [the phone render](boards/04-poster-phone.webp).

Prototype limits: the photos are 250-pixel crops from the contact sheets, so everything is soft. The panel-to-work pairings are a first proposal (see §7). The minimap is decorative.

### II · ANSWER THE MUSEUM (supporting: side quest and About)

The museum series is the funniest, most *Bob* material here. Make it a collectible: **six statues, six answers**. Show the statue panel alone first, then cut to Bob answering (real 03 → real cut-out). The visitor collects them across the site, with a small counter (★ 2/6) replacing V1’s twelve discoveries. On About, one cut-out of 03 standing beside the bio does more than a paragraph of adjectives. References: Erwin Wurm’s *One Minute Sculptures*, Martin Parr’s deadpan tourists.

### III · YOU ARE HERE (supporting: Wanderer and navigation)

Bob is tiny in a dozen huge landscapes. Mark him with a red player arrow and a circle, as on an open-world minimap. The Wanderer chapter is a horizontal run of these wide frames (02, 14, 60, 68, 90…). Each one zooms (a real crop of the real file) from landscape to Bob, then shows one line in Bob’s words. The **minimap** in the corner of every page shows where you are in the site, with blips for works you haven’t opened. Maps are drawn from real coastline data, never generated.

### IV · THE SAFEHOUSE (supporting: day/night and V1)

Day → night is approved. Give it a job: **daylight is research and people; night is building and play.** At night, the poster’s photos re-grade to amber and navy (a CSS change, plus night-time photos swapped in where pairs exist: 55→22, 08→41). One panel becomes a lit window: the **safehouse**, the original V1 pixel room, untouched, at `/room`. Bob already built a GTA-ASCII night city (*off the clock*, `gta-ascii.vercel.app`); it can be the skyline the visitor crosses on the way in. The room keeps its charm and gets a story reason to exist.

### V · CARRY’S DUOJI (keep, but not as the front door)

The commission is Carry’s voice, not Bob’s, and the cover should be Bob’s. Put it inside the safehouse as a framed painting and credit it as hers. Do anything more (layers, animation) only with her yes.

### Set aside

- **Generative repainting** (GTA-style panels, painted portraits, a painted map): tested and rejected for the reasons in §0.
- **A world of doors and portals:** folded into concept I as *transitions* using real frames (38, 62, 87, 51). It doesn’t work as a separate world.
- **Photographic autobiography in chapters:** too slow for a first visit. Its best part, real match cuts, survives in every concept above.

---

## 4 · Storyboards

Low-fi, described frame by frame. The poster prototype supplies frame 1 of most sequences. Times are approximate.

### 4.1 · The first five seconds

| t | Desktop | Phone | Reduced motion |
| --- | --- | --- | --- |
| 0.0–0.3 s | Black. Grain. | Same. | Finished poster, no animation. |
| 0.3–2.2 s | **The assembly.** Panels slam in one at a time, eight beats, each as a **full-colour real photo** that hits, holds for two frames, then drops into its duotone. The visitor sees the real you before they see the design. | Panels drop into the stack top to bottom. | — |
| 2.2–2.8 s | **BOB** slams in. The red sticker *LIFE IS A GAME. PLAY IT.* lands slightly crooked. | Same, top of screen. | — |
| 2.8–3.4 s | The **19 cut-out leaps** out of the 40 panel across the gutter and lands by the title. | Skipped; the jumper sits in its panel. | Static. |
| 3.4–5.0 s | The billing block types itself out: role, then real project names and collaborators. The minimap blinks once. | Billing block below the stack. The thumb bar appears. | — |

By second 5: a real face, humour, nine moments, seven named works and a clear way in. Any key, scroll or tap skips to the end state. Returning visitors start at the end state.

### 4.2 · Discovering the first project (Carryistic, Bob’s proudest)

1. **Hover panel 01** (78, night rays). It drops its duotone, the real photo pops, the label reads *01 · CARRYISTIC*, and the rest of the poster dims to 40%.
2. **Click.** The panel FLIPs to full screen. Within one second the real 78 photo sits full bleed.
3. **Match cut (option A).** Align 78’s ray origin with the ray origin on Carryistic’s cover and crossfade the real photo to a real capture of her site. Both ends are real; the cut is code. **Option B:** cut straight to a flat colour field sampled from Carryistic with a 6-second screen recording, the way Carry presents her own works.
4. **Mission card.** A skewed paper card snaps in: *CARRYISTIC · a portfolio film for the artist Carry · design & build: Bob · artwork & photography: Carry · 2026*, then **Visit ↗** and **How it was made**.
5. **Back** (Esc / swipe down) returns to the poster with panel 01 still lit.

Phone: tap lifts the panel, a second tap enters, the card is thumb-reachable, and swipe down returns. Reduced motion: a straight cut to the card.

### 4.3 · Moving between sides (Researcher · Builder · Wanderer)

The three personas become **three grades of the same poster** rather than three separate pages:

- **Researcher** (cobalt). Panels re-sort so 52 (Laidlaw poster), 09 (Literary Awards), 63 → Crossing Lives and the receipts lead.
- **Builder** (signal red). 34, 75, 26, 85 lead, with Carryistic, Asterwind and Eating Simulator.
- **Wanderer** (amber). The tiny-Bob landscapes lead, with *You are here* markers.

The switch is a GTA-style **character switch**: the camera pulls up out of the current poster to the minimap view (real coastlines, three blips), then drops into the next grade. It takes about 1.2 seconds, all in code. Phone: a long-press opens a three-way radial wheel under the thumb, or tap the persona tabs. Keys 1/2/3.

### 4.4 · When photography meets graphics (the replacement for “illustration becomes reality”)

Every edited panel keeps the untouched photo one gesture away. **Desktop:** drag a seam across the hero panels. **Phone:** press and hold (like peeking at a Live Photo). The interesting direction is **photo → graphic**: on entering a work, the real photo is pushed through a threshold or halftone and becomes that work’s colour field, as Carry’s works do with yellow.

### 4.5 · Entering the original room

At night the 41 panel (blue-hour quay) shows one lit window labelled *☾ SAFEHOUSE*. Clicking it zooms into the window. The window becomes the V1 room’s window (the room has three arched night windows), and V1 loads at `/room`. Leaving the room plays the cut in reverse.

### 4.6 · Daylight → night

Same layout and the same camera. On a schedule (local time after 19:00) or via a sun/moon toggle, the duotones regrade (cobalt → navy, red → sodium amber), paired panels swap to their night twins (55→22, 08→41), the grain lifts a little and the safehouse window lights. It takes 1.5 seconds. Reduced motion: an instant swap.

### 4.7 · Finishing and contacting

Scroll past the last work and the poster slides up into **end credits** on black: every collaborator by name, every role, CV highlights as credits. It closes on **76 → 47** (the sunset log silhouette, then the wider shot revealing the friend who took it: a thank-you to the people behind the pictures). Then a phone **rings**: caller ID is 46 (the wide-eyed selfie), *Bob is calling…*. **Answer** opens email; **Decline** says *fair, here’s the CV*. Underneath, always: plain links to email, CV PDF, GitHub and LinkedIn. Nobody has to play a game to contact you.

---

## 5 · References

| Reference | Take | Leave |
| --- | --- | --- |
| **Carryistic** (carryistic.vercel.app) | One real photo, one device, hard edits of real material, very few words | Her rays, her yellow/violet, her serif |
| **GTA VI trailers** | Real-feeling footage plus huge simple title cards; saturated day and sodium night; the confidence of one line of type | Logo, typography, any character likeness |
| **GTA V key art and loading screens** | Poster built from many tilted panels; characters breaking the frame | The painted rendering (we use real cut-outs) |
| **Persona 5 UI** (Atlus) | Snap timing, skewed cards, cut-paper energy, red/black/white | Its exact shapes and palette |
| **Saul Bass titles; *Catch Me If You Can* opening titles** | Cut paper, hard colour, motion on the beat | — |
| **Barbara Kruger** | Bold labels set over photographs | Political register |
| **Erwin Wurm, *One Minute Sculptures*** | Bodies answering objects, deadpan | — |
| **Martin Parr** | Saturated, warm, funny documentary colour | — |
| **Hannah Höch photomontage** | Cut-outs at clashing scales | — |
| **Bruno Simon’s portfolio** (bruno-simon.com) | Proof that a playable portfolio can still be clear about the work | 3D for its own sake |

---

## 6 · Higgsfield, honestly

What it is **for** under the rule:

| Use | Source → output | Purpose |
| --- | --- | --- |
| **Background removal, image** | Original photos → transparent cut-outs (already tested on 03, 19, 59; real pixels kept) | Cut-outs that break panel frames; the statue side quest |
| **Background removal, video** | Bob’s source videos and **Live Photos** → moving cut-outs | The jumper actually jumping, a statue answer actually happening. Real motion with no generation. **The most exciting test on this list.** |
| **Upscale (careful)** | Original photos only where the display size needs it | Never on faces unless the original already resolves them |
| **Reframe / outpaint: backgrounds only** | Extend sky or wall to fit 16:9 or 9:16 | Only empty sky, wall or floor; never people, faces or text |
| **Video editing and stems** | Bob’s clips → cuts, speed ramps, a beat-synced sting | The 5-second assembly sound and the end-credits reel |

**Not for:** repainting Bob or other people, generating environments, maps, project imagery, or in-betweens of Bob’s body.

**Experiment shortlist (once originals arrive):** (1) video cut-out of the 19 jump from its Live Photo; (2) cut-outs of 03, 54, 40, 59, 76 at full resolution; (3) the 55→22 pair registered for a day/night cut; (4) a 6-second Carryistic screen recording graded into the poster palette for 4.2 option B.

---

## 7 · The work, curated

Not equal weight. Three heroes, four features and an index.

| Tier | Work | Panel (photo → why) | Credit line |
| --- | --- | --- | --- |
| **Hero** | **Carryistic** (Bob’s proudest) | 78 → light radiating from behind a person, the same idea as her rays | Design & build: Bob · art and photography: Carry |
| **Hero** | **When Lives Span a Border / Crossing Lives** | 63 → between train doors, mid-crossing | Research: Jamie Ko (AsiaGlobal Fellows) · interactive visualisation: Bob |
| **Hero** | **Laidlaw Heat & Health** | 52 → the real poster, a receipt | Bob’s research, with supervision credited as Bob specifies |
| **Feature** | **Asterwind** | 75 → after-hours console glow; Asterwind is set in a studio after hours | Group project; Bob’s role to confirm |
| **Feature** | **Six Flights** | 34 → the darkroom safelight; Six Flights is short films | Course group project; roles to confirm |
| **Feature** | **Eating Simulator** (complete) | 26 → the fridge | Link needed |
| **Feature** | **Pocket Rain** | A water frame (86 or 58) → drinking water | GX Foundation story; Bob’s role |
| **Index** | Glutamate Atlas, GX Board Counter, Project Contraband, *The Day the Letter Came*, *off the clock* (GTA-ASCII), RegLens, Bob’s Room (case study) | — | — |

Notes:
- **Glutamate Atlas, Eating Simulator and GX Board Counter** did not turn up in a search of Bob’s public repositories or GitHub Pages. They need links, or they may be private.
- **The Crossing Lives site still opens with a “Work in progress” dialog.** Bob has said it’s finished; that dialog belongs in a separate fix on that repository.
- *off the clock* is Bob’s own GTA-inspired ASCII city. It is the most honest GTA reference available, because Bob made it.

---

## 8 · Decisions for Bob

1. **Does the poster (concept I) feel like you?** Open the prototype and hover. Not the final quality, just the idea: real photos, duotones, colour = here, cut-outs breaking frames.
2. **Duotones or full colour at rest?** Duotone at rest makes hover meaningful (Carry’s logic). Full colour at rest is warmer but louder.
3. **Which nine panels?** I picked 40, 78, 52, 63, 75, 34, 26, 03, 41 for their work pairings. Swap freely; each needs a reason linking it to its work.
4. **Carryistic’s entrance: option A or B?** A (78’s rays match-cut into her rays) is clever, but it rides her signature. B (her work presented on its own colour field, as she does) is more respectful. I lean B, with A kept for a later dare.
5. **Ending: is the phone call charming or too much?** The plain links stay either way.
6. **Who does the site need to win first:** admissions, people hiring you to build, or research supervisors? It decides which hero opens.
7. **Originals:** please share full-resolution files (and **Live Photos or videos** where they exist) for 03 19 26 34 40 41 46 47 52 54 55 59 63 64 65 69 70 75 76 78 85 22. Mark any that are reference only.

Once Bob picks, the next step is a bounded Codex brief for **one** scene, the poster at rest plus the hover on one panel, built from originals, with acceptance criteria at 1440×900 and 390×844 and in reduced motion.
