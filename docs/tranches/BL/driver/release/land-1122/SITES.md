# glass-ui 11.2.2: notes for each site

Read on 2026-12-07 from 21:55 EST by this Mac's clock, and again from 23:23 for the end rule (the
orchestrator's change at 23:03); the press lines corrected from 04:43 on 2026-12-08 (round 2, the
critic's B1: a press on a seat between the old and the new current seat can still miss), read-only
(`git show`, `git grep`, `git log`), each site at the commit named in its note. The centring lane's
notes (`design/run-centre-1121/SITES.md`) are the base; this file carries them as the
orchestrator's ruling at that lane's close corrects them, and adds the landing's three other rows.
The bytes are measured on the published 11.2.2 package against the published 11.2.1 package, as
npm's tarballs unpack (`final-1122/PUBLISH.md`), the same to the byte as the release head's
(`LANDING.md`, Bytes).

What 11.2.2 changes on every site, beside the centring lane's list (which stands, with the lines
below in place of its press line and of its three lines on the room at the run's ends):
- **The run's ends.** The run takes no room at its ends. The current seat rests in the middle
  wherever the run can scroll to centre it; near either end the run rests flush on its end seat,
  whole, with only the focus ring's 4 px beside it, as on 11.2.1, and that end's cut cap is round:
  a cap cuts only where more seats lie beyond. A run with no current seat opens at its start, as
  on 11.2.1, and a run whose seats sit in one `DockLayerGroup` takes no limit on its open seat.
- **A press in a scrolling run.** A mouse or pen button held down in the run holds it as a finger
  does: a glide stops where it is and the run waits for the lift, so the glide no longer carries
  the pressed seat away. As `aria-current` moves, the seat leaving it shrinks and the seat taking
  it grows, so the leaving seat's far part and the seats between the two slide as they did on
  11.2.1 (in a mounted dock at 390 px, 20 to 24 px with motion on and 54 to 60 px under Reduce
  Motion; 31 to 71 px on 11.2.1), and a press there while they move can still choose nothing. A
  press on a seat the run cuts brings it to the middle once the button lifts.
- **A focus in a scrolling run.** Any focus on a seat the run cuts brings it to the middle, a
  script's `focus()` as a key's, as a focus brought a cut seat into view on 11.2.1. The lane's rule
  that a focus the engine does not mark `:focus-visible` moves nothing is gone: the held run is
  what keeps a press's own focus from moving the run now. This matters where a site focuses a dock
  seat from script: atlas's `restoreFocus` and its glossary and search handlers, keyframes'
  ChromeDock and MbabbMenu, and reka's focus return when a menu or popover of the dock closes.
- **A dock stays open through a press that starts a view transition.** On 11.2.1, a press in an
  open dock whose click starts a view transition (a theme turn, a route change in one) folded the
  dock half a second or so later under a still pointer, and a second press met the folded face.
  11.2.2 holds it open until the pointer moves off the dock. A press in the dock counts as the
  pointer resting there.
- **A dock in a shadow root.** Focus on a `#capsule` control goes to the folded face as the dock
  folds, as it does on the page. The capsule's fade under Reduce Motion was already the same in
  a shadow root as on the page (Home Assistant's note).

No prop and no new name.

## Home Assistant

Read at `apx/ui-r17`'s head, `da966160b` (20:32 today), which pins glass-ui `11.2.1`; nothing
under `frontend/src` or `tests/frontend` changed since `573d3bef9`, which the centring lane read,
so its note on `reach()` and `reachOf()` holds line for line. The house relays two items of glass
11.2.1's own (its design table's R17-D66, the row on the dock's fold and the capsule's fade):

1. **Focus on a face or the gear as the dock folds.** Glass read where focus stood from
   `document.activeElement`, which in the house is the outermost host: Escape on a face, and the
   idle fold after People closes, dropped focus to the page's body. Read red on 11.2.1 and green on
   the release head in both engines (`LANDING.md`, row 2): the deep reader now serves every read of
   the focused element in the dock, the fold's hand-over, the run's roving and DockCrossfade's.
   The hand-over is glass's own, so its summary does not reopen on the handed focus.
2. **The capsule under Reduce Motion.** Not reproduced. In the house's form (glass's sheet adopted
   by the shadow root alone, each bare `:root` paired with `:host`, the `@property` rules on the
   document) the capsule's controls fade in over 118 to 129 ms in Chromium and 158 to 171 ms in
   WebKit, 8 to 15 frames, light and dark, 1440 and 390, and the same in a document and in a shadow
   root whose host does not hoist the `@property` rules (`LANDING.md`, row 3). Neither named cause
   holds: the fade's clock is read from the dock root's own computed `--dock-fade-reduced` (0.14 s
   on `:host` in the house's form), and the fade animates `filter: opacity()` on the controls and
   the opacity of copies of the plate, no registered property. What the house measured is how the
   fade is built: the real capsule plate is held `visibility: hidden` until the fade ends while its
   copies (`[data-copy]`) carry it, and the capsule region's own opacity stays 1, so a read of
   `opacity` and `visibility` on the capsule and its plate sees one step at the fade's end. The
   fold's fade (the controls' copies out, the folded face in, 7 to 15 frames) and the faces'
   cross-fade read the same in the house's form as in a document.

> Hi,
>
> glass-ui 11.2.2 is published, with both of the dock items you sent over, and the run
> centring I wrote about earlier.
>
> First, focus as the dock folds. With focus on a resident's face or the gear, Escape, the idle
> fold after People closes, or a `collapse()` now hand focus to the folded face, and the dock
> stays folded. Glass reads where focus stands through your shadow root wherever the dock reads
> it, so the run's tab stop also lands on the right seat. You don't need a hand-off of your own.
>
> Second, the capsule under Reduce Motion. I built a dock in your sheet's form (glass's rules
> adopted by the shadow root alone, `:root` paired with `:host`, the `@property` rules on the
> document) and read it frame by frame in Chromium and WebKit, light and dark, at 1440 and 390. The
> capsule fades in over 120 to 170 ms, eight to fifteen frames, the same as in a plain document, and
> it does the same even where the `@property` rules stay in the shadow root. The fade runs on copies
> of the capsule's plate and on a `filter: opacity()` animation of its controls; the real plate
> stays hidden until the fade ends and then shows at full strength in one frame, and the capsule's
> own opacity stays at 1 throughout. So a read of `opacity` and `visibility` on the capsule and its
> plate sees a single step, while the screen shows a fade. To measure it, read the copies
> (`[data-copy]` inside the dock) and the controls' `filter`, or read the pixels. Nothing needs to
> change on your side for this one.
>
> Third, the run. From 11.2.2 the dock does what your `reach()` does, and a little more: wherever
> the run scrolls, the current page's seat rests in the middle of the run with its neighbours
> showing, gliding there when the dock opens and whenever `aria-current` moves, and staying there
> when the window changes width. Near either end it rests flush on the first or last page's seat
> instead, whole, with nothing cut and no empty space beside it, as the run does now. By your own
> measure, since SEATS_FIT (four faces, then one stacked seat with its count) the page seats stay
> whole at every width, so the house's run doesn't scroll today and you won't see the centring
> there; it takes over on its own if the run ever does scroll. With Reduce Motion on
> the run eases over the dock's short reduced clock, which in the house is 120 ms, since your
> motion tokens set the dock's settle to zero there; glass reads that clock in the dock's own
> shadow root, so your `:root,:host` pairing already carries it.
>
> 1. Bump `@mkbabb/glass-ui` from `11.2.1` to `11.2.2`.
> 2. Delete `reach()` in `shell_dock.ts`, the `watch([active, wide], …)` that calls it, the call
>    in `onMounted`, and the `reachOf` import there. Then delete `reachOf()` in `dock_fit.ts` and
>    the reach bullet in that file's header, and its test: in
>    `tests/frontend/unit/tiles/climate_r11_look.test.ts`, the `reachOf` import on line 12, the
>    block "the dock's run on a phone (O23)" (lines 95 to 110, three cases) and the header's words
>    about the dock's run. Left in, your `reach()` writes a frame or two into glass's glide and
>    the glide's next frame overwrites it, so the run flicks once on every page change; it also
>    reads `scroll-padding-inline-start`, which is now 4 px (the focus ring's room) where it was
>    30 px.
> 3. Your arrow keys stay as they are. Each arrow onto a page seat is a key move, so where the run
>    scrolls glass brings that seat to the middle. A tap or a click on a page seat the run cuts
>    brings it to the middle once the finger or the button lifts, and a finger or a button held
>    on the run stops its glide until it lifts, so the glide doesn't carry the pressed seat away.
>    One thing that hasn't changed: while the current page changes, the seat it leaves shrinks
>    as the new one grows, and the seats between the two shift with them, so a press on one of
>    those in that moment can still miss, as it can on 11.2.1.
> 4. A scrolling run's current seat is now at most the run's window less one seat, so half a seat
>    of each neighbour shows. Your seats are one seat long under 1104 px and as long as their
>    words from there, so the limit never reaches them.
>
> Thanks,
> Mike

## The invitation

Read at `refine` `6c0c2f2` (21:36 today), which pins glass-ui `11.2.1`, in `~/Programming/wedding`.
The site dock (`src/parts/SiteDock.vue`) mounts open (`collapse="open"`), opens on hover under a
fine pointer and on a press under a coarse one, and is `run="plain"`: Home, a `DockSeparator` and
the site's `.reel` of six page seats in the run, scrolled by the site's own `centre()` and
`draw()`; day and night (`DarkModeToggle`, `size="dock"`) and the song in glass's `#capsule`. The
nav takes day and night's click in the capture phase and turns the theme through `src/theme.ts`, in
a 610 ms view transition with motion on and under a veil that takes no pointer under Reduce
Motion. The dock holds open three ways (`keepOpen()`): from mount until the first press, key, wheel
or touch (let go once the pointer leaves the dock); through a turn of the theme (`onCross`, from
`f8ddb43`, 21:22 today); and while the song's links, the browser's own popover, are up
(`onLinks`).

- **The fold under day and night.** The site's report (pressed within about 1.5 s of the dock
  opening, the dock folded 0.5 to 0.9 s later and a second press was lost) is row 4 here; its
  cause is glass's (`LANDING.md`, row 4), and 11.2.2 cures it for every site. Read on the site's
  form at 1440 and 390, with motion on and under Reduce Motion: red on 11.2.1 with motion on (under
  Reduce Motion the site's veil starts no transition, so 11.2.1 holds there), green on 11.2.2 in
  every cell, in Chromium and WebKit. With 11.2.2 the turn's hold (`onCross`, `crossHeld`,
  `offCrossing`, and `onCrossing` if nothing else reads it) can go. The hold at mount stays (the
  owner's rule for the first visit), and so does the links' hold: glass cannot see the browser's
  own popover.
- **The first tap outside the song's links.** It closes only the links, and the dock stays open
  until the next tap outside. That is the layer order, and it should stay: one tap closes the
  layer on top, as one Escape closes only the top layer in glass from 11.2.1. A tap that also
  folded the dock would take the dock from under a guest who only meant to put the links away.
- **The bytes.** `scripts/check-public.mjs` at `6c0c2f2` caps all of the site's JS at 212.4 KB
  gzipped with 212.29 KB used, 0.11 KB left. Measured on the published 11.2.2 package against
  the published 11.2.1 package (gzip level 9, file by file, hashes set aside):
  the dock's script grows by 2,155 B gzipped (`dist/dock.js`, +7,660 B before gzip) and the
  three small modules it imports by 268 B (`constants.js` +138, `focus.js` +89, `exitClock.js`
  +41), 2.42 KB in all, all of it glass's own; the end rule took 0.27 KB off the script. The
  cap needs about 2.3 KB more, to about 214.7 KB, less the turn's hold the site can drop
  (0.07 KB by the site's own figure); the site's own build minifies again, so its check reads
  the figure that counts. The dock's stylesheets grow by 93 B gzipped (`run.css` +89,
  `touch-floor.css` +4), 0.09 KB, against the 0.6 KB the site's CSS cap has left (54.9 of
  55.5 KB). Both are glass's files measured;
  the site's check measures its own build, which is the figure that counts.
- **The centring.** A plain run is no scroller, so glass's centring writes nothing into it and
  keeps Home's seat at its length.
- **The blank to the left.** At 21:25 Mike sent the site's desk a crop of its dock ("the dock
  carousel doesn't display properly when on another screen--it's blank to the left"). On the live
  site (11.2.1, the site's own reel) the blank was a seat cut at the reel's start under its end
  fade, by the desk's reading. Its design seat then read the centring row (`57e24e864`): the room
  glass's run took at each end showed as empty plate beside an end seat, the same blank. 11.2.2
  takes no room (`afc09b646`, `LANDING.md`, the end rule). In the site's dock form with the six
  pages in glass's run, the run scrolls at 390, where it rests flush on the first and last page
  and centres a page between, with no blank and the end's cap round; from 1024 the six fit and
  every seat shows whole. Twelve pages in a narrower slot, a run that scrolls at every width,
  read the same at 390, 1024, 1280, 1440, 1920 and 2560 px. Every cell at a pixel ratio of 1 and
  2, light and dark, in Chromium and WebKit, 96 of 96 green (`readings/batch2/*-ends-flush*`). The
  site keeps `run="plain"` and its reel until it chooses otherwise; the letter offers glass's run.

> Hi,
>
> glass-ui 11.2.2 is published, and it fixes the fold you found under day and night. The theme's
> crossing lays the browser's picture over the page, and the browser tells the dock the pointer
> left even though it never moved; from 11.2.1 the dock then folded after its short wait. From
> 11.2.2 the dock knows a leave the pointer didn't make: it stays open until the pointer really
> moves off it, and a press in the dock counts as the pointer being there. I read it on your
> dock's form at 1440 and 390, pressed 0.2 to 1.5 s after the dock opens, light to dark and back,
> in Chromium and WebKit: it folded with motion on before, and it stays open now.
>
> 1. Bump `@mkbabb/glass-ui` from `11.2.1` to `11.2.2`.
> 2. Drop the hold through a turn of the theme in `SiteDock.vue`: `onCross`, `crossHeld`, the
>    `onCrossing(onCross)` subscription and its `offCrossing` clean-up, and `onCrossing` in
>    `theme.ts` if nothing else reads it. Keep the hold at mount and the links' hold; glass can't
>    see the browser's own popover, so that one stays yours.
> 3. Raise the JS cap in `scripts/check-public.mjs` by about 2.3 KB, to about 214.7 KB. In
>    the published package the dock's scripts grow by 2.42 KB gzipped, all of it glass's own, and
>    the check has 0.11 KB left; dropping the turn's hold gives back about 0.07 KB, and your
>    own build's minifier may take a little more, so set the cap from what the check reads.
>    The dock's stylesheets grow by 0.09 KB gzipped in the published package, under the 0.6 KB
>    your CSS cap has left. Both figures are measured on glass's own files; your check reads your
>    build, so go by what it says.
>
> On the touch question: the first tap outside while the song's links are up closes only the
> links, and the dock stays open until the next one. I'd keep it that way. One tap closes the
> layer on top, the way one Escape does in glass; a tap that also folded the dock would take it
> away from a guest who only meant to put the links away.
>
> About the blank to the left on your other screen: from what your side read, that's your own reel
> on 11.2.1, a page's seat cut at the reel's start under its end fade. Your dock keeps
> `run="plain"` and the reel, so 11.2.2 changes nothing there by itself. If you'd rather hand the
> six pages to glass's run in place of the reel, it now rests the page on top in the middle
> wherever it can, and near either end it rests flush on the first or last page, whole, with
> nothing cut and no empty plate beside it, and the plate's corner at that end stays round. I
> read that in your dock's form, light and dark, at 1x and 2x, in Chromium and WebKit:
> your six pages scroll at 390 and fit from 1024 up, and with twelve pages in a narrower slot the
> run scrolls at 390, 1024, 1280, 1440, 1920 and 2560 px and rests the same way at every one. The
> earlier cut of the centring kept room at each end so the first and last pages could sit in the
> middle, and that room was exactly this kind of blank, so it's gone.
>
> Thanks,
> Mike

## Atlas

Read at atlas's production line `u/o45-atlas` (`2b08f35`, 17:12 today, glass-ui `11.2.0-rc.4`);
its dock is as the centring lane read it. The rail (`orientation="vertical"`, from 768 px) folds
(`collapse="closed"`, but on the home rail); its run holds the chapter rungs with `aria-current` on
the stepper's chapter, and scrolls where the rungs outgrow the rail. `site-transition.ts` starts a
view transition on each route change, so a rung or a cell pressed in an open dock starts one; the
theme toggle (`DockThemeToggle.vue`) turns the theme with no full-page transition. `Dock.vue`
focuses dock seats from script (`restoreFocus`, the glossary and search handlers).

> Hi,
>
> A heads-up on glass-ui's dock in 11.2.2, which is now published. I'd take it straight from where
> you are, skipping 11.2.1.
>
> Wherever a dock's run scrolls, the seat with `aria-current` now rests in the middle of the run,
> with the seats on either side showing. The run glides there on the dock's spring when the dock
> opens and each time `aria-current` moves (with Reduce Motion on, a short ease of about an eighth
> of a second), and it stays there when the window changes size. A swipe or a wheel stops with the
> nearest seat in the middle. Near either end the run rests flush on its first or last seat, whole,
> with nothing cut and no empty space beside it, as it does now. There's no prop.
>
> For atlas the rail is where it shows. When a story has more chapters than the rail has room
> for, the rail follows the reader: as the stepper moves `aria-current` to the next chapter, the
> rail glides to keep that rung in its middle. At the top of a story the rail rests flush at its
> start with the first rung at the top, as now, and at the end of one flush at its end. A rail
> whose rungs all fit is unchanged, pixel for pixel, and the phone bar's run fits at every width
> from 320, as your own test holds, so the bar doesn't change either.
>
> Three things that touch your own code:
> - Your script focus on a rung (`restoreFocus`, the glossary and search handlers) brings a rung
>   the rail cuts to the middle, as a key's focus does. Nothing to change.
> - A press on the rail while it glides stops it under the button until the button lifts, so the
>   glide doesn't carry the rung away. As the stepper moves `aria-current` a rung on, the rung it
>   leaves shrinks as the next one grows, so a press on the rung being left, in the moment the
>   two trade lengths, can still miss.
> - Your route changes run in a view transition, so a rung pressed in the open rail starts one.
>   From 11.2.1 the dock folds after a short wait once the pointer leaves, and the browser reports
>   a leave when the transition's picture covers the page, so on 11.2.1 the rail could fold under
>   a still pointer half a second after the press. 11.2.2 keeps it open until the pointer moves
>   off it.
>
> The figure docks: `PlateDock` and the reading dock are plain runs and don't change. If a plate's
> `PlateControls` ever has more dials than room, it still opens at its start.
>
> If a rail that glides as the reader scrolls is too much motion, tell me and I'll look at it with
> you; one choice is for the rail to centre only when the dock opens.
>
> Thanks,
> Mike

## The other sites

Read at each `origin/master`: value.js `b447e4304` (glass-ui 11.1.0), keyframes.js `fae4b7c4`
(11.1.0), fourier-analysis `8fa4188` (11.1.0), daraksha `2ae018b` (11.0.2); gaggle at its live
branch `site-r-w6` (`8b3df119`, 17:40 today, 11.1.4). The centring lane's table and notes for
these sites hold. What 11.2.2 adds for them, by my reading:
- gaggle's report dock (`DockMain.vue`, `collapse="open"`) turns the theme in a view transition
  (`report/page/dock/theme.ts`), the invitation's case exactly; its shell dock mounts open too.
- fourier-analysis's AppDock (`collapse="closed"`) holds a theme toggle, and its router runs route
  changes in a view transition; daraksha's film (`veil/film/Layer.vue`) starts glass's view
  transition; keyframes' ChromeDock (`collapse="closed"`) holds a `DarkModeToggle`, and its
  ChromeDock and MbabbMenu focus seats from script.
- None of these sites is on 11.2.1 yet, so none has met the fold under a view transition; going
  straight to 11.2.2 skips it.

> Hi,
>
> glass-ui 11.2.2 is published, and it changes where a dock's run rests when it scrolls. The seat
> with `aria-current` rests in the middle of the run, with the seats either side showing, and the
> run glides there when the dock opens and whenever `aria-current` moves. A swipe or a wheel stops
> with the nearest seat in the middle. Near either end the run rests flush on its first or last
> seat, whole, with nothing cut and no empty space beside it, as now, and a run with no current
> seat opens at its start, as now. A run whose seats all fit
> doesn't change at all, and neither does a `run="plain"` one. A press on the run while it glides
> stops it under the button until the button lifts, so the glide doesn't carry the pressed seat
> away; the seats between the old and the new current seat still shift as the two trade lengths,
> so a press on one of those in that moment can still miss, as before. A focus from script on a
> seat the run cuts brings it to the middle, as a key's does.
>
> If you're coming from before 11.2.1, I'd go straight to 11.2.2. From 11.2.1 an open dock folds
> after a short wait once the pointer leaves it, and a view transition makes the browser report a
> leave under a still pointer, so a press in the dock that starts one (a theme turn, a route
> change) could fold the dock half a second later. 11.2.2 keeps the dock open until the pointer
> really moves off it.
>
> By my reading, here's where you'll see it:
> - **gaggle:** where the view tabs outgrow a phone's dock, the current view's tab rests in the
>   middle and moves there when the view changes. The report dock's theme button turns the theme
>   in a view transition, so it's exactly the case above: on 11.2.2 the dock stays open through
>   the turn.
> - **value.js:** your shell dock's seats all sit in one `DockLayerGroup`, so Home stays at the
>   start of the run on the home page, as now. If the run scrolls on
>   a phone, a swipe now stops with the nearest seat in the middle, as far as the run's ends let
>   it. In your visual tests that set `dir="rtl"` at phone width, a compact seat's 44 px tap area
>   now stands over the seat, where it stood beside it; it paints nothing, so a screenshot changes
>   only where the dock's run scrolls.
> - **fourier-analysis:** the editor controls dock is one box, so if it scrolls at 390 it still
>   opens at its start. Your router runs route changes in a view transition, so a press in the
>   open AppDock that changes the route keeps the dock open on 11.2.2.
> - **keyframes.js and daraksha:** no dock of yours marks a current seat in its run, and by my
>   count none scrolls at its sizes, so the centring changes nothing. A press in the dock that
>   starts a view transition (daraksha's film, keyframes' theme toggle if it turns the theme in
>   one) keeps the dock open on 11.2.2.
>
> Nothing needs changing on your side. If you set a run's `scrollLeft` or `scrollTop` yourself to
> bring a seat into view, you can drop that code: the dock does it now, and a write of your own
> lands in the middle of its glide.
>
> Thanks,
> Mike
