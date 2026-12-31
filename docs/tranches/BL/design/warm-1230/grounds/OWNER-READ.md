# The grounds: a field that answers the hand, and paper that is ruled. One page for the owner

2026-12-30, 22:23. This morning you wrote that the constellation "is not interactive with your cursor, is too clustered, and looks awful", and that the grid paper "needs to be animated and more well defined". Since then both were studied, designed, built once as a prototype, and read by a critic who had no part in it. Nothing is on a branch yet. Every figure here is in `DESIGN.md` with its file and line.

![your picture on the left; the same 293 school units as the home page draws them today on the right](shots/fault-1-heaps-close.png)

![the prototype's field on the same school units, 64 px apart](shots/proto/whole-1440-light-places.png)

![grid paper today, glass's own](shots/proto/today-1440-light-paper.png)

![grid paper in the prototype](shots/proto/whole-1440-light-paper.png)

The pictures are the prototype's. Where the proposal differs from them, the table says "not as pictured". The tabs and buttons in them are the old square ones; the page is restyled with the warm corners before you see it running.

| | Today (what your sites run) | Proposed |
|---|---|---|
| Where the dots stand | Atlas's home draws all 293 school units where they are, and 65 of them stand within 7 px of another. Glass's own live field drops its dots at random | No dot nearer another than the spacing the site sets: 36 px on atlas's desk page, 28 on a phone. Every dot is still a real school unit, and none is moved or made up. Where two are too close, the one atlas lists first stays, so a district can outlast a charter school. North Carolina does not fill a rectangle, so about four tenths of the window stays open: that is the map |
| Links | Links between near dots only, which knot inside the heaps | Each dot reaches to its neighbours, further where the country is open; two links a dot on atlas's page, none crossing another. Not as pictured: the prototype reached one fixed distance and left 64 of 119 dots with no link, which is the speckle in the second picture. By sum it is now 2 of 119 |
| Size and depth | One size and one ink. In your picture the dots are 8 px where atlas asked for 3.5 | Three sizes (2.5, 3.5 and 5 px, or the site's own) and three strengths: the near dots are larger, inkier and move a little more. Drawn in the page's own pixels, so a browser cannot scale them with the field |
| Colour | Glass's own dots are near-grey; atlas's home sets its own ink | A warm brown on light paper and a warm cream on dark, or the site's own ink. The strength is worked out from the page's own colours |
| At rest | Atlas's home: three layers on slow loops, and the whole state crossing the screen. Glass's live field: dots drift in straight lines and bounce, twice as fast on a 120 Hz screen | Each dot turns slowly round its own place and comes back, the same on every screen. Question 2 is about the crossing |
| Under the cursor or a finger | Atlas's home: nothing changes. Glass's live field: dots turn toward the cursor and stay; after two minutes 21 of 64 are heaped under it | Dots near the hand lean up to 6 px toward it and ink up, their links ink up, and three lines join the cursor to its three nearest dots (question 1). It is felt in a tenth of a second and is gone 0.6 s after the hand stops. It works behind text and buttons, and for a finger. Not as pictured: on the real map the prototype moved nothing by 3 px at 4 pointer places in 10. The reach now grows where the country is open, and by sum something moves at 9 in 10 or more |
| Words over it | The page's ink over a dot reads 3.96 to 1 in light and 1.56 in dark | 4.5 to 1 or more. Dots and links keep 24 px away from any heading or caption the page marks |
| The paper | Glass has no grid paper of its own, only a class that paints four gradients. Atlas's is its own: 24 px squares, one weight | A part of its own: a warm paper (cream in light, a brown-black in dark), 24 px squares, a fine line and every fifth line heavier |
| How well defined | Atlas's lines stand 1.10 to 1 off the paper, all one weight. Glass's class reads 1.17 and 1.51, the one you called "too much" on daraksha. keyframes.js, which you named as the model in June, reads 1.06 and 1.25 | 1.08 and 1.30 in light, 1.10 and 1.40 in dark. Not as pictured: the prototype drew 1.06 and 1.13, fainter than all three, which is the last picture. A heavier line under a small quiet caption would take it below 4.5 to 1, so behind a caption the page marks, the heavier lines drop to the fine weight |
| Sharpness | "A blurry mess" was your word for it in June | Every line on whole screen pixels at the usual screen scales. At a browser zoom of 110 % the browser draws lines of two widths, which a still grid cannot cure |
| Alive | Still | Ruled in across the page once, in 0.9 s. It turns one square with each story point, the way the reader went. It bows up to 4 px toward the cursor. Between those it is still (question 3). Not as pictured: the prototype's bow left a pale square on a site whose paper is not glass's, and looked bleached on an ordinary 1x screen. It ships only if it passes at every screen scale in both browsers; if not, the paper ships without it |
| Reduce Motion, a hidden tab | | A still, finished picture: every dot on its place, every line drawn, no answer to the hand. Nothing draws off screen or in a hidden tab |
| Cost | Glass's live field draws 120 times a second at rest | 30 times a second at rest, and the paper runs nothing at rest. In Chrome's engine on this Mac the two add 0.1 ms a frame while the page scrolls. Two things are over their limit and wait: the paper's bow (1.1 ms against 0.5, on a fix already written for 11.5.0) and a field of 1,024 dots, so the most dots comes down to about 400 |

You will also see, each with the build: the paper at three strengths side by side in light and dark (today's, the prototype's, the proposed); atlas's own stand-in for the constellation, which goes on its site first and which glass's replaces whole; and the first fixes to glass's live field, which no site of yours mounts yet, so they change nothing you can see until atlas's home takes the new field.

## Three questions

Each has a default, and the work goes on with it unless you say otherwise.

1. **At the cursor.** Glass's live field today draws a line from the cursor to every dot near it, a dot under the cursor, and a ring that spreads on a tap. Atlas's stand-in keeps the lines, to the three nearest dots, with no ring.
   Default: three lines, no dot, no ring. Say "nothing" and the lines go as well; say "keep the ring" and it stays. A minor release is meant to take nothing away, so these fixes land once you have answered.

2. **Atlas's home page.** Today the whole state crosses the screen in 140 seconds: that was the answer to your "too small and frozen" in November and "confined to the viz area" in December. Atlas's stand-in for Sunday stretches the state to fill the window, so every unit is in view and the outline is no longer North Carolina's, and each dot turns in place within 2 to 4 px.
   Default: as atlas's stand-in has it. The other is the state in its true shape, crossing as it does today; glass then builds the crossing into the field, so the cursor still lands true while it moves. You can see both running: today's site and atlas's stand-in.

3. **The paper at rest.** It is ruled in, it turns with each story point and it bows under the cursor. Between those it is still, and on a phone page with no story points it is still after its first second.
   Default: still. The other is a swell: the heavier lines fade by a third and come back, once every 16 seconds. A drift of the whole sheet is left out, because it would run lines under every word.

## Not read yet

Safari in any form, and an iPhone: this lane's turn on the Safari line is held until 11.4.2 is tagged, and it is not tagged. Everything proposed here that differs from the pictures is arithmetic so far and has not been drawn in a browser. Nobody has seen the dock's glass over a moving ground.
