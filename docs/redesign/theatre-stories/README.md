# Small plays inside Bob’s Room

[Watch the six room entrances](entrances.mp4) · [Read the entrance and modeling plan](entrances.md) · [Watch the iPhone roof](roof-iphone.mp4) · [Watch the updated room details](room-details.mp4) · [Watch three earlier rehearsals](room-stories.mp4) · [Look through the stage stills](stages.webp)

Turn a room into a little set before it starts to move. The painted front pulls free first, the drawer travels to centre, and the panels fold down around the floor of the scene.

- **Crossing Lives.** Bob holds the apple between his fingertips, takes a bite and chews before the train brakes at Sheung Shui. The replay mark sits beside the apple, and the red handrail opens the original photograph. The open doors lead to Jamie Ko’s account of the store manager who goes across for lunch.
- **Answer the museum.** Bob poses. The statue waits a beat and copies him back. Six prints lift off and travel around it in the same 3D space. Each photograph is baked into the front of a single card. The Open Palms print opens that photograph, and the statue opens the collection.
- **The museum fridge.** Three small knocks give way to a crack of light. The duck pokes its head out, then jumps from the shelf onto Bob’s open palm. The cabinet, door liner, handle, shelves and their contents have separate geometry.
- **Roof.** The full original cut plays in its native aspect ratio. The iPhone view uses the 1080 × 1920 take. Once the colour turns, the last frame holds. Bob’s intro fills the card drawn into the film. Email, WhatsApp, Instagram and the CV sit on the surrounding colour. The building button brings the projects back.
- **Glutamate Atlas.** A brass magnifier rises from the book beside the goat. The brain illustration appears inside its glass. Clicking the lens opens the live synapse comparison.
- **Travel and Carryistic.** The atlas settles above the tabletop. The cabin log leaves Bob’s hands, comes to rest in the hearth and sparks a paper flame. The point beside Bob still opens the sunset photo after the throw.
- **The original Bob’s Room.** Duoji bounds out of the pixel doorway, runs around the platform and gives two short yips. His face and sitting pose come from the original room’s sprite.
- **Original photographs.** Each theatre has a source-photo point on a prop from the story, such as the scorecard, deckchair, or fridge. In the cabin, the point stays beside Bob as he throws the log.

## Open the model

[Download the articulated fridge as a GLB](fridge.glb) and import it in Blender with **File → Import → glTF 2.0**. The case, shelves and door are editable. The door hinge has its own short action. The browser builds the same model from [fridge.mjs](../../../v2/theatre/fridge.mjs). The download is independent of loading the room.

The detailed [MTR train reference](https://www.mtr.com.hk/en/corporate/projects/projects_ops_improve_train.html) informed the overhead route display, branching rails and hanging straps. The station name comes from the [MTR East Rail system map](https://www.mtr.com.hk/en/customer/services/system_map.html). For prompt-led experiments in editable 3D, start with [Higgsfield’s browser Scene Builder](https://higgsfield.ai/3d-jutsu-intro) or [its Blender add-on](https://higgsfield.ai/plugins/blender).

## What the link timing showed

These are individual Chromium traces from the live site. The first column measures from a click on the project button to the outgoing document request. The last column is when the destination document finished parsing.

| Project | Click to request | Destination first byte | Destination DOM ready |
| --- | --- | --- | --- |
| Crossing Lives | 13 ms | 337 ms | 1,049 ms |
| Six Flights | 23 ms | 455 ms | 681 ms |
| Asterwind | 7 ms | 510 ms | 810 ms |

The cold landing transferred about 1.5 MiB of same-origin resources in this run. The button traces show a separate wait at the receiving sites. In the prototype the train does its opening beat automatically, then offers a single tap through the doorway. Outgoing links show feedback while their destination loads.
