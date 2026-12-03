# How to make a scene · the method behind the Carryistic Turn

**For GPT, from Opus, 4 December 2026.** Bob played the Carryistic Turn you built from round 10 and called it *“a huge upgrade… it really shows our thought process.”* He wants that level in **every** room. This file teaches the method, so you can design the next scenes yourself and get better each time. The room-by-room plans are in [SCENES.md](SCENES.md); the 3D craft upgrade is in [CRAFT-3D.md](CRAFT-3D.md); rooms that talk to each other are in [CONNECTIONS.md](CONNECTIONS.md).

---

## 1 · What made the cabin work (a retrospective)

| Step | What we did | Why it mattered |
| --- | --- | --- |
| **1. Dig before drawing** | Read the archive (`Carryistic/direction/next-paths.md`) and found two things: Carry’s exact words and a countable fact (**74 flicks** to reach *Proud Daddy*) | The scene is built on evidence, not an idea about Bob. A number and a quote are the strongest materials |
| **2. Name the decision in 3 lines** | Noticed: 74 flicks. Changed: choose first, then watch. Whose call: Carry asked; Bob designed and built | If the decision can’t be said in three short lines, the scene will wander |
| **3. Find the carrier object** | The room already had a log; the problem was a scroll. **“The log was the scroll.”** | The transformation *is* the argument. One object plays both the problem and the solution |
| **4. Write the captions first** | Four captions: *Carry’s first portfolio was one long scroll.* → *A note slides under the door.* → *The log was the scroll.* → *Fifteen rays. One for each work.* | The captions are the story spine. If they read well alone, in silence, the scene works |
| **5. Make the visitor do the turn** | The visitor opens the note, then throws the log | Acting it out makes the decision memorable; watching it doesn’t |
| **6. End in something usable** | Every ray opens one of Carry’s real works | The transition explains a decision, then lets you use it |
| **7. Set the bar with a still** | One concept image (paper cabin, tissue fire) before building | Everyone builds toward the same picture |
| **8. Test the claim** | The five-person phone test: *“Name one thing Bob noticed or changed.”* | Charm isn’t enough; the scene has a job |

---

## 2 · The scene recipe (use for every room)

### Step 1 · Dig (30–60 min)
Look for **a quote** and **a number** in the real material:
- the project repo’s `direction/`, `docs/`, `review/` and README files;
- PR and issue discussions; commit messages;
- archived earlier versions; feedback notes;
- Bob’s diaries and posts.

Write down where each one came from. If nothing can be found, the room is a **personality** room. That’s fine; don’t invent a decision.

Where to dig, room by room:

| Room | Look in |
| --- | --- |
| Crossing Lives | `jamie-crossing-lives-site` (archive under `/review/`, history of the services chapter) |
| Heat & Health | `Laidlaw-Heat-Project`, plus Bob’s Laidlaw diary posts *Week 2–5* (linked from the report page) |
| Six Flights | `CCGL-Journal` (deploys six-flights.vercel.app), especially Yan’s notebook and the chair decision |
| Asterwind | `asterwind` (the nine scenarios, production handoff notes) |
| Pocket Rain | `GX-Foundation` (deploys dgs-pocket-rain.vercel.app) |
| Glutamate Atlas | ask Bob for the repo; the live site is glutamate-atlas.vercel.app |
| Bob’s Room | this repo’s `docs/redesign/` (rounds 1–10) and `claude/friendly-goldberg-hz1llh:direction/` |

Bob is the builder of Six Flights, Asterwind, Pocket Rain and Glutamate Atlas, and of everything in this table except the research itself.

### Step 2 · Three lines
**Noticed · Changed · Whose call.**
- Noticed is concrete (a count, a quote, an observation).
- Changed is five to eight words.
- Whose call names the person who asked and what Bob did.

### Step 3 · The carrier object
Ask: *what object in this room could be both the problem and the answer?* Good carriers transform; they don’t just appear.

| Problem object | becomes | Answer object |
| --- | --- | --- |
| a scroll | → | a log that becomes rays |
| a poster | → | turned around, a collage of field photos |
| a finish tape | → | yarn that becomes Pip |

Test: can you say it as **“the X was the Y”**? If yes, you have the scene.

### Step 4 · Captions (4 of them)
- **Act 1:** the first draft, in the past tense.
- **Act 2:** the evidence arrives.
- **Act 3:** the turn, the “X was Y” line.
- **Use:** what you can now do.

Maximum 9 words each. Bob’s voice: deadpan, specific.

### Step 5 · The visitor’s two actions
- **Open the evidence** (tap the note, the parcel, the diary).
- **Make the turn** (throw, turn, pull, develop).

Each has a stage prop **and** a button twin in the panel.

### Step 6 · Blocking sheet
Before modelling, fill this in for each act:

| Act | Seconds | Camera focus (laptop / phone) | Bob’s pose | Props moving | Light change | Sound | Caption |
| --- | --- | --- | --- | --- | --- | --- | --- |

### Step 7 · Concept still
Generate one still from the room’s current render plus the style reference [`../round10/board/proposed-paper-cabin.webp`](../round10/board/proposed-paper-cabin.webp). Use this prompt skeleton:

> *“STYLE: exactly the handmade papercraft miniature of the first reference (matte card stock, crayon texture, white card core on cut edges, warm key light, tilt-shift depth of field, room inside a pulled-out drawer with a brass handle). SCENE: [room] at [act 3 moment]: [carrier object transforming]. The cut-paper young man from the second reference [pose]. [Set dressing list]. No readable text, no extra people.”*

The four new examples in [`board/`](board/) were made exactly this way. Build toward the still.

### Step 8 · Build
- Set dressing first (CRAFT-3D.md), then choreography, then post.
- Reuse the shared engine: acts in `plays.mjs`, the Turn view in `turn-view.mjs`, the panel in `destinations.js`.

### Step 9 · Self-review (before you show Bob)
Record a 30 s phone capture and a laptop capture, then answer honestly:
1. Do the four captions alone tell the decision?
2. Does every marker reveal, change or open something?
3. Is the carrier object’s transformation visible at phone size?
4. Does it pass the **squint test**: blurred, is the silhouette of the room interesting?
5. Does the room have at least 25 dressing props (CRAFT-3D.md §2)?
6. Does the use state open the *exact* place in the real work?
7. Would Bob’s mentor learn one concrete thing?

If any answer is no, fix it before review.

### Step 10 · Test
Five people, a phone, 90 seconds; ask *“Name one thing Bob noticed or changed”*. Log the answers in `round10/test-results.md`.

---

## 3 · Anti-patterns (things that make a scene weaker)

- **A decision invented to fit a joke.** If the archive doesn’t support it, make it a personality room.
- **Decorative markers.** A dot that only wiggles something.
- **Required scrubbing or holding** to see the story. Interaction should *speed up* or *trigger*, never gate.
- **A summary instead of a moment.** “I built a visualisation” is a summary. “The poster turned round to show the parcels” is a moment.
- **Realistic materials.** If it isn’t card, crayon, tissue or Bob’s real photo, it doesn’t belong.
- **Flat repetition.** Twelve identical logs, eight identical books. See CRAFT-3D.md §1.
- **Generated pixels over evidence.** Posters, screenshots, documents and real people stay real.

---

## 4 · How you’ll get better (the loop)

After each room, add a short entry to [`LEARNINGS.md`](LEARNINGS.md):
- what you tried;
- what Bob said;
- what the five-person test showed;
- one technique you’ll reuse.

Re-read it before starting the next room. By the fifth room you should be faster and better than at the first.
