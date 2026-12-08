# The dock's run rests its current seat in the middle: notes for each site

Read on 2026-12-07, first from 12:25 to 12:45 EST, again from 14:30 to 15:05 for the second round,
from 18:29 to 18:54 for the third, and from 19:40 to 19:50 for the fourth (the invitation and Home
Assistant), by this Mac's clock. Read-only (`git show`, `git grep`), each site at the commit named
in its note. The patch is `rows/01-run-centre.patch` (`cure.patch` is
the same row); `ROOT.md` holds the readings.

What changes on every dock whose run scrolls. A run whose seats all fit is unchanged, pixel for
pixel, and so is a plain run (`run="plain"`):
- the seat with `aria-current` rests in the middle of the run, with the seats on either side
  showing: when the dock opens, and whenever `aria-current` moves, from a route change, a carousel
  or the page's own code;
- a key move brings the seat it focuses to the middle, and so does a key's focus on a seat the
  run cuts. A press on a cut seat brings it there once the button lifts; a pointer's focus moves
  nothing, so a press held as a hand holds one still chooses the seat under it;
- a swipe or a wheel stops with the nearest seat in the middle;
- the run has room at each end, so the first and last seats rest in the middle too, and the end
  caps show a cut only where a seat lies past the one in the middle;
- the seat with `aria-current` is no longer than the run's window less one seat pitch, so half a
  pitch of each neighbour shows (on a 390 px phone with a 167 px window, 115 px where it was
  148 px, and about 18 px of each neighbour where it was 1.5 px). Where less than a pitch of seats
  lies beside it, it keeps its length;
- when the window changes size (a rotation, a resize, a run that starts or stops fitting), the
  current seat stays in the middle, unless the reader scrolled the run away from it;
- a run with no current seat opens with its first seat in the middle, so half the strip is empty
  at its start (at 390 on the test page, 73 px of a 167 px window). A run that holds one box of
  controls longer than the window opens at its start, as before;
- a run whose seats sit in one layer group (`DockLayerGroup`) takes no room at its ends and no
  limit on its open seat, as the dock reads the group as one child with no rest of its own. Its
  first seat stays at the run's start and its last at the run's end, as now, and a seat between
  them comes to the middle when it is current, as far as the run's range lets it;
- the run glides on the dock spring; under Reduce Motion it eases on the dock's short reduced
  clock (about 125 ms in glass's sheet, at most 150 ms), read where the dock's own document or
  shadow root states it, so a dock mounted in a shadow root eases too. Where that clock does not
  resolve, the run moves in one frame and the console says why, once;
- a finger on the run holds any glide; a wheel or a swipe during one stops it, travels as usual,
  and the run then settles on the nearest seat;
- the run's `scroll-padding` is now the 4 px focus ring's room at each end, where it was half a
  seat plus that room;
- in a right-to-left dock on a touch screen, the tap area around a compact seat or a dock
  trigger stands over it, where it stood beside it. No site here lays its dock out right to
  left, but value.js's visual tests apply `dir="rtl"` to the whole page at phone width.

No prop and no new name. A reopened run centres its current seat again, whatever the reader
scrolled while it was open; a run with no current seat reopens with its first seat in the middle.

Which docks scroll a run today, by my reading of each site's seats and widths (not measured on the
sites):

| site | dock | its run scrolls | a current seat in the run | with the new version |
| --- | --- | --- | --- | --- |
| the invitation | the site dock (`src/parts/SiteDock.vue`) | never: `run="plain"`, and the six pages scroll in the site's own reel | Home's seat, on Home | nothing changes; see its note |
| Home Assistant | the shell dock (`frontend/src/tiles/shell_dock.ts`) | by the house's own measure, only from 600 px with more than three residents' faces in the capsule | the current page's seat: one pitch under 1104 px, as long as its word from there | glass centres it; the site's own `reach` should go; see its note |
| atlas | the rail (vertical, 768 px and up) and the bar (below 768 px), `src/platform/chrome/dock/Dock.vue` | the rail when its chapter rungs outgrow `100dvh` less the insets; the bar never (atlas's own browser test holds its run unscrolled at every width from 320 to 390) | on the rail, the chapter the reader is in (the stepper); on the bar, none | the rail keeps the reader's chapter in its middle; the bar is unchanged; see its note |
| atlas | the figure docks: `PlateDock` and `PlateReadingDock` (`run="plain"`), `PlateControls` and the scene's head control | `PlateControls` where its dial groups outgrow the plate | none | the plain ones nothing; `PlateControls`, if it scrolls, opens with its first group in the middle |
| value.js | the shell dock (`demo/shell/dock/Dock.vue`) | possibly on a phone | Home, on the home page; every seat sits in one `DockLayerGroup`, and no other seat is ever current | the group takes no room, so Home stays at the run's start, as now; where the run scrolls, a swipe or a wheel stops with the nearest seat in the middle as far as the run's range lets it |
| gaggle | the shell dock's view tabs (`dashboard/src/shell/Dock.vue`) | where the tabs outgrow a phone's dock | the current view's tab | that tab rests in the middle |
| gaggle | the report docks (`dashboard/src/report/page/dock/DockMain.vue`, `DockPills.vue`, the failed page's) | `DockMain` holds one box of controls; the pills hold one or two seats | none in the run | nothing: one box opens at its start, as before |
| keyframes.js | ChromeDock, RibbonBar, the timeline's verbs, TransportDock | not at their sizes, by my count | none | nothing, unless one scrolls |
| fourier-analysis | AppDock, StageDock, AnimationControls, EditorControlsDock, PaperTocDrawer | EditorControlsDock possibly at 390, as one box (`.dock-row`) | none (Home never claims it; the current section is a menu row) | nothing: one box opens at its start, as before |
| daraksha | SiteDock, HeadDock, PhraseTray, ControlsSeat | not at their sizes, by my count | none (its page seats are pressed, not current) | nothing, unless one scrolls |

## The invitation

Read at `refine` `b493901` (18:59 today, "build: all JS cap 210.5 -> 212.4 KB, for glass-ui 11.2.1's
own code"), glass-ui 11.2.1, in `~/Programming/wedding`; `src/parts/SiteDock.vue` last changed in
`d933f15` (18:54, "day and night and the song in glass-ui's capsule"). Round 3 read it at `cbb99da`.
The working tree there has uncommitted changes from another session; I read only the commits. The
site dock is `run="plain"` (line 386). Its run holds Home (a `DockControl` with `aria-current` on
Home), a `DockSeparator`, and the site's `.reel`: the pill and the six page `DockControl`s, each a
44 px square without `compact`, scrolled by the site's own `centre()` (line 204) and `draw()` (line
212) on the swap's frames. Day and night and the song sit in glass's `#capsule` since `d933f15`,
and the second separator is gone. A plain run is no scroller, so glass's centring writes nothing
into it, adds no room and keeps Home's seat at its length (the browser test's plain-run case;
`isPort` skips a run that clips).

The bytes: `scripts/check-public.mjs` at `b493901` caps all of the site's JS at 212.4 KB gzipped,
with 212.29 KB used, so 0.11 KB is left. The bump adds about 1.8 KB gzipped to the dock's script,
read on glass-ui's own `dist/dock.js` in the row's build (+1,854 B gzipped and +5,285 B minified
over 11.2.1; `ROOT.md`, Round 4), and none of it is the site's. The bump needs the cap raised by
about 1.8 KB, to about 214.2 KB, or a cut that size. The dock's CSS adds 0.17 KB gzipped, under
the site's 55.5 KB CSS cap with 54.9 KB used.

> Hi,
>
> The next glass-ui release, 11.2.2, teaches the dock's own run what your reel does: wherever the
> run scrolls, the seat with `aria-current` rests in the middle with its neighbours showing, when
> the dock opens and each time `aria-current` moves, gliding on the dock's spring.
>
> Your dock on `refine` keeps `run="plain"` and its own reel, so the bump changes nothing in it. A
> plain run scrolls nothing: glass adds no room at its ends, keeps Home's seat as it is and writes
> no scroll, and your `centre()` and `draw()` go on carrying the card on top to the middle on the
> swap's own frames.
>
> One thing the bump does need: room under your JS cap. It adds about 1.8 KB gzipped to the
> dock's script, all of it glass-ui's own code, and `scripts/check-public.mjs` has 0.11 KB left
> under its 212.4 KB, so the check will fail until the cap goes up by about 1.8 KB (to about
> 214.2 KB) or the site cuts that much. The CSS grows by 0.17 KB gzipped and fits under its cap.
>
> If you'd rather hand the reel to glass, here's the move:
> 1. Bump `@mkbabb/glass-ui` from `11.2.1` to the new version, with the cap raised as above.
> 2. Drop `run="plain"` and the `.reel` box, and put the six page seats straight in the dock's
>    run, with `aria-current="true"` on the card on top.
> 3. Delete the reel's scroll writes: `centre()`, and the part of `draw()` that sets the reel's
>    `scrollLeft` and lifts its snap around a swap. Glass holds the run's snap while it glides and
>    hands it back on the seat.
> 4. Put Home and its divider in `#persistent`, so the run holds the six pages alone, beside the
>    capsule you already have for day and night and the song.
> 5. Move `aria-current` at the swap's start. Glass's glide runs on its own spring from that
>    frame, not on the swap's curve, so the run no longer moves in step with the cards. Your pill
>    rides whatever you measure in `draw()` each frame, so measure the card's box there.
> 6. Glass widens the seat with `aria-current` to three seat lengths, and on a phone to no more
>    than the run's window less one seat, so its neighbours show. To keep every seat a 44 px
>    square, set `--dock-open-pitches: 1` on the dock, as atlas does on its rail.
>
> What you'd gain: a swipe or a wheel on the dock rests a card in the middle, the end caps say
> which way more cards lie, a turned phone keeps the card on top in the middle, the arrow keys
> bring the focused card there, and a press on a card the strip cuts brings it there once the
> button lifts. What you'd give up: the run riding the cards' swap frame by frame.
>
> Thanks,
> Mike

## Home Assistant

Read at `apx/ui-r17`'s head, `573d3bef9` (19:16 today), the house's round 17, which pins glass-ui
`11.2.1`. Round 3 read `5fffc69bb` (18:26); the two commits since are a render witness and a release
build, with nothing changed under `frontend/src` or `tests`. `hassos/master` (`e191ce167`) still
pins `11.1.4`, and `origin/master` is from July. The shell dock's run holds the five page seats
(`DockControl`s with `aria-current` on the current page), and the residents' faces and the gear sit
in `#capsule`. Under 1104 px each page seat is one pitch (`--dock-open-pitches: 1`,
`tiles/css/tabs.css`); from 1104 each wears its word and is as long as it
(`--dock-open-seat: auto`). The house measured where the run scrolls (`WORDED` and `FACES_WHOLE` in
`shell_dock.ts`): with three residents or fewer the dock fits at every width from 360, and from
600 px more residents than three scroll the run (under 600 the faces stack in one seat of at most
two).

The site brings the current seat into view itself: `reach()` in `shell_dock.ts` calls `reachOf()`
(`dock_fit.ts`), which writes `run.scrollLeft` so the seat starts at the run's start less
`scroll-padding-inline-start`, at mount and after each page or width change (`nextTick`, then a
frame). `tests/frontend/unit/tiles/climate_r11_look.test.ts` imports `reachOf` (line 12), and its
block "the dock's run on a phone (O23)" (lines 95 to 110) reads it in three cases; no other file
imports it. The house's arrows are glass's own roving: `holdStop` in `dock_keys.ts` only moves
the Tab stop after glass's move, so each arrow is a key move.

The house adopts glass's sheet only in shadow roots (`core/sheet.ts`, each bare `:root` also naming
`:host`), so the dock's motion tokens resolve in the dock's shadow root and nowhere in the
document; the row reads the run's Reduce Motion clock there (`ROOT.md`, Round 3). Under Reduce
Motion the house's motion bridge sets `--spring-dock-settle: 0s`
(`frontend/src/styles/motion/tokens.css`, line 71), so the dock's reduced clock is its 120 ms
floor.

> Hi,
>
> From the next glass-ui release, 11.2.2, the dock does what your `reach()` does, and a little more:
> wherever the run scrolls, the current page's seat rests in the middle of the run with its
> neighbours showing. It gets there when the dock opens and whenever `aria-current` moves, gliding
> on the dock's spring, and it stays there when the window changes width. A swipe stops with the
> nearest page in the middle, and the first and last pages can rest there too. By your own
> measure the run scrolls only from 600 px with more than three residents' faces in the
> capsule, so that's where you'll see it.
>
> With Reduce Motion on, the run eases over the dock's short reduced clock, which in the house is
> 120 ms, since your motion tokens set the dock's settle to zero there. Glass reads that clock in
> the dock's own shadow root, so the `:root,:host` pairing in `core/sheet.ts` already carries it.
>
> 1. Bump `@mkbabb/glass-ui` from `11.2.1` to the new version.
> 2. Delete `reach()` in `shell_dock.ts`, the `watch([active, wide], …)` that calls it, the call
>    in `onMounted`, and the `reachOf` import there. Then delete `reachOf()` in `dock_fit.ts` and
>    the reach bullet in that file's header. Delete its test too: in
>    `tests/frontend/unit/tiles/climate_r11_look.test.ts`, the `reachOf` import on line 12 and the
>    block "the dock's run on a phone (O23)" (lines 95 to 110, three cases), and the header's
>    words about the dock's run. With the function gone and that block left, its three cases fail
>    on `reachOf is not a function` and fail the file. Left in, your `reach()` writes a
>    frame or two into glass's glide, and the glide's next frame overwrites it, so the run flicks
>    once on every page change. It also reads `scroll-padding-inline-start`, which is now 4 px (the
>    focus ring's room) where it was 30 px.
> 3. Your arrow keys stay as they are. Glass's own roving moves focus and `holdStop` follows it
>    with the Tab stop, so each arrow onto a page seat is a key move: where the run scrolls, glass
>    brings that seat to the middle, whether it was in view or not. An arrow onto a face or the
>    gear in the capsule moves nothing in the run. A tap or a click on a page seat the run cuts
>    brings that seat to the middle once the finger or the button lifts.
> 4. A scrolling run's current seat is now at most the run's window less one seat, so half a seat
>    of each neighbour shows. Your seats are one seat long under 1104 px and as long as their
>    words from there, so the limit never reaches them.
>
> Thanks,
> Mike

## Atlas

Read at atlas's production line `u/o45-atlas` (`2b08f35`, 17:12 today, glass-ui `11.2.0-rc.4`; its
dock is as at `253c41c`, which round 2 read); `origin/master` is from July. The rail
(`orientation="vertical"`, from 768 px) holds the chapter rungs as the run's seats
(`DockStepperRender`), each a `DockNavItem` with `aria-current` on the chapter the stepper reads as
current, and it scrolls on the block axis where the rungs outgrow `--dock-max-block-size`
(`calc(100dvh - 2 * var(--cp-inset, 1.25rem))`). `--dock-open-pitches: 1`, so a current rung is one
pitch long and the phone limit never reaches it. The phone bar is horizontal. Its run holds two or
three cells (Dashboards or Search, then Sections, on a dashboard; Search, the glossary and saved
views on the home page) and marks no current seat. Atlas's own browser test
(`tests/browser/platform/chrome/dock/Dock.phone.browser.spec.ts`) holds that run unscrolled at
every width from 320 to 390, the theme toggle moving into the Sections list under 372 px, so the
bar does not change. `PlateDock` and `PlateReadingDock` are `run="plain"`; `PlateControls` and the
scene's head control are not, and mark no current seat.

> Hi,
>
> A heads-up on a default in glass-ui's dock, in the next release, 11.2.2. Wherever a dock's run
> scrolls, the seat with `aria-current` now rests in the middle of the run, with the seats on either
> side showing. The run glides there on the dock's spring when the dock opens and each time
> `aria-current` moves (with Reduce Motion on, a short ease of about an eighth of a second), and it
> stays there when the window changes size. A swipe or a wheel stops with the nearest seat in the
> middle, and a run that scrolls has room at each end, so its first and last seats can rest in the
> middle too. There's no prop.
>
> For atlas, the rail is where it shows. When a story has more chapters than the rail has room
> for, the rail now follows the reader: as the stepper moves `aria-current` to the next chapter,
> the rail glides to keep that rung in its middle. Before, the current rung could scroll out of the
> rail. At the top of a story the first rung sits in the middle of the rail with room above it,
> not at the rail's top edge, and the rail's end caps stay round until a rung lies past it. A rail
> whose rungs all fit is unchanged, pixel for pixel. The phone bar's run fits at every width from
> 320, as your own test holds, so the bar doesn't change either.
>
> The figure docks: `PlateDock` and the reading dock are plain runs and don't change. If a
> plate's `PlateControls` ever has more dials than room, it now opens with its first dial group in
> the middle, so the start of the strip is empty, where before it opened flush at its start. If
> you'd rather it start flush, put the groups in one box in the run; a box longer than the window
> opens at its start.
>
> Nothing else needs to change on your side. If a rail that glides as the reader scrolls is too
> much motion, tell me and I'll look at it with you; one choice is for the rail to centre only
> when the dock opens.
>
> Thanks,
> Mike

## The other sites

Read at each `origin/master`: value.js `b447e4304` (glass 11.1.0), keyframes.js `fae4b7c4`
(11.1.0), fourier-analysis `8fa4188` (11.1.0), daraksha `2ae018b` (11.0.2). gaggle at its live
branch `site-r-w6` (`fb5e1dbc`, 06:06 today, 11.1.4; at 18:37 and 18:53 its local head read
`8b3df119`, two records commits since, with the docks as at `fb5e1dbc`), where the report dock was
rebuilt since the first round's `e76a0294`; its `origin/master` (`648b2b05`) has no glass.
sci-report's `origin/master` (`bbcbd503`) has no dock. The heads named here read the same at 18:37;
the invitation, Home Assistant's round 17, atlas and gaggle were read again at 18:53.

value.js's shell dock puts one `DockLayerGroup` in its run, and every seat in the group's layers.
Home is the first seat of the `main` layer, with `aria-current="page"` on the home page; the view
select, the tools toggle, the menu and the profile mark none. The dock's measure reads a layer
group as one child with no rest of its own, so it writes no room and no open-seat limit for that
run: Home can rest no further in than the run's start, as on 11.2.1, and its open seat keeps its
length. The group's face seats take
`scroll-snap-align: center`, so a swipe on a run that scrolls stops with a seat in the middle,
where the range lets it.

> Hi,
>
> The next glass-ui release, 11.2.2, changes where a dock's run rests when it scrolls. The seat with
> `aria-current` rests in the middle of the run, with the seats either side showing, and the run
> glides there when the dock opens and whenever `aria-current` moves. A swipe or a wheel stops with
> the nearest seat in the middle, and the run has room at each end so the first and last seats can
> rest there too. A run with no current seat opens with its first seat in the middle, so half the
> strip is empty at its start, and a run that holds one box of controls opens at its start, as now.
> A run whose seats all fit doesn't change at all, and neither does a `run="plain"` one.
>
> By my reading, here's where you'll see it:
> - **value.js:** your shell dock's seats all sit in one `DockLayerGroup`, and glass gives a run
>   like that no room at its ends, so Home, the group's first seat, stays at the start of the
>   run on the home page, as now. If the run scrolls on a phone, a swipe now stops with the
>   nearest seat in the middle, as far as the run's ends let it, where it stopped half a seat in
>   from the start. In your visual tests that set `dir="rtl"` at phone width, a
>   compact seat's 44 px tap area now stands over the seat, where it stood beside it. It paints
>   nothing, so a screenshot changes only where the dock's run scrolls: it no longer scrolls on
>   into empty room past its last seat.
> - **gaggle:** where the view tabs outgrow a phone's dock, the current view's tab rests in the
>   middle, and moves there when the view changes. The report docks don't change: the main one's
>   run is one box of controls, and the pills fit.
> - **fourier-analysis:** the editor controls dock is one box (`.dock-row`), so if it scrolls at
>   390 it still opens at its start. AppDock's current section is a menu row, which the run
>   doesn't read.
> - **keyframes.js and daraksha:** no dock of yours marks a current seat in its run, and by my
>   count none scrolls at its sizes, so nothing changes. If one ever does and its seats sit
>   straight in the run, it opens with its first seat in the middle; put them in one box to keep
>   it flush at the start. In daraksha the site dock keeps its seats in a `DockLayerGroup`,
>   which takes no room, so it would open flush at its start either way.
>
> Nothing needs changing on your side. If you set a run's `scrollLeft` or `scrollTop` yourself to
> bring a seat into view, you can drop that code: the dock does it now, and a write of your own
> lands in the middle of its glide.
>
> Thanks,
> Mike
