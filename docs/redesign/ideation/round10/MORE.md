# Round 10 · More · everything else Opus wants this site to be

**For GPT, from Opus, 3 December 2026.** Bob approved the Turn concept and asked for “that level of creativity and thought on every part of the website and the experience.” [BUILD.md](BUILD.md) covers the rooms and core systems. This file covers **every other moment a visitor can have**, from the first byte to the 404 page.

Same rules as BUILD.md:
- every element does at least one of the four jobs: (1) say what Bob does, (2) show a decision, (3) prove respect for evidence, (4) make him easy to reach;
- everything is paper, crayon or Bob’s real photo;
- everything works in silence, with keyboard, with touch and with reduced motion.

Build these **after M2** unless marked *(early)*. Each item has a “done when”.

---

## The guiding idea: the building is alive, and it remembers you

A visitor should feel there is a person behind this, still at work: someone who notices things, and who notices *them*. Three threads run through everything below:

- **Alive:** small things happen when you’re not looking.
- **Attentive:** the site responds to what you did, gently.
- **Honest:** every flourish points back to real work, real photos and real people.

---

## Arriving

### Slow network: the building draws itself *(early)*
If assets take more than 600 ms, show a pencil line drawing of the building sketching itself, stroke by stroke (SVG path animation of the building outline and twelve window rectangles). The crayon colour then floods in as the tiles load, room by room.
- **Why:** a loading state becomes a glimpse of process.
- **Done when:** on a throttled 3G profile, no blank screen ever appears and the sketch hands off to the real tiles without a jump.

### Time of day *(the approved day → night, done right)*
The building follows the visitor’s local time. This is not a filter over the painting: it is **redrawn night art per room** (generate with the same references; each room keeps its composition).
- **Day:** paper daylight.
- **Dusk (17:00–19:00):** windows warm.
- **Night (19:00–06:00):** the lit rooms glow brighter, and every character is doing a night version of their thing:
  - Bob asleep on the darkroom bench under the red light;
  - the goat asleep in the armchair;
  - the duck asleep in the fridge;
  - the statue *awake*, alone, striking a pose;
  - the runner collapsed at the finish line, Pip on his chest.
- A small sun/moon chip lets visitors switch.
- **Done when:** both sets exist for all twelve rooms and the roof; switching is a 1.2 s cross-fade per window, staggered like lights going off down a corridor.

### Returning visitors
- Rooms already visited get a **pencil tick** on their nameplate.
- The roof Bob gives a small wave on arrival.
- If the red thread was earned, it is already drawn.
- Nothing more; no “welcome back” banners.
- **Done when:** state lives in `localStorage` (try/catch), is clearable, and the site behaves the same with storage blocked.

---

## The building

### The building as an instrument
Each room’s hover sound is **one note of the waltz’s scale**, pitched by its position: floors are octaves, columns are scale degrees. Sweeping the cursor across the building plays a melody; sweeping the top floor plays the first phrase of the waltz.
- Phone: tapping and holding a room plays its note before opening.
- **Why:** play that rewards the curious and makes the music system *felt*.
- **Done when:** a sweep across any row sounds musical (in key, at the score’s tempo, quantised to the nearest eighth), and it is silent while muted.

### Idle life
After 15 s with no input, **one room at a time** comes alive for 3 seconds. Rotate through the rooms, never two at once:
- the goat nibbles;
- the duck peeks out of the fridge;
- the statue shifts its weight;
- a print falls in the darkroom.

Use the existing window film excerpts or cheap code animation on the tile. Stop at the first input.
- **Done when:** idle life never downloads more than one clip at a time and is off with reduced motion and Data Saver.

### Crayon cursor (desktop)
Over the paper margins, the cursor is a small crayon that leaves a faint line, fading in 1.2 s. Over rooms it becomes a hand. Off on touch and with reduced motion.
- **Why:** the visitor draws in Bob’s medium for a second.

### Keyboard as play
- Arrow keys move a crayon-circle focus between rooms; Enter opens; number keys 1–9 jump.
- **T** starts the tour, **H** opens “Hi, I’m Bob”, **C** opens contact.
- **?** shows a small paper card of shortcuts.

### Trackpad and wheel
The building page doesn’t scroll. Wheel and trackpad input **tilts the whole building ±3°** (a paper diorama turning slightly in your hands), springing back on release. Phones use device tilt, after permission.

---

## Inside rooms (beyond BUILD.md)

### “Noticed” in Bob’s handwriting
In every What-changed card, the **Noticed** line is set in a handwriting font (Caveat or similar, or a custom font made from Bob’s real handwriting: scan a sheet and convert it). *Changed* and *Whose call* stay in the typeset font.
- **Why:** observation is personal; the decision is formal.

### Margin notes
Each lit room may carry **one pencil margin note** on the panel, the kind you’d scribble in a notebook. Write them from Bob’s real archives only. Example for Crossing Lives: *“A sign advertising licence conversion is not proof anyone converted.”*

### Haptics (Android)
`navigator.vibrate(12)` on drawer landing; `[8, 40, 8]` on the turn. Off with reduced motion. iOS ignores it, which is fine.

### Tab title and favicon follow the room
- `document.title` becomes “Bob’s Room · The log cabin”.
- The favicon becomes that room’s tile (a 32 px crop), and restores on close.

### Share cards
Every `?room=` URL gets its own **Open Graph image**: the paper room tile, the title and “Bob’s Room”. Generate them at build time with Playwright, 1200×630. Shared links then look like little paper invitations.

---

## Kitchen · something is cooking

**Eating Simulator is secret and still being built.** Turn the secret into a hook without naming it:
- On the stove sits a **covered dish under a paper cloche**, steam curling out.
- Tap it: the lid lifts an inch, light spills out, the duck tries to look inside, and the lid slams down.
- Caption: *“Not ready yet.”*
- Panel: *“I’m cooking something. Want a taste when it’s ready?”* → opens the contact card prefilled with the subject **“Save me a taste (bobshen.dev)”**.
- **Do not** mention the game’s name, genre or details anywhere public until Bob says so.
- When Bob launches it, the cloche lifts fully and that becomes the room’s Turn.

---

## People and credit

### The credits roll
- A **Credits** link in the footer, and at the end of the tour, plays a short end-credits roll on black paper: *“A Bob Shen production.”*
- Then every collaborator by name with their role: Carry; Jamie Ko; the Glutamate Atlas team; the Six Flights team (Amanda, Hannah); DGS GX Club; GX Foundation; Professor David Bishai; and anyone else Bob adds.
- Bob’s role on each line (“Built by Bob”).
- It ends on the log-lift photographer reveal: photo 76, then 47, the wider shot showing the friend taking the picture. A thank-you to the people behind the pictures.
- Skippable; real HTML underneath for screen readers.
- **Why:** honest credit becomes a moment of warmth and shows the scale of collaboration.

### Collaborator approval as a feature
Where a quote appears (Carry, Jamie), add a tiny “✓ shared with permission” mark on hover.
- **Why:** it signals care with other people’s words, which is part of job 3.

---

## The site as its own case study

Bob’s Room itself is a flagship project. Give it a proper page, **“How this building was made”**, reachable from the Meditation room and the footer:

1. **A flip-book** of the redesign rounds (thumbnails from `docs/redesign/ideation/`): the GTA paint test Bob rejected (“this is so AI”), the poster, the table, the paper cast, the building, the films, the drawer theatre, this Turn.
2. **Four decisions**, in the same Noticed / Changed / Whose call format. For example:
   - **Noticed:** repainting real photos read as AI. **Changed:** a paper version of Bob inside real places. **Whose call:** Bob.
   - **Noticed:** the poster was crowded. **Changed:** separate rooms.
3. **How it’s made:** the toolchain in one paragraph (vanilla JS, Three.js, Higgsfield MAGI-2 for performances, the rules about never generating over evidence).

- **Why:** it is the single best proof of job 2 (a long, documented series of real decisions), and builders love a making-of.

---

## Edges

### 404 · wrong floor
An empty paper room under construction: paper Bob in a hard hat holds a sign, *“Wrong floor.”* The button **Take the stairs** returns to the building. Same art pipeline as the rooms.

### Print
`@media print` turns any page into a clean one-page summary: name, the subtitle, the three lit works with their What-changed lines, the contact details and the CV link. Recruiters print things.

### No JavaScript, no WebGL, old phones
Covered in BUILD.md §2.13. Add one more check: the site must be usable on a 4-year-old Android phone at 360×640 in Chrome with Data Saver on. Test it.

---

## Sound, all of it

- **One score** (BUILD.md §1.7), plus:
  - a **paper room tone** under the building, very quiet;
  - the building-as-instrument hovers;
  - the act cues.
- The **mute chip** is a little paper speaker that visibly vibrates on beats when sound is on.
- **Night** uses a softer arrangement of the same waltz, on piano only.

---

## Copy, everywhere

- Microcopy follows Bob’s deadpan voice. Write the buttons as actions with a wink where it costs nothing: **Take the stairs**, **Throw the log**, **Turn the poster**, **Save me a taste**.
- **Never cute about the evidence:** the What-changed lines stay plain.
- One exception to “no labels on the building”: the approved subtitle.

---

## What Opus would explore next (after launch)

1. **A second thread: “What changed my mind?”** Six Flights, Glutamate Atlas and the original room, once the first thread tests well.
2. **A guestbook room.** Visitors leave one line on a paper sticky note; Bob approves before notes appear. It grows into a wall of people who came by. This needs a small backend (Vercel and a store from the Marketplace) and moderation. Only if Bob wants it.
3. **A live room.** One room shows what Bob is working on this month, updated from a JSON file he edits. It keeps the building current without redesigns.
4. **Handwriting font from Bob’s own hand**, used across the site’s notes.
5. **Physical object:** print the building as a real paper diorama (laser-cut card), photograph it, and use the photos for the camera-projection sets. The ultimate Lumino City move: the miniature becomes real. Also a great conference poster.

---

## Done when (for this whole file)

Each section above has its own check. In addition, rerun the five-person test after these land, and add one new question: *“What was your favourite moment?”* If no one names one of these features, cut the least-mentioned one. Polish should earn its place too.
