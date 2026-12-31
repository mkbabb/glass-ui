# The dark toggle, built (round 5)

Build seat, claude-opus-5-6, 31 December 2026, 04:37. Base: `release/11.5.0` at 4da7093f5. The page to press is `ready/index.html`; it opens from the folder or from a server.

## What is here

| File | What |
|---|---|
| `toggle-1150.patch` | the change to `release/11.5.0`: component, its sheet, `useGlobalDark`, the page crossfade, tests, CHANGELOG, MIGRATION. `tools/patch.sh` writes it and checks that it applies |
| `ready/` | A, B and daraksha's own, large and at 44 px, both ways, at full speed and a fifth; then docks, glass, paper, a picture and a theme picker |
| `shots/strip-1440.png`, `strip-390.png` | the frames of each, both ways |
| `shots/ends-sim-from-dark.png`, `ends-sim-from-light.png` | an iPhone's two ends, unpressed and at 1, 60 and 100 ms |
| `shots/back-sim.jpg` | an iPhone with a picture of the page's own behind it: a box at -1, a box at -10, a canvas, an image on `<body>`; each unpressed and at 1, 100 and 199 ms, to dark and then to light |
| `shots/gold-dark.png` | the dark dock's paler gold beside the page's own |
| `gates/` | what each run read |

The dock branch's redesign is left out, down to its forced-colours edge on the dock's plate.

## Round 5: what changed

Text only, for the critic's one blocking item (`critique.md`, "The close, round 4"). The CHANGELOG ("On an iPhone the page turns up to its edges") and this file said that under a partly clear image on `<body>` the ground trails the words by up to a quarter of the way. That holds for a held turn alone. Both now say that in a running press the ground can start late, with the words most of the way across, and that an image on `<body>` changes at once behind Safari's toolbar.

- `toggle-1150.patch` is cut again and applies to 4da7093f5, still the head of `release/11.5.0` (`tools/patch.sh`, 04:36).
- `ready/` is built again from `tree/` (`tools/build.mjs`, 04:27) and put in place by a rename. Its files have the same checksums as the build of 03:21, the one the critic pressed.
- No file that runs has changed since the witness runs of 03:51 (Chromium) and 03:55 (WebKit), so they were not run again.
- `tests/docs/consumer-prose.test.ts`: the CHANGELOG and MIGRATION checks pass. Two others fail because this tree leaves out `docs/design`.

## Round 4: what changed

**1. A page's own picture behind it no longer goes missing on an iPhone.** The sheet of ground lay at `z-index: -1`, over any picture at `-1` or lower. It now takes the lowest z-index there is, `-2147483648` (`useGlobalDark.ts`, `turnGround`), so a box or a canvas behind the page lies over it. An image on `<html>` or `<body>` is painted with the ground, which no z-index goes under, so a page with one gets no sheet; its ground still turns, for Safari's bars.

Safari on the iOS 26.5 simulator, held (`node tools/back.mjs sim run`, `gates/back-sim.log`, 03:51; the script is the critic's `back-r3.mjs` with three more kinds of picture, a title and a dock). How far each has come from the old theme to the new, 0 to 1, and the red of the picture's stripes at the page's left edge:

| the picture | way | 1 ms | 100 ms | 199 ms | title and dock at 100 ms | stripes at 199 ms, and at rest after |
|---|---|---|---|---|---|---|
| a box at -1, a box at -10, an image on `<body>` | to dark | 0 | 0.78 | 1 | 0.78, 0.78 | 27 to 110, 27 to 110 |
| the same three | to light | 0 | 0.78 | 1 | 0.78, 0.77 | 60 to 225, 60 to 225 |
| a canvas at -1 | to dark | 0 | 0.78 | 1 | 0.78, 0.78 | 28 to 109, 28 to 109 |
| a canvas at -1 | to light | 0 | 0.78 | 1 | 0.78, 0.77 | 61 to 224, 61 to 224 |

In round 3 the stripes at 190 ms read 11 to 11. In a running press on film (`tools/film-read.py`, `gates/back-run.log`, all four both ways) the stripes are there in every frame, go one way from the old theme to the new (give or take 2 of 255, the film's noise), and land with the title and the dock; nothing jumps back. Chromium made to answer as an iPhone reads the same as Chromium as itself (`gates/back-cr.log`). The ends without a picture read as in round 3 (`gates/ends-sim.log`, 03:54). Six new tests hold it, three kinds of picture both ways.

What is left: with an image on `<body>`, the strip behind Safari's toolbar shows the new image at once, as words there do (`shots/back-sim.jpg`, bottom row, second picture). If that image is partly clear, the ground under it goes late. Held at 60 ms the ground had come 0.14 of the way and the title 0.38 (`crit/out4/back-sim.log`, "veil"). In a running press it is further behind: the title had come 0.67 of the way to dark, and 0.83 to light, before the ground moved, and the ground closed on it over the next 0.02 to 0.07 s (`crit/out4/film.log`, `run-veil-light` and `run-veil-dark`). For a frame or two the words are pale on the old pale ground, or dark on the old dark one, and hard to read (`crit/out4/veil-run-light.png`, `veil-run-dark.png`, second picture). The times are the simulator's, not a phone's. The CHANGELOG says so and gives the way out, an element at a negative `z-index`. One site has such an image: slides (`src/styles/deck.css:393-399`: two radial gradients that fade to clear over `var(--background)`), whose home page has the toggle. It is on an older glass, so nothing is broken there today. Its cure when it takes 11.5.0 is its own: keep `background: var(--background)` on `<body>` and draw the two gradients on `body::before` with `position: fixed; inset: 0; z-index: -1`. No code changed here for it.

**2. In a dark dock the gold is paler**, `oklch(0.93 0.082 88)`, the page's own hue at the strongest colour sRGB has at that lightness. The 5th percentile under the glyph (`node tools/gates.mjs chromium docks`, `gates-docks.log`):

| dark dock over | rest, before | rest | hovered, before | hovered |
|---|---|---|---|---|
| the drawn sunset | 2.27 | 3.49 | 2.02 | 3.10 |
| the warm field | 3.14 | 4.82 | 2.73 | 4.18 |
| the pastel field | not in round 3's record | 6.32 | not in round 3's record | 5.31 |
| the page | 7.6 | 11.63 | | 9.46 |

In `shots/gold-dark.png` it is a cream gold: yellow beside the dock's white icons, and paler than the page's own. **One thing differs from the ruling's words.** The paler gold is what `--toggle-tone` falls back to in a dark dock (`dark-mode-toggle.css`, one rule), and the dock does not declare `--toggle-tone` itself. Declared there it would beat a site's own `:root { --toggle-tone: … }`, which the CHANGELOG and MIGRATION give as the way to one ink, and that site's dark dock would turn gold. A test holds both.

**3. The CHANGELOG tells sites** what a dock over a picture does for the turn on an iPhone, and that Safari's status bar follows a flush bar late: it starts about 0.2 s after the page does and is done at about 0.3 s (the critic's films, `crit/out3/run.log`). With no flush bar it follows the page in steps, 0.05 s or so behind (`gates/back-run.log`).

**4. The long frame on `/substrates/aurora` is the browser's restyle, not its picture.** Traced in the GPU lane at 1440 px (`tools/trace.sh`, `gates/trace.log`, `gates/trace-read.log`). In the first tap the page stands still for 34 ms: about 9 ms to the next frame, 4 ms while the browser takes the old picture, then 20 ms in the transition's update, 14 of them one restyle of 525 elements under the new theme's tokens. The browser shows no new frame between the picture and the end of that update. Longest gap of each of six turns:

| | ms |
|---|---|
| the toggle | 32 to 42 |
| the toggle, aurora canvas hidden | 29 to 46 |
| a view transition that changes nothing | 10 to 17, one at 30 |
| the class alone, no view transitions | 19 to 28, one at 45 |

So neither the canvas nor the picture is the cause. Not cured: the restyle is the theme change itself, and it runs once. To shorten it, fewer elements would have to be restyled (sections off the screen left out with `content-visibility`), or fewer of the tokens each inherits would have to change with the theme. Both are work on the page or the token sheet, not on this toggle.

## Rounds 1 to 3: what the critic blocked, and the cure

**1. B to dark did not pop up.** Cause: the crescent took a back-out curve, which is two thirds up in its first 40 ms, so it was nearly full before the star was out of the way. Cure (`dark-mode-toggle.css`, "CHANGE B"): the rise starts slowly and springs late, the sink is steadier, and both begin on the first frame. The two pass each other small. Read on the drawn outline, held each 20 ms (`node tools/film.mjs`, `gates/film.json`, `shots/film-light.png`, `film-dark.png`):

| | the old piece is seen down to | the new one is first clear of it at | then takes |
|---|---|---|---|
| to dark, large | 0.40 of its size, at 240 ms | 0.57 to 0.63 of its size | five 20 ms steps to full, 1.06 at the crest |
| to dark, 44 px | 0.41 | 0.57 to 0.65 | the same |
| to light, large | 0.57, at 200 ms | 0.40 to 0.43 | seven steps to full, 1.07 at the crest |
| to light, 44 px | 0.55 | 0.35 to 0.41 | the same |

For two frames or so at 240 to 280 ms the last of the star still fills the crescent's bite; it is under two fifths of its size then.

It takes **520 ms**, 40 more than before. The page's picture hides the glyph for the first 160 ms, and the sink and the rise each need about five frames at 60 Hz to be seen. The theme still lands a frame after the press and the page has crossed at 200 ms.

A folded piece now keeps 0.14 of its size inside the other, and is not drawn at rest. Neither leg has a delay. So a second press has a piece to raise at once: the least on the page after one is 0.40 of the crescent's size, where curves like these folded to nothing left about 0.2 by arithmetic.

**2. On an iPhone the page's ends changed first.** Safari clips the old page's picture to the page between its bars; the live page shows behind them, and Safari washes both ends of the page in the live ground's colour. Round 2 faded the picture's top and bottom 4rem into a turning ground, and a dock 12 px off the bottom stood in that fade, so it showed the new theme in the first frame.

Cure (`useGlobalDark.ts`, `turnGround`; nothing of it is left in the sheet): the picture is whole to its edges. On iOS alone the background of `<html>` and `<body>` turns on the picture's own clock and curve, and turns back with it. Between the bars one plain sheet of the new ground lies over that, under everything the page draws, so the page there is the plain crossfade it is everywhere else. The sheet is one `<div data-glass-theme-ground>`, there for the turn only.

Safari on the iOS 26.5 simulator, a dock 12 px off the bottom, green channel of the ground at the left edge (`node tools/ends.mjs sim`, `gates/ends-sim.log`, `shots/ends-sim-from-dark.png`, `ends-sim-from-light.png`):

| | behind the status bar | page's top | middle | page's foot | behind the toolbar |
|---|---|---|---|---|---|
| to light, 1 ms | 10 | 10 | 10 | 10 | 10 |
| to light, 60 ms | 98 | 100 | 100 | 99 | 98 |
| to light, 100 ms | 195 | 197 | 197 | 196 | 195 |
| to dark, 1 ms | 250 | 251 | 250 | 249 | 249 |
| to dark, 60 ms | 162 | 161 | 160 | 160 | 162 |
| to dark, 100 ms | 64 | 63 | 63 | 63 | 64 |

Three other ways were built and read on the way: a picture cleared early over a late ground left the page's ground trailing its dock at 60 ms (Chromium, 01:23); the old ground as a shadow round a box fixed to the view was clipped at the bars; the same shadow on a box placed in the page matched behind the bars, but Safari's wash still turned at once and greyed the foot of the page.

At 1 ms the screen was compared with the unpressed page in 8 px squares (`tools/ends-first.mjs`, `gates/ends-first.log`). The bottom dock, its icons and words, and the title at the top are the same but for the first point below. **What still differs:**

- **Glass over a drawing goes clear behind for the turn.** WebKit leaves the glass's blur out of the picture it takes, so a dock over a picture shows the drawing sharp through it at once: up to 60 of 255 in dark, 10 in light. Over a plain ground there is nothing to see. Rounds 1 and 2 had it too. It comes with any view transition in WebKit that pictures the page; not cured here. The CHANGELOG tells sites.
- **Words and parts behind Safari's own bars change at once**, a card's outline behind the toolbar for one (12 of 255 or less in this page).
- **With a site's bar flush at the top, Safari paints the status bar in that bar's colour**, and held at 100 ms it was still the old one. In a running turn it starts to follow about 0.2 s after the page does and is done at about 0.3 s, so the old colour stands over the new page for a moment.
- A page that paints both `<html>` and `<body>` has its ground lag the words by up to a quarter of the way when held, by arithmetic (`calc/ends-gap.mjs`). In a running press it starts late too: on film the title had come 0.79 of the way to light, and 0.5 to dark, before the ground moved (`crit/out5/`). MIGRATION says to paint `<body>` alone.

**From the critic's notes.** A site's `opacity: 0` or `display: none` on the old page's picture no longer hides the fade (`gates/ground.log`). Enter held down turns the theme once; read in the contract test and in Chromium, one change of class in 15 repeats (`gates/ground.log`). The simulator strip was taken again with the page scrolled before the picture.

## The choice

`data-change="b"` on a toggle runs B; nothing runs A. When one is chosen, the other's block in `dark-mode-toggle.css` goes. If it is B, `.toggle-night`, `.toggle-disc` and the mask go too, and `restraint.md:128-131` needs the owner's line, since B passes full size by 7 % and takes over 500 ms on a control.

- A rests at 450 ms, B at 520 ms. The theme lands a frame after the press and the page has crossed at 200 ms; the rest is the glyph settling, and the page takes presses throughout.

## Where the build leaves DESIGN.md

1. **The gold.** DESIGN.md darkened the light gold to `oklch(0.46 0.093 75)` for the lowest ground read under the dock branch's docks. On 11.5.0 light glass is the warm card and much paler, and beside daraksha's the darker gold read as brown (`gates/r1/`). The patch uses daraksha's own light gold, `oklch(0.55 0.11 82)`, and at night her hue one step brighter, `oklch(0.8 0.13 88)`, where hers is L 0.72. If the new dock's glass is darker than 11.5.0's, read gate 2 again there.
2. **A second press in the first 200 ms.** On the dock branch the page's picture turned back but the glyph ran on beneath it. `useGlobalDark` now turns the glyph's own legs back with the picture.
3. **The press** reads 11.5.0's `data-press` mark in place of `:active`, so a quick tap shows for 120 ms.
4. **daraksha's clocks** are 506 and 626 ms on her live site (`tools/daraksha.json`), where DESIGN.md quotes the fallbacks, 590 and 627.

## Gates
Chromium in the GPU lane (ANGLE Metal), 1440 and 390, light and dark, A and B, unless a line says otherwise. `node tools/gates.mjs chromium` (`gates-chromium5.log`, 03:58, all green).

| Gate | Reading | |
|---|---|---|
| 0 The page | opens with no error at both widths and from the folder; no sideways scroll | pass |
| 1 Drawing | the star's upright side has no soft pixel at 20 and 40 px, one at 24 and 28 px, at 1x | pass |
| 2 Contrast, light | rest 4.06 or more, hovered 3.19 or more: paper, card, glass and docks over three pictures | pass |
| 2 Contrast, dark | paper 10.5, card dock 11.6, a round of glass over the pictures 4.28 or more | pass |
| 2 Contrast, dark dock over a bright picture | 3.49 at rest and 3.10 hovered over the drawn sunset; 4.82 and 4.18 over the warm field | pass |
| 3 Frames | no step over 0.12 of a leg on a straight run; B's larger piece never under 0.52 of the resting crescent (the check asks for 0.45 now, 0.55 before: the two must meet small for the change to be seen), 0.40 after a second press; edges 0.61 device pixels or less | pass |
| 4 The flip rule | with `no-transition` held on `<html>`, 45 or more values between the ends | pass |
| 5 A second press | 100, 250 and 400 ms after the theme lands: no step over 0.25, and all rests on the theme last asked for | pass |
| 6 The page's witnesses | `theme-turn`, `held-press` and `sheet-flip` in Chromium: 136 pass, 8 skipped, none fail (`gates/witness-chromium.log`, 03:51). Ten are new this round: six for a picture behind the page, four for the dark dock's gold. `dock-host` was last run in round 1 and passed | pass |
| 7 States | hover plate, press 0.96, a ring by key, Enter turns it; Reduce Motion fades over 13 frames with nothing moving; forced colours take the system's ink; no view transitions still runs both | pass |
| 8 API | contract and public-surface tests pass but for those that need a built `dist/`; one ink works | pass |
| 9 WebKit and the simulator | Playwright's WebKit: 40 of the witness's turn tests pass, none fail, 90 not asked for (`gates/witness-webkit.log`, 03:55). Safari on the iOS 26.5 simulator: the picture behind the page and the ends, above. The page's gates in Playwright's WebKit (`gates/gates-webkit.log`) and the glyph's strip on the simulator (`shots/strip-sim.png`) are round 2's; the glyph's motion has not changed since. No frame time was read there | pass |

**In Playwright's WebKit the old picture is off by the page's scroll**, 330 px at a scroll of 330 (`gates/scrolled-webkit.json`), so `strip-390-webkit.png` shows words behind the star. Safari on the simulator does not do it, on the same bytes. The new test of a scrolled page runs in Chromium alone for that reason. Mac Safari was not read.

**Tests.** `vue-tsc` is clean on src; the test project has two errors about `@mkbabb/glass-ui/fourier-math`, which resolves only with a built `dist/`. The toggle's contract test passes, 7 of 7. Of the sheets, gates and public-surface files 39 tests fail with the patch (`gates-check5.log`, 04:00) and the same 39 fail on `release/11.5.0` without it (`gates/check-base.log`), nearly all for want of `dist/`, `dist-demo/` or a docs folder this tree does not carry. Round 2's record said 21; its log said 40, the fortieth being the Enter test, since cured. The whole suite on a built tree is owed at landing.

**Left on disk**, 79 MB: `shots/` 25, `tree/` 15, `base/` 15, `trees/` 11, `crit/` 11, the rest under 2. This round's films, demo build and trace were read and deleted; `tools/` makes each again.

`shots/state-*`, `reduce-dark`, `forced-*`, `strip-*`, `page-*` and `picker` are from the last runs.
