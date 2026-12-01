# From the building to the work

[Visit Bob’s Room](https://bobs-room.vercel.app/) · [Watch a complete Side quest visit](https://bobs-room.vercel.app/docs/redesign/ideation/round7/side-quest-visit.mp4) · [See the Darkroom print](darkroom.jpg)

![The named windows and Meet Bob entrance](building.jpg)

## Two levels

Choose a window. A silent film plays once, then the same tab opens the work. The visitor can skip the film immediately. Keyboard activation works the same way. Reduced motion, Data Saver and media playback failures go directly to the destination. Browser Back returns to the building.

- **Meet Bob on the roof.** The swing opens Bob’s introduction. His rooftop, research and poetry pictures, the six museum photographs, contact options and a CV download are on that page. The museum link within the introduction scrolls to the photographs. [Meet Bob](https://bobs-room.vercel.app/v2/work/about.html)
- **Side quest.** Bob’s original crayon cutout gives the museum film his photographed pose, from the shoulders and palms to the position of his bag. The building preview crops in on the hand gesture. Selecting it plays the wide or portrait film and lands on the actual museum photograph. [Visit the exhibit](https://bobs-room.vercel.app/v2/work/gallery.html) · [Portrait film](gallery/phone.mp4)
- **Darkroom.** After the developing-tray film, the room holds Bob’s own photograph for three seconds. One sentence connects it to the decision about carrying chairs in Yan’s notebook. The notebook opens automatically. The visitor can open it immediately or open the original 3072 × 4096 print in a new tab. [Six Flights](https://six-flights.vercel.app/)
- **Stage and Kitchen.** Stage opens the CV itself. Kitchen opens a contact sheet with a prepared email subject for *Eating Simulator*. This is the room’s current destination while the public game URL is unknown.
- The remaining rooms open their linked interactive projects, research or original portfolio. Names are visible on the windows at rest. [Destinations and credits](../../../../v2/work/destinations.js)

## Film sources

The twelve returning rooms use short edits of the existing MAGI footage, selected from native 1920 × 1080 and 1080 × 1920 takes. Edits start on the nearest source keyframe and copy the encoded video frames into a streamable file. Cut lengths are 2.52 to 3.08 seconds. The archive at `?review=1` retains the longer interactive takes for direction reviews.

Both Side quest masters were already in production when Bob switched the wider film plan to MAGI. Those two Seedance 2.5 jobs produced 3840 × 2160 and 2160 × 3840 sources. The public cuts run 2.8 seconds. Large high-density screens request the 4K edit. Smaller screens receive the 1080 edit. The artwork uses the existing `p03b` character over a wax-crayon museum wall. Generation IDs are `7075fcf6-748e-420e-902b-31df97bfa8a4` and `9c2449f3-cfd6-4fa0-8aef-14e3f4ea1eef`.

Public film playback lives in [door.js](../../../../v2/door.js). The explanatory photo layouts remain reachable by their explicit archive links, including `?room=darkroom&stay=photo`.
