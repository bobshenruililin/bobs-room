# From a scene to a project

[Watch the Reading room visit with sound](https://bobs-room.vercel.app/docs/redesign/ideation/round9/reading-visit.mp4) · [Enter the Reading room](https://bobs-room.vercel.app/v2/?room=reading) · [Download the editable arrangements](scores/)

The goat noses a lamp. It flares. The cut holds on Bob’s photograph of the goat on his shoulder, beside the question “What if a signal stayed on?” The next link opens the poster’s actual comparison. Drag the divider to see where glutamate clears and where it lingers. The preview on the link comes from the poster team’s own illustration. [Glutamate Atlas](https://glutamate-atlas.vercel.app/#compare) · [Original poster artwork](https://glutamate-atlas.vercel.app/assets/after-the-pulse.jpg)

The short films still play automatically. Eleven rooms now hold on a photo, the reason for the scene, the project credit and one action. Visitors take as long as they want. The other two rooms open directly to the introduction or the photographs, which already tell their own stories. The kitchen’s action opens a contact sheet for the game.

## The music

Each cue borrows the rising notes or the descending answer from the entrance waltz. In the Reading room a music box plays the phrase and a celesta repeats one high note after the first voice goes quiet. In the museum two plucked phrases answer each other like the open palms. The kitchen plays the tune in clipped clarinet notes. On the train, the guitar keeps moving beneath an accordion. [Reading room](https://bobs-room.vercel.app/v2/music/rooms/reading.mp3) · [Kitchen](https://bobs-room.vercel.app/v2/music/rooms/kitchen.mp3) · [Train](https://bobs-room.vercel.app/v2/music/rooms/train.mp3)

Visitors can turn on music from the building or any scene. The choice follows them for the tab’s session. Each room plays its own cue once. Stop music switches off the next room too. Reduced motion and Data Saver take the visitor to the same note or local destination immediately.

## Change a project

Keep the room ID when changing what it opens. In the [destination list](../../../../v2/work/destinations.js), edit the title, bridge, credit, action and URL. Start with something the visitor actually saw in the cut. Explain one choice behind the work. Name what the visitor can do at the destination and distinguish Bob’s contribution from his collaborators’. An optional preview is a local image beside that link.

For example, replacing the Reading room’s poster would mean changing the Reading room destination entry, removing its synapse preview and updating the text shown on its window in [the building](../../../../v2/index.html). Keep the existing room address and replace its photo or musical cue only if the new work calls for it. Photo IDs are in the room’s `ph` list. The cue lives at `v2/music/rooms/reading.mp3` and its editable source is [reading.mid](scores/reading.mid).

For a new window, give the room a stable ID in the [film settings](../round3/room-films.js), link its art and photo in the building, provide the corresponding film cuts, and check how the extra window fits the layout. Try the visit with a phone, a keyboard and sound off. Check that the next link opens precisely what the sentence promised.
