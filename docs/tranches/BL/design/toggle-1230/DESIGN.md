# The dark toggle: daraksha's khatam on glass, and two changes to choose from

Design seat, 30 December 2026, 15:52. T is daraksha's `src/shell/ThemeControl.vue` (`origin/master` 08ba1aa); D is the dock branch (`a5407cb16`); precepts are in `docs/precepts/`. Numbers are arithmetic from `calc/` (`node calc/colour.mjs`, `edges.mjs`, `moments.mjs`, `paths.mjs`). No browser ran and the live site was not opened, so a gate reads each.

## 1 The change

`<DarkModeToggle />` draws daraksha's toggle: the eight-point star of two squares by day, the crescent by night, in its gold, flat. The dock branch's sun, amber and indigo go (D `DarkModeToggle.vue:54-81`); its plate, ring, name, colour tween and page crossfade stay. A press writes the theme in the next frame and the page crosses in 200 ms. Over that the glyph changes in one of two ways, both in the component until the owner picks: A, daraksha's own, 450 ms; B, a pop-up, 520 ms (`data-change="b"`).

## 2 The glyph

`glyph.svg` is the drawing: a 24 box, flat fills in `currentColor`, no stroke, shadow, gradient or filter.

| Part | Shape | Day | Night |
|---|---|---|---|
| star | one path: the outline of two squares, half-side 7.2 | whole | A: turned 45°, drawn to 0.62 |
| disc | r 7.2, centred | 0.82, inside the star | A: 1 |
| night | r 6.2 at (14.6, 9.6), black in the day group's mask | A: parked 10 right, 10 up | A: home, carving the crescent |
| crescent | one path: the disc less the night | not drawn | B's night face; A's under Reduce Motion |

The star's upright sides and the disc's rim land on whole pixels at 20 and 40 px glyphs, at 1x to 3x (not at 24 or 28 px); daraksha's land at 4.40 and 8.80 px there (`calc/edges.png`).

| Gold, as built | lowest contrast read on 11.5.0 | where it falls short |
|---|---|---|
| light, `oklch(0.55 0.11 82)`, daraksha's own | 4.06 at rest, 3.19 hovered: paper, card, glass and docks over three pictures | nowhere read |
| dark, `oklch(0.8 0.13 88)`, her hue a step brighter | paper 10.5, a round of glass over the pictures 4.28. In a dark dock, `oklch(0.93 0.082 88)`: 3.49 at rest and 3.10 hovered over the drawn sunset | a dark dock over a picture brighter than the three read |

The readings are `TOGGLE.md`'s gate 2. The first design had `oklch(0.46 0.093 75)` and `oklch(0.80 0.14 80)`, set for the lowest ground under the dock branch's darker docks (`docs/tranches/BL/design/dock/wi8/MEASURE-14.md:182-184`); beside daraksha's the light one read as brown. Read gate 2 again when that dock lands. Straight on a picture no ink holds 3:1: there the toggle sits in a dock seat or on `.glass-resting`.

## 3 The two changes

The frames are in `shots/film-light.png` and `film-dark.png`; `moments.png` and `calc/film.png` show round 1's B.

| ms after the theme lands | A | B | The page |
|---|---|---|---|
| 0 | the star starts to turn and draw in, the disc to grow, the night to slide in from the upper right | the star starts to shrink and twist about the hinge (8.4, 15.3), the middle of the crescent's thick limb; the crescent starts to grow from it | the old page's picture stands over the live page |
| 100 | 18 % | star 0.85; the crescent 0.18 and inside it | picture at 0.22 |
| 200 | 70 % | star 0.52; crescent 0.36, still inside it | crossed |
| 240 | | star 0.37 and going; the crescent 0.52, standing clear of it | |
| end | at rest at 450 | star folded at 300; the crescent crests at 1.07 at 420 and rests at 520 | |

- **A.** `rotate` and `scale` on the star, `scale` on the disc, `translate` on the night: 450 ms on `--ease-standard`, one declaration both ways.
- **B** (round 2). `scale` and `rotate` on the day group and the crescent about the hinge: down in 300 ms on `cubic-bezier(0.4, 0.1, 0.55, 0.42)`, up in 520 ms on `cubic-bezier(0.68, 0, 0.4, 1.42)`, both from the first frame. Down is −15° for the star, +15° for the crescent. A folded piece keeps 0.14 of its size, inside the other, and is not drawn at rest. In round 1 the crescent sprang to 0.87 while the star still hid it (`calc/pop.mjs` has the arithmetic, `calc/popsearch.mjs` the search).
- **Never no piece.** One gold and one hinge: the new piece is inside the old until it outgrows it, and nothing fades. B's larger piece is never under 0.52 of the resting crescent, or 0.39 after a second press.
- **A second press** turns each leg round from the value on screen: they are CSS transitions (`motion-canon.md:94`). In the first 200 ms the page's crossfade reverses and the legs end under its picture (D `useGlobalDark.ts:408-438`); later a new crossfade starts.
- **The flip rule.** `html.no-transition` spares `[data-allow-motion]` (`src/styles/utilities/a11y-overrides.css:152-156`); each moving part carries it.
- **Length.** The first answer is inside 200 ms (`restraint.md:132-133`): the dip, the theme a frame after the click, the page crossed, A at 70 % or B's star half sunk. The rest is the piece coming to rest. It holds nothing up: the theme is written first (D `useGlobalDark.ts:364-371`) and the page takes presses throughout. The toggle is pressed about once a visit; A ends under that line's 500 ms and B 20 ms over it: the page's picture hides the first 160 ms, and the sink and the rise then need five frames each at 60 Hz to be seen. Both count three legs (`restraint.md:240`). B passes full size by 7 %, on a control: `restraint.md:128-131` needs the owner's line if he picks it.

| Part | In Safari on iOS | Where there is none |
|---|---|---|
| the page | a view transition of the old page only (D `useGlobalDark.ts:347-349`); its picture stops at Safari's bars, so the ground of `html` and `body` turns on the same clock, with a sheet of the new ground over it between the bars; the picture is whole to its edges | `color` and `background-color` on `html` and `body` (D `view-transition.css:509-515`) |
| the shapes | CSS transitions on SVG children, redrawn as vector each frame on the page's thread: no scaled layer | present at the floor, iOS 16.4 |
| A's carve, the gold, the press | an SVG mask, a `color` transition, `:active` | B has no mask; a tap with no `:active` is answered at the click |

## 4 States

- **Hover** (fine pointers): the plate fades in over 120 ms, growing from 0.8, in the root's fill, so a plain page has it (D `dark-mode-toggle.css:27-47`, `tokens/sizing.css:225`). The glyph holds still.
- **Press**: the `svg` dips to 0.96 on `--spring-press` (120 ms) and the plate shows, under a finger too; the button's box does not move (`motion-canon.md:68`).
- **Focus**: a 2 px ring, 2 px off, with the plate (`:49-57` there). A key changes the glyph as a pointer does.
- **Reduce Motion**: nothing turns, slides, shrinks or dips; the two faces crossfade in place over 150 ms, as daraksha's do (T `:160-171`).
- **Forced colours**: the glyph takes the button's system ink, A's mask keeps its black and white, and no second pressed mark is drawn (`:86-94` there).

## 5 Names a site may write

`<DarkModeToggle size disable-transitions />` and `useGlobalDark()`, as published: nothing is removed or renamed. `--toggle-tone` on an ancestor gives both faces one ink; the site holds its 3:1. `data-glyph-mark` marks a site's own toggle, `data-allow-motion` a part that moves through a flip. A site needs nothing of daraksha's (`--gilt-*`, `--spring-lively`). `data-change` is private and goes at the choice, with the change not chosen.

## 6 What differs from daraksha's own

| daraksha (T) | Here | Why |
|---|---|---|
| `:49-50` two squares, half-diagonal 9.5 | one path, 10.18 | whole pixels at 20 and 40 px; one node, not three |
| `:52` disc 7.4; `:111` points to 0.74; `:100` night parked 9, −9 | 7.2; 0.62; 10, −10 | the circle inside both squares; the larger star hides in it and clears the night |
| `:72` `--gilt-body`, L 0.55 and 0.72, no tween | L 0.55 and 0.80 in glass's sheet, tweened 200 ms | 3:1 on glass at night; no daraksha token; no colour step |
| `:65-66` springs of 590 and 627 ms | 450 ms on `--ease-standard` | a slow start under the page's fading picture; no rebound; one declaration |
| `:42` one mask id | one an instance | two toggles on a page |
| `:27-30` slices, `:36-58` tooltip and `DockControl` | the toggle's own plate and dip | a site's parts; one answer in a dock and on a plain page |
| no forced-colours arm | section 4's | a system ground |

## 7 Gates

Through `guarded`, in Chromium's GPU lane and Playwright WebKit, light and dark, A and B.

1. **Drawing**: at 20, 24, 28 and 40 px, the star's upright sides are one pixel wide at 20 and 40, and no point is over 0.7 of a unit from daraksha's.
2. **Contrast**: 3:1 or more at the 5th percentile on paper, a card, and the docks on MEASURE-14's four grounds and a photograph, at rest and hovered.
3. **Frames**, each way at 60 Hz: the ends are the rest faces; no step is larger than the curve's; in B the larger piece is 0.45 or more, and the outline is seen to sink and to rise (`tools/film.mjs`); the glyph is within 1.25 px of the page's picture while that is over a quarter; the edge is 1.5 device pixels or less.
4. **The flip rule**: with `disable-transitions` on, each leg still shows three frames between its ends.
5. **A second press** at 100, 250 and 400 ms: no jump, and all rests on the theme last asked for.
6. **The page**: the branch's `theme-turn`, `held-press` and `dock-host` witnesses stay green.
7. **States**: section 4, with view transitions and without.
8. **API**: the published exports and `dark-mode-toggle.contract.test.ts` hold; glass's sheet alone paints the gold; `--toggle-tone` paints a site's ink.
9. **iOS**: one simulator run prints both faces and B's handover, and quotes no frame time.
