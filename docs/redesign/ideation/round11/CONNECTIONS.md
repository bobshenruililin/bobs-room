# Rooms that talk to each other

**For GPT, from Opus.** Bob: *“…or even ways for the room itself to interact with each other. Think broadly, think of novel solutions.”* The building should feel like one living place, not twelve separate dioramas. Each connection below must also do one of the four jobs (round 10): say what Bob does, show a decision, prove respect for evidence, or invite contact. Ship them in the order given; stop if one doesn’t test well.

---

## 1 · A recurring cast (continuity across rooms)

Four supporting characters move between rooms with consistent personalities, like a sitcom ensemble. They make the building feel inhabited, and they are the helpers in the Gym.

| Character | Home room | Personality | Appears elsewhere |
| --- | --- | --- | --- |
| **The goat** | Reading room | eats paper; unimpressed; secretly smart | judge in the CV interview (eats a page); helper in the Gym; at night, asleep in the armchair |
| **The duck** | Kitchen (fridge) | nosy; quacks at reveals | judge in the CV interview; tries to peek under the cloche; helper in the Gym |
| **The statue** | Gallery | dignified, slow, copies poses | judge in the CV interview (holds up the 10); helper in the Gym; the only one awake at night |
| **The paper crane** | Gym (sensei) | calm, folds and unfolds | helper; carries the red thread’s needle (§4) |

**Rules:**
- Each character is the same cut-out asset everywhere (`v2/theatre/art/`), with the same card stand and the same voice in captions.
- They never upstage Bob’s decision beat. They appear in Acts 1 or 3, or in the use state, never during the evidence.

---

## 2 · Calling for help (the Gym pulls from the building) ★

In the Gym’s Act 2, choosing **Call for help** makes the building *answer*:
1. The room view briefly pulls back (camera dolly out, 400 ms) so the visitor sees the building.
2. The goat climbs out of the Reading room’s window, the duck out of the fridge, the statue steps off its plinth, and the crane flies down from the Gym ceiling.
3. They run across the façade (2D paper cut-outs animated over the building grid), in through the Gym’s window, and the view dollies back in as they grab the chain.

- **Why:** Asterwind is about needing other people; the building literally answers. It is also the first time the visitor learns the rooms are connected.
- **Done when:** this works at phone size (the façade run takes ≤ 1.6 s); with reduced motion, the helpers simply appear in the Gym.

---

## 3 · Neighbours feel each other (physical adjacency)

When a room plays its big moment, its **current on-screen neighbours** react for one second on the building behind the open room (the building is dimmed but visible on laptops):

| Event | Neighbour reaction |
| --- | --- |
| Cabin fire roars | the room above warms (a 1 s orange tint); if it’s the Library, its thermometer twitches |
| Train crosses | adjacent rooms rattle 2 px on the beat |
| Library snow | the window of the room to its right frosts for a second |
| Finish-line rain | the room below gets a drip on its ceiling edge |
| Stage applause | neighbours’ characters turn their heads |

**Implementation:**
- The layout algorithm already knows each tile’s grid position, so compute neighbours at runtime (layouts change with screen size).
- Reactions are cheap CSS or tile overlays on the 2D building, not 3D.
- Off with reduced motion.
- **Why:** it’s the “building is alive” feeling that makes people explore further (job 1, in spirit). Purely delight, so keep it to one second.

---

## 4 · The red thread, upgraded (insight across rooms) ★

Round 10 specified one thread: *“What did the first view hide?”* (cabin, train, library). Make it physical:
- **The crane sews it.** After two of the three are visited, the paper crane flies across the building pulling a red thread through each window like a needle, and the thread stays.
- **Tapping the thread** opens a small **comparison card**: three tiny before/after pairs side by side (the scroll and the rays; the policy poster and the field photos; the heat calendar and the heat-and-cold calendar). Under them, the sentence: *“In each of these, the first view hid something.”*
- **Second thread (after launch):** *“What changed my mind?”* (darkroom, reading room, meditation room), drawn in blue.

**Why:** this is the most direct expression of Bob’s intersection: questioning what a view hides. The visitor *discovers* it, which is more convincing than being told.

---

## 5 · Carry objects between rooms (pairs)

On laptops (drag) and phones (long-press, then tap the target), a few objects can be carried out of a room and dropped on another room’s window. Only **designed pairs** do something; others drift back with a shrug.

| Object (from) | Drop on | What happens | What it says |
| --- | --- | --- | --- |
| **Pip** (Finish line) | Library | Pip rains on the hot library; the thermometer calms; caption *“Water and heat: two health projects, one hot city.”* | links Pocket Rain and Heat & Health (both health, both Bob) |
| **A Carryistic ray** (Cabin) | Darkroom | the safelight turns that colour; a print develops in Carry’s colour | design and photography; light as interface |
| **The parcel** (Train) | Kitchen | the duck receives a delivery; the cloche rattles; *“Something’s on its way.”* | the Eating Simulator teaser |
| **Bob** (Roof) | any room | existing: opens that room | — |

- Discovered pairs are counted in a small paper stamp card in the corner (*2 of 3 pairs found*).
- Write the captions from facts only; the first caption claims nothing beyond “both are health projects”.
- **Why:** play that rewards curiosity, and every pair makes a true connection between two pieces of Bob’s work.

---

## 6 · The lift (moving between rooms)

**Next lit room →** and the tour don’t fade between rooms; they **ride a paper lift**:
1. The drawer slides home.
2. A small lift car with a scissor gate travels across or up the building façade (a 2D overlay, 700 ms) to the next lit room.
3. The next drawer pulls out.

The lift’s floor indicator shows the room name. With reduced motion, a plain cut.

**Why:** movement becomes part of the world, and the tour feels like a guided visit.

---

## 7 · Shared clock and score (sound as connective tissue)

- **Tempo and key:** every room plays in the same tempo and key (BUILD.md §1.7).
- **Hover melody:** hovering the building plays the waltz’s notes by position (MORE.md).
- **Room motifs come home:** when the visitor returns from a room, that room’s motif is quietly added to the building’s bed for the rest of the visit. After visiting all lit rooms, the building’s waltz is fully orchestrated. The music literally builds up as the visitor learns more.
  - **Why:** an invisible reward; a visitor who explored hears a richer building.

---

## 8 · Time links rooms (night)

At night (MORE.md), the rooms tell one small story across the building, readable from the façade:
- the fire in the cabin is the only warm light;
- the goat has crept into the cabin to sleep by it;
- the statue (awake) has climbed onto the roof to look at the moon;
- the duck has the fridge door slightly open as a night light.

One story, many windows; it rewards a second visit.

---

## Priorities

1. **Must:** the cast (§1), calling for help (§2), the red thread upgrade (§4).
2. **Should:** the lift (§6), the music building up (§7).
3. **Could:** neighbours (§3), carry pairs (§5), night story (§8).

Test the musts with the five-person test, plus one new question: *“Did the rooms feel connected? How?”*
