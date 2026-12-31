
## Round 1 (30 December 2026, 22:54, critic, claude-opus-5-6)

Verdict: holds after fixes. Read on `ready/` (built 22:03) in Chromium's GPU lane with `crit/probe.mjs` and `crit/probe2.mjs`; readings in `crit/out/`. I started no WebKit run: the phone findings are from the build seat's own simulator pictures.

### Blocking

1. **B to dark does not pop up.** The moon grows unseen inside the star, in the same gold, and is first seen at 180 ms at 0.87 of its size (205 of 236 px across, `probe.log`, "film from light b"). The star never sinks into the page: it is still 0.68 of its size at 160 ms, the last frame where it stands alone. Between, at 180 to 220 ms, the two overlap as one lump with bites out of it (`crit/out/film-light.png`, lower row). So a star shrinks by a third and a nearly full moon is there: close to "shrinks the item and then teleports it". The reference takes the old piece to 0.06 and gives the new one 800 ms (`STORYBOOK.md`). B to light does read as a pop-up: the star is seen growing from about 0.6 to 1.07.
   Cure: let the star be seen to sink to about 0.4 or less, and the moon be seen to rise from about half size, after the page's picture has gone (160 ms on). A small piece still counts as a piece. Judge it on the visible outline, both ways, at 44 px too: gate 3 reads the larger of two scale numbers and cannot see this. If it needs more than 480 ms, say how long and why.
2. **On an iPhone the page does not change whole.** In `shots/sim-scrolled-1.png` and `sim-scrolled-100.png` the strips behind the status bar and the toolbar are already black while the page between them is still light, with a hard edge at both ends. The owner would see it on each press on a page that draws under the bars. `TOGGLE.md` reports it and leaves it uncured.
   Cure: one to try is to turn the live page's own ground on the crossfade's clock under the picture, so the strips fade too. Then one simulator run on this page and one on a page without `viewport-fit=cover`, so the reach of the fault is known.

### Notes, not blocking

- **3:1 is not met in one place**: the gold on a dark dock over the drawn sunset reads 2.27 at rest and 2.02 hovered (`gates-docks.log`). It is reported, and told to sites in the CHANGELOG. The brief asks for 3:1 on each ground, so the dock lane cures the glass or someone accepts it by name.
- **`shots/strip-sim.png` and its four `sim-to-*` pictures show the old page's words across the stars.** `tools/sim.mjs` scrolls after the picture is taken when no `y` is given, so they are the tool's fault, but `TOGGLE.md` cites the strip as evidence. Take them again with `y`, and do not show these to the owner.
- **"You have nothing to scope" (CHANGELOG) is too wide.** With a site's `::view-transition-old(root)` set to `opacity: 0` or `display: none`, the theme cuts (`probe2.log`, "slow old", "old not drawn"). State both on glass's own rule as important, or narrow the sentence.
- **Enter held down** turned the class 15 times in 15 repeats (`probe.log`). A button repeats its click by itself, so this is not new; ignoring a repeated key would stop a flashing page.
- **One long frame, 24 to 40 ms, on nearly every tap on `/substrates/aurora`**, where 11.5.0 has almost none (`gates-heavy.log`). Reported, not traced.
- The 138-pass Chromium run (21:48) is older than `view-transition.css` (22:03). Six tests ran after it. The whole file is owed at landing.

### What held

- At a glance it is daraksha's star and crescent, a little larger by day, and a brighter gold by night (`shots/page-1440-*.png`). A is her change, smoother.
- A piece is on the page in every frame I read, both ways; no leg jumps.
- Two to five fast presses at 30 to 260 ms, with and without a site's own transition names: each came to rest on the theme last asked for, all 12 toggles agreed, and no mark, class or name was left on the page.
- Held 900 ms, it dips to 0.96 and turns on release. Enter and Space turn it.
- A system change under `auto` crosses in 223 ms. Another tab's press crosses this one in 228 ms, and the glyph moves in both.
- The usual rules for a circle reveal, and a site's own names, leave the crossfade whole.
- The words pass through 1.5:1 at 70 ms and are over 5:1 again by 100 ms, both ways: that is the middle of any crossfade, not dark words left on a dark ground.
- Reduce Motion fades the two faces and moves nothing.
- The patch applies to `release/11.5.0` (4da7093f5) with no reject, and `src` and `tests` then equal `tree/`. The exports, the props (`size`, `disableTransitions`) and `package.json` are unchanged. `isDark` now turns a frame after a write, which MIGRATION says.

## Round 2 (31 December 2026, 01:02, critic, claude-opus-5-6)

Verdict: holds after fixes. Read on `ready/` (built 23:27, same source as the patch) with `crit/probe-r2.mjs`, `crit/probe2-r2.mjs` in Chromium's GPU lane and `crit/ends.mjs` in Chromium and in Safari on the iOS 26.5 simulator; readings in `crit/out2/`.

### Blocking

1. **On an iPhone, a dock at the bottom of the screen changes at once and in a smear, before the page does.** The cure for round 1's second block fades the top and bottom 4rem of the old page's picture (`view-transition.css`, "ON AN IPHONE"). A dock 12 px off the bottom and 60 px tall sits almost whole inside that 4rem, and only the ground of `<html>` and `<body>` turns on the clock: the dock's own glass, icons and words are already the new theme's. One millisecond into a turn to light, on a page still black (12,11,8 at the dock's top), the dock's lower edge reads 174,168,164, with a grey ramp up through its icons (`crit/out2/ends-sim-dark.png`, first column; Chromium with the rule on shows the same, `ends-cr-dark.png`). A title 8 px from the top is greyed at 1 ms and hard to read at 60 ms. To dark it is milder: 255 at the top of the dock, 229 at its foot. The owner presses this toggle in such a dock, so on each press at night half of the dock turns white in the first frame. The build's own page has no dock at the bottom, so `gates/bars.log` could not show it.
   Cure: keep the fade off whatever is fixed at the ends. Two to try: leave the picture whole up to the bars and keep only the turning ground behind them, or a fade no deeper than the gap under a dock (12 px or less). Then read it on the simulator with a dock 12 px off the bottom and a bar at the top, both ways, at 1, 60 and 100 ms: at 1 ms nothing on the page may differ from the old page. `node crit/ends.mjs sim` takes those pictures in 44 seconds.

### Notes, not blocking

- **3:1 is still not met on a dark dock over a bright picture**: 2.27 at rest, 2.02 hovered (`TOGGLE.md`, gate 2). It is reported and sites are told. The brief asks for 3:1 on each ground, so someone accepts it by name or the dock's glass is cured.
- **The long frame on `/substrates/aurora` stands**: 26 to 43 ms on nearly every tap, one in 24 taps on 11.5.0 (`gates-heavy2.log`). Its cause is not traced.
- **`DESIGN.md` still gives the gold as 0.46 and 0.80 with hue 75 and 80**, and its contrast table is for those. The build ships 0.55 0.11 82 and 0.8 0.13 88. `TOGGLE.md` says so; the design should too, before anyone builds from it.
- For about 40 ms (240 to 280) B to dark shows the last of the star inside the crescent's bite, a small toothed shape. It is quick, small and part of the hand-over.

### What held

- **B now pops up.** To dark, the star is seen to sink from 281 to 131 px across by 240 ms, and the crescent to rise from 140 px at 260 ms to 245 at 420, a little past full size. To light, the crescent sinks to 131 px and the star rises from 141 to 353. A piece is there in every frame, at the large size and at 44 px.
- At a glance it is daraksha's star and crescent, in her gold by day and a step brighter by night (`shots/page-1440-light.png`, `page-1440-dark.png`).
- One to five presses at 30 to 260 ms, with and without a site's own transition names: 16 runs, each at rest on the theme last asked for, all 12 toggles agreed, nothing left on the page, no jump over 0.05 of full size in a frame at 120 Hz.
- Held 900 ms it dips to 0.96 and turns on release; Enter and Space turn it; Enter held through 15 repeats turns it once.
- A system change under `auto` crosses in 222 ms and another tab's press in 221 ms, with the glyph moving in both. (In `probe.log` the system change does nothing because the page had stored a theme; `probe2.log` is the run under `auto`.)
- A site's circle reveal, its own names, `opacity: 0` and `display: none` on the old picture all leave the crossfade: 99,98,97 at 60 ms in each.
- Away from an iPhone's ends, the words pass under 3:1 from about 60 to 80 ms, the middle of the crossfade, and are over 5:1 by 100 ms, both ways.
- Reduce Motion crossfades the two faces in 150 ms and moves nothing.
- The patch applies to `release/11.5.0` (4da7093f5) with no reject, and `src` and `tests` then equal `tree/`. The props, exports and events are unchanged.

## Round 3 (31 December 2026, 03:14, critic, claude-opus-5-6)

Verdict: holds after fixes. Read on `ready/` (built 02:35) with `crit/probe-r3.mjs` and `crit/probe2-r3.mjs` in Chromium's GPU lane, and `crit/back-r3.mjs` in Chromium and in Safari on the iOS 26.5 simulator, held and running; readings in `crit/out3/`.

### Blocking

1. **On an iPhone, a page with a drawn backdrop loses it for the turn, then it jumps back.** The new sheet of ground (`useGlobalDark.ts`, `turnGround`) is the last child of `<html>` at `z-index: -1`, so it covers whatever a page draws at `-1` or lower. I put a striped backdrop at `-10` in `ready/`. The stripes fade out with the old page's picture, the page stands on bare ground, and the new stripes appear in one step when the turn ends (`crit/out3/back-sim.png`, held at 100 and 190 ms). In a running press the bare page lasted about 0.12 s, both ways (`run.log`, "run-light-back": red at the left edge 28-94, then 10-10, then 22-110). Chromium made to answer as an iPhone reads the same; without the iPhone branch the stripes cross (`back-cr.log`, `&plain=1`: 28 to 109 at 190 ms, against 11 to 11).
   Sites with a backdrop in this place, by source: color's field (`value.js` origin/master `demo/app/App.vue:33`, `-z-1`), glass's own site (`demo/shell/AppShell.vue:215` and `:232`, `-z-10`), and speedtest's grid (`src/design/index.css:217`, `body::before` at `-1`, faint). Fourier and words isolate their shell, so they should be spared. `TOGGLE.md` says the page between the bars "is the plain crossfade it is everywhere else"; with a backdrop it is not, and its aurora readings were not taken again because the change runs on iOS alone.
   Cure to try: give the sheet the lowest z-index there is (`-2147483648`), so it lies over the canvas and under every backdrop. A `background-image` on `<body>` itself would still be covered: carry it on the sheet, or lay no sheet there. Then add a test with a backdrop at `-10` and one with an image on `<body>`, and run `node crit/back-r3.mjs sim` (90 seconds).

### Notes, not blocking

- **With a bar flush at the top, the status bar follows late.** The build left this unread. In a running press Safari held the old colour until the page had finished, then faded it: it starts about 0.2 s after the turn does and is done at 0.3 s (`run.log`, "run-light-bar"). So a cream band stands over a black page for a moment. It settles right. Say so in `TOGGLE.md` and the CHANGELOG.
- **A dock over a picture shows the drawing sharp for the turn in WebKit** (`TOGGLE.md`, up to 60 of 255). It is reported there; the CHANGELOG does not tell sites.
- **3:1 is still not met on a dark dock over a bright picture**: 2.27 at rest, 2.02 hovered. Someone accepts it by name, or the dock's glass is cured.
- **The long frame on `/substrates/aurora` stands**, 25 to 43 ms on nearly every tap (`gates-heavy2.log`), cause not traced.
- For about 40 ms B to dark still shows the last of the star in the crescent's bite.

### What held

- Round 2's block is cured: in `shots/ends-sim-from-dark.png` and `ends-sim-from-light.png` a dock 12 px off the bottom and a title at the top are the old page's at 1 ms and cross with it.
- At a glance it is daraksha's star and crescent, in her gold by day and a step brighter by night. B sinks to 131 px and rises from 140, a piece there in every frame, as in round 2.
- One to five presses at 30 to 260 ms, with and without a site's own names: 16 runs, each at rest on the theme last asked for, all 12 toggles agreed, nothing left on the page.
- Held 900 ms it dips and turns on release; Enter and Space turn it; Enter held through 15 repeats turns it once.
- A system change and another tab's press each cross in 222 ms with the glyph moving. (The system change in `probe.log` does nothing because the page had stored a theme; `probe2.log` is the run under `auto`.)
- A site's circle reveal, its own names, `opacity: 0` and `display: none` all leave the crossfade: 99,98,97 at 60 ms in each.
- Words are under 3:1 from about 60 to 80 ms, the middle of the crossfade, and over 5:1 by 100 ms, both ways.
- Reduce Motion crossfades the faces in 150 ms and moves nothing.
- The patch applies to `release/11.5.0` (4da7093f5) with no reject; `src` and `tests` then equal `tree/`. The props are `size` and `disableTransitions` as before, and the exports of `composables/dark` are unchanged. `DESIGN.md` now gives the gold as built.

Left on disk by this round: `crit/out3/`, 1.8 MB. The films were read and deleted; the check copy of the release was removed.

## The close, round 4 (31 December 2026, 04:21, critic, claude-opus-5-6)

Verdict: holds after fixes; one sentence to correct, no code. Read on `ready/` (built 03:21) with `crit/back-r4.mjs sim run` in Safari on the iOS 26.5 simulator, held and running, and `crit/look-r4.mjs` in Chromium's GPU lane; readings in `crit/out4/`.

### Blocking

1. **The CHANGELOG gives too small a figure for a page with a partly clear image on `<body>`.** It says the ground "trails the words by up to a quarter of the way in the middle of the turn", and `TOGGLE.md` says the same, by arithmetic. Held, that is right: 0.14 against 0.38 at 60 ms (`back-sim.log`, "veil"). In a running press it is not. I put grey dots on `<body>` and filmed one press each way: the title had come 0.67 of the way to dark, and 0.83 to light, while the ground had not moved at all; it caught up over the next 0.02 to 0.07 s. In those frames the words are pale on the old pale ground, or dark on the old dark one, and hard to read (`veil-run-light.png`, `veil-run-dark.png`, second picture). The simulator is not a phone, so its times are not a phone's.
   Cure: in `CHANGELOG.md` ("On an iPhone the page turns up to its edges") and `TOGGLE.md` say that in a running press the ground can start late, with the words most of the way across, so that they are hard to read for a frame or two; and that such an image also changes at once behind Safari's toolbar, which only `TOGGLE.md` says now. `MIGRATION.md` already gives the way out, an element at a negative `z-index`. `TOGGLE.md` gives the same quarter for a page that paints both `<html>` and `<body>`; the ground there turns the same way, and I did not film it. I found no such image on `<html>` or `<body>` in the sheets of value.js, slides, fourier-analysis, words, speedtest, keyframes.js, daraksha or gaggle-site at `origin/HEAD`, so no code is asked for.

### The four items

1. **The picture behind the page: cured.** Three pages the build did not try: `body::before` at -1 with the page scrolled 600 px, an image on `<html>`, and the dots above. The first two cross with the title both ways, 0.38 at 60 ms, 0.78 at 100, 1 at 199, and the stripes stay (27 to 110 in dark, 60 to 225 in light). On film the `body::before` stripes are there in every frame and do not jump back (`film.log`). The bottom dock and the title cross with the page. The build's own four kinds read the same in `gates/back-sim.log` and `gates/back-run.log`.
2. **The paler gold: done.** Both dark docks take `oklch(0.93 0.082 88)` and the toggles outside them `oklch(0.8 0.13 88)`; a `--toggle-tone` on `:root` still wins in all of them; a dark part of a light page takes it too (`look.log`). The build reads 3.49 and 3.10 over the sunset, 4.82 and 4.18 over the warm field (`gates-docks.log`); I did not measure these again. In `shots/gold-dark.png` it is a cream gold, yellow beside the white icons. Keeping it out of the dock's own declaration is right, for the reason the build gives.
3. **The two iPhone notes are in the CHANGELOG and in `TOGGLE.md`,** and say what round 3's films showed.
4. **The long frame has a cause:** one restyle of 525 elements, 13 to 14 ms, inside a 20 to 22 ms transition update (`gates/trace-read.log`). Hiding the canvas does not shorten it, and an empty transition does not have it. The record says what a cure would take.

### A and B, as the owner would see them

Pressed at full speed and at a fifth, both ways, at 1440 and 390: no page error, no gap between frames over 33 ms, and each rests on the theme asked for (`look.log`). Held at eleven moments (`look-1440-*.png`, `look-390-*.png`): A turns and is carved in one piece; B sinks small and the other springs up past full size, and settles. For a moment near 240 ms to dark, and 160 to 200 ms to light, B's two pieces overlap in one ragged shape, as earlier rounds noted.

The patch, laid on `base/`, gives `tree/`'s `src`, `tests` and CHANGELOG with no reject, and `base/`'s CHANGELOG is `release/11.5.0`'s (4da7093f5).

Left on disk by this round: `crit/out4/`, 2.0M. The films and single screenshots were read and deleted.

## The close, round 5 (31 December 2026, 06:51, critic, claude-opus-5-6)

Verdict: holds after fixes; one false sentence in `TOGGLE.md` and a site to name, no code. Read on `ready/` (built 04:27) with `crit/back-r5.mjs sim run` and `crit/twice-r5.mjs sim run` in Safari on the iOS 26.5 simulator and `crit/look-r5.mjs` in Chromium's GPU lane; readings in `crit/out5/`.

### Blocking

1. **One of our sites does have a partly clear image on `<body>`: slides.** `TOGGLE.md:43` says no such image was found in eight sites' sheets, "so no code changed for it". That came from my round 4 and is wrong. `slides` at `origin/HEAD` (a171266), `src/styles/deck.css:393-399`, paints `<body>` with two radial gradients that fade to clear over `var(--background)`. Its home page puts `DarkModeToggle` over that ground (`src/views/HomeView.vue:27`), and the wash drawn there, `.home__bg`, is itself partly clear. So on an iPhone, once slides takes 11.5.0, it should be the case the CHANGELOG describes: the words cross first, the ground starts late, and for a frame or two the words are hard to read. I filmed that with dots on `<body>` in round 4, not with slides itself. Slides is on glass 3.13.0 today, so nothing is broken yet.
   Cure: correct the sentence in `TOGGLE.md`, name `deck.css:393`, and carry a line for slides to its move to 11.5.0: keep `background: var(--background)` on `<body>` and draw the two gradients on `body::before`, `position: fixed; inset: 0; z-index: -1`. Round 4 read a `body::before` like that crossing with the page. The CHANGELOG and MIGRATION already say this in general and need no change.

### The four items

1. **The picture behind the page holds.** An image that `<body>` has in dark alone crosses both ways with the title and the dock: 0.38 at 60 ms, 0.78 at 100, 1 at 199 (`back-sim.log`, "darkpic"). Two presses 150 and 220 ms apart over a box at -10 turn it back smoothly, stripes there throughout, no sheet left behind (`twice.log`, `twice-film.log`).
   With both `<html>` and `<body>` painted the ground starts late in a running press too: the title had come 0.79 of the way to light, and 0.5 to dark, before it moved (`film.log`, "run-both"). `TOGGLE.md:108` guessed so and says it was not filmed; it now is. The CHANGELOG tells sites to paint `<body>` alone. I found no site that paints both.
2. **The paler gold holds.** Read again off `shots/gold-dark.png`, against the brightest twentieth of the glass round it: 3.56 and 3.18 hovered over the sunset, 4.53 and 3.94 over the warm field (`gold.log`). It is a cream gold, yellow beside the white icons. A `--toggle-tone` on `:root` still wins in a dock.
3. **The CHANGELOG and `TOGGLE.md` say both iPhone things,** and round 4's correction is in both: the late start, and the image that changes at once behind the toolbar.
4. **The long frame's cause stands** as traced: one restyle of 525 elements, 13 to 14 ms (`gates/trace-read.log`). Not run again.

### Note, not blocking

- **Two presses 90 ms apart cut back in one step on the simulator.** The page on screen had crossed nearly or wholly to the new theme, then the old one was back in the next frame or two (`film.log` "run-z10-light", `twice-film.log` "none-90" and "z10-90"). It happens with no picture behind the page too, so it is not the sheet. The simulator gave the page's script no frame for about 55 ms, so the fade's clock still read 0 at the second press, and turning back from 0 ends at once (`twice.log`). It rests on the right theme. Of five such presses one, from dark, went back smoothly; a sixth page did not load. The CHANGELOG says a second press turns back "from where it stands"; whether a phone does this was not read.

### A and B, as the owner would see them

Pressed at full speed and at a fifth, both ways, at 1440 and 390: no page error, no gap over 33 ms, each at rest on the theme asked for (`look.log`). Held at eleven moments (`look-*.png`) they are round 4's. A turns and is carved in one piece. B sinks small and the other springs up; near 240 ms to dark, and 160 to 200 ms to light, its two pieces make one ragged shape.

The patch applies to `release/11.5.0` (4da7093f5) with no reject, and `src`, `tests`, CHANGELOG and MIGRATION then equal `tree/`.

Left on disk by this round: `crit/out5/`, 856K. The films and single screenshots were read and deleted.
