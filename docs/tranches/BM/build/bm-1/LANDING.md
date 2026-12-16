# BM-1, build round 3: the toggle's new face and the theme's one crossfade

For the dock-redesign minor (RU-301 as amended; ORCH-LINES-11 items 2 and 4). Built by the
build seat of `bm-1-toggle`, rounds 1 to 3, on 2026-12-15 and 16, Opus (`claude-opus-5-5`).
Round 3 cures the critic's round-2 blocking item at its root: a press Chromium gives to
`<html>` while it takes the old picture is now given to its control whole, not as a click
alone. It also takes the ten items that did not block. Round 2's cures stand; their table is
kept below.

- **Base.** v11.3.0 (`f4f316d1d`), as `git archive` without `docs/`, in `trees/t/`, its own git
  root with one commit (`base`); `node_modules` a link to the main checkout's (its lock equals
  v11.3.0's). Nothing of this lane is committed, staged in the main checkout, or on any branch.
- **Output.** `rows/` (one patch per row, in stack order), `cure.patch` (all of them; applies
  on v11.3.0, `tools/cut-rows.sh`), `CHANGELOG.md`, `SITES.md`, `ROOT.md`, this file. The
  witness runs are under `readings/`.
- **Re-read on v11.3.0 before building.** 9cbb5a314 (the toggle's name, "Dark mode" with
  `aria-pressed`) is in v11.3.0, and row 1 keeps both; the contract test and the witness read
  them. 0f76cef5b (the dock's first and last frames) is in v11.3.0: it marks each write of the
  theme with `data-glass-scheme-flip` so the dock's seats change ink on the plate's clock
  (`dock/styles/index.css:282`, which lists `.dark-mode-toggle-button`). Row 2 keeps the mark,
  set in the one write with the class, and the seat's focus ring (an outline) is the dock's and
  unchanged; `dock-host` is green on the cure.

## The rows

| Row | Patch | Files | What it does |
|---|---|---|---|
| 0 | `rows/00-witness.patch` | `tests/components/dark-mode-toggle/theme-turn.{browser.test.ts,fixture.ts,fixture.css}` (new) | The witness: a page with the ground, a line of words, a swatch in the words' ink, a `.glass-resting` card, a box that can carry a name of the site's own, the palette's amber and indigo, the toggle, a 240 px toggle whose glyph is read by pixels, and a plain button; an open dock with the toggle in its capsule; the parts that read a token on a turn (a watcher, `installDarkModeSync`, a FourierField). For a press in the turn's first frames, a button that answers its `pointerdown` and a text field, each pressed at rest and in a turn and compared. Built by Vite in memory with glass's sheet, as `dock-host` is, and served from an origin with a doctype |
| 1 | `rows/01-the-toggles-face.patch` | `DarkModeToggle.vue`, `dark-mode-toggle.css`, the toggle's README, `dark-mode-toggle.contract.test.ts`, `tests-visual/atlas-flip.spec.ts` | The face (§9 as BM-1.md amends it): a disc of r 6.5 and eight round rays (r 8.5 to 10.5, stroke 2) in a 24 box; dark draws the rays to 0.5 under the disc and slides a black-filled night (r 5.75 at 15.5, 8.5) from `9px -9px` inside a per-instance luminance mask (`useId`; the README tells a page with two Vue apps to give each its own `app.config.idPrefix`). Amber `--section-color-5` in light, indigo `--section-color-2` in dark, `--toggle-tone` over both. One 200 ms clock: shapes on `--ease-out`, colour on `--ease-standard`, the colour's transition on the `svg`, which carries `data-allow-motion`. Under Reduce Motion the rays and the night take no transition, stated, so a reduced clock that still runs (11.4.0's) does not move them. The plate on `::before`: today's fill (`--surface-tint-10`), fading in over 120 ms as it grows from 0.8 over 200 ms on hover and focus; under Reduce Motion a fade alone. No press, no on fill, no rest opacity; `useLiquidPress` leaves; `@click="toggleDark()"`; `data-glyph-mark`, `data-motion-count="3"`; the name stays "Dark mode" with `aria-pressed`. Under forced colours the glyph inherits the button's system ink and the mask keeps its white and black. The visual spec that looked for `.toggle-sun`, which this row deletes, looks for `.toggle-rays` |
| 2 | `rows/02-the-themes-one-crossfade.patch` | `useGlobalDark.ts`, a comment in `installDarkModeSync.ts`, `styles/view-transition.css`, the `.no-transition` comment in `utilities/a11y-overrides.css`, `useGlobalDark.test.ts`, `sheet/sheet-flip.browser.test.ts` | The turn, below |
| 3 | `rows/03-no-second-mark.patch` | `styles/accessibility.css` | Both arms (More Contrast, forced colours) take `:not([data-glyph-mark])`: in dark they drew a 2 px border on the toggle, which with `border-box` shrank its glyph by 4 px in the frame the theme flipped |

**Row 2, the turn.** Every change of the theme after the first frame runs inside one view
transition, typed `theme` where the engine takes types, with `<html
data-glass-theme-turn="view">` for its length. It captures the old page and nothing else: the
root is named for the old picture and drops its name with the write, and the elements that have
a name give it up until the turn ends, so the new page is never captured. The old picture fades
by `opacity` over the live page, 200 ms on `--ease-standard` (150 ms under Reduce Motion); over
an opaque ground that is the crossfade of every pixel. The live page draws, moves and takes the
pointer as it does at rest.

- One function writes the theme: the class, then `color-scheme`, then the ref behind `isDark`,
  then the settle batch. The setter, the system scheme and a stored change all reach it there.
- A second turn during the crossfade reverses its animation from where it stands; the old theme
  is written back on the reversed run's last frame, under the old picture, with the page's own
  transitions still, and the transitions that write starts inside `[data-allow-motion]` (the
  glyph) end at once; nothing else on the page is touched. A turn made in that frame, or one the
  engine ended early, is given when the transition ends, so the page always rests on the theme
  last asked for.
- **A press as the picture is taken.** For the frame or so in which the engine takes the old
  picture (longer on a slow device, or while the page's own work in the task that turned the
  theme runs), Chromium gives every press to `<html>`. A press that begins then is held, and
  given whole once the page is live, at the point it was made: its `pointerdown` and
  `mousedown`; the focus that down moves, to the nearest focusable element under the point,
  with the caret under the point in a text field, and a ring only where a press shows one (a
  field that takes typing); then its `pointerup`, `mouseup` and `click`. A press still held as
  the page goes live sends its click to `<html>` too (the common ancestor), and that is given
  next. A down a control cancels sends no mouse events, as the engine's own does not. The
  listeners go when the page is live if no press began, or when the press ends.
- What that press cannot be. The events are dispatched by script, a frame or so late, and
  `isTrusted` is false on them. The engine's own action on a down does not run for them: a
  native `<select>` does not open its list, a native range does not follow the pointer, and a
  drag does not select text. A click's action does run (a link, a checkbox, a button).
  WebKit gave no press to `<html>` in any test, so nothing is held there.
- A write inside a site's own view transition lands in it; one before the first frame lands at
  once; one on a page that does not hold glass's sheet (Home Assistant's, whose shadow roots
  alone hold it) lands at once, as on v11.3.0.
- With no `startViewTransition`, or an engine that cannot say whether a transition runs
  (`:active-view-transition`), `<html>` and `<body>` turn their colour and background over the
  same clock (`data-glass-theme-turn="color"`), since a second transition would end a site's own.
- `useViewTransition.ts` is unchanged. The dock's files are untouched.

Rows 107, 189 and 191 are not BM-1's. Each is the plate's or the Button's (107: the Select's
plate drops its stepped shadow; 189: light fills take the ground's hue; 191: the primary
Button's one neutral shadow and regular weight), placed "with W-B.17's plate" (RELEASE-TRAIN
:281, :204, :284), which is BM-2's lane. None touches the toggle or the theme's turn, so this
lane carries none of them.

## Round 3: the critic's round-2 items, and how each was cured

**The blocking item: a press as the picture is taken lost its pointer half.** Round 2 handed on
the click alone; in Chromium a control that acts on its down (reka's menu and Select triggers,
Tabs, a drag handle) or a field that needs focus lost such a press, where v11.3.0 gave it. The
root is the engine's: while rendering is held for the capture, Chromium hit-tests every press to
the document element, whatever the pseudo-elements' `pointer-events` say, and inside that
window the page's own `elementFromPoint` answers `<html>` too (the probe's `under:` readings).
Glass cannot shorten the window or find the control within it, so it holds the whole press and
gives it on once the page is live, as above (the first of the two cures the critic offered).

The window is narrow, so the cells make it wide: the page's own click listener after the
toggle's is busy for 120 ms, and the next press is sent 20 ms after the toggle's without waiting
for the first to be handled, so it is handled as the task ends, while the engine still holds
the page for the picture. Now and then the engine takes the picture first: three times in this
round's Chromium runs, one press reached its control natively, as at rest, and the cell's check
that it met `<html>` went red (`readings/r3/cure/run-chromium-013436.log`, and on the stacks,
with the listener busy for 400 ms, `readings/r3-wi8/cure/run-chromium-021306.log` and
`readings/r3-bm3/cure/run-chromium-021829.log`). The cell now runs such a turn again on a fresh
page, at most three times, reads every try against the rest, and records its tries. In the
final runs every press met `<html>` on its first try, on the cure and on the redesign's stack;
on BM-3's stack one took a second. A probe (`tools/probe-press-whole.mjs`; every case in
`readings/probe/run-probe-press-whole-{cure,base}-chromium-0050*.log` and `-0055*.log`,
WebKit's in `-cure-webkit-005159.log`, the keyed, filled and finger cases in
`press-whole-{cure,base}-key-touch-chromium.json`) read the press there, at 0 to 40 ms on a long
page slowed 1, 4 and 8 times, held 300 ms, and after a turn made by key; slowing the engine, a
busy frame or a busy update callback did not land a press in the window reliably; the busy click
did in every probe case.

| | v11.3.0 | round 2 | round 3 |
|---|---|---|---|
| the button's `pointerdown` handler | ran | never ran | ran, a frame or so late |
| focus | the field, ring, typing lands | `<body>`, typing lost | the field, ring, typing lands |
| caret, a press between two words | under the point | none | under the point |
| the click | the button, trusted | the button, untrusted | the button, untrusted |
| the `click` listener after the press ends | none | left on `window` if no click came | none |

Each cell compares the press in a turn with the same press at rest on the same page, by mouse
and after a turn made by key, on a button and on a field, in Chromium at 1x and 4x and in WebKit:
the log of what the button heard, where focus is, whether it rings, and what typing "ab" leaves
in the field. In Chromium every busy and keyed press met `<html>` (`met`), and the turn had run
(`crossed`). A second cell presses with the right button and no click inside the turn, and
then presses the page's ground after it: that later press reaches `<html>` once, trusted, as at
rest.

| Item, not blocking | Cure |
|---|---|
| The glyph is crossed with its old self | Departure 1 is amended, and it is owner question 5, with the frames |
| The colour form's cell, red once on the redesign's tip | read below, under the witnesses: the gap is in the page's computed colour, not the screenshot's; a default for the gate |
| Two Vue apps on one page share mask ids | the README line on `app.config.idPrefix` (row 1), and the CHANGELOG says it. The id stays `useId()`'s, which is SSR-stable; an id that does not depend on the app would need a counter of glass's own, which breaks hydration |
| `handOn` can leave a click listener behind | the listeners go when the page is live if no press began, or at the press's `pointerup` or `pointercancel` (the task after, so its click, which comes in the same task, is still met). A cell: a right press with no click in the turn, then a press on the ground |
| `steer` finishes every pending transition | scoped to transitions whose target is inside `[data-allow-motion]` |
| CHANGELOG precision | `disableTransitions` is said to hold the page still only in the view-transition form; `isDark`'s frame of delay is said of that form, and at once of the colour form, inside a site's own transition and before the first frame |
| Owner question 3's other order | added: a link pressed in the turn's 200 ms starts the site's transition, which ends glass's; the rest of the fade cuts, and the theme asked for lands |
| daraksha's letter | says that `ThemeControl` waits for the slices, so a second press turns the turn back only if they answer within it, and what a second press in the first frame does |
| The re-read of 9cbb5a314 and 0f76cef5b | the line under Base above |

Mutants, round 3 (`tools/mutants-r3.sh`, `readings/mutants-r3-chromium.log`): each part of the
press taken out in turn, the live-page cells run in Chromium.

| Taken out | Cells that turn red |
|---|---|
| the hand-on | 10: every press on the button and the field that met `<html>`, and two quick presses by mouse |
| the whole press (round 2's hand-on, the click alone) | 11: every press on the button and the field, and the press with no click |
| the focus the down moves | 9: the button's presses (focus stays on the toggle) and the field's (typing lost) |
| the ring as a press shows it | 1: the button pressed after a turn made by key, which rang where a press at rest does not |
| the caret under the point | 4: the field's presses that met `<html>` (the caret went to the field's end) |
| the listeners dropped as the press ends | 1: the press with no click, whose later press on the ground was stopped and given again |

The first two ran at 01:14 and 01:16; the other four were refused by the guard for low disk at
01:16, and ran once when the disk cleared, at 01:26 to 01:32. All six ran before the cell
learned to run a missed turn again, which changes nothing for a press that met `<html>`.

## Round 2's items, and how each was cured

One root stood behind items 1, 2 and 5: round 1 captured the new page as well as the old.
Both engines leave a captured element out of hit testing, and a captured root is the whole
page; Playwright's WebKit also paints no named element's new picture. A probe with no glass
code (`tools/probe-live-page.mjs`, `readings/probe/live-page-*.json`) read both forms: with
both states captured a press at any time lands on `<html>`, the hover drops for the whole run
and a named box is gone by its end in WebKit; with the old alone, presses land on their
controls, the hover holds and the box crosses with the ground to within one level of 255.

| Item | Root | Cure | Its cell |
|---|---|---|---|
| 1. The page did not take the pointer | the new page was captured | it is not; a press in the frame or so the engine takes the old picture in is given on whole (round 3) | a real mouse and finger, 100 ms in (stepped) and at 0, 15, 30, 60, 100, 150 and 250 ms: another button takes one click each time, and the toggle's second press turns the theme back; the round-3 cells above |
| 2. The plate dropped and grew back on a press | the same: the hover was taken away | the same | the plate's opacity and scale read on every frame of two mouse presses with a pointer that trembles by a pixel, Reduce Motion on and off, `disableTransitions` on and off: 1 and 1 throughout |
| 3. `isDark` turned before the class on a system or stored change | `isDark` read the mode, not the page | `isDark` reads a ref the one write sets after the class and `color-scheme` | a `sync` watcher, `installDarkModeSync` and a FourierField, for a tap, a system change and another tab's, from each theme: each reads the colour the page rests on |
| 4. `FourierField` kept the old colour | `color-scheme` was written after the field's watcher | the same | the same cell |
| 5. Named elements vanished in WebKit | each was a group of its own | the elements that have a name give it up (`data-glass-unnamed`) until the turn ends; the new page is not captured. A rule on every element restyled the page twice more (on 1,500 glass panels in Chromium the first frame after the theme came at 205 ms with it, 55 ms with the names looked for, 23 ms with no turn; `readings/probe/turn-cost-*.json`) | a page with a named box, two elements of one name, a root named `none`, a name given only while a transition runs, one the dark theme gives, and slow unscoped rules of its own, both engines, Reduce Motion on and off: one picture, the old page's, the box and the ground never more than 0.019 of the travel apart, and the names back after |
| 6. A turn back was lost when the engine ended the turn early | the end did not compare what was asked with what shows | the end gives what was asked | a turn back ended by a site's own transition; two turns in one task, with and without a skip; four turns 45 ms apart |

Round 2's mutants (`tools/mutants.sh`, `readings/r2-mutants/`) still stand for the parts round 3
did not change: the root un-named with the write (10 red), `isDark` after the class (6), what
was asked given at the end (2), the engine's word that a transition runs (1), glass's sheet asked
for (1), the page's names dropped (4), the second look for names (2).

## The witnesses

Run through `tools/witness.sh` (guarded; WebKit under `--exclusive webkit`; one browser per
run, a context per cell, both closed in `finally`), on the base (the cure's src diff reversed
inside the guarded run) and on the cure. Light and dark, 1440 and 390 where the cell is about
layout, Reduce Motion on and off where it moves. The tally is `tools/tally.py` over the verbose
logs (`readings/r3/`).

| Side | Chromium | WebKit | Row 1 | Row 2 | Row 3 |
|---|---|---|---|---|---|
| v11.3.0 | 78 red, 22 green | 78 red, 17 green | 21 red, 1 green | 53 red; 21 green in Chromium, 16 in WebKit | 4 red |
| the cure | 100 green | 95 green | 22 green | 74 green in Chromium, 69 in WebKit | 4 green |

Chromium runs 100 cells and WebKit 95: the presses on a slowed engine, and the press with no
click, are Chromium's alone, since only Chromium holds a press. The figures are of the final
witness. Its last two changes are to the press with no click: it finds a point where the page's
own hit test answers `<html>`, and it runs in Chromium alone. In WebKit the later press sent
`<html>` no click after the right press, at the fixed point and at the found one, on v11.3.0 as
on the cure (`readings/r3/base/run-webkit-025131.log`,
`readings/r3-ground/base/run-webkit-025558.log`, `readings/r3/cure/run-webkit-025809.log`), and
WebKit holds no press, so there is nothing for that cell to read there. In Chromium it ran green
on the cure at both points and red with the listeners left (`readings/r3-ground/`,
`readings/final-runs-r3.log`). The full runs counted are, in Chromium, `run-chromium-022432.log`
(cure) and `-022811.log` (base); in WebKit, `run-webkit-025809.log` (cure, with `dock-host` and
`sheet-flip`: 121 of 122, the one red that cell) and `-025131.log` (base), each without that
cell.

What each row's cells read, cure against base:

- **Row 1, the face.** The 240 px glyph read by pixels at its centre, a ray's tip, the bite and
  the crescent: in light all four are the amber swatch's colour; in dark the crescent is the
  indigo swatch's and the other three the page's (red on the base: a black star). Under forced
  colours, with a dark-text and a light-text system theme, the bite, the tip and the centre show
  the page in dark and the crescent stands at 3:1 or more off it. The glyph's computed colour is
  the theme's section colour, or `--toggle-tone`, within 0.01 in OKLab, and stands at 5.18:1 or
  more off the page and 4.23:1 or more off the hovered plate. A tap's three legs start on one
  frame and land within 200 ms of it, at most 0.149 of their travel a frame, the colour never
  ahead of the shapes. Under Reduce Motion the rays and the night land in one step. A hover runs
  the plate's fade (eight or more frames between) and, with motion, its growth from 0.80; under
  Reduce Motion the fade alone. At rest in dark no on fill, the name "Dark mode",
  `aria-pressed`, and `data-motion-count="3"`.
- **Row 2, the turn.** Each flip filmed: every animation the flip starts is paused as it starts
  and stepped a 60 Hz frame at a time, a screenshot each (`film` in the test;
  `BM1_FILM=<label>` keeps a strip's frames). For a tap at 1440 and 390 with
  `disableTransitions` on and off, a system scheme change under `auto`, a write to `isDark` and
  a page with names and rules of its own, each from light and from dark, with Reduce Motion off
  and on: the ground and the words each hold five or more frames between the themes; no channel
  (ground, words, card, box, the glyph's pixel, and with motion the glyph's computed colour)
  moves more than two fifths of its travel in a frame; the ground, the words, the card and the
  box never stand more than a quarter of the travel apart. Without view transitions the ground
  and the words are held together, and the card, on its own clock, is read. On the base the
  ground lands whole in the first frame. The press cells are above.
- **The colour form's first frame in Chromium.** Round 2 read the words' swatch running ahead
  of the ground in the first stepped frame (0.452 once, on the redesign's tip) as the
  screenshot's. Round 3 reads the page's own colours beside the pixels on every frame
  (`computed` in each `strip no-vt` reading; 28 cells, on the cure, the redesign's stack and
  BM-3's). As the page computes it, the swatch (its ground is `currentColor` under `<body>`) is
  ahead of `<body>`'s ground in the first frame in 27 of 28, by 0.013 to 0.373, and in 21 it
  falls back in the next (on the redesign's stack: 0.173 then 0.101 where the ground reads
  0.014 then 0.072, `readings/r3-wi8/`). So the gap is in the page's colours, and round 2's
  reading of it as the screenshot's is withdrawn. The first frame's value changes from run to
  run (0.03 to 0.40 in one cell), while every later frame stays within 0.005 of itself across
  the runs of a cell. That points at the cell's stepping
  (each transition paused as it starts and moved by hand): something the swatch inherits is not
  yet held when the first frame is read. That is not proven, and whether a free run shows the
  gap was not read. The pixels mostly follow the ground (0.128 apart at most in those 28).
  WebKit shows none (0.003 at most). The form is the path for an engine with no view
  transitions; the cell makes it in Chromium by deleting `startViewTransition`, so no Chromium
  page takes it. Of the 52 readings of the four cells kept here and the critic's 28, one was
  red. *Default for the tag gate:* the cell goes in as it stands, and a red there is run again
  once. The other choice: read the swatch's gap from the second stepped frame on, where every
  reading so far stays within 0.129 of the ground, the red one within 0.003.
- **Row 3.** In dark, at 1440 and 390, under More Contrast and under forced colours, the
  toggle's border is 0 (2 px on the base).
- **Cells that hold on v11.3.0 too,** kept as guards: the tone in dark, where v11.3.0's glyph is
  already the ink; a write before the first frame; `onFlipSettled` once per flip; an open dock
  pressed at 1440 and 390; two quick presses by mouse and by finger; a turn ended early; a third
  turn; the engine that cannot say; the page without glass's sheet; and round 3's press cells
  (eleven in Chromium, six in WebKit). v11.3.0 takes no picture, so a press there always reaches its control at rest: these
  cells read the hand-on against v11.3.0's behaviour, and they turn red on the cure when a part
  of the hand-on is taken out (the mutants above), not on the base.
- **11.2.2's leave the pointer did not make** stays green: `dock-host.browser.test.ts` and
  `sheet-flip.browser.test.ts` on the cure in both engines, 26 of 26 in each
  (`readings/r3-final/cure/run-chromium-014215.log`, `readings/r3/cure/run-webkit-025809.log`),
  with a site's own transition around `toggleDark()`, as the invitation's; and the dock cells
  above with glass's own.
- **Unit and types.** The dark-mode unit files on the cure (`tests/composables/dark`, the
  toggle's contract test, and the spring-authority and reduced-motion fences): 59 of 59
  (`readings/r3-unit/cure.log`; refused once for low disk at 01:16, and run once it cleared).
  `vue-tsc` is clean over `src` and over the tests (`readings/r3-typecheck-*.log`). Round 2's
  whole unit suite (`readings/r2-unit/`: 3,298 green, the same 30 red on the base and the cure,
  which read `docs/` or a built demo) was not rerun; round 3 changed `useGlobalDark.ts`, the
  toggle's sheet and README, and the witness.

## Where the build departs from the wave, and why

1. **Only the old page is captured, and nothing is named, so the glyph is crossed with its old
   picture.** BM-1.md crosses two pictures and gives the toggle's glyph a name of its own so it
   draws live and "is not crossed with its old self". A captured new page takes no pointer in
   either engine, whatever `pointer-events` says, so it cannot also stay live. The old picture
   over the live page is the same crossfade with a page that answers, and every glyph, glass's
   or a site's, draws live under it. The cost is the glyph's: the old picture holds its old face,
   which fades over the moving one. In the WebKit film
   (`readings/r2-film/cure/film/strip_tap_light_no-preference_1440_dt=false/`), frame 4 (67 ms) shows the old sun's full
   rays at about half strength over rays drawing in, and frame 8 (133 ms) still a faint ghost of
   them over the crescent. A name for the glyph alone would take it out of the old picture and
   let it move clean, but a named element's new picture is drawn by the engine, not live, and in
   Playwright's WebKit not at all (round 1's item 5). Owner question 5.
2. **The shapes ride `--ease-out` on 200 ms, not present's curve.** BM-1.md was written when
   `--spring-present-settle` was 0.2 s; 11.1.2 made it 0.33 s, and the spring-authority fence
   (`tests/styles/spring-authority.test.ts`, the clock-fence arm) forbids a `--spring-*` curve
   on a foreign clock. The 200 ms ceiling is the precept's (`restraint.md`, `motion-canon.md`).
   `--ease-standard` starts from (0.4, 0) where `--ease-out` starts from (0, 0), so the colour
   trails the shapes at every t and lands with them. When BM-3 makes present a 0.20 s
   cubic-bezier, the shapes can move onto its pair.
3. **The plate is the toggle's own until W-B.17's lands.** `.plate` is on neither v11.3.0 nor
   master; it comes with BM-2, a lane of its own (RU-245). The toggle keeps today's fill and
   gives it the plate's motion on its own `::before`; BM-2's lane puts the toggle on `.plate`
   and deletes these rules, and `data-glyph-mark` is already there for the plate to read.
4. **Without view transitions only `<html>` and `<body>` take the colour transition**, as
   BM-1.md says. A first form gave every element one; in WebKit each descendant then restarted
   its own from the colour it inherited, and the words held the old ink for 300 ms and jumped
   (`readings/dbg/`). With `disableTransitions` set, this form does not still the page's own
   transitions: O-353's ruling is that the setting "no longer makes the flip a cut".
5. **Under forced colours the glyph takes the button's ink.** An `svg` that sets its own colour
   keeps it under forced colours (`preserve-parent-color`): the indigo read 2.5:1 on a light
   system canvas in Chromium. `color: inherit` there gives it the button's system colour.
6. **A write before the first frame lands at once.** value.js's and keyframes' embeds seed
   `isDark` from their hash in setup; a turn there would paint the stored theme for a frame and
   then cross.
7. **The sheet-flip test reads from the frame the theme lands,** which is now a frame after the
   write. Its invariant is unchanged and it holds on the base and the cure.
8. **A press in the capture's frame is given by script.** BM-1.md says the page stays live; in
   Chromium it is not for the frame or so of the capture, and glass gives such a press on whole,
   with the limits above. Owner question 6.

**BM-1.md needs these lines amended by its owner** (this lane writes only its own folder): "What
crosses" and "The live glyph" (the old picture alone, over the live page; no names; the glyph
fades its old face over the moving one), "A flip that comes back" (the pointer stays because the
new page is not captured, not by `pointer-events`; a press in the capture's frame is given on),
"Engines" (the colour form also where `:active-view-transition` is missing), "Sites' own names"
(no site has to scope anything), and in the sites' table the asks to keyframes, fourier and
daraksha to scope their rules.

## Bytes

Gzip -9 of the library build, v11.3.0 against the cure (`tools/bytes.sh`,
`readings/bytes/{base,cure}.tsv`; round 2's cure in `cure-r2.tsv`):

| File | v11.3.0 | round 2 | round 3 | Change on v11.3.0 |
|---|---|---|---|---|
| `dark-mode-toggle.js` | 1,011 B | 1,039 B | 1,038 B | +27 B: the mask and the rays, less `useLiquidPress` |
| `components/dark-mode-toggle/dark-mode-toggle.css` | 801 B | 974 B | 982 B | +181 B: the plate, the glyph and its clock; round 3's 8 B state that the glyph's shapes land at once under Reduce Motion |
| `dark.js` (both chunks) | 1,700 B | 2,723 B | 3,183 B | +1,483 B: the turn; round 3's 460 B are the whole press given on, and its focus, ring and caret |
| `styles/view-transition.css` | 1,038 B | 1,202 B | 1,202 B | +164 B: the theme's rules |
| `styles/accessibility.css` | 334 B | 346 B | 346 B | +12 B |

The toggle comes to +208 B, against BM-1.md's +226 B; BM-1.md left the turn's code to be priced
here.

## Stacking

- **`bl/dock/wi8`** (`804f6829c`, read with `git archive`; `tools/stack-r3.sh wi8` lays the cure
  on it in the lane's own tree and puts the tree back). It does not contain v11.3.0 yet (it
  forks at 11.2.2, `3dcbcec54`). On it the witness and `dock-host` pass, 120 of 120 in Chromium
  (`readings/r3-wi8/cure/run-chromium-023149.log`) and 115 of 116 in WebKit, the red one the press with no click, which now runs in Chromium
  alone (`run-webkit-030254.log`); the colour form's
  four cells ran five more times in Chromium there, green each time (`readings/r3-wi8-colour/`).
  The redesign changes two of this lane's files.
  `dark-mode-toggle.css`: it drops the 0.8 rest opacity and sets the hover fill to
  `--dock-control-hover-bg`, on lines row 1 rewrites. Take row 1's file, and set its plate's
  `background` to `var(--dock-control-hover-bg)`, the fill the redesign chose so the toggle's
  hover matches its neighbour seats. `utilities/a11y-overrides.css` takes both (row 2 changes the
  `.no-transition` comment; the redesign the forced-colours edge, further down).
  `sheet-flip.browser.test.ts` is not on that branch, so row 2's change to it waits for the
  merge onto 11.3.0. No file of the dock is in this lane. The dock's flip rule
  (`:root[data-glass-scheme-flip]`, `dock/styles/index.css`) still sees the mark, which is set
  with the class.
- **11.4.0, which tags before the redesign** (ORCH-LINES-11 item 4: the redesign then merges
  it). Of the lanes placed in it, only BM-3's touches this lane's files
  (`docs/tranches/BM/build/bm-3/cure.patch`, P6's reduced-motion rule). Laid on it in the lane's
  tree (`tools/stack-r3.sh bm3`), row 2 and row 3 apply clean; `dark-mode-toggle.css` meets
  BM-3's deletion of the old glyph's reduced-motion block. Take row 1's file: the block BM-3
  deletes is the old sun's and circle's, which row 1 has already replaced. BM-3 also stops
  zeroing every clock under Reduce Motion and sets `--duration-fast` to 0.15 s there, so row 1
  now states that the rays and the night take no transition under Reduce Motion (a cell reads
  them land in one step). On BM-3's cure the witness and `dock-host` pass, 120 of 120 in
  Chromium (`readings/r3-bm3/cure/run-chromium-023640.log`) was not run in WebKit, whose lock another session's runs held for most of an hour. One change
  shows there: under Reduce Motion the glyph's colour now fades (it lands at 133 ms, where on
  v11.3.0 with the cure it lands at once), while its shapes still land in one step. That is
  BM-3's rule at work, which keeps fades of colour and opacity under Reduce Motion on 150 ms
  clocks and stops what travels. The carousel's 11.4.0 rows (`rows-1140`) and BM-5's, BM-6's
  and BM-13's patches touch none of this lane's files.
- **The owner-95 ruling** (VEHICLES.md, 00:48 2026-12-16). Its R-2 moves every control's corner
  onto `--radius-control` in 11.4.0. The toggle's plate takes `border-radius: inherit` from the
  button, so it takes R-2's corner with no change here; its hover clocks (R-9: 120 ms and
  100 ms) are the plate's 120 ms fade already. Owner question 4.
- **BM-2** (its own lane): puts the toggle on `.plate` and reads `data-glyph-mark` in
  `plate.css`'s on-list, in `icon-button.css`'s active block and in the rest light's selector,
  then deletes row 1's `::before` plate rules.
- **BM-3** (BM's parts minor): the theme's fade stays stated under `data-glass-theme-turn`. Its
  0.20 s present lets the shapes move onto present's pair.

## The owner's questions, with defaults

1. **Old engines under Reduce Motion.** Where the engine has no view transitions, or cannot say
   one is running, with Reduce Motion on, the page's ground and text fade over 150 ms but the
   glyph's shape changes at once, since there is no crossfade to carry it. *Default:* accept; an
   opacity crossfade of the rays and the night would cost about 120 B for those engines alone.
2. **The plate's strength** stays today's 10 % until BM-2 sets the ladder. *Default:* as built.
3. **A site's own view transition and a turn, in either order.** A turn during a site's
   transition lands inside it rather than starting a second one, which would skip the site's to
   its end; if the site's transition has already taken its pictures, the page cuts to the new
   theme under them, as on v11.3.0. The other order: the page is live during a turn, so a link
   pressed in its 200 ms starts the site's transition, which ends glass's; the rest of the fade
   cuts and the theme asked for lands, and the route's own transition runs. *Default:* as built
   both ways; the other choice is to wait for the running transition to end and then start the
   next, which would hold a press back for as long as that runs.
4. **The hover and the corner under the owner-95 ruling.** The plate fades in over 120 ms and
   grows from four fifths over 200 ms; its corner is the button's (a circle on v11.3.0, R-2's
   rounded square in 11.4.0, through `inherit`). *Default:* as built, taking R-2's corner.
5. **The glyph is crossed with its old face** (departure 1). For the first half of the fade the
   old sun fades over the new glyph as it moves: frames 4 and 8 of
   `readings/r2-film/cure/film/strip_tap_light_no-preference_1440_dt=false/` (67 and 133 ms).
   *Default:* as built, since the other way, a name for the glyph, gives the glyph to the
   engine's picture for the turn and loses it in Playwright's WebKit. The second choice, not
   built: leave the toggle's own glyph out of the old picture (hidden as the picture is taken,
   shown again in the update), so it moves under the fading ground with no old face over it.
6. **A press in the capture's frame, given by script** (departure 8). *Default:* as built: the
   whole press given on, untrusted and a frame or so late, a native `<select>`'s list and a
   range's drag not opened by it. The other choices: give the click alone, as round 2 did, so a
   control that acts on its down or a field loses the press; or give nothing. v11.3.0 took no
   picture, so it lost no press.

## Not run

- Safari (safaridriver is barred): what it does with a transition that captures only its old
  page, and whether it gives a press to `<html>` while it does, was not read there.
- The witness in Firefox. Round 2's probe ran in Playwright's Firefox 151: it takes the types and
  `:active-view-transition`, the old page alone is a picture and every press lands; its
  screenshots show no transition's pictures in either form, so the crossfade itself was not read.
- A finger in the capture's frame. A tap sent 20 ms after the toggle's, on the page whose click
  task is busy, reached its control at rest on both sides
  (`readings/probe/press-whole-{cure,base}-key-touch-chromium.json`): Chromium handled it after
  the picture was taken. So whether a finger's press in that frame meets `<html>`, and what the
  hand-on then gives, was not read. No real touch device was used.
- A given press on a control that drags. Its down is given; the moves after it are the
  engine's own. glass's Slider takes an untrusted press as a mouse's (`Slider.vue:252`), so a
  finger given there grabs at once rather than waiting to tell a slide from a swipe. Not read.
- G-4: no site was built on a candidate; this lane makes no candidate. **atlas's `/sci` is owed a
  reading there:** it took a page-wide view transition off its theme change because the capture
  of the new page waited about 1.5 s on its charts (`src/platform/composables/useThemeKey.ts:28-50`).
  This turn has no such capture, but the charts' redraw still falls in the crossfade's first
  frames and was not timed.
- P10-toggle's page B and glass's demo dock: the witness drives its own page with glass's
  sheet; the demo was not built.
- Names inside a shadow root: the turn looks in the document alone. No site was found with one.
- G-2 and G-5 across every part glass mounts (BM-3's sweep); this lane reads them on the
  toggle and the turn only.
- BM-3's stack in WebKit (its lock was held by other sessions' runs; Chromium ran it, above).
- The whole browser suite and the whole unit suite on round 3's cure (round 2 ran both: 360 of
  360 in Chromium, 359 of 360 in WebKit, the red one a 5 s timeout under load).

## The orchestrator's ruling at the close (2026-12-16 04:00)

The run (`wf_683280a0-9e9`) ended after three rounds, each holding after fixes. On the cure: 126 of 126 in Chromium, 101 of 101 in Playwright WebKit and 377 of 377 for the whole Chromium browser suite. Round 3's one blocking item is built at the landing, which is the dock-redesign minor:

- **A held press goes to the element it went down on.**
  - **Today:** `useGlobalDark`'s hand-on gives each part of a press caught in Chromium's capture frame to whatever lies under that part's own point. A press dragged off one control clicks another, and a link under the release is followed. A control in a shadow root gets nothing, and a right press loses the page's context menu.
  - **Cure:** the critic's trial (`critic/r3/`). The down's composed target is resolved once and every later part goes there, and a press whose button is not the primary one is handed on with its contextmenu.
  - **Witness:** the probe's cases (a), (b), (c) and (e), red on this cure and green on the fix, with real mouse input in Chromium.
  - **The iframe case:** a control inside an iframe cannot be reached from the parent page, so it is stated in the CHANGELOG and README beside the native `<select>`, range drag and text selection.
- **Owner question 6** carries the probe's cases beside the native select and range.
- **The critic's note on Safari** goes to the owner as a phone check before the tag, with its default. If shipping Safari sends presses to `<html>` while the old picture fades, which Playwright's WebKit does not, presses in those 200 ms are lost there. The owner's other questions stand with their defaults.

**On disk:** the critic left `trees/c2/` (30 MB, the cure on v11.3.0) and `critic/r3/` (about 800 KB). `trees/c2/` is regenerable from `cure.patch` and is removed at the landing under the disk rules, with a log line.
