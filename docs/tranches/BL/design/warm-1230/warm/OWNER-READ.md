# Glass's warmth: round where a hand goes. One page for the owner

2026-12-30, 13:50. This morning on atlas you said the warm soul was sucked out of glass, that things are square and cold, and that the old trouble was giant ellipses, which was never a reason to square everything. Since then the four versions were read side by side, a corner law was written, every part of it was built on 11.5.0 and read in Chrome's engine, and a critic who had no part in it opened all 68 demo pages and sent fourteen findings. All fourteen are folded in. Nothing is on the branch yet. Every figure here is in `DESIGN.md` with its file and line.

![the same controls in 11.3.1, 11.4.1, 11.5.0 today and 12.0.0 as planned: the capsules went in 11.4 and never came back](shots/four-controls-light.png)

![one page three ways, light: 11.5.0 today, with this patch, and with what comes in 12.0.0](shots/proto/page-1440-light.png)

![the same page in dark](shots/proto/page-1440-dark.png)

The pictures are the prototype's, taken before the critic read it. Where the proposal now differs from them the table says "not as pictured".

| | Today (11.4.1, which atlas runs; 11.5.0 has the same corners) | Proposed for 11.5.0 |
|---|---|---|
| Buttons, chips, toggles, badges, tabs | 6 px corners at every size, 4 on a badge | A capsule whenever it is one row. One that wraps to three lines keeps its one-row corner, so it is a rounded rectangle and never an ellipse |
| Fields, selects, headings that open | 6 px | 16, at every height. Round ends mean press; 16 means type or open |
| Cards, menus, popovers, tables | 10 px | 20 |
| Dialogs and sheets | 10 px | 28. The padding inside each stays what it is, so no page's layout moves |
| Tooltips and small cards | 10 px | 16 |
| What sits inside a card | 4 px, or the card's own 10 again | A picture or a loading block against the padding is 8, the card's corner less its padding. A card inside a card or a sheet is 16. Not as pictured: the prototype drew those inner cards at 8, and they were the squarest things on the page |
| The highlighted row in a menu and in a select | 4 and 6 px | 8 in every list. Not as pictured: the prototype made a select's row a full pill beside a menu's tile |
| Large shapes | no ellipse, and nothing round either | Nothing taller than 64 px draws a corner over 30, read on 378 boxes and on every demo page at desk and phone width. No rule draws an ellipse on a box that is not square |
| A tick box | 4 px | 4 px still. At 8 it reads as a radio button |
| Dark cards | An outline on black: the card is the page's own colour | The theme's warm brown card, as 12.0.0 already draws it. Question 1. Not as pictured: see the next picture, bottom right |
| A chosen chip, in light | White, paler than the chips that are not chosen, so it reads as the empty one | A deeper cream. Not as pictured: the prototype's was grey and looked switched off |
| A chip under your pointer | Nothing happens | It deepens, and deepens again when pressed, both eased in and out |
| The slider | Near black in light | The same for now. Question 2 |
| The Configurator's side panel | Square sections in a square frame | Sections run flush inside the round frame with a thin line between them. Not as pictured: the prototype left four small notches where square met round |
| A button whose words wrap | The first line touches the top edge | It keeps a space above its first line and below its last, 6 px at the usual size. One row is the same height as today |
| The line round atlas's dock that you called jittery | It stands still and then jumps, up to 24 px at once on /sci, and two equal turns of the wheel are drawn two different ways | The two ways become one. The jumps stay in 11.5.0. See below |

![dark cards in the four versions: an outline on black three times, and the warm card bottom right](shots/four-surfaces-dark.png)

**What 11.4 took, by name.** The corner, which is all of the squareness and comes back whole. The slider's amber. Half of the shadow under a card, which stays gone because you have asked for less shadow since. What was never there: a colour for dark cards, and any answer from a chip. 11.5.0 had already brought back cream cards and a honey primary button in light. Nothing is added in place of the pointer's gleam or the press's shrink, and no card moves on hover.

**The jitter by the dock.** The only thing glass draws there is the progress line round the dock's edge. It is moved by script, and /sci's own frames are long, so it stands still and then jumps. 11.5.0 fixes glass's own fault, that the same turn of the wheel was sometimes drawn at once and sometimes glided. The cure for the jumps is to slide the line by two movements that the browser plays by itself, off the busy thread. It is built and is the first change after 11.5.0. It has not been drawn in Safari, so it does not go in the tag. Once atlas's figures turn by story points, as you ordered, the line moves only in glides. The dock's buttons jumping while a page loads is the dock's and atlas's work.

**On your own pages.** Atlas and /eddiediff each write their own 4, 6 and 10 px over glass's, so none of this shows there until those lines are deleted. Atlas's session has the list, and its rc.13 is due on 7 January. A site that wants 11.4's corners keeps them with five lines.

## Three questions

Each has a default, and the work goes on with it unless you say otherwise.

1. **Dark cards: warm now, or with 12.0.0?** You looked mostly in dark this morning, and a dark card there has no colour of its own. Every word on the warm card still reads well: the weakest is 4.85 to 1 where 4.5 is the floor. It changes every dark page of the sites that use glass's card. Atlas paints its own dark paper and would not change.
   Default: warm now, in 11.5.0. Menus, popovers and dialogs follow in 12.0.0, because they float over other things and need their inks lifted first.

2. **What colour says "on"?** In light, the switch, the tick box and the slider are near black; in dark the switch and the tick box are violet and the slider a pale grey. The slider can turn bronze in light and amber in dark now, and it was built that way: the middle column of the second and third pictures. Then one card shows four colours for "on", and a site that set only its own accent colour would see its sliders stop following it. True amber in light cannot come back, because the slider has no knob and its end would be too faint to read.
   Default: 11.5.0 warms the chosen chip only. The slider, the switch and the tick box change colour together in 12.0.0, and you see that as one picture first.

3. **A button that is one row tall and as wide as a phone.** By this law it is a capsule, as the one-row dock is by your order of 29 December. On 19 October you said of a wide strip of text that a pill that large is too round, and from then a button wider than 320 px took a 12 px corner, 6 since 11.4.
   Default: a capsule. The other way is a small rule, and the build shows both.

## Not read yet

Safari, in any form. The run waited in the WebKit line twice today, three hours and then an hour and a half, and never got a turn, so nobody has seen these corners on an iPhone. 11.5.0 is not tagged until it has. The changes marked "not as pictured" are sums and have not been drawn. No site has been built against the patch.
