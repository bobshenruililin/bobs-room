# Round 2 · The Table

> **Next: [Round 3 · Kinetic Paper](round3/README.md)**, the direction Bob picked.

**Status, 30 November 2026.** Storyboard for discussion. It replaces the round-1 poster as the lead direction. Bob’s notes on round 1: the poster is eye-catching but reads as generated, with no thought behind it; he’s not “poppy” and prefers something classy; hand drawing and tracing appeal (Florence is a favourite); duotone is too extreme; full colour is good; each piece can have its own style, the way every Carryistic work has its own treatment; the site must impress **builders**. Bob designed Carryistic himself, so the rays are his own move, not hers.

Bob’s new idea, which this round builds on: **photos are thrown on the ground, each pops up into a caricature, and at the end the characters gather into a sign, like a GTA title.**

![Frame 1, rough: real prints on a warm table by day, the same table at night, and the phone pile](boards/05-table-frame1.webp)

Rough frame-1 prototype: [`prototype/table.html`](prototype/table.html). Real photos, no generation. The scatter still needs art direction.

---

## What the research says

| Source | Finding | Rule for us |
| --- | --- | --- |
| **Florence** (Mountains, Ken Wong) | All art made by hand. Simplifying the style makes every element more important and leaves room for the player in the story. ([ACMI](https://www.acmi.net.au/stories-and-ideas/sam-crisp-florence/), [Fzine](https://www.fzine.com/culture/ken-wong-mountains-interview-florence-creative-director), [Game Developer](https://gamedeveloper.com/audio/designing-i-florence-i-to-convey-the-ineffable-feeling-of-being-in-love)) | **Restraint.** Paper white, few lines, one gesture per drawing. Simplicity is what reads as human. |
| **Gorogoa** (Jason Roberts) | Hand-drawn in pencil over years. Built on comic panels inside a larger composition, and on breaking the borders between them. Panels combine to solve puzzles. ([Hyperallergic](https://hyperallergic.com/435191/gorogoa-jason-roberts/), [Wikipedia](https://en.wikipedia.org/wiki/Gorogoa)) | **Prints combine.** Drag one photo onto another and they connect: the statue onto Bob, day steps onto night steps. |
| **What Remains of Edith Finch** (Giant Sparrow) | Every family member’s story uses a different visual style *and* a different typeface to echo who they were. ([Slant](https://www.slantmagazine.com/games/what-remains-of-edith-finch), [God is a Geek interview](https://www.godisageek.com/2017/04/interview-with-ian-dallas-creative-director-on-what-remains-of-edith-finch/)) | **Each work gets its own style, taken from the work itself.** Bob’s twelve live projects already look completely different, so the variety is real rather than invented. |
| **Al Hirschfeld** | “My problem is doing this in the simplest line.” He hid his daughter’s name, NINA, in his drawings. ([Library of Congress](https://loc.gov/exhibits/hirschfeld/exhibition.html), [CBS](https://www.cbsnews.com/news/the-line-king-al-hirschfelds-incomparable-art)) | **The caricature is a line, not a rendering.** Hide **DUOJI** in every drawing as the site’s collectible. |
| **Pentiment** (Obsidian, Hannah Kennedy) | Flat, hand-drawn manuscript art. Custom fonts carry each character’s voice and change as you learn more about them. ([Game Developer](https://gamedeveloper.com/art/deep-dive-the-art-of-pentiment), [PC Gamer](https://www.pcgamer.com/how-pentiments-hand-crafted-fonts-give-pen-and-ink-a-voice)) | **Type is characterisation.** Each card uses its project’s own typeface. |
| **Unpacking** (Witch Beam) | A whole life told wordlessly through objects and where they’re placed. ([Game Developer / GDC](https://www.gamedeveloper.com/gdc2022/gdc-2022-unpacking-a-narrative-through-1-000-household-items)) | **The table is the biography.** What’s on it, face up or face down, and in what order says who Bob is. |
| **Tearaway** (Media Molecule, Rex Crowle) | Papercraft isn’t “low polygon”; it should celebrate paper: creasing, bending, tearing. ([Game Developer](https://gamedeveloper.com/design/the-media-molecule-identity), [Wikipedia](https://en.wikipedia.org/wiki/Tearaway_(video_game))) | **Pop-ups behave like paper.** A crease line, a fold shadow, a slight curl. Not a 3D toy. |
| **GTA key art** (Stephen Bliss, Rockstar senior artist 2001–2016) | Bliss illustrated the GTA covers, loading screens and promo art from GTA III to GTA V. ([GTA Wiki](https://gta.wiki/w/Stephen_Bliss), [IBTimes](https://www.ibtimes.co.uk/grand-theft-auto-artist-stephen-bliss-discusses-his-15-years-rockstar-games-1599910), [Dazed](https://www.dazeddigital.com/art-photography/article/71352/1/stephen-bliss-gta-grand-theft-auto-vi-gaming-artwork-rockstar-games)) | **Borrow the ensemble lockup, not the airbrush.** Characters gathered around one title is the GTA move; draw it in Bob’s line. |
| **Lost in Play** (Happy Juice) | Hand-drawn 2D animation, made by people from TV animation. ([Apple Developer](https://developer.apple.com/news/?id=n4w6zydm)) | Small idle loops (a blink, a shrug) are what make drawings feel alive. |
| **Photo-table portfolios** | Draggable “photos on a table” galleries already exist ([Codrops](https://tympanus.net/codrops/2014/01/28/scattered-polaroids-gallery/comment-page-4/), [Contra example](https://contra.com/p/MPgsBBMo-how-i-built-a-portfolio-that-doesnt-look-like-one)). | The table alone is not new. **The pop-up caricature, per-project styles and the lockup finale** are what make it ours. |

**How to avoid the “AI” look** (the lesson from round 1): AI tells are glossy rendering, airbrushed gradients, too much detail and generic faces. So: line first; flat colour; lots of paper; one consistent hand; the real photo visibly underneath, with the line *traced from it* on screen; and few drawings (about 9, not 90). Pick the hand by testing three styles on one photo before making a set.

---

## The storyboard

### S1 · The throw (0–3 s)

| | Desktop | Phone | Reduced motion |
| --- | --- | --- | --- |
| 0.0 s | An empty warm table. Soft window light falls across it at an angle (the light tells the time of day). Top left: **Bob Shen** / *I study global health and build things for people: sites, games and tools.* | Same, text at the top. | Table with prints already laid. |
| 0.4–1.6 s | A stack of prints lands from off screen, slides and fans out with real physics and real paper sounds (sound off by default). Two land face down: their backs read *Carryistic* and *Eating Simulator* in handwriting. | The stack lands as a loose vertical pile. | — |
| 1.6–3.0 s | The prints settle. One (40) is left slightly lifted, its corner catching the light: the first affordance. Hint: *Pick up a photo.* | The top print nudges up: *Tap.* | — |

All prints are Bob’s **real photographs**, full colour with a gentle print grade (matte, slight warmth, white border, handwritten number on the margin).

### S2 · The pop-up (the main interaction)

1. **Hover / tap:** the print lifts and its shadow grows.
2. **Click:** the print slides to the centre and tilts toward camera.
3. **The trace (about 1.2 s):** one ink line draws over the photo, following Bob’s silhouette and the one object that matters (the climbing-frame ring, the fridge, the poster). It is simple and Hirschfeld-like; visitors watch it being made.
4. **The lift:** the photo fades back into paper beneath the line; flat colour washes in; the figure **pops up off the print like a pop-up book**, with a crease and a fold shadow.
5. **Alive:** a 2–3 second idle loop. In 40 he flashes the hand sign; in 26 he presents the fridge; in 03 he answers the statue.
6. **Card:** the project name is set *in that project’s own typeface*, with role, year and **Open**. It is styled in the project’s visual language (below).
7. **Back:** the drawing folds flat and becomes the photo again.

**Flip the print** (button or drag a corner): the back of the photo carries *build notes* in handwriting, as real prints carry notes on the back: stack, timeline, one hard technical decision, repo link. **This is the builder layer.** Builders want to see how it was made, and the photo back is a natural place for it.

### S3 · Each work in its own style (the Edith Finch rule)

The caricature of Bob is always the same person and the same line, but each card takes its *project’s* visual language. That shows range and is honest because the styles already exist in his work:

| Print | Pops up as | Style source (Bob’s own work) |
| --- | --- | --- |
| 78 · night, rays behind him | Carryistic: Bob on black, rays fanning out, then the live site | The rays Bob designed for Carryistic |
| 52 · beside the poster | Laidlaw Heat & Health: ink line plus real chart, blue-grey research palette | The real poster and figures |
| 63 · between the train doors | Crossing Lives: soft isometric green, two cities | The visualisation Bob built for Jamie Ko’s research |
| 26 · the fridge | Eating Simulator | That game’s own look (link needed) |
| 75 · after hours at the console | Asterwind: warm candlelit paper theatre | Asterwind’s studio scenes |
| 34 · darkroom safelight | Six Flights: film still and title card | Six Flights’ trailers |
| A water frame (86 / 58) | Pocket Rain: crochet-soft pastel, Pip the raindrop | Pocket Rain |
| 41 · blue hour | The safehouse: **the V1 pixel room** | Bob’s Room V1 |
| 03 · answering the statue | Side quest: two-beat comic | Bob’s museum series |

### S4 · Combine (the Gorogoa move, optional depth)

Drag one print onto another and they connect: 03’s statue onto 64 opens the statue side quest; 55 (sunlit steps) onto 22 (night steps) turns the whole table to night. It isn’t required for navigation; it’s a reward for curiosity.

### S5 · Day → night

Day → night is the *light on the table*: the window beam slides off, a desk lamp clicks on at one corner, and the prints warm under it. At night a print of the pixel room appears that wasn’t there by day. Picking it up enters **the safehouse** (V1 at `/room`). Toggle top right; defaults to the visitor’s local time.

### S6 · The finale: the sign

When the visitor has popped up a few prints, or presses **See everything**, the caricatures hop off their prints and walk to the middle of the table. They arrange themselves around a hand-lettered **BOB**, an ensemble lockup in the tradition of GTA key art but drawn in the site’s single line. Each figure keeps its project colour. The lockup becomes the persistent header and the social share image. Clicking any figure in the lockup opens its work.

### S7 · Contact

The last object on the table is a **blank postcard**. Flip it: Bob’s handwriting, *Building something? Write to me.* Email, CV and GitHub links sit on the stamp. Plain links remain in the nav throughout.

### Phone

The prints land as a pile. **Swipe** the top print away to see the next (deck rhythm); **tap** to pop it up. The card sits at the bottom within thumb reach; swipe down returns. The finale lockup is vertical: BOB at the top, figures stacked below.

### Reduced motion

No throw, no trace animation. Prints are laid out; tap swaps the photo for the finished drawing in one cut. The lockup is a still image.

---

## Higgsfield in this direction

| Step | Input → output | Why Higgsfield |
| --- | --- | --- |
| **1 · Style test** | Original **40** → three caricature stills: **A** Hirschfeld/Florence line plus flat wash; **B** paper pop-up, cut layers; **C** “blocky” (needs Bob’s definition: chunky flat shapes, or low-poly 3D?) | Choose the hand once, on one photo, before making a set |
| **2 · Likeness lock** | The chosen style applied to 3 more originals (52, 26, 03) | Same face, same hand, across different photos |
| **3 · The pop video** | First frame: the real print on the table. Last frame: the approved caricature. Image-to-video, 2–3 s. | Bob’s request; used for the first pop each session. A code-built trace and fold is the instant, reversible fallback. |
| **4 · Idle loops** | Each approved caricature → 2–3 s loop (blink, gesture) | Life without redrawing |
| **5 · Cut-outs** | Background removal on originals (already proven) | Real-pixel figures for the throw physics and the S4 combine |

**Pass criteria for every caricature:** recognisably Bob next to his photo; line-led; no airbrushed gradients; no invented objects; and it holds up beside a real screenshot of the work.

---

## Decisions for Bob

1. **“Blocky caricature”:** chunky flat shapes (Florence/Hirschfeld), cut-paper layers (pop-up book), or 3D low-poly/voxel? The style test will cover whichever you mean.
2. **Pop video every time, or once?** I recommend the Higgsfield video on the first pop per session, then the fast code version, so builders browsing quickly aren’t slowed down.
3. **The lockup title:** **BOB**, **BOB SHEN**, or a phrase (*LIFE IS A GAME*)?
4. **Back-of-print build notes:** are you happy to write those in your own words? They’re the strongest builder signal on the site.
5. **Originals:** 40 first (for the style test), then 52, 26, 03, 78, 63, 75, 34, 41, 55, 22, 64, plus any Live Photos.
