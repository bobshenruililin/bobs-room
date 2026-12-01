# The drawer theatre

[Play the cabinet](https://raw.githack.com/bobshenruililin/bobs-room/redesign/v2/docs/redesign/paper-theatre/index.html) · [Open the CV drawer](https://raw.githack.com/bobshenruililin/bobs-room/redesign/v2/docs/redesign/paper-theatre/index.html#stage) · [Give Claude the director’s prompt](PROMPT.md)

Bob’s CV gets the first performance. A paper lamp interviews him and a slip bearing the name of his award-winning poem slides into the light. The playbill and PDF are available as soon as the drawer opens. Turn the theatre over for the caricature. Move the pointer over the print or tap **Show photograph** to uncover the ceremony photo. **Cabinet** and browser Back put the drawer away.

![The CV drawer with the lamp, Bob and the writing sample beside the link to his CV](review/desktop.jpg)

[Watch the short visit with sound](review/cv-visit.mp4) · [See the phone layout](review/phone.jpg)

## Can the cabinet play Klotski?

Yes. Traditional Huarong Dao fits ten blocks and two empty squares in a 4 × 5 tray. This variation fits **twelve project drawers** by using a 2 × 2 CV block, one horizontal and two vertical dominoes, and eight single squares. That uses eighteen of twenty cells. The roof remains an independent introduction. The starting arrangement has a six-slide solution. [Classic puzzle layout, page 3](https://www.cs.toronto.edu/~axgao/cs486686_s19/assignments/assign1.pdf#page=3)

Choose **Slide puzzle** to move pieces by dragging, arrow keys or on-screen buttons. Try to move the CV to the bottom-centre exit. **Explore** opens any project in one click at any point and remembers the arrangement. Undo and Reset are available during play.

## What to judge in the prototype

- Can you follow the selected slot into the floating box? The curtains, backcloth, floor, puppet, lamp and sample sit at different depths. Browser perspective allows one illustrated puppet to work at both screen sizes.
- Does the interview tell you why you’re looking at a CV? A stranger should be able to name the writing sample, open the PDF and find the poetry entry. The other twelve drawers reuse the existing room posters, source pictures and project links for this interaction test.
- Does the portrait reward a second look? In the CV print, Bob’s head lines up with his position in the real ceremony photo. The source supplied on this branch is 768 × 1024. The phone and desktop previews use that file at portrait size.

## Two more plays to discuss

In Carryistic, the flame becomes the navigation. In GX Board Counter, looking twice becomes a way of correcting a machine. The final frame of each row comes from the actual project.

![Two three-frame storyboards following the log into Carry’s rays and the climbing frame into a corrected mosquito count](review/two-stories.jpg)

[Open Carryistic](https://carryistic.vercel.app/) · [Try the GX sample](https://gx-board-counter.vercel.app/) · [Read the other eleven story pitches](PROMPT.md#thirteen-little-plays)

## Rehearsal notes for the next builder

The shared repository has the illustrated cast and numbered source frames in [round three](../ideation/round3), the [existing stage score](../../../v2/music/rooms/stage.mp3) and the [source of the project links and credits](../../../v2/work/destinations.js). The dimmed cabinet, paper floor, shadows and animated props are browser elements. The source portrait stays in its original aspect ratio. The reduced-motion preference skips the pull and puppet movement.

Start the repository with `npm run dev` and open `/docs/redesign/paper-theatre/index.html`. The pilot is an independent page on `redesign/v2`. The original house still has its own main entrance. [CSS 3D transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style) · [Blender Grease Pencil](https://docs.blender.org/manual/en/latest/grease_pencil/introduction.html)
