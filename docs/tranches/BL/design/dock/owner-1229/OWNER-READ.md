# The dock: never square, one mark. One page for the owner

2026-12-30, 03:52. On 29 December you wrote that the dock should never be square, that a button should never show two rings, and that its motion and glass should follow iOS 27 on what Safari runs and stay fast. Since then the dock was studied, designed, built once as a prototype, and read by a critic who had no part in it. Nothing is on the branch yet: the build starts when pass 16 closes (`PASS-17.md`). Every figure here is in `DESIGN.md` with its file and line.

![your picture of 29 December](square.png)

![rest, hover, press and focus on three docks: 11.4.1 on top, the redesign branch in the middle, the prototype below](proto/shots/strip-states-light.png)

![the selected button in each of ten colours, light and dark](proto/shots/strip-tones.png)

The pictures are the prototype's. Where the proposal differs from them, the table says "not as pictured".

| | Today (11.4.1, what your sites run) | Proposed |
|---|---|---|
| The dock's shape | Round by default, and square four ways: a `shape` of rounded or card, a low corner token, a row that scrolls on a phone (its round ends swap for 10 px ones), and the redesign branch, where 10 px became the default | A capsule in every posture and every frame. A dock taller than one row keeps a one-row dock's round ends. No option and no token of glass's draws a square. Not as pictured: the prototype lost the capsule when a site set a bigger button (atlas's rail got a 34 px end where 36 is round), so the dock now takes its end from the row as it is laid out |
| The buttons | Round, but the theme toggle and the segmented choices have 6 px corners and the layer tabs 4 | Every button in a dock is a circle or a capsule |
| The selected button | A faint disc with a second ring round it, as in your picture. The button blurs the dock a second time, and that band is the ring. It stands 1.1 to 1.5 off the dock | One filled shape in the dock's ink, with its icon or word in the dock's own colour on it. No line, no ring, no blur of its own. It stands 16 to 1 off the dock in light and 9.5 in dark |
| Hover and press | A faint fill. On a selected button, a hover makes it weaker | A faint fill that fades in over 120 ms. On a selected button the fill deepens. Not as pictured: the prototype's selected button gave no answer |
| The keyboard's ring | A ring standing 2 px off the button, so a selected button shows two or three outlines | The ring lies on the button's own edge, in the button's own colour, so a selected button grows by 2 px and stays one shape. Not as pictured: the prototype drew it in the dock's ink, which round a coloured button is a second ring |
| A button's colour | None of its own | A site names one colour for a button and the selected one shows it, as you asked for the house. Glass sets how light it is, so its word reads 4.5 to 1 or more in light and in dark, on every colour |
| Choosing another button | The faint mark slides, and the page is laid out again on every frame of it | The old button's fill fades out, a faint capsule slides across, and the new button's fill fades in where it lands. Not as pictured: the prototype slid the whole black shape, which hid each icon it crossed for up to 150 ms |
| Opening and folding | Our script runs on every frame (15 of 15); on the redesign branch the page is laid out on 16 of 21 | The glass is one capsule seen through another, moved by two slides that the browser plays by itself: no layout and no script on any of 24 frames, in Chrome's engine. Safari has not read it yet, and nothing lands before the iPhone simulator has |
| Icons | 20 px in a 40 px button. The redesign branch draws 36, the nine tenths you ratified | 28 px, seven tenths: the largest square that stays inside a round button's fill |
| The glass | Blurs the page behind it | Firm, with no blur. Question 1 |
| The size | 6,952 lines; the redesign branch 6,801 | About 4,890. The script that drew the shape on every frame, 1,289 lines, goes. Your limit of 4,741 is about 145 lines away, and the layer switcher, which already leaves in 12.0.0, is about 135 of them |

You will also see these, and I'll send a picture of each with the build: icons at 20, 28 and 36 px side by side; the keyboard's ring at 2 px beside 3 px; a segmented strip on a page with the same one mark, without the thin frame 11.3.1 gave it; and a site that still asks for a square shape drawing a capsule from 11.5.x on.

## Three questions

Each has a default, and the work goes on with it unless you say otherwise.

1. **Firm glass, or frosted.** Today's dock blurs the page behind it. The proposed one does not: it is the dock's own colour at about nine tenths, which you asked for through atlas on 11 November, and it is the only glass the goo you ordered on 12 November can sit on. Your words of 29 December ask for glass like iOS 27's, and iOS 27's bar blurs what is behind it. A browser cannot give both in one dock. With the blur back, the day-and-night capsule can no longer part from the dock as one piece of glass, the goo cannot be built, and the dock loses its soft shadow. No Safari has yet drawn a blur inside the moving shape, either. Before anything lands I'll build both and show you them side by side, over text and over a picture, in light and in dark.
   Default: firm, with no blur.

2. **The green dot.** The dot beside the pen in your picture is a ring inside a disc too.
   Default: it becomes one filled dot, everywhere. The dot's other states (idle, active, success, warning, error, unknown) keep shapes of their own, so nobody has to tell them apart by colour alone.

3. **"The background of each item should be a true aurora object."** Did you mean the dock's button for each room, or the page behind it?
   Default: the page, which the aurora work builds, and the button keeps one flat colour of its own. An aurora moving under a word cannot keep the word readable on every frame, and it is drawn again on every frame.

From the same message, "scrolling sometimes expands the dock and jitters the page": the house's own code opens its dock when the page's scroll turns back up, so the opening is the house's rule. Nobody has read the jitter yet. The house session is asked for one reading.

## Not read yet

Safari in any form: the simulator's run of the prototype never started, and your own phone is the only place Safari 27.3 can be read. The proposal itself has no build: the pictures are the prototype's, which fails 50 of the dock's and the style sheets' tests, each waiting on a decision in pass 17.
