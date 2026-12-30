# The dock: one page for the owner

2026-11-15. The dock's new carrier has been built three times, measured in both engines (Chromium and Safari's, through Playwright WebKit; real Safari is still unread), challenged twice, and amended again today. It is not finished: no test passes in both engines with its counter-test read. This page says what you will see when it is, where it stands today, what was cut and why, and seven questions.

The strips are today's build. In each, v11.0.1 is above and the build is below, in Chromium and in Playwright WebKit, which draws the glass without its blur and is not what Safari shows, with the change held at seven points.

![the fold, before and after](fold/strip-fold-2.png)

![a layer change, before and after](fold/strip-swap-2.png)

## What you will see

- **Rounded, always.** The dock is a full stadium at rest, open, and in every frame between, and a one-seat dock is a circle. The ending you saw go "to a square and then to a circle" is one shape narrowing: read in pixels today, the outline stays within three quarters of a pixel of a true stadium all the way through the fold. A folded filter dock that carries words ("Filters · 3") is a pill as wide as its words. One place is not right yet, and it is question 5: in a dock taller than one row, the corner of the content pokes past the curve.
- **Nothing lands in one frame.** Width and height glide together on one spring. The open controls stay where they are and fade under the closing edge, and the folded face fades in after them: out, then in, never one printed over the other. For about two frames between them the dock holds almost nothing. That dip is question 7.
- **It stays a while after you leave.** 6 s, and longer the longer you stayed, up to 12 s. Come back while it is folding and it turns round from wherever it is, keeping its momentum.
- **It does not open by accident.** A page scrolling under a still pointer opens nothing; today that opens a dock in Safari. And a dock you closed with Escape stays closed until the pointer leaves and comes back.
- **A press anywhere else closes it at once**, menus and all. Escape closes an open menu first and the dock second.
- **Whatever the dock opened keeps the dock.** A menu, a list, a popover or a dialog opened from a dock button holds the dock open with nothing for a site to set, and focus goes back to that button when it closes.
- **A layer change is one movement.** The dock resizes on the same clock, the old layer fades in place, and the new one arrives from the side it lives on. Going back mid-change turns it round where it is, with no jump.
- **The controls dock.** One small round dock in a corner for a page's own controls, your "controls button that is a dock, too". On a phone it folds to one seat. It is the same piece for a figure's filters, a canvas's tools and the theme toggle, so no site builds its own. It lingers 3 s, not 6, so a page of figures does not fill with open docks.
- **A page with one control shows that control.** It does not fold to a glyph that costs a press to reveal the one thing behind it.
- **When the icons do not fit on a phone**, the current page's name gives way first, so every icon shows, and only then does the dock scroll. This one is ruled and not built.
- **The reading-progress rim** follows the dock's outline, folded and open, and through the change. Ruled and not built.

## Where it stands

On the third build, every test in both engines: the fold and the unfold pass on the pill, the rounded and card docks, atlas's rail, the layered docks, a held slider, the controls dock at all four corners, and the daraksha, sci-report, fourier and keyframes compositions. 110 of 114 travels pass in Chromium and 109 of 114 in Playwright WebKit, which draws the glass without its blur. Turning back during a fold works in every case tried. A press outside closes the dock within a frame or two, and a scroll no longer opens it in either engine.

Cured today, and read in both engines:

- A worded folded face was being squeezed into a circle with its words spilling out. It is now a pill that fits them.
- The one-seat controls dock was 48 by 52 at a mouse pointer. It is a 52 px circle.
- Menus, lists and popovers did not hold the dock: it folded under its own open menu. They hold it now.
- Going back in the middle of a layer change made the old layer jump by up to 9 px and then stall. It does neither now.
- A quick third layer change left the dock unreadable for over a tenth of a second. That is halved.
- A dock closed with Escape reopened on the next pixel of pointer movement. It stays closed.
- A window resize during a fold (which Safari on a phone fires whenever its toolbar hides) snapped the dock shut in one frame. It glides on.
- On a right-to-left page the icons were clipped to a sliver for the whole travel. They show.

Still failing:

- Turning back at the exact middle of a fold, or late in a layer change, leaves the dock nearly empty for 60 to 98 ms. It is the dip of question 7, held longer.
- The current page's seat moving twice in quick succession in a scrolling dock on a phone.
- One seat that vanishes a frame or two early where a pinned seat slides over it.
- An icon added to or removed from an open dock appears and disappears in one frame.
- **Found today:** at phone width under touch in Playwright WebKit (without the glass's blur, and not what Safari shows), keyframes's transport dock cannot be opened by touch at all. Every earlier WebKit "phone" test was pressing with a mouse. The rule is written (a dock with nothing to tap stays open on a phone) and not built.

Not yet done: a whole pass of every test on today's build (today's changes were read on thirty cells), and the release checks of the versions already shipped.

## What was cut, and why

- **The theme seat parting from the dock with a neck.** Three ways of drawing the neck were built. None reads as one piece of glass, and the last is worst in Playwright WebKit, which draws the glass without its blur. In 11.2.0 the theme toggle is a round dock of its own beside the main one; the fusing waits for 12.0.0 and one Safari test that says a neck can be drawn.
- **Names that appear beside an icon and shift the others.** Built twice, the name printed over the next icon and gave a phone nothing, and it made every icon move on every hover.
- **Two docks side by side that move each other.** The controls dock in its corner replaces that arrangement.
- **A "More" button for icons that do not fit.** Which icons hide behind it is a choice each site would have to make, and you asked for one rule.
- **Test limits that could not fail, or could not pass.** Earlier, limits written for a 120 Hz screen. Today, four that passed by construction: a corner test that compared the code's number with itself and never looked at a pixel, an "empty dock" test that counted a layer at 12 % strength as showing, a shadow test that counted one line of CSS, and phone tests driven by a mouse. Each now reads the thing itself.

## Seven questions

Each has a default, and the work goes on with it unless you say otherwise.

1. **The theme toggle.** May 11.2.0 ship it as its own round dock, with the fusing held for 12.0.0 behind a Safari test?
   Default: yes.

2. **Names for the icons.** Should a name show above the icon, as the macOS Dock does, on hover and on a press and hold on a phone, with the dock staying the same size and nothing shifting?
   Default: yes. It comes with the Tooltip work, not with this dock release.

3. **A brush.** A pointer that only crosses the site's dock opens it for the full 6 s. Should a brush keep it open for less? And is 3 s right for a controls dock over a figure?
   Default: 6 s for the site's dock, since your latest word asked for longer; 3 s, growing to 6, for a controls dock.

4. **A figure's controls dock.** When the pointer reaches it, does the whole dock open at once, with no seat unfolding one by one under the pointer?
   Default: yes, the whole dock, at its one size.

5. **A dock taller than one row.** Your "Rounded." makes it a full stadium, and then its content has to be padded in from the ends to stay inside the curve, which makes the dock wider. The other answer is a rounded rectangle for docks of two rows or more. This is today's build, with the selected tab past the glass:

   ![a two-row dock as a stadium](fold/crop-tall.png)

   Default: a full stadium, content padded inside it.

6. **The dock's edge and shadow.** The edge is the same rim every glass surface has: three hairlines, one of them a faint white line along the top. The shadow is soft all round with no offset. Your rule on shading reads the white line as a catch-light and that shadow as a glow. Keep them, or cut the white line from all glass and give the shadow a direction?
   Default: keep both for now, and decide the rim for every glass surface at once.

7. **Between two layers: a dip or a dissolve.** Out, then in, is clean, and for about two frames the dock holds almost nothing. A dissolve has no dip, and for about three frames the two layers print over each other, which is how v11.0.1 looked. Top row is out, then in; the next two are dissolves, mild and full:

   ![three ways between two layers](fold/crop-window.png)

   Default: out, then in.

One thing only you can do: a look at any dock page in real Safari, on a phone if you can. Seats cannot open a headed browser, every Safari reading here is the test engine's, and that engine draws the glass without its blur.

## Added 2026-11-15, after the fifth build was measured

The fifth build passes eight of its tests in both engines, and the work left is small (`MEASURE-5.md`, `RULINGS-5.md`). Today's strips are `fold/strip-fold-5.png`, `fold/strip-swap-5.png` and `fold/crop-many-5.png`. Four things are yours to decide. Each has a default, and the work goes on with it unless you say otherwise.

8. **The current page's name is no longer inside the dock.** Every icon is the same width, the current one included, and the current page is shown by its highlight. On every page change the old named icon moved all the others by 96 px in one frame, and it could not be made to glide in this release. The name shows above the icon on hover and focus instead (question 2). This also replaces the line above about the name giving way on a phone: a dock with too many icons now shows whole icons only and scrolls by whole icons.

   ![seven icons on a phone](fold/crop-many-5.png)

   Default: yes, icons only, with names above. If you want the name beside the icon, it comes back in 12.0.0, where it can glide.

9. **Icons at nine tenths of their seat, on every site.** You asked for icons twice as big with less padding. On daraksha's dock that came out as a 40 px picture in a 44 px seat, with the bar no taller. The same share becomes the default for every dock, line icons included. Strips at today's size, at three quarters and at nine tenths are owed to you before it ships.
   Default: nine tenths.

10. **A firmer dock.** Measured over a busy ground in dark, the dock's words and icons read at 1.9 to 4.1 where 4.5 is the floor for words. More opacity alone did not fix it on daraksha (two steps only made it greyer). So the plate goes one step more opaque, takes more of the page's own surface colour until the words read, and nothing in a dock is drawn dimmer than the rest to rank it: an inactive tab is as dark as the current one and differs by the highlight. The blur and the shadow do not change. Strips of today's plate, one step, and the first that passes are owed to you.
    Default: the least firm plate that passes.

11. **When a page changes the room it gives an open dock.** A window resize already moves the dock at once, with the window. The same now holds when the page itself narrows or widens the dock's room: the dock follows in that frame and does not glide after it, so it never paints outside its room and never trails a panel being dragged. Everything the dock does itself (open, fold, layers, icons added or removed) still glides.
    Default: follow at once.

## Added 2026-11-16, after the sixth build was measured

The sixth build passes eleven of its fourteen tests in both engines (`MEASURE-6.md`, `RULINGS-6.md`). The three that fail are small and each has a cure written. Five things are new and yours to decide. Each has a default, and the work goes on with it unless you say otherwise.

One correction first, to question 10. The sixth build made the dock about two thirds solid. That was firmer than it needed to be: the words were still drawn dim when the firmness was chosen. The next build draws the words at full strength first and then takes the least firm plate that reads. You will get one strip with five firmnesses side by side.

12. **Delete what no site uses, now.** Eleven apps were read. The dock ships 21 named parts that none of them uses: a background toggle, a search slot and its helper, and some options on the layer group and the divider. The redesign adds 14 names, so unless these go the dock ends up with more to learn than before, which is the opposite of what you asked. Deleting them in 11.2.0 breaks none of your sites. The alternative is to mark them as going and delete them in 12.0.0.
    Default: delete them in 11.2.0.

13. **A page name on a phone.** Names now show above an icon on hover. A phone has no hover, so today a phone shows no name at all. A press and hold will show it (question 2). Should the name of the page you just chose also show above its icon for a moment after you tap?
    Default: no. Press and hold only, so nothing extra moves on every tap.

14. **A dock that sits in a row with other things** (every figure's dock in atlas). Today, when it opens it pushes its neighbour 76 to 82 px, which is most likely the shifting you saw on hover. It can open over its row and move nothing, or the row can keep an empty space the size of the open dock at all times.
    Default: it opens over its row, growing away from the edge it is pinned to. Nothing beside it moves.

15. **A dock with one button that always shows** (Play on keyframes). Today the dock opens around its centre, so Play slides 38 to 109 px out from under your pointer. If Play stays put, the dock opens to one side and is off-centre while it is open.
    Default: the button stays under the pointer and the dock opens away from it.

16. **More icons than fit on a phone.** The dock shows whole icons only and scrolls sideways (question 8). Nothing tells you more icons lie to the side. A half icon peeking at the edge would tell you, and it is the sliver that was removed.
    Default: no cue. A site with that many icons shows a menu on a phone instead.

17. **Big icons beside words.** At nine tenths (question 9) an icon in a dock of worded tabs is much larger than the words next to it. This is the strip: top row today's size, bottom row nine tenths. The search icon does not grow in it because the demo sized it by hand, which is being fixed. The two right-hand columns in the Chromium strip have their dark and light labels swapped and will be shot again.

    ![the icon's share of its seat](fold/strip-glyph-6.webkit.png)

    Default: one share for every dock, nine tenths, words or not.

## Added 2026-11-16: the sixth rulings' questions

Questions 10 and 12 to 18, as amended by the fold, are at the end of `RULINGS-6.md` (each with its default and the strip that shows it). The defaults stand until you answer; the strips that show each are made by the seventh pass.

## Added 2026-11-22 and 2026-11-23, after the ninth build was measured

The ninth build is the eighth with this round's rulings built in. It was measured on one build, in Chromium, where the glass's blur can be judged, and in Playwright WebKit 2287, the other browser we can run here, which draws the glass without its blur and is not what Safari shows, so your own look in Safari settles that. The measure stopped on 2026-11-22 when the Mac's kernel memory reached the point where our test runs wait for a restart, and it was finished after the restart on 2026-11-23: every test in both browsers, the older releases' tests in all four of their set-ups, the word-contrast cells, and the faults we plant to show each test can fail. It isn't ready to become 11.2.0. These stand in the way:

- **The dock's code is 439 lines over its budget**: 5,180 lines against 11.1.0's 4,741. Nothing has been cut. Even with every block on the list removed, behaviours included, it would still be about 90 lines over; the list and what each block does are in `MEASURE-9.md`. Your apps could delete 425 lines of their own once 11.2.0 lands (question 22).
- **A page that uses the dock loads 299 bytes more than on 11.1.0** (104,596 bytes compressed against 104,297), where the budget is no more than 11.1.0. Against 11.0.2 it is 1,965 bytes more (102,631).
- **Opening a dock still costs a few more layout passes than allowed** in 10 of 32 first frames, and three times a figure dock forces one more in the frames after. Landing a fold or an open costs nothing extra, and a page of 18 docks forces one layout in its first frame, within its bound.
- **One of 11.0.2's own tests fails, in both browsers.** In 11.0.2 a moving dock's current button shows the page behind it through its own small glass. This build took that away when it removed the segmented control's second channel inside the dock, and the rule that removed it and the rule that no published fix may be lost disagree. It needs a decision.
- **Two more of the older releases' tests that 11.1.0 passes fail here**: a cockpit dock at phone width paints a sliver of a button past its round end while its row scrolls (both browsers), and a dock whose input layer is taller than one row rests with a corner 5 px short of round under touch (both browsers).
- **Some buttons still jump instead of gliding.** When a word button's label gets shorter, that button's own end steps about 106 px in one frame while its word swaps; the button beside it glides. When a button is added or removed, two buttons overlap by about 3.5 px while the row makes room (16 px with reduced motion), and in one change of the dock's regions a button jumps 15 px. In WebKit, when one face of the dock gives way to another, the leaving face moves 0.55 to 1.9 px in its first frame on six of the swaps, where it should hold still; and a wide dock at phone width starts its fold 71 to 78 ms after the tap, where 34 is allowed.
- **A few names and highlights read under the floors.** In dark on the warm figure page, dials's selected 5Y and Lin read 4.48 and 4.36 to 1, under the 4.5 floor for words and under today's 7.69 and 7.56. In light, the action row's highlight on Format stands 1.196 to 1 off the dock, where 1.2 is needed. The loose control's current fill stands 1.27 off the dock in dark, under today's 1.32 (1.25 against 1.27 in WebKit).
- **A few docks are not quite round at the ends**: a crossfading dock's corner is 13 px short of a capsule, a dock with one tall row 4 px short, and a vertical dock folds 3 px off a circle.
- **atlas's figure dock in the head row** works as atlas asked when the folded dock shows its icon directly: none of the title is covered, and nothing moves when it opens. With a 44 px handle around the icon, as atlas's figure docks have today, it folds 74 px wide instead of 52 and covers part of the title.
- **Most of the faults we plant to show a test can fail are caught**, in every browser they are meant for. These were not caught where they were read:
  - rounding the inner corners where the dock's regions meet changes pixels and no test notices;
  - removing the dock's memory of how its row fits changes nothing a test reads;
  - two small unit tests miss a fault their browser tests catch (when a finger's lift starts the pause, and the current-page mark's glide);
  - removing the cut between neighbouring buttons passes the older test we restated, which now checks that each region stays in its lane; another planted fault fails that test;
  - Chromium does not notice the touch fix's removal, since the fault it cures was WebKit's;
  - Chromium's keyboard test misses the overflow fault, which its press test catches;
  - in WebKit another planted fault catches the older releases' corner tests, and this one is caught in both browsers by the check that content stays inside the outline.

*Corrected on 7 December: two older tests, not three; which button jumps when a word gets shorter; and every planted fault that was not caught where it was read.*

In WebKit the morning's frames came 17 ms apart instead of the 10 they came at before, so a test that reads the first frame after a tap read a little later there. The WebKit tests that failed were read again at 10 ms: the ones about a missing face for one frame and the reduced-motion folds pass, and the ones above stay.

On the eighth build two things read badly, and this build answers both. Dials's selected range was hard to pick out, 1.07 to 1 off the dock, because a segmented control drew a second, darker channel inside the dock; that channel is gone, and the selected choice is drawn like any selected dock button (1.25 to 1 off the dock in light, 1.37 in dark). A hovered Home looked like a second current page; the hover is now fainter than the current page's highlight in both themes.

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise.

3. **How long a dock stays after you leave.** 6 s for a site's dock whatever the length of the visit (6,004 to 6,012 ms read), and 3 s for a controls dock (3,026 ms). The pause that grew with the visit is gone.

    Default: the fixed pauses.

5. **A folded card or rounded dock.** Both fold to a circle, 56 px across with a 28 px corner, and keep their corners open (24 px for the card, 16 for the rounded dock). Nothing is scaled while they move, so the corner is one shape in every frame.

    ![a folded card and rounded dock](fold/strip-q5-9m.chromium.png)

    Default: a circle for a folded card or rounded dock; 11.1.0's corners on a dock taller than one row.

10. **A firmer dock.** In dark the dock takes the third of five steps. On the warm figure page it now stands 1.44 to 1 off the page, where today's barely stands off it (1.01), and the page still shows through. On the near-black grid page about as much of the grid shows through it as through the light dock on the white grid. At that step the dark dock blurs 11.2 px, where the light dock and every card blur 16. Light takes the first step: 1.30 to 1 off the warm page (today's 1.20), and 1.31 on daraksha's ground (today's 1.21). The rule that would pick the dark step from the readings meets no step on every dock: at the third, the round dock lets a little more of the dark grid through than the light dock lets of the white one (0.124 folded and 0.147 open, against 0.122).

    ![a firmer dock, on the grid page](fold/strip-q10-grid-9m.chromium.png)

    Also `fold/strip-q10-field-9m.chromium.png` and `fold/strip-q10-daraksha-9m.chromium.png`.
    Default: the third of five in dark, with its blur; the first in light.

12. **Delete what no site uses, now.** 78 names a site can use against 11.1.0's 80: 15 added and 17 deleted, the dock's search helper among them.

    ![the names](fold/strip-q12-names-9m.png)

    Default: delete them in 11.2.0.

14. **A dock that sits in a row with other things.** On this build atlas's figure dock pushes its legend 36 px when it opens and covers none of it. The overlay that would keep the row still is not built; on the eighth build it moved the legend 27 px and covered 1,872 px² of it, its link included. Atlas has since chosen the head row for its figure docks, where the open dock covers none of the legend, its link or the plot, and nothing moves.

    ![a dock in a row](fold/strip-q14-9m.chromium.png)

    Default: no change in 11.2.0.

18. **How a hovered icon differs from the current page's.** The current page's highlight is 10 % of the dock's text colour. The hover is 6.5 % in light and 5 % in dark: in light it stands 1.08 to 1 from the current highlight and 1.15 off the dock; in dark 1.14 and 1.13. In light 5 % would stand 1.11 from both, but on one dock it stood under 1.1 off the dock, so light takes 6.5 %. The strip shows 5, 6.5, 8 and 10 % in both themes.

    ![hover strengths](fold/strip-q18-9m.chromium.png)

    Default: as built; the separation is yours to judge.

19. **A dialog opened from the dock.** A press on the dimmed page closes the dialog, and the dock stays open for its usual pause, folding and landing 6.4 s later. A press outside a menu closes the menu and the dock together.

    ![a dialog and a menu](fold/strip-q19-9m.chromium.png)

    Also `fold/strip-q19-9m.webkit.png`, in headless WebKit, without the glass's blur.

    Default: yes.

20. **The controls dock on a desktop.** With four controls it rests folded at 1440 and at 390, opens under the pointer, and folds again 3.1 s after the pointer leaves. With one control it is that control.

    ![the controls dock](fold/strip-q20-9m.chromium.png)

    Also `fold/strip-q20-9m.webkit.png`, in headless WebKit, without the glass's blur.

    Default: yes, with icons at half the button.

21. **The selected tab in dark.** On the warm figure page the selected Reports reads 4.26 to 1 on its highlight, under the 4.5 floor for words but above today's 3.26; dials's selected 5Y reads 4.49 in this frame and 4.48 in the word-contrast cells, under the floor and under today's 7.69, so it stands in the way of the release. On the dark grid page Reports reads 10.33 (today's 9.62). The highlights stand 1.29 to 1.37 off the dock.

    ![the selected tab in dark](fold/strip-q21-9m.chromium.png)

    Default: keep the dock glass and every name readable; where a selected name still can't reach the floor at the third step, as here on the warm page, the highlight is the faintest that still reads as selected, and those docks are named.

22. **The dock's code.** It is 5,180 lines against 11.1.0's 4,741, 439 more. The list of what could still go is in `MEASURE-9.md`: about 33 lines rewritten shorter with nothing you'd see, and the rest each a behaviour a ruling or a site asked for (nothing changing in a single frame, daraksha's fission seat, 11.1.0's long press, and others). With all of it removed the dock would still be about 92 lines over. Your apps could delete 425 lines of their own with 11.2.0 (their holds, folds and the controls seat), which would leave the two together 14 lines over 11.1.0.

    Default: keep every behaviour. The release waits until the count is met, or until you name what to drop, or let the apps' deletions count against the dock's growth.

## Added 2026-12-07, after the tenth build was measured

The tenth build carries this round's rulings, on top of 11.2.0's dock. It was measured on one build in two browsers. Chromium is where the glass's blur can be judged. Headless WebKit without blur is the other browser we can run here, and it is not what Safari shows.

The measure stopped once and then finished. At 19:34 on 7 December the Mac's disk fell below the free space our test runs need, and the runs stopped there. Once space was freed, the same build was made again, file for file, and the rest was read from 19:59 to 00:40 on 8 December. Every test of the dock was read in both browsers, along with the older releases' tests, the word-contrast cells, the size, the code count and every fault we plant to show a test can fail. 11.2.1 was published during the day and is not in this build.

It isn't ready to become 11.3.0. These stand in the way:

- **The dock's code is 1,030 lines over its budget**: 5,771 against 11.1.0's 4,741. Of the lines added since 11.1.0, 706 came with the published 11.1.1 to 11.2.0 and 1,737 with the redesign. Your apps could delete 425 lines of their own once it lands.
- **A page that uses the dock loads 2,478 bytes more than on 11.1.0** (106,775 compressed against 104,297), and 4,144 more than on 11.0.2. It loads 4,879 bytes less than on 11.2.0.
- **Two names over the budget**: 80 names a site can use, where the budget is 78. The two are 11.2.0's `hoverIntent` and `#capsule`.
- **Opening or folding a dock still does extra layout work in its first frame**, on every dock. With the processor slowed four times, a figure dock's segmented control forces one more layout in the next two frames on 5 of 40 opens. Landing costs nothing extra, and a page of 18 docks forces one layout in its first frame.
- **Some buttons still jump or overlap.**
  - When a word button's label changes width, its highlight takes the new width in one frame and overlaps the next button by about 21 px.
  - With reduced motion, a button added or removed overlaps its neighbour by 14 px. In a dock with one wide button, the overlap is 12 px.
  - In three region changes, the gap a closing region leaves holds at 48 to 52 px.
  - On three swaps, the face that leaves moves up to 1 px in its first frame, where it should hold still.
- **A second quick reach falls short.** Pressed toward a far button twice, the dock's second glide lasts 92 ms and stops 24 px short. A change of target lasts 150 ms. Both should take at least 167 ms.
- **A few docks are not round enough.**
  - A folded vertical dock is 64 px square on a desktop and 68 on a phone, where 56 and 60 are wanted.
  - A dock with one tall row rests with a 28 px corner where half its height is 32.
  - A tall input layer rests at 30 where 35 is wanted, and speedtest's result strip reads square.
  - The corner for a dock taller than one row waits on your answer to question 25.
- **Ten of the older releases' tests fail here and pass on master:**
  - a menu item's icon gap inside a dock trigger (0 against 4 px), in all four test set-ups;
  - the tall input layer's corner under touch;
  - a press shown by colour under reduced motion;
  - in WebKit, a trigger's corner at desktop width.
- **The loose control's current highlight** stands 1.28 to 1 off the dock in dark, under today's 1.32 (1.25 against 1.27 in WebKit).
- **Three lines 11.2.0's capsule brought** still scale the dock's plate mid-movement and read the old size values, which the redesign removed everywhere else.
- **Two selected names in dark stay under the floor for words** on the warm figure page: Reports at 4.24 and Lin at 4.37 (question 21).
- **WebKit's frame-by-frame tests could not be judged.** Its frames came 15 to 18 ms apart, too coarse for our rule, so the glide tests count in Chromium only.
- **Some planted faults are not caught.** Of the faults we plant to show a test can fail, Chromium catches 48 of 55 and WebKit 26 of 51; 19 more in WebKit show only on frames too coarse to count.
  - With the touch fixes for menus and sheets taken out, WebKit's touch tests still pass, so they cannot show those fixes work.
  - With the rule that sizes a folded dock's glyph taken out, the glyph shrinks from 36 px to 24 and no test fails.
  - With the fix that stops a row that fits from scrolling taken out, a press still moves nothing in Chromium, where last round's moved 4 px.
  - With the hold on a dock's fixed edge taken out, the edge still holds on the build, so its test cannot fail as written.
  - The fault for a selected button's fill no longer has a place in the code to go.

These read well, in both browsers unless named:
- A dock folds 6 s after you leave, and a controls dock 3 s.
- A held finger keeps a dock open until the lift.
- A dock with nothing to show folded rests open under touch, while its own `collapse()` still folds it.
- keyframes's Play stays still, 0 px, as its dock opens and folds (in Chromium; WebKit's frames were too coarse to count).
- atlas's head-row dock folds to 52 by 52 at phone and desktop widths and covers none of the title, the legend or the plot.
- Picking a page in Home Assistant's form changes no width.
- daraksha's selected ring is whole on every frame where it shows.
- The dark dock blurs 11.2 px beside the light dock's 16.
- Every unit test passes.
- The older releases' tests on corners, on content staying inside the dock as it opens, on the current button carrying no glass of its own, and on layout work while folding each catch their planted fault in every test set-up they run in.

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise.

5. **A folded card or rounded dock.** The card, the rounded dock and the pill each fold to a circle 56 px across with a 28 px corner. Open, they keep 24, 16 and 28.

    ![a folded card and rounded dock](fold/strip-q5-10.chromium.png)

    Default: a circle for a folded card or rounded dock.

10. **A firmer dock.** In dark the dock takes the third of five steps and stands 1.44 to 1 off the warm figure page, where today's stands 1.01. On daraksha's near-black ground it stands 1.08, and in light 1.31. Picked by the readings, the rule meets no step on every dock: at the third, the round dock and the transport let a little more of the dark grid through than the light dock lets of the white one.

    ![a firmer dock, on the grid page](fold/strip-q10-grid-10.chromium.png)

    Also `fold/strip-q10-field-10.chromium.png` and `fold/strip-q10-daraksha-10.chromium.png`.
    Default: the third of five in dark, with its blur; the first in light.

12. **Delete what no site uses.** 80 names a site can use, against 11.1.0's 80: 17 added and 17 deleted.

    ![the names](fold/strip-q12-names-10.png)

    Default: delete them in the dock release.

14. **A dock that sits in a row with other things.** On this build atlas's figure dock, left in a row, pushes its legend 33 px in one frame as it opens and again as it folds. atlas has moved its figure docks to the head row, where nothing moves.

    ![a dock in a row](fold/strip-q14-10.chromium.png)

    Default: no change in the dock release.

18. **How a hovered icon differs from the current page's.** Home hovered beside the current Reports, at 5, 6.5, 8 and 10 %. At 5 % they stand 1.11 apart in light and 1.13 in dark; at 6.5 %, 1.08 and 1.09; at 8 %, 1.05 and 1.06.

    ![hover strengths](fold/strip-q18-10.chromium.png)

    Default: 6.5 % in light and 5 % in dark, the current page 10 %.

19. **A dialog opened from the dock.** A press on the dimmed page closes the dialog, and the dock stays open for its usual pause, folding and landing 6.4 s later. A press outside a menu closes the menu and the dock together.

    ![a dialog and a menu](fold/strip-q19-10.chromium.png)

    Also `fold/strip-q19-10.webkit.png`, in headless WebKit without blur, with the same timing.

    Default: yes.

20. **The controls dock on a desktop.** With four controls it rests folded at 1440 and at 390, opens under the pointer, and folds again 3.0 s after the pointer leaves. With one control it is that control.

    ![the controls dock](fold/strip-q20-10.chromium.png)

    Also `fold/strip-q20-10.webkit.png`, in headless WebKit without blur, where it folds 3.1 s after the pointer leaves.

    Default: yes, with icons at half the button.

21. **The selected tab in dark.** On the warm figure page the selected Reports reads 4.26 to 1 on its highlight, above today's 3.26 and under the 4.5 floor. dials's 5Y reads 4.51 (today's 7.69). On the dark grid page Reports reads 10.33. In the word-contrast cells Reports reads 4.24 and dials's Lin 4.37. A fainter highlight of 9 % leaves both under 4.5, and 8 % brings both to 4.5. At 8 % in light the highlights fall under the 1.2 they need, so the step would be for dark only.

    ![the selected tab in dark](fold/strip-q21-10.chromium.png)

    Default: the current page at 10 % in both themes, the names that fall under 4.5 named in the README.

23. **A hovered icon against the current page's, in light.** This build's 6.5 % hover beside 5 %. At 6.5 % a hover stands 1.06 to 1.09 from the current page and 1.14 to 1.15 off the dock. At 5 % it stands 1.09 to 1.13 from the current page and 1.11 off the dock.

    ![hover against the current page](fold/strip-q23-10.chromium.png)

    Default: as built, 6.5 % in light and 5 % in dark.

25. **A dock taller than one row.** The tall dock as built is 255 by 108 with a 28 px corner, a one-row dock's corner. Beside it is the stadium you saw under question 5, 307 by 108 with a 54 px corner and its content padded in. The crossfading dock's two-line face is 101 by 82 at 28, against 127 by 82 at 41.

    ![a dock taller than one row](fold/strip-q25-10.chromium.png)

    Default: the one-row corner.

26. **The dock's size.** The code is 5,771 lines against 11.1.0's 4,741, and a page loads 106,775 bytes against 104,297. The list of behaviours, with who asked for each, is in `MEASURE-10.md`. Your apps' 425 deletable lines are listed beside it.

    Default: keep every behaviour. The release waits until the count is met, or until you name what to drop.

*Dated lines under the tenth section, 2026-12-15:*
- The loose control's highlight (above, "1.28 to 1 off the dock in dark"): read again on one ground it reads the same as 11.0.2's, 1.418 in light and 1.361 in dark, so it was never under today's. The 1.28 was a reading on two different grounds.
- The three capsule lines (above, "still scale the dock's plate mid-movement"): they read size values nothing wrote any more, so on that build they worked out to no scale at all and nothing scaled on screen. The eleventh build removes them.
- Question 14 is now question 29, with atlas's production layout and the three choices.

## Added 2026-12-15, after the eleventh build was measured

The eleventh build carries this round's rulings, on top of 11.2.2's dock. It is no longer headed for 11.3.0: 11.3.0 shipped on 9 December with the API work and the marks and depth changes, and the dock redesign is its own minor release after it, numbered when it ships. The build was measured in two browsers. Chromium is where the glass's blur can be judged. Headless WebKit without blur is the other browser we can run here, and it is not what Safari shows.

The measure ran in four sittings between 8 and 15 December: the Mac's disk ran low once, and the account's weekly limit stopped it twice. Every sitting read the same build, and every test of the dock was read in both browsers, with the older releases' tests, the word-contrast cells, the size, the code count and the faults we plant to show a test can fail.

It isn't ready yet. These stand in the way, in both browsers unless named:

- **The dock's code is 1,807 lines over its budget**: 6,548 against 11.1.0's 4,741. It is 338 lines smaller than 11.2.2's dock, which sites run today (question 26).
- **A page that uses the dock loads 7,439 bytes more than on 11.1.0** (111,736 compressed against 104,297). It loads 4,929 bytes less than on 11.2.2.
- **Some movements still jump or overlap.**
  - When the dock first opens after a page loads, the gap a region at its end leaves holds at 48 to 52 px for part of the open.
  - On a tall two-line dock, the corner leaves its resting shape for a few frames as it folds.
  - With reduced motion, a button added beside the current one overlaps it by 14 px, and the dock's outline changes size in a single frame on every fold.
  - When a fold is reversed partway, the face that stays sits about 1 px off the dock's edge for a frame.
  - A dock in a rail whose host resizes it each frame trails that size by about 7 px on each side mid-fold.
  - A selected button's ring is cut by 1.5 px on a few frames as the dock opens.
- **Some faces are not as round as you asked.** A dock whose face shows two stacked lines rests as a full capsule, where your default (question 25) keeps a one-row dock's corner; on one of them the words sit up to 6.5 px outside the rounded edge. speedtest's two-row result strip rests fully round too.
- **Pressing while the dock glides.** A page-changing glide paused by a press holds the pressed button still within half a pixel on most tries, but on one try in eight it moved 0.5 to 0.8 px, and on one try the dock came to rest on a page that was neither the one pressed nor the current one. A second quick reach on a phone lasts 138 to 148 ms where it should take at least 167.
- **On a phone, beside four capsule buttons** the row has room for no whole page at 320 px, and at 360 its one page pokes a few pixels past the dock's ends. With two capsule buttons, as on the invitation, every width holds (question 31).
- **A host that lifts its width cap** while the row is scrolled leaves the row at its narrow carousel length, so not every page shows. This is a published test from 10.1.5, and it is the case the rule for an odd number of whole pages was conditional on.
- **A page with a resizing host raises a browser warning** ("ResizeObserver loop") when the window crosses a breakpoint while the dock opens or folds. 11.2.2 does not.
- **Opening a dock with a long row** forces one extra layout just after it starts, on four of five opens with the processor slowed four times.
- **Older releases' tests that 11.2.2 passes fail here:** the lifted cap above (12 tests across the two browsers), the breakpoint warning (6), a press shown by colour under reduced motion on a phone (2), and in WebKit a trigger's corner at desktop width (2). A host's border colour on a static dock's edge fails here as it does on 11.2.2.
- **One selected word in dark** reads 4.49 to 1 on the warm figure page, under the 4.5 floor and not among the names question 21 covers (dials's 5Y). WebKit reads every word at 4.97 or more.
- **A dock whose fixed buttons change width** can leave its row marked as not fitting after the buttons shrink back.
- **Not built in this round:** the reduced-motion cross-fade of the dock's outline (published in 11.2.0), the one-level mix for a host's border colour, and a skip for style writes that change nothing.

These read well, in both browsers unless named:
- A dock folds 6 s after you leave, and a controls dock 3 s. A held finger keeps it open until the lift.
- atlas's figure header as production builds it: nothing beside the dock moves in any frame, at desktop and phone widths.
- On the invitation's shape with two capsule buttons: three whole pages at 390 to 440 px, two at 360 and one at 320, the current page in the middle where it can be, flush at either end, no page cut, and the open dock at least 8 px from the screen's sides. On a desktop, twelve pages rest as whole buttons with no blank glass beside the ends.
- The capsule parts from the dock as two plates with nothing scaled.
- With reduced motion the row eases to its page over about 120 ms; a Tab into a scrolled row glides there in Chromium (WebKit glides on its own, as Safari may).
- A press on a dock button holds still and chooses it, with and without reduced motion and inside a shadow root.
- Icons fill nine tenths of their button, and an icon button's hover and current fill now fill the whole button: the grid and the pencil read 1.12 or more against the dock on every ground.
- Picking a page changes no width; keyframes's Play stays still, 0 px; the vertical rail's leaving pane holds still; a segmented control lands without a glide in a dock face, a drawer or a scaled parent.
- 79 names a site can use, under the budget of 80.

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise. Questions 5, 12, 18, 19 and 20 stand with their defaults; their strips from this build are `fold/strip-q5-11.chromium.png`, `fold/strip-q12-names-11.png`, `fold/strip-q18-11.chromium.png`, `fold/strip-q19-11.chromium.png` (and `.webkit.png`) and `fold/strip-q20-11.chromium.png` (and `.webkit.png`).

10. **A firmer dock.** In dark the dock takes the third of five steps and stands 1.44 to 1 off the warm figure page, where today's stands 1.01; on daraksha's near-black ground 1.08, and in light 1.31. No step meets the rule on every dock in Chromium: at the third, the round dock and the transport let a little more of the dark grid through than the light dock lets of the white one.

    ![a firmer dock, on the grid page](fold/strip-q10-grid-11.chromium.png)

    Also `fold/strip-q10-field-11.chromium.png` and `fold/strip-q10-daraksha-11.chromium.png`. The light toggle is today's; the release carries the coloured face.
    Default: the third of five in dark, the first in light.

21. **The selected tab in dark.** At 10 % Reports reads 4.24 to 1 and Lin 4.37 on the warm figure page, under the 4.5 floor. At 8 % in dark both reach 4.5 and the highlight still stands 1.2 off the dock; in light 8 % is too faint, so it would be a dark-only step.

    ![the selected tab in dark](fold/strip-q21-11.chromium.png)

    Default: 10 % in both themes, with those names in the README.

23. **A hover beside the current page, in light.** At 6.5 % a hovered button stands 1.06 to 1.09 from the current page's highlight and 1.13 or more off the dock (corrected on 16 December: the 1.00 first written here was the reader's error on the white grid page); at 5 % it stands further from the current page and still 1.1 off the dock.

    ![hover against the current page](fold/strip-q23-11.chromium.png)

    Default: as you ratified, 6.5 % in light and 5 % in dark.

24. **Icons at nine tenths beside words.** An icon button's hover and current fill now fills the whole button as a disc; a square icon's corners reach the disc's edge. A folded vertical dock holds its icon in a 64 px disc.

    ![the grid and the pencil, enlarged](fold/strip-q23z-11.chromium.png)

    Also `fold/strip-q24-11.chromium.png`, the folded discs side by side.
    Default: as ratified.

25. **A dock taller than one row.** A dock whose content stands in one line is a full capsule; a dock with more than one line keeps a one-row corner. On this build two stacked faces and speedtest's strip rest as capsules, which is being fixed.

    ![a dock taller than one row](fold/strip-q25-11.chromium.png)

    Default: the one-row corner.

26. **The dock's size.** Counted the way the budget is, the dock was 4,741 lines in 11.1.0, 6,248 in 11.2.0, 6,492 in 11.2.1 and 6,886 in 11.2.2; this build is 6,548, 1,807 over 11.1.0's and 338 under 11.2.2's, with the reduced-motion cross-fade of the outline still to add. A page that uses the dock loads 111,736 bytes against 104,297 on 11.1.0 and 116,665 on 11.2.2. The groups of lines over 11.1.0's, with who asked for each, are in `RULINGS-10.md` under question 26 and counted on this build in `MEASURE-11.md`. The choices: (A) the release waits until it is under 11.1.0's size; (B) you name behaviours to drop; (C) the apps' 425 deletable lines count against the growth; (D) the budget becomes the published dock it replaces.

    Default: A.

27. **More buttons than fit.** Default: no menu in this release.

28. **A menu over a live stage.** Default: with the menu work.

29. **A dock that sits in a row with other things.** A dock left in a row with no lift of its own pushes its neighbours 33 px in one frame as it opens and again as it folds. atlas's production figure docks lift themselves out of their row, and on this build nothing beside them moves. The choices: (A) no change, so a dock left in a row still pushes it; (B) it opens over its row and moves nothing, covering part of whatever sits beside it; (C) the row keeps an empty space the size of the open dock at all times.

    ![a dock left in a row with no lift](fold/strip-q14-11.chromium.png)

    Default: A.

31. **The dock on a phone.** Home, a divider, the pages as a carousel, and day and night with the music parting off as the dock opens. With 44 px buttons and two capsule buttons, three whole pages show at 390 to 440 px, two at 360 and one at 320, the current one in the middle where it can be, flush at either end, the dock as long as what it shows. With 48 px buttons two show at 390. 11.2.2 as published shows one whole page with the neighbours cut.

    ![the dock on a phone at 390](fold/strip-q31-390-11.chromium.png)

    Also `fold/strip-q31-360-11.chromium.png`, `-430-` and `-440-`, and each in headless WebKit without blur (`.webkit.png`).
    Default: 44 px buttons, an odd number of whole pages, the dock as long as what it shows.

32. **How long a dock waits before it folds.** Built with your ratified waits: 6 s for a site's dock and 3 s for a controls dock, every time. 11.2.1's wait grows with how long you used the dock. The choices: (A) 6 s and 3 s, every time; (B) 11.2.1's growing wait.

    Default: A.

33. **The folded dock with Home kept in it.** With Home in the dock's always-shown part, the folded dock shows Home and its divider beside the current page. The choices: (A) as built, and a site that wants the current page alone keeps Home out of that part; (B) the folded dock shows the current page alone.

    ![the folded dock with and without Home](fold/strip-q33-11.chromium.png)

    Default: A.

## Added 2026-12-16, after the twelfth build was measured

The twelfth build carries this round's rulings and your order of 15 December on corners: a dock now rests on a rounded corner by default, folded and open, and `shape="pill"` keeps the round ends for a site that asks for them. The seats' corners that follow the dock's corner across its padding come with 11.4.0's corners and are not in this build, so its buttons are still discs. The build was measured in two browsers. Chromium is where the glass's blur can be judged. Headless WebKit without blur is the other browser we can run here, and it is not what Safari shows. The measure ran in three sittings on 16 December; the account's five-hour limit stopped it twice, and every sitting read the same build. 11.3.1 came out that afternoon, after the measure had started, so it is not in this build. It changes no dock code and is merged next.

It isn't ready yet. These stand in the way, in both browsers unless named:

- **The dock's code is 1,859 lines over its budget**: 6,600 against 11.1.0's 4,741. It is 293 lines smaller than 11.3.0's dock (question 26).
- **A page that uses the dock loads 7,928 bytes more than on 11.1.0** (112,225 compressed against 104,297). It loads 4,438 bytes less than on 11.3.0.
- **On a phone, a pale band shows beside the dock in light.** The glass is now as long as the pages it shows, but the dock's shadow is still drawn around the full width it used to take. So at each end a strip of plain page shows between the glass and the shadow: 7 px wide at 390, 18 at 360, 27 at 430 and 32 at 440. The strips for questions 31 and 33 show it. In dark it can hardly be seen. No test looked for it; I found it on your frames.
- **The end buttons no longer sit evenly inside the dock's ends.** With the rounded corner, each end button's centre stands 10 to 16 px past the corner's centre on every default dock. The fix is the seats' corner that follows the dock's, which waits on 11.4.0.
- **Some movements still jump or overlap.**
  - When a fold is reversed partway, the face that stays sits up to about 1 px off the dock's edge for a frame, 2 px in WebKit.
  - A dock with many pages hides one of them in its gap for a few frames as it folds, by 1.5 to 4 px.
  - Swapping faces, the dock turns a little late in Chromium on 6 of 15 tries: 34.4 to 37.8 ms where it should turn within 34.
  - When a row loses buttons and the rest slide to the middle, the last one that stays can pass over the first one leaving: for a moment its icon and its hover tint cross the fading icon by about 12 px (`fold/strip-row184-12.chromium.png`). It does not happen on a touch screen.
- **Pressing.** A second quick press, 30 ms after the press that opened a dock, can reach a capsule button that is still hidden. A second quick reach on a phone settles in 152 to 172 ms in Chromium, where it should take at least 167; five of six tries were short. A press during a glide held the pressed button within half a pixel on 24 of 27 tries; the other three moved it 0.52 to 0.58 px.
- **On a desktop the dock is narrower than 11.2.2's** at 1000 px and wider on the invitation's shape (475 px against 579 at 1000), because the current button is no longer widened and the ends are padded 8 px instead of 12. The rule asked for 11.2.2's box everywhere, so this needs a ruling.
- **A long row of words** still cuts one or two words at its edge at 1280 px and wider, as it does today.
- **Opening a dock with a long row** forces one extra layout just after it starts, on two of five opens with the processor slowed four times.
- **A selected tab's fill on Home Assistant's row** sits up to 2.5 px off centre around its icon and word (Rooms; 3.1 px in WebKit).
- **174 of the older releases' tests that 11.3.0 passes fail here** (116 in Chromium, 58 in WebKit). 162 of them ask for round ends on a dock that names no shape, and all 162 pass once the old default is put back, so they ask for what your order of 15 December changed. The other 12 ask that the glass fill the dock's full width, and that reduced motion move the dock in one frame; this round's rulings changed both.
- **One of the dock's style rules sits outside the style layers** the house test asks for, a test 11.3.0 passes.
- **The README's table of options** still names the pill as the default shape.

These read well, in both browsers unless named:
- A dock folds 6 s after you leave, and a controls dock 3 s. A held finger keeps it open until the lift; a menu holds it open.
- atlas's figure header as production builds it: nothing beside the dock moves in any frame, opened by hover or a press and closed by a press outside, a pick or Escape, light and dark, at desktop and phone widths.
- With reduced motion the dock's one plate eases its outline from old to new on every change, and the row eases to its page over about 125 ms. gregg's own reduced-motion code now makes the glass jump; with it out, the glass eases.
- atlas's rail: with its rules that move the rail's width and inset taken out, the glass opens and folds with no jump and rests on the rail, so atlas can delete its four workarounds when it takes the release. With them in, the glass trails the rail's width by about 7 px a side.
- On the invitation's shape with two capsule buttons: three whole pages at 390 to 440 px, two at 360 and one at 320, the current page in the middle where it can be, flush at either end, no page cut, and the open dock at least 8 px from the screen's sides.
- The capsule parts from the dock as two plates with nothing scaled.
- A selected button's ring is whole on every frame that shows it.
- A static dock's edge takes the dock's hairline, and a host's edge colour paints on every frame whichever way it is written.
- A link in a dock stays a link, with no button type.
- The selected marks stand 1.2 off the dock by the median of three runs. 5Y reads just under 4.5 in Chromium and joins the names question 21 lists.
- A page whose width changes while the dock opens or folds raises no browser warning any more, in both browsers, and a lifted width cap shows every page again. Both were faults of the eleventh build.
- A press that lands while the row glides always ends on the button pressed, or on the current page if it landed between two.
- 79 names a site can use, under the budget of 80.

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise. Questions 5, 12, 18, 19 and 20 stand with their defaults; their strips from this build are `fold/strip-q5-12.chromium.png`, `fold/strip-q12-names-12.png`, `fold/strip-q18-12.chromium.png`, `fold/strip-q19-12.chromium.png` (and `.webkit.png`) and `fold/strip-q20-12.chromium.png` (and `.webkit.png`). Question 25 is closed by your order: a dock rests on the same corner at any height (`fold/strip-q25-12.chromium.png`).

10. **A firmer dock.** In dark the dock takes the third of five steps and stands 1.44 to 1 off the warm figure page, where today's stands 1.01; on daraksha's near-black ground 1.08, and in light 1.31. On the grid page about a tenth of the grid and its text still shows through, so it reads as smoked glass; on the warm page it reads as a darker brown card.

    ![a firmer dock, on the grid page](fold/strip-q10-grid-12.chromium.png)

    Also `fold/strip-q10-field-12.chromium.png` and `fold/strip-q10-daraksha-12.chromium.png`. The light toggle is today's; the release carries the coloured face.
    Default: the third of five in dark, the first in light.

21. **The selected tab in dark.** At 10 % Reports reads 4.24 to 1, Lin 4.37 and 5Y 4.48 to 4.52 on the warm figure page, under the 4.5 floor. At 8 % in dark they reach 4.5 and the highlight still stands 1.17 off the dock; in light 8 % is too faint, so it would be a dark-only step.

    ![the selected tab in dark](fold/strip-q21-12.chromium.png)

    Default: 10 % in both themes, with those names in the README.

23. **A hover beside the current page, in light.** At 6.5 % a hovered button stands 1.06 to 1.09 from the current page's highlight and 1.14 or more off the dock; at 5 % it stands 1.09 to 1.13 from the current page and 1.1 or more off the dock. The white grid page reads the same (1.08 at 6.5 %); an earlier reading that put the two level there was the reader's error.

    ![hover against the current page](fold/strip-q23-12.chromium.png)

    Default: as you ratified, 6.5 % in light and 5 % in dark.

24. **Icons at nine tenths in a rounded-square button** (your order's question 6). With square buttons a square icon at nine tenths covers most of the button, so the selected button would be shown by its mark, not its fill. In this build the buttons are still discs, and a folded dock is a rounded square, 64 px vertical and 56 horizontal.

    ![the grid and the pencil, enlarged](fold/strip-q23z-12.chromium.png)

    Also `fold/strip-q23zpair-12.chromium.png`, a hovered Layers beside the current Grid; `fold/strip-q24-12.chromium.png`, the folded docks side by side; and `fold/strip-q24t-12.chromium.png`, the light toggle beside two icons of the same size, in today's face and in its new one, drawn from its written design. The toggle's weight on the phone strips is answered by its new face.
    Default: nine tenths stays.

26. **The dock's size.** Counted the way the budget is, the dock was 4,741 lines in 11.1.0, 6,886 in 11.2.2 and 6,893 in 11.3.0; this build is 6,600, 1,859 over 11.1.0's and 293 under 11.3.0's. A page that uses the dock loads 112,225 bytes against 104,297 on 11.1.0 and 116,663 on 11.3.0. The choices: (A) the release waits until it is under 11.1.0's size; (B) you name behaviours to drop; (C) the apps' deletable lines count against the growth; (D) the budget becomes the published dock it replaces, 11.3.0's 6,893 lines.

    Default: A.

27. **More buttons than fit.** Default: no menu in this release.

28. **A menu over a live stage.** Default: with the menu work.

29. **A dock that sits in a row with other things** (your order's question 5). It opens over its row and moves nothing beside it; or it pushes its neighbours 33 px in one frame as it opens and folds, as today; or the row keeps an empty space. atlas's production figure docks lift themselves out of their row, and nothing beside them moves on this build. This build still pushes.

    ![a dock left in a row, beside atlas's header that lifts](fold/strip-q29-12.chromium.png)

    Default: it opens over its row.

31. **The dock on a phone.** Home, a divider, the pages as a carousel, and day and night with the music parting off as the dock opens. With 44 px buttons and two capsule buttons, three whole pages show at 390 to 440 px, two at 360 and one at 320, the current one in the middle where it can be, flush at either end. With 48 px buttons two show at 390 and three at 430 and 440. 11.2.2 as published shows one whole page with the neighbours cut. With four capsule buttons the row has room for no whole page at 320 and one at 360, and it scrolls inside the glass as it does today. The pale band beside the glass on these strips is the fault named above.

    ![the dock on a phone at 390](fold/strip-q31-390-12.chromium.png)

    Also `fold/strip-q31-360-12.chromium.png`, `-430-`, `-440-` and `fold/strip-q31-cap4-12.chromium.png`, and the four widths in headless WebKit without blur (`.webkit.png`).
    Default: 44 px buttons, an odd number of whole pages, the dock as long as what it shows.

32. **How long a dock waits before it folds** (your order's question 4). This build waits 6 s for a site's dock and 3 s for a controls dock, every time. Your order asks it again: a dock a hover opened folds 2.4 s after the pointer leaves, and a dock a press opened keeps 6 s and 3 s; or 6 s and 3 s every time; or 11.2.1's wait that grows with how long you used the dock.

    Default: this round's, 6 s and 3 s every time; your order's restated default is 2.4 s for a hover.

33. **The folded dock with Home kept in it.** With Home in the dock's always-shown part, the folded dock shows Home and its divider beside the current page. The choices: (A) as built, and a site that wants the current page alone keeps Home out of that part; (B) where a site gives the dock a folded face of its own, the folded dock shows that face alone, and Home and the divider appear as it opens.

    ![the folded dock with and without Home](fold/strip-q33-12.chromium.png)

    Default: A.

## Question 26, as sent to the owner (2026-12-19 16:08)

The census (`census-q26-12.md`, with its refutation) found three parts no app uses at its live version: DockCrossfade outside a dock (about 84 lines), the current-page mark's right-to-left branch (about 3; Home Assistant could still reach it for a user whose language reads right to left), and its percentage-corner branch (about 3). That is about 90 lines in all, against 1,882 to 1,961 over the bound on the next build. Every other little-used part has a site that uses it. Choices A to D as RULINGS-12 question 26 states them; recommendation D; default A (the release waits).

## Added 2026-12-20, after the thirteenth build was measured

The thirteenth build carries this round's rulings: the published 11.3.1 and the theme toggle's new face (BM-1) are merged in; the buttons follow the dock's corner as rounded squares; the current page carries a thin edge at 3:1 beside its fill; hovers fade in over 120 ms; each piece of glass draws its own shadow; a dock folds 2.4 s after a hover and 6 s after a press; and a dock that sits beside other things in its row opens over the row. 11.4.0 has not shipped, so its corners and its solid switch are not in it. It was measured in Chrome's engine and in WebKit's test build, which draws no blur.

*Corrected 2026-12-21, after the fourteenth build was measured.* This build's Chrome frames and its colour readings were taken without the graphics flags the earlier rounds used, so they drew no blur either: the glass in the strips of 20 December looks clear, with the page's words showing under the dock's. The strips of 19 December (shot before this build) drew the blur, and the fourteenth's strips, shot with it, replace these. The corrections below are marked.

It isn't ready yet. These stand in the way, in both browsers unless named:

- **The dock's code is 1,917 lines over its budget**: 6,658 against 11.1.0's 4,741, and 235 under 11.3.1's (question 26).
- **A page that uses the dock loads 8,507 bytes more than on 11.1.0** (112,804 compressed against 104,297), and 3,859 fewer than on 11.3.1.
- **A dock in a row moves nothing beside it, but its own glass jumps.** The legend beside it holds still in every frame, as your order asked, and the shadow doesn't change. At desktop width the glass itself steps about 33 px sideways in the first frame of an open and of a fold before it eases. On a copy of gregg's figure dock with gregg's own Reduce Motion code taken out, half of the dock's growth lands in one frame under Reduce Motion (120 px of 240).
- **A fold reversed early.** When a fold is reversed in its first quarter, the face that comes back jumps about 20 px against the glass in one frame while it is still faint (30 to 50 % strength). The twelfth build did the same; it is now read where it happens.
- **When buttons leave the row**, the ones that stay now wait for the leaving icons to fade before they slide (no icon crosses another any more; `fold/strip-row184-13.chromium.png`), but the glass waits too: it starts to move about 85 ms after the change, where the rule is two frames.
- **A tap on the capsule after a long press.** On a phone, after a long press opens a dock with a capsule, a tap on the capsule's day-and-night button lands on the dock instead, even once the button is fully shown. 11.2.1 had fixed this; this round's fix for the second quick press undid it. *(2026-12-21: it is being restored, as 11.2.1 published it.)*
- **In dark, the selected tab's words** still read 4.2 to 1 on the warm page at 10 %, under AA's 4.5 (4.26 with the blur). *Struck (2026-12-21): "at 8 % they read 4.43 and at 7 % 4.50, so the default doesn't reach the floor". With the blur, 8 % reads 4.50 and 7 % 4.63.*
- **The theme toggle's new face** stands only 2.45 to 1 off the dock in dark on the warm page (2.75 and 2.85 elsewhere), under the 3 to 1 an icon needs. *Corrected 2026-12-21: in light as well as dark, 2.62 to 2.89.*
- *Added 2026-12-21:* **gregg's figure title under Reduce Motion.** With gregg's own Reduce Motion code in, as gregg ships it, the figure's title beside the dock moved 48 px at desktop width on this build, where the twelfth held it still.
- *Added 2026-12-21:* **The current page's edge on a tab or a select trigger** appeared and went in one frame while its fill faded over 120 ms (read from the code; moved here from what reads well).
- **With a host's `border-radius` on the dock** (the invitation's 999px), a rounded or card dock with a capsule takes the host's corner on its own glass when open (28 to 30 px against 16 or 24).
- **Home Assistant's selected tab** sits 1.1 px off centre on Rooms and 0.6 on Media, measured by the icon's and the word's boxes.
- **A few older tests and records.** Four published tests now fail where 11.3.1 passes: the dock README's line on the wait, two that ask a label button to be a full pill, and one corner reading in WebKit. One unit test from an earlier round fails. Twelve source comments still name the rounds' records. In WebKit's test build 2311 (not Safari), one edge colour combination crashes the page that 11.3.1 draws.
- **Still owed:** the round shape's tall-face cell, two harness checks, the solid switch (with 11.4.0), and the fix for Home Assistant's box.

These read well, in both browsers unless named:
- The current page shows after a dock that started folded opens, by a hover, a press or the keyboard.
- No pale band beside the glass on a phone, light or dark; each piece of glass draws its own shadow, inside a shadow root as well.
- *Corrected 2026-12-21:* a button whose menu is open and a plain switch stay bare. (The edge's 3:1 readings were on frames without blur and leave this list until read with it.)
- Every button sits on the dock's corner less its padding; the corners hold in every frame of a fold and an open.
- A dock a hover opened folds 2.4 s after you leave, a press-opened one after 6 s, a controls dock after 2.4 s or 3 s. *(Corrected 2026-12-21: the hovers' 120 ms clock moves to the list above until the edge's fade on tabs and triggers is read.)*
- A second quick press after the press that opened a dock no longer reaches a hidden capsule button.
- On the invitation's shape: three whole pages at 390 to 440 px, two at 360, one at 320, the current page in the middle where it can be.
- The forced-colours fix, the long row's quick reach, atlas's rail and production header, and keyframes's docks as they stand. *(Corrected 2026-12-21: gregg's dock leaves this list (its title moves under Reduce Motion with gregg's own code in); the swap's turn and the press-glide rests move to the sentence below; the names read 80 by the count that includes the README's documented attributes, one over the budget, and go with question 26.)*

For some of these the test that shows a check can catch its fault did not run before the Mac went to sleep with its lid closed, and three checks no longer catch theirs (the swap's turn among them), and a fourth was not read; the press-glide rests have no such test yet. Six checks that ran while the Mac slept are read again. The record lists each. *(Corrected 2026-12-21.)*

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise. Questions 5 and 25 are closed by your order of 15 December, 18 into 23.

19. **A dialog opened from the dock.** A press on the dimmed page closes the dialog, and the dock stays open for the wait its opening set, then folds: 2.9 s after the press here, since a hover opened it.

    ![a dialog opened from the dock](fold/strip-q19-13.chromium.png)

    Default: yes.

20. **The controls dock on a desktop.** Folded at 1440 and 390, it opens under the pointer and folds 2.5 s after the pointer leaves.

    ![the controls dock](fold/strip-q20-13.chromium.png)

    Default: yes, with icons at half the button.

21. **The selected tab in dark.** At 10 % Reports reads 4.20 to 1 on the warm page (4.43 at 8 %, 4.50 at 7 %); the highlight stands 1.29 off the dock at 10 % and 1.21 at 7 %, and the current page also shows by its edge (4.7 to 1).

    ![the selected tab in dark](fold/strip-q21-13.chromium.png)

    Default: 8 % in dark (7 % where 8 % leaves a word under 4.5), 10 % in light; or 10 % in both, with those names in the README.

23. **A hover beside the current page.** With the current page's edge, in both themes.

    ![a hover beside the current page](fold/strip-q23-13.chromium.png)

    Also `fold/strip-q23zpair-13.chromium.png`. Default: 6.5 % in light, 5 % in dark.

24. **Icons at nine tenths in a rounded-square button.** 40 px buttons with an 8 px corner today, 6 px with 11.4.0's corners.

    ![the grid and the pencil](fold/strip-q24-13.chromium.png)

    Default: nine tenths stays.

29. **A dock that sits in a row with other things.** A as it was, B as built, and atlas's header.

    ![a dock in a row](fold/strip-q29-13.chromium.png)

    Default: B.

31. **The dock on a phone.**

    ![the dock on a phone at 390](fold/strip-q31-390-13.chromium.png)

    Also `-360-`, `-430-`, `-440-` and `-cap4-13`, and the same in WebKit's test build without blur (`.webkit.png`). Default: 44 px buttons, the largest odd number of whole pages that fits, the glass as long as what it shows.

33. **The folded dock with Home kept in it.** The labels now name only the pages the frame shows, and the current page is marked once it opens.

    ![the folded dock with and without Home](fold/strip-q33-13.chromium.png)

    Default: A.

## Added 2026-12-22, after the fourteenth build was measured

The fourteenth build carries this round's fixes: when a dock in a row opens or folds its glass no longer jumps, but the icons that leave it still do, by 33 px in one frame at desktop width and 120 px at phone width (corrected 24 December); the face a reversed fold brings back eases from where it was; a tap on the capsule just after a long press lands on it again, as 11.2.1 fixed; a host's corner on the dock no longer reaches a capsule dock's glass; Home Assistant's selected tab sits on its word within half a pixel; in dark the selected tab's words read at least 4.5 to 1; the theme toggle's sun and crescent read 3 to 1 on every dock, and only glass's own toggle takes their colours; the current page's edge fades in and out on tabs and menus. 11.4.0 has not shipped, so its corners and its solid switch are not in it. This time Chrome's engine drew the glass's blur in every frame, and every Chrome strip says so; WebKit's test build still draws none.

It isn't ready yet. These stand in the way, in both browsers unless named:

- **The dock's code is 1,926 lines over its budget**: 6,667 against 11.1.0's 4,741, and 226 under 11.3.1's (question 26).
- **A page that uses the dock loads 8,726 bytes more than on 11.1.0** (113,023 compressed against 104,297), and 3,640 fewer than on 11.3.1.
- **The dock's public names count 80**, one over the budget of fewer than 80; Home Assistant's tests read the capsule hook, and no other name can go without breaking a site (question 26).
- **A dock in a row** (corrected 24 December). Its glass eases from the first frame, but the icons that leave it jump, by 33 px at desktop width and 120 px at phone width. Each open at phone width also raises one browser warning in both browsers, and on a copy of gregg's figure dock under Reduce Motion, with gregg's own code out, the glass jumps 44 px in Chrome at phone width. So this form goes; question 29 says what the dock does instead.
- **In dark, the dials' selected segment** (corrected 24 December). On the warm page one side of its edge reads 2.9 to 1 against a hovered neighbour, under the 3 to 1 I ask, and the other side reads 4.4. I don't know the cause yet; it may be where a thin line lands between two pixels. I'm reading that before I change anything.
- **When buttons leave the row**, in WebKit's test build the glass starts closing 98 to 101 ms after the press, a few milliseconds past its limit (Chrome is within).
- **Three things new on this build, each seen once or twice:** under Reduce Motion a pressed page in the row shifts 1 to 3 px as the finger lifts (Chrome, half the readings); in one swap test an edge of the glass leaves its path for a frame (Chrome, two runs in six); and under Reduce Motion one short swap lands a little early.
- **Older tests.** Chrome fails one published sheet test and up to 32 timing tests of 11.1.1's films and fades that 11.3.1 passes, and WebKit one popover test; the sheet test fails on the last build too, on the same machine today. One unit check reads the test pages this branch keeps in the demo.
- **Still owed:** a centre-aimed press test, the round dock's tall-face test, two harness checks, and the solid switch (with 11.4.0).

These read well, in both browsers unless named:
- Nothing beside a dock in its row moves in the form this build carried, which is now dropped (question 29), at desktop and phone widths; atlas's header is as it was.
- A fold reversed early: every face follows the glass.
- A dock a hover opened folds 2.4 s after you leave, a press-opened one after 6 s, a controls dock after 2.4 s or 3 s; hovers and the current page's edge settle in about 120 ms.
- The capsule after a long press, a second quick press, the menus and the held presses, as published.
- The capsule dock's corners under a host's rounding; every button on the dock's corner less its padding.
- Home Assistant's selected tab, also with the dock scaled, a tab held and a dialog blooming in.
- In dark every selected word at 4.8 to 1 or more resting and 4.6 pressed (4.2 while pressed under Reduce Motion, which the README says).
- The theme toggle's face at 3.1 to 1 or more on every dock, light and dark; a site's own theme button keeps its colour.
- Each piece of glass draws its own shadow; no pale band beside the glass on a phone.
- WebKit's test build 2311 crashes on exactly the colour combinations 11.3.1 does, no more.

Your questions with strips from this build. Each has a default, and the work goes on with it unless you say otherwise.

21. **The selected tab in dark (a notice, nothing to answer).** In dark the selected tab now takes a hovered button's fill, so its words read at least 4.5 to 1 (4.8 resting and 4.6 pressed on the warm page, where the last build's step left 4.3), the floor your order of 15 December asks for. A selected word held pressed under Reduce Motion reads 4.2. The two fills look the same; the current page shows by its thin edge (question 23, beside it).

    ![the selected tab in dark, beside a hover](fold/strip-q23-beside-q21-14.chromium.png)

23. **A hover beside the current page.** In light a hovered button stands about 1.1 from the current page's fill, and the current page also has a thin outline. In dark the two fills are the same and the outline alone tells them apart. On the dials' selected segment in dark, one side of that outline read 2.9 to 1 where I ask 3, and the other side 4.4. It may only be where a thin line lands between two pixels, so I'm reading that before I change anything. Default: 6.5 % in light and 5 % in dark.

    ![a hover beside the current page](fold/strip-q23-14.chromium.png)

24. **Icons at nine tenths in a rounded-square button.** 40 px buttons with 11.4.0's 6 px corner. The grid icon draws its own frame, so where it's current you see a box in a box. The ways out are an icon without a frame for that button, or no outline. Default: both stay.

    ![the grid and the pencil, beside the current tool and a hover](fold/strip-q24-beside-q23zpair-14.chromium.png)

29. **A dock beside other things in its row.** I tried having the dock open over its row, and it isn't good enough: in the last build its icons jumped 33 px at desktop width and 120 px on a phone in one frame. So it goes, and the dock does what it does today: it takes its open width in the row, which moves what's beside it at once. None of your sites shows that, since atlas lifts its dock out of the row and gregg keeps the room for it, and the dock's guide now says how. Default: A, as today.

    ![a dock in a row](fold/strip-q29-14.chromium.png)

    ![its first frames](fold/strip-q29-first-14.chromium.png)

31. **The dock on a phone.** The strips show your row of pages at 320 to 440 px with two buttons in the capsule. They're drawn as a dock that keeps round ends, which a site gets by setting one corner token; one row shows the default 10 px corner. Default: 44 px buttons, the largest odd number of whole pages that fits, the glass as long as what it shows.

    ![the dock on a phone at 390](fold/strip-q31-390-14.chromium.png)

    Also `-360-`, `-430-`, `-440-` and `-cap4-14`, and the same in WebKit's test build without blur (`.webkit.png`). Default: 44 px buttons, the largest odd number of whole pages that fits, the glass as long as what it shows.

33. **The folded dock with Home kept in it.**

    ![the folded dock with and without Home](fold/strip-q33-14.chromium.png)

    Default: A.

Also from this build: buttons leaving a row (`fold/strip-row184-14.chromium.png`, each frame labelled before and after the leaving buttons' fade ends), the dock on the grid page in dark beside 11.0.2's (`fold/strip-q10-grid-14.chromium.png`), and questions 19 and 20 (`fold/strip-q19-14`, `strip-q20-14`).

Added 24 December (00:29), from the fourteenth rulings. The images above show the form that opened over its row, which is dropped; the next build's images show what replaces it.

10. **A firmer dock in dark.** The dock takes the third of five steps, because you found it a bit too transparent: 1.44 to 1 off the warm page where today's is 1.01. On a page with something behind it, it reads as smoked glass. On the plain warm page it reads closer to a brown card, and the second step reads more like glass there but fainter; the strip shows both. Default: the third step.

12. **The dock's search slot.** The new dock has already dropped it. Two of your sites use it: the wedding tracker, and gaggle, whose dock turns into a search bar as you asked on 4 December. I'm testing that gaggle's bar works as another face of the dock. If it does, you'll see no difference there. If it doesn't, the slot goes back in before the release. The tracker's live site keeps working either way, and its desk gets the steps for its next rebuild. Default: the slot stays out once gaggle's bar is proven.

26. **The dock's size.** The new dock is 6,667 lines of code against 4,741 in 11.1.0, the limit you set, and 6,893 in the 11.3.1 you have today. Taking out the form that opened over its row gives back 33 lines, and 11.4.1's fixes add about 50, so it'll land near 6,690. A page that uses it loads 113 KB, 8.7 KB over 11.1.0 and 3.6 KB under 11.3.1. I recommend D, which makes the dock you have today the limit, so the new one passes and can't grow past it. B and C are still yours to pick: B drops parts no app uses, about 90 lines, and C counts the few hundred lines your apps can delete, but neither closes the gap alone. Default: A, the release waits.

**The round dock as an option.** Today these sites ask for round ends: gregg, gaggle's newer line, speedtest, Home Assistant, fourier, the invitation, parkway and atlas's dashboards. Since the redesign ships in 12.0.0, the option goes with it, and their docks go from round ends to the 10 px corner, with rounded-square buttons, unless a site sets one corner token to stay round. atlas's own docks already ask for the 10 px corner. That follows your order of 15 December, "pills not fully rounded". Default: removed.

## Added 2026-12-29, after the fifteenth build was measured

This build drops the form that opened over its row, so a dock in a row behaves as it does today. It carries 11.4.0 (its corners and its solid switch) and 11.4.1's dock fixes. 11.4.1 itself shipped on the afternoon of 29 December, after this build was made, so its slider fix isn't in it yet.

**Cured that night, after the build was measured.** The strips below show nothing of these; each has a test that failed before and passes now.

- **The dock jumped back to its old place.** If the page had moved the dock since it last changed, by something loading above it or by scrolling under a dock that sticks, then a button arriving or leaving threw the glass and every icon to the old place in one frame, 40 px for a 40 px block and 280 px or more after a scroll. It then eased back. 11.4.0 doesn't do this. The dock now goes with the page and stays where it stands, also when the page scrolls while the dock is still moving, and when the page moves it in the same moment as the change. The same jump came after the window was resized, and it's gone too.
- **Buttons beside a face that changes.** value.js's dock is built this way: a Back button, then the part that swaps, then a toggle, all in one group. On a swap the toggle jumped up to 92 px. It now glides with the dock's end. Under Reduce Motion both buttons fade out, land and fade back in.
- **A swap turned back at once.** Pressed twice within a tenth of a second, the returning face appeared 91 px away and slid back. It now carries on from where it was.
- **A dock held at its right edge, or in a right-to-left page.** Every button in it jumped 48 px when one arrived or left. They now glide, or fade under Reduce Motion.
- **gaggle's search bar under Reduce Motion.** The words beside the bar jumped about 10 px as it opened and closed. Now the words that leave fade where they stood and the ones that come fade in where they stay.
- **gregg's figure dock.** Its folded word and arrow stepped 1 px aside each time the dock opened. They now hold still.
- **A dock inside another dock**, as atlas has them, told a screen reader about one press twice, the first time with the button's old name. It now says it once, with the new name.
- **The older test** below has its new point, and passes.

It isn't ready to merge. These stood in the way when it was measured, in both browsers unless named:

- **The dock's code is 2,064 lines over the budget**: 6,805 against 11.1.0's 4,741, and 147 under the 6,952 you have today in 11.4.1 (question 26). The night's cures are 86 of those lines.
- **A page that uses the dock loads 9,958 bytes more than on 11.1.0** (114,255 compressed against 104,297), and 4,278 fewer than on 11.4.0. The library's start-up bundle is 6,793 bytes over its own ceiling, which is set again at a release.
- **gaggle's search bar.** It works as another face of the dock, and nothing jumps the way it did. My reader also marked a few words and icons in it as moving too far in a frame. Read again, they move exactly with the glass: they fade in or out part of the way along, and the reader took that part for the whole. The jump under Reduce Motion is cured, above.
- **atlas's figure header on a phone.** When the Table button leaves the folded dock, the title unwraps and the header moves 60 px in one frame. It's the page's own line break and does the same today.
- **One older test** taps a fixed point to close a menu on a phone. The menu's button is taller now, the list sits 6 px lower, and the tap lands in the list's last 2 px. The menu closes as it should, and the test now finds its point from the list.
- **Still owed in WebKit's test build:** 78 of the checks that prove each test can fail. All of them ran in Chrome's engine. The tests themselves ran in both.

These read well:
- A dock in a row, atlas's figure header and the dock's own guide example: no jump in the glass or in any icon, opening or folding, at desktop and phone widths, also under Reduce Motion. The build before moved icons up to 120 px in one frame.
- atlas's rows in one plate glide with the page's own animation, and the browser warning no longer appears.
- gregg's figure dock under Reduce Motion, with gregg's own code out: the title stays still and the glass eases.
- The current page's outline on every dock, light and dark: 4.3 to 1 or more, on both sides (question 23).
- In dark every selected word at 4.8 to 1 resting and 4.6 pressed, at least.
- Hovers and the current page's outline fade in about 120 ms; a dock a hover opened folds 2.4 s after you leave, a press-opened one after 6 s.
- The dock's public names count 79, under the limit of 80.

Your questions, with strips from this build. In Chrome's engine every frame shows the glass's blur; frames marked WebKit are its test build, which draws none, so please look in Safari itself before the release. Each question has a default, and the work goes on with it unless you say otherwise.

10. **A firmer dock in dark.** The dock takes the third of five steps, because you found it a bit too transparent: 1.44 to 1 off the warm page, where 11.0.2's dock, the one you were looking at, is 1.01. On a page with something behind it, it reads as smoked glass. On the plain warm page it reads closer to a brown card, and the second step reads more like glass there but fainter. Default: the third step.

    ![the third step, the second and 11.0.2's dock on the warm page in dark](fold/strip-q10-warm-16.chromium.png)

    ![the dock on the grid page in dark, 11.0.2's and this build's](fold/strip-q10-grid-16.chromium.png)

12. **The dock's search slot.** The new dock has dropped it. Two of your sites use it: the wedding tracker, and gaggle, whose dock turns into a search bar as you asked on 4 December. gaggle's bar now works as another face of the dock, with the small unevenness above still to settle. The tracker's live site keeps working either way, and its desk gets the steps for its next rebuild. Default: the slot stays out once gaggle's bar is settled.

21. **The selected tab in dark (a notice, nothing to answer).** In dark the selected tab takes a hovered button's fill, so its words read at least 4.5 to 1. The two fills look the same; the current page shows by its thin outline.

    ![the selected tab in dark, beside a hover](fold/strip-q23-beside-q21-16.chromium.png)

23. **A hover beside the current page.** In light a hovered button stands about 1.1 from the current page's fill, and the current page also has a thin outline. In dark the two fills are the same and the outline alone tells them apart. On the last build one side of that outline fell to 2.9 to 1 on the dials, where I ask 3: the line landed between two pixels. It now sits on whole pixels, and the lowest side reads 4.3. Default: 6.5 % in light and 5 % in dark.

    ![a hover beside the current page](fold/strip-q23-15.chromium.png)

24. **Icons at nine tenths in a rounded-square button.** 40 px buttons with a 6 px corner in a dock at 10 px, the corners a dock now has by default. The grid icon draws its own frame, so where it's current you see a box in a box. The ways out are an icon without a frame for that button, or no outline. Default: both stay.

    ![the grid and the pencil, beside the current tool and a hover](fold/strip-q24-beside-q23zpair-16.chromium.png)

26. **The dock's size.** The new dock is 6,805 lines of code against 4,741 in 11.1.0, the limit you set, and 6,952 in the 11.4.1 you have today. 11.4.1's fixes took 66 lines, the cures above 86, and dropping the form that opened over its row gave back 33. A page that uses it loads 114 KB, 10 KB over 11.1.0 and 4 KB under 11.4.0. I recommend D, which makes the dock you have today the limit, so the new one passes and can't grow past it. B and C are still yours to pick: B drops parts no app uses, about 90 lines, and C counts the few hundred lines your apps can delete, but neither closes the gap alone. Default: A, the release waits.

29. **A dock beside other things in its row.** It does what it does today: it takes its open width in the row, which moves what's beside it at once (33 px here). None of your sites shows that, since atlas lifts its dock out of the row and gregg keeps the room for it, and the dock's guide now says how. The strip now draws atlas's header with the 10 px corner it has in production; the one before had round ends. Default: A, as today.

    ![a dock in a row, and atlas's figure header](fold/strip-q29-16.chromium.png)

    ![its first frames](fold/strip-q29-first-15.chromium.png)

31. **The dock on a phone.** Your row of pages with two buttons in the capsule, drawn as a dock that keeps round ends, which a site gets by setting one corner token; the last row shows the default 10 px corner. Default: 44 px buttons, an odd number of whole pages where three or more fit and two whole pages where only two do, as at 360 px, with the glass as long as what it shows.

    ![the dock on a phone at 390](fold/strip-q31-390-15.chromium.png)

    Also `-360-`, `-430-`, `-440-` and `-cap4-15`, and the same in WebKit's test build (`.webkit.png`).

33. **The folded dock with Home kept in it.** Default: A.

    ![the folded dock with and without Home](fold/strip-q33-15.chromium.png)

**The round dock as an option.** Today these sites ask for round ends: gregg, gaggle's newer line, speedtest, Home Assistant, fourier, the invitation, parkway and atlas's dashboards. Since the redesign ships in 12.0.0, the option goes with it, and their docks go from round ends to the 10 px corner, with rounded-square buttons, unless a site sets one corner token to stay round. atlas's own docks already ask for the 10 px corner. That follows your order of 15 December, "pills not fully rounded". Default: removed.

Also from this build: buttons leaving a row (`fold/strip-row184-15`), a dialog opened from the dock (question 19, `fold/strip-q19-15`) and the controls dock (question 20, `fold/strip-q20-15`).
