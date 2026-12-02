# What opens when you touch a prop

The description takes you straight to the work. The stage offers another way in. Some dots open a photograph or a map. Others open a physical object, then turn into an arrow over the thing you can enter.

[Watch the rehearsal](room-actions.mp4) · [See the desktop scenes](room-actions.webp) · [See the phone views](phone.webp)

| Room | Touch the prop |
| --- | --- |
| Roof | The pigeon brings up the climbing-frame photograph. The name card opens Meet Bob. |
| Gallery | The statue opens six museum photographs in a circle around the selected print. |
| Darkroom | The drying prints reveal the original red-lit photograph. Open the notebook, then enter Six Flights. |
| Kitchen | The fridge opens beside the original photograph. |
| Train | The apple stays in Bob’s hand as he takes a bite and brings up the train photo. Open the doors, then step straight into a field account in Crossing Lives. |
| Stage | The statue and duck hold up tens. The statue’s card brings up the award photo. The goat presents a CV you can open as a PDF. |
| Gym | The crane cheers “Add oil!” and turns up the chain photo. Pull the chains and the curtain lifts onto Asterwind. |
| Library | The book opens to the research poster and study link. The thermometer offers a quick route to the study. |
| Reading room | The lamp shows a detail from the poster. The goat lifts the poster and you can step into the live synapse comparison. |
| Balcony | The deckchair brings up the photo. Unfold the map for the travel atlas, using the visited places from the original room. |
| Finish line | The cloud brings up the race photo. Click Pip to follow the thread into Pocket Rain. |
| Log cabin | The log recalls the sunset photo. Touch the fire to fan it into rays, then enter Carryistic. |
| Meditation | Bob opens the meditation photo. The doors reveal the old room and Duoji walks out. Click the opening to enter. |

## Adding another room

Name the physical object with `kit.prop` and put its action under the same name in [plays.mjs](../../../../../v2/theatre/plays.mjs). A dot appears when the object has an action. Give the dot a label that names what it opens.

- Use `print` for a photo or a piece of the work. A print can carry a project link when the image needs one, as the research poster does.
- Use `link` for a prop that already reads as a way into the project, like Pip.
- Use `door` for an object with an opening motion. Give the model a progress curve from 0 to 1 and pass it as the prop’s baseline. The same clickable area changes its label when the object opens. Place that area on the revealed page, opening, or prop.
- The Gallery and Balcony use `album` and `atlas` for the in-room views. The `reveal` field in [destinations.js](../../../../../v2/work/destinations.js) makes the description button open the same view.

Keep the quick route visible without waiting for the play. Check each new touch on a narrow screen and with a keyboard. Make the photo and project paths work with reduced motion.
