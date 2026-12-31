# The dark toggle, built (round 3)

Build seat, claude-opus-5-6, 31 December 2026, 02:56. Base: `release/11.5.0` at 4da7093f5. The page to press is `ready/index.html`; it opens from the folder or from a server.

## What is here

| File | What |
|---|---|
| `toggle-1150.patch` | the change to `release/11.5.0`: component, its sheet, `useGlobalDark`, the page crossfade, tests, CHANGELOG, MIGRATION. `tools/patch.sh` writes it and checks that it applies |
| `ready/` | A, B and daraksha's own, large and at 44 px, both ways, at full speed and a fifth; then docks, glass, paper, a picture and a theme picker |
| `shots/strip-1440.png`, `strip-390.png` | the frames of each, both ways |
| `shots/ends-sim-from-dark.png`, `ends-sim-from-light.png` | an iPhone's two ends, unpressed and at 1, 60 and 100 ms |
| `gates/` | what each run read |

The dock branch's redesign is left out, down to its forced-colours edge on the dock's plate.

## What the critic blocked, and the cure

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

Cure (`useGlobalDark.ts`, `turnGround`; nothing of it is left in the sheet): the picture is whole to its edges. On iOS alone the background of `<html>` and `<body>` turns on the picture's own clock and curve, and turns back with it. Between the bars one plain sheet of the new ground lies over that, under the page's content, so the page there is the plain crossfade it is everywhere else. The sheet is one `<div data-glass-theme-ground>`, there for the turn only.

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

- **Glass over a drawing goes clear behind for the turn.** WebKit leaves the glass's blur out of the picture it takes, so a dock over a picture shows the drawing sharp through it at once: up to 60 of 255 in dark, 10 in light. Over a plain ground there is nothing to see. Rounds 1 and 2 had it too. It comes with any view transition in WebKit that pictures the page; not cured here.
- **Words and parts behind Safari's own bars change at once**, a card's outline behind the toolbar for one (12 of 255 or less in this page).
- **With a site's bar flush at the top, Safari paints the status bar in that bar's colour**, and held at 100 ms it was still the old one. When it follows in a running turn was not read.
- A page that paints both `<html>` and `<body>` has its ground lag the words by up to a quarter of the way, by arithmetic (`calc/ends-gap.mjs`); MIGRATION says to paint `<body>` alone.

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
Chromium in the GPU lane (ANGLE Metal), 1440 and 390, light and dark, A and B, unless a line says otherwise. `node tools/gates.mjs chromium` (`gates-chromium4.log`).

| Gate | Reading | |
|---|---|---|
| 0 The page | opens with no error at both widths and from the folder; no sideways scroll | pass |
| 1 Drawing | the star's upright side has no soft pixel at 20 and 40 px, one at 24 and 28 px, at 1x | pass |
| 2 Contrast, light | rest 4.06 or more, hovered 3.19 or more: paper, card, glass and docks over three pictures | pass |
| 2 Contrast, dark | paper 10.5, card dock 7.6, a round of glass over the pictures 4.28 or more | pass |
| 2 Contrast, dark dock over a bright picture | 2.27 at rest and 2.02 hovered over the drawn sunset; 3.14 and 2.73 over the warm field | **fails** |
| 3 Frames | no step over 0.12 of a leg on a straight run; B's larger piece never under 0.52 of the resting crescent (the check asks for 0.45 now, 0.55 before: the two must meet small for the change to be seen), 0.40 after a second press; edges 0.61 device pixels or less | pass |
| 4 The flip rule | with `no-transition` held on `<html>`, 45 or more values between the ends | pass |
| 5 A second press | 100, 250 and 400 ms after the theme lands: no step over 0.25, and all rests on the theme last asked for | pass |
| 6 The page's witnesses | `theme-turn`, `held-press` and `sheet-flip` in Chromium: 126 pass, 8 skipped, none fail (`gates/witness-chromium.log`, 02:41). The run at 02:15 had one fail in 134, the colour turn with no view transitions under Reduce Motion, whose code this round does not touch; it passed at 02:28 and 02:41. Two of the 126 are new: with the engine made to answer as an iPhone's, nothing moves at 1 ms, the live ground keeps within a tenth of the picture, and a second press takes it back and leaves nothing. `dock-host` was last run in round 1 and passed | pass |
| 7 States | hover plate, press 0.96, a ring by key, Enter turns it; Reduce Motion fades over 13 frames with nothing moving; forced colours take the system's ink; no view transitions still runs both | pass |
| 8 API | contract and public-surface tests pass but for those that need a built `dist/`; one ink works | pass |
| 9 WebKit and the simulator | Playwright's WebKit at 390: frames and second presses pass both ways (`gates/gates-webkit.log`), 28 of the witness's turn tests pass, none fail (`gates/witness-webkit.log`). Safari on the iOS 26.5 simulator draws both faces and B's handover both ways (`shots/strip-sim.png`). Those are round 2's readings; this round read the ends on the simulator (above) and not the glyph again, whose code is the same. No frame time was read there | pass |

**The failing gate.** Dark dock glass on 11.5.0 lets a bright picture through. DESIGN.md's own gold reads the same there (2.25). By arithmetic 3:1 on that spot needs an ink near L 0.88 at rest and 0.92 hovered, which is cream and not her gold. The cure belongs to the dark dock's glass, or the site sets `--toggle-tone` on that dock.

**Dropped frames on `/substrates/aurora`** (`tools/heavy.mjs`, `gates-heavy2.log`, 120 Hz, six taps, two rounds, on round 2's build; not run again, since what changed since runs on iOS alone): one frame over 25 ms on nearly every tap, 26 to 43 ms long, for A and B alike. On 11.5.0's head: one in 24 taps. A and B cost the same, so the likely cause is the browser taking the page's picture for the crossfade; that was not traced.

**In Playwright's WebKit the old picture is off by the page's scroll**, 330 px at a scroll of 330 (`gates/scrolled-webkit.json`), so `strip-390-webkit.png` shows words behind the star. Safari on the simulator does not do it, on the same bytes. The new test of a scrolled page runs in Chromium alone for that reason. Mac Safari was not read.

**Tests.** `vue-tsc` is clean on src; the test project has two errors about `@mkbabb/glass-ui/fourier-math`, which resolves only with a built `dist/`. The toggle's contract test passes, 7 of 7. Of the sheets, gates and public-surface files 39 tests fail with the patch (`gates-check4.log`, 02:49) and the same 39 fail on `release/11.5.0` without it (`gates/check-base.log`), nearly all for want of `dist/`, `dist-demo/` or a docs folder this tree does not carry. Round 2's record said 21; its log said 40, the fortieth being the Enter test, since cured. The whole suite on a built tree is owed at landing.

`shots/state-*`, `reduce-dark`, `forced-*`, `strip-*`, `page-*` and `picker` are from the last runs.
