## The owner's open questions for 11.4.0, each with its default

The one list for 11.4.0: every question the nine lanes put to the owner, the owner-95 table's
seven, part 1's two notes (the boot graph and the readout across the axis, "The landing" 1 and 2)
and the landing's own, as they stand at the head (`cc6edbad5`). None is answered here; each is
built on its default. Part 3 changed "The landing" 1, 2 and 4 and added 9; its round 2 changed 9.

**The owner-95 table** (`BL/design/owner-95-1215/VEHICLES.md`, section 5)

1. The control corner: 6 px or 8 px on buttons, tabs, fields and chips. *Default: 6 px, as
   built.*
2. The new corners become glass's default for every app in 11.4.0, each able to keep its round
   ends with one line; or atlas alone moves now and the other apps in 12.0.0. *Default: every app
   in 11.4.0, and the one line is `--radius-control: var(--radius-stadium)`, which brings back
   11.3's round-ended buttons and keeps the fields at 16 px (the corners lane's choice 2, built
   here).* The corners lane's two other choices stay his: rounder, not round
   (`--radius-control: var(--radius-pill)`, 16 px corners, a full pill only on a small control),
   or atlas alone in 11.4.0.
3. The hint's fade: 120 ms in and 100 ms out, or atlas card's 48 and 64 ms. *Default: 120 and
   100, as built.*
4. How long a dock waits before it folds: 2.4 s for a dock a hover opened, 6 s (3 s for a controls
   dock) for one a press opened. *Default: as stated; it ships with the dock redesign.*
5. A dock that sits in a row opens over its row and moves nothing beside it. *Default: it opens
   over its row; the dock redesign.*
6. Icons at nine tenths in a rounded-square button. *Default: nine tenths stays.*
7. The round dock and the round chip (`shape="pill"`) as options: kept round until 12.0.0, then
   removed, each app told to drop them as it takes the new releases. *Default: removed in
   12.0.0.*

**The corners lane** (`BL/design/shape-1140/LANDING.md`)

1. Question 2's line, as above. Built on choice 2 at this landing.
2. A seat carries the perimeter rung at 0.55, and the 11.3.1 WCAG lane's selected tab its own
   light share (0.72); inside a seat the seat's 0.55 wins. Both hold 3:1. *Default: as built.*
3. A light glass Card that seats nothing reads its checkbox, radio and switch edges at 2.78 to
   3.07 against its plate, and an unseated field's edge at 2.44. *Default: as built in 11.4.0;
   whether a glass Card carries the rung is the WCAG lane's to rule.*

**The hints and strips lane** (`BL/design/hint-strip-1140/LANDING.md`)

1. R-20, a plus face for the disclosure glyph, is optional and not built. *Default: the next
   minor.*
2. The indicator's frost switches in one frame when the strip's feather arrives and when it
   leaves (a masked box is a backdrop root). *Default: as built; a feather that is not a mask is
   later work.*
3. In Chromium, in light, a right-to-left strip whose tabs run past it, at the end of its pan
   where the far end hides nothing, differs from the same strip before the hints rows in one
   pixel column 3 to 4 px inside that end, by 44 to 52 of 255 (eight of the `versus` cell's 117
   forms, by `dir` and by CSS `direction`, a fine and a coarse pointer). The same eight read on
   the hints lane's own rows and on commit 95's tree, so they come with the port on the 6 px
   strip; the lane's reading against 11.3's round strip had none, and WebKit, dark and left to
   right read none. *Default: as built.* (Round 3, the round-2 critic's note.)

**The latch lane** (`BL/design/latch-1140/LANDING.md`): no question to the owner. Its departures
from the relay (Web Animations, a frame's flips told on the next frame, `room`, the focus rules)
are described in the atlas letter. The hold (`held`), which atlas asked for on 20 December, is
built in part 3 as atlas's Addendum B states it, and puts no question.

**The glide lane** (`BL/design/glide-1140/LANDING.md`): its departures were ruled accepted at its
close (a set after 400 ms of quiet; a stream gliding over one and a half intervals, up to
200 ms; a clock that writes every frame gliding a frame and a half behind rather than landing).
The ruling's text says "one frame behind"; the code and the CHANGELOG say a frame and a half,
which is what the lane measured.

**The carousel rows** (`BL/design/rows-1140/LANDING.md`)

1. The caption and dots change at the finger's lift, and a flick turned back at the lift shows the
   slide under the finger for 25 to 51 ms first. *Default: at the lift, as built.*
2. One curve pair for the two reduced dips, the Carousel's and the settle player's. *Default: the
   player takes `--ease-in` and `--ease-apple`. Not built: 11.4.0 ships two pairs.*
3. A box inside a Card reads the Card's corner, not the Dialog's round it. *Default: yes, as
   built.*
4. A room Card pads 20 px, 12 on a narrow screen. *Default: as built.*
5. A short Select is counted by its options alone. *Default: the count alone.*
6. The touch scale moves to 1.25 in a minor. *Default: 11.4.0, with the letters.*

**BM-3** (`BM/build/bm-3/LANDING.md`)

1. Each spring's clock is its band settle. *Default: as built.*
2. The keyframes.js floor goes to 6.6.1 in a minor. *Default: as built, each letter asking for
   the bump first.*
3. A site's own transition keeps its clock under Reduce Motion. *Default: as built, each line
   named in its letter.*
4. A site's fade on a spring clock lands at once under Reduce Motion. *Default: as built, with
   `--duration-normal` given as the fix.*
5. The 17 cut legs and the moves the rule does not reach. *Default: each goes with the work that
   owns the part.*
6. A clamped control meets its rest at the speed it had. *Default: as built.*
7. The Command list runs on a 280 ms fallback. *Default: a row of its own after 11.4.0.*
8. A canvas paints at once under Reduce Motion. *Default: a row with the Blob's next body.*
9. On bloom a Popover is at 0.84 of its rise and 0.93 of its fade at 200 ms. *Default: as
   built.*
10. `--ease-cartoon-punch` is read nowhere. *Default: 12.0.0 removes it.*
11. The canvas's brightness lift is gone. *Default: as built, with value.js told.*
12. A site that fades one view-transition picture itself brightens the shared page under Reduce
    Motion. *Default: as built, named in keyframes.js's letter and the CHANGELOG.*

**BM-13**: the demo's Heart preset takes the package's order for its tied terms. *Default: land
as built.*

**BM-5**

1. A slider with a knob and a readout starts four motions on a press. *Default: all stay.*
2. Under Reduce Motion a step glides and colours fade over 100 ms. *Default: ship both.*
3. The expanded view is bigger, not finer. *Default: finer travel is its own work, shown first.*
4. No lens and no frosted page on a held slider. *Default: as built; `loupe` goes in 12.0.0.*
5. A colour slider keeps its ring. *Default: the ring.*
6. Every site's single-value sliders lose their knob unless the site sets `knob`. *Default:
   thumbless where no site asks.*
7. A slider inside a blended group stays in the page. *Default: as built.*
8. A slider in use is cut by its scroll panels. *Default: as built.*
9. Where the browser cannot anchor, a fast scroll can leave the track a frame or two behind.
   *Default: placed by script.*
10. fourier's timeline says its value twice. *Default: no switch in 11.4.0; its letter asks.*

**BM-6**

1. A Dialog opened from a control fades where it stands rather than returning to it. *Default:
   fade where it stands.*
2. `useSpringMount`'s presence stays in the Dialog and the Sheet. *Default: it goes in 12.0.0.*
3. The touch slide through a menu is a prop on the trigger. *Default: yes, next round.*
4. ExpandableContainer still returns to its origin as it closes. *Default: keep it.*
5. The side Sheet keeps two blurs. *Default: unchanged in 11.4.0, asked of Home Assistant.*
6. The form a SegmentedTabs takes when it does not fit a phone. *Default: not in 11.4.0.*
7. The stacked swap (`<Presence swap>`). *Default: its own lane.*
8. A Dialog grown from its opener keeps its own blur beside the veil's. *Default: keep it.*
9. The frost round a small Dialog is the plate and a 7rem ramp, so on a phone the words just above
   it are mostly sharp. *Default: the plate's own size, named in the letters as the largest change
   a phone sees.*
10. A popover or menu closed before its entrance lands finishes its travel as it fades.
    *Default: leave it.*

**The landing**

1. The boot graph's ceiling went from 506 to 550 KiB in part 1, because value.js 4.3.0's colour
   grammar reaches the shell through `oklchToLinear`'s module; a site that draws the aurora's
   still ground at boot pays about 40 KB too. *Default: ship it, with a value.js leaf for the
   conversions as the next row.* No site at its origin/master mounts glass's aurora, so no
   letter names it. Part 2 moved it once more, to 551 KiB (commit 98): the hint that takes no
   pointer reads where it stands against the triggers round it, 1,206 B of the Tooltip's own
   code, which every page that mounts a hint at boot loads. *Default: ship it; the CHANGELOG's
   boot group names the cost.* Part 3 adds nothing to the boot: the head's eager graph is
   563,793 B over 58 modulepreloads and one entry, part 2's head file for file, 431 B under
   the 551 KiB ceiling; round 2's fix leaves the eager graph file for file the same.
2. A readout across the slider's axis can still leave the screen. The capsule stands 22 to 46 px
   above the track's centre at 1440 and at 390, so a slider whose track's centre is less than
   about 46 px from the screen's top shows only part of its value, and one under 22 px shows
   none of it: a slider whose box is 6 px from the top shows the capsule at −30 to −6 px at
   1440, wholly above the screen, and at −18 to 6 px at 390, three quarters above (the `topcut`
   cell). A vertical slider 12 px from the right edge shows it past that edge. No site at the
   refs in SITES.md mounts a vertical glass slider. *Default: as built in 11.4.0, with a later
   row that stands the readout on the side with room.*
3. Where the screen's edge cuts a slider, a readout narrower than the slider stops at the
   screen's edge, beside its thumb over the cut end. *Default: as built.*
4. The opaque switch cleared while a strong-scrim glass Sheet is open: its edge halo comes
   back in one frame (a faint band, the card's colour at 10 to 34 %, then the frost grows with
   the level). Fading it back would need an `@starting-style` that also delays the halo on
   every Sheet's own open, out of step with its plate. *Default: as built.* Part 3: the same
   holds for a modal Dialog's frost when the switch clears while the Dialog opens or closes. It
   comes back in the clear's frame at the dim's opacity of that moment (0.19 to 0.83 in the
   `midflip` cell, in both engines) and then follows the dim; on a close it is gone again 6
   to 13 frames later. While the dim moves the frost follows the spring by an inline opacity
   and `transition: none`, and once the switch's rule no longer applies nothing outranks them.
   A fade back would need the frost to carry the switch on a property of its own (a registered
   number its opacity is multiplied by) and to stay in the page under the switch with no
   filter, in place of leaving it. A switch set while the Dialog moves now fades the frost
   from where it stands (commit 106). *Default: as built.*
5. The opaque switch flipped while a Select or menu is open as a phone-width sheet (the firm
   plate, already at a quarter of glass's level): the last quarter of its firming lands in the
   flip's frame; its blur eases. *Default: as built; a private root scalar would ease it.*
6. glass sets `transition` on `<html>` (zero weight, `components`) so the level and the grain
   ease at the root. A site's own `transition` on `<html>` replaces it, and the switch then
   steps for that site; MIGRATION tells it to list `--glass-level` and `--glass-grain-opacity`.
   No site at the refs in SITES.md sets one. *Default: as built.*
7. Under the switch, the five blurs and the deep rung's and the veil's take `none` by a
   container style query on the root's level (`@container style(--glass-level: 0)`). An engine
   without style queries keeps `blur(0) saturate(…)` on every plate at rest under the switch,
   where commit 67 set `none` at the root: a backdrop layer that draws nothing. Chromium and
   WebKit, the brief's two engines, read none left. *Default: as built.* (Round 3, the round-2
   critic's note.)
8. The Card's `corner` prop now sets only the padding (`corner="room"`, the room's); every Card
   draws the surface corner. The name predates 11.4.0, so it is no new public name. *Default:
   the name stays in 11.x; 12.0.0 decides a rename.* (Round 3, the round-2 critic's note.)
9. A Select's group label is never under 14 px (commit 108, atlas's ask). The picker family's
   other secondary text reads the same rung, `--dropdown-text-secondary`: a Command group's
   heading, a menu's label and a menu's or the Command's keyboard shortcut read 13 to 14 px in
   a mouse window from 768 to about 1,250 px wide (12.97 px at 768, 13.51 at 1024). The owner's
   rule of 15 December puts no text a reader reads under 14 px. Among the sites, atlas's Find
   names its groups with a Command group's heading (`DockSearchPalette.vue:155`) and floors them
   with a rule of its own (`dock-lists.css:8`), which its letter now asks it to keep; the
   CHANGELOG says a site's rule on those parts still does its work (commit 112). *Default:
   Select's label alone in 11.4.0, as asked; the rung itself floored at 14 px for the whole
   family in the next minor, with its own reading of each part.*

`data-latch-live`, a question in part 2's round 2, is no longer one: the orchestrator ruled on
20 December that the attribute and the keep-live path go (part 2's commit 96), and the hold atlas
asked for comes as a binding option with no attribute (commit 107).
