# The carousel rows for 11.4.0: landing (build, round 3)

Seat: claude-opus-5-5, asserted from its own system identity. Round 3 begun 17:57 and
written from 18:42 on 2026-12-15 (times from `date`). The base is v11.3.0 (f4f316d1d,
2026-12-09) as a `git archive` without `docs/`, in the lane's one tree, `trees/t`, its own
git root, with `node_modules` a link to the main checkout's. Round 1's and round 2's
records and both critiques were read first and kept where they hold. The main checkout was
read with `git -C`, `git log`, `git show` and `git archive` only, and nothing is staged or
committed in it. This is the run's third and last build round (`bl-1140-rows.js` runs up to
three); its brief carried round 2's two blocking items.

## What round 3 changed, item by item

**B1 (a second finger hides the lift).** The root: `onTouch` read `event.touches[0]` as the
strip's finger and an empty `touches` as the lift, and `touches` lists every finger on the
screen, wherever it came down. The cure is in F-17's row (`onTouch` in `useDeckSnap.ts`):
at its `touchstart` the arm takes the finger that came down on the strip from
`changedTouches[0]`, follows it by its `identifier`, reads a move from that finger alone,
and reads its lift as the first event, heard on the strip or on the touched node (round 2),
in which that identifier has left `touches`. A `touchstart` that finds the followed finger
already gone is read as that finger's lift first and then starts the new one, so no lost
lift can hold the strip past the next touch on it. There is no fallback to `touches[0]`:
every browser's touch event carries `changedTouches`. The critic's trial fell back to it
because the lane's unit helper sent no changed fingers; the helper is fixed instead, and so
are the two WebKit cells that send touch events in the page (`lift`, `swap`), which now
send identifiers and changed fingers as a browser does.

- Unit (`tests/components/deck/snap-travel.test.ts`, F-17's row): the critic's three probes
  as tests (a thumb resting outside the strip, a thumb put down outside during the drag,
  two fingers on two nodes the page swaps out). All three fail on round 2's cure and on
  round 2's `rows/F-17.patch` alone, and pass on round 3's: the deck and carousel tests
  pass 53 of 53 on the cure and 42 of 42 on `f17`. The critic read them passing on v11.3.0.
- Paint, Chromium, a real two-point CDP touch, light and dark, 1440 and 390, motion
  allowed and reduced, then a wheel of one pitch (`tools/witness3.mjs`):
  - `thumb` and `thumb2` (the critic's cells, copied unchanged): RED 16 of 16, round 2's
    cure (R2) 0 of 16, GREEN 16 of 16.
  - `swap2` (new): two fingers on the two halves of the slide on show, each half its own
    node keyed on the slot's `moving` (`swap=2`), the first finger lifting first. RED 8 of
    8 (nothing swaps there), R2 0 of 8, GREEN 8 of 8, with 32 nodes removed per drag at
    1440 and 64 at 390. Each half's own log shows both lifts reaching nodes out of the
    document, the first with one finger still listed.
  - A finger on a neighbour slide touches no slide node: the Carousel makes off-snap
    members `inert` (`CarouselItem.vue:56`), so the touch goes to the strip. The first cut
    of `swap2` put the second finger there, and R2 passed it 8 of 8 because the second
    lift reached the strip; the cell was moved onto the slide on show.
- WebKit, the touch events in the page with identifiers and changed fingers, the same
  cells: RED 24 of 24, R2 0 of 24, GREEN 24 of 24 (`readings/*-2f.webkit.json`). In `swap2`
  both halves were out of the document at their lifts on R2 and GREEN; on R2 the strip
  rested on member 1 with member 0 active, and a wheel to member 3 left member 0 active.

**B2 (the invitation's served line).** The invitation has no remote. The page served at
wedding.babb.dev (one GET of the page and its app script at 18:03) loads
`assets/app-B_FA8BBu.js`, the build in the repository's `refine` worktree (b170528, 12-11);
its routes are Home and the menu, with the RSVP card. `extras-1214` (569f91e, 12-14) is the
newest line and adds the Extras page, which is not served. Both pin glass 11.2.2. SITES now
reads both:

- The touch scale reaches every guest's controls on a phone, as the critic found: the
  guests' pages set no `--ui-coarse-scale` and their stylesheet carries glass's coarse
  block. Measured or read from glass's tokens: icons 24 px to 20, a Button's side padding 26
  px to 21 (its height 44 px in both), a ToggleGroup item 60 px tall to 50 (measured on
  glass's own page, `readings/{red,green}-sizes.*.json`), the RSVP form's large text fields
  66 px to 55 and their side padding 18 px to 15. The dock keeps its sizes.
- The ✕ does not reach the guests: their pages open no Dialog or Sheet.
- The Card rows do not reach the guests' Cards either, which corrects the critic's reading.
  Their stylesheet (`src/styles.css` on both lines) imports glass's tokens, radius,
  bridges, dark, glass, base, button and dock sheets and not the Card's; the served CSS has
  no `--card-pad` rule; each plate draws its own corner (`.deck-leaf` at `--r`,
  `.pictures-plate` at 1.25rem). The admin imports all of glass's styles: its Cards sit on
  its two pages and none in a Dialog, so the relay inside them reads 16 px before and after.
- The admin's two Dialogs take the ✕ at 20 px on a phone.

The row and the letter are rewritten for the guests' pages, with the ask to look at Home's
buttons and the RSVP choices (and the Extras viewer's buttons on the newest line).

**M1 (a flick turned back at the lift).** Kept as built, and put to the owner as question 1
with the choice. Chromium's `reverse` cell, filmed again (`readings/*-2f.chromium.json`):
GREEN shows member 1 from 3.7 to 5.5 ms after the lift to 29.4 to 42.3 ms, in 7 of 8 cells
(a blink of 25 to 38 ms); RED shows member 1 from 98 to 198 ms before the lift to 26 to 51
ms after it, in 8 of 8. Of the critic's two ways out: reading the engine's target needs
`scrollsnapchanging`, which only Chromium has, and its fling's target comes after
`touchend`, so it shortens the blink in one engine without removing it; committing at the
lift only on a still strip leaves a moving lift to the observer, whose thresholds a
full-width slide has already crossed under the finger (0.55, 0.75), so the next commit
comes at 1, as the slide lands, which is the late reading the carousel study's first cut was
dropped for (`carousel/ROOT.md` §1.2). That second reading is from the code and the study,
not filmed. The CHANGELOG line now names the blink.

**M2.** The Card line and the atlas letter give the Dialog's and the Sheet's corner as
24 px (both publish `--radius-ctx: var(--radius-3xl)`); 20 px is their inset.

**M3.** The restore line now says `:root` in the atlas letter, the invitation's letter and
the CHANGELOG, and why: `--ui-scale` is declared on `:root` alone, so a panel's own
`--ui-coarse-scale` changes nothing.

**M4.** Stacking names the dock run's touch Select cells for it to reread. Their harness
(`m8/trig8.mjs`) is not under BL's records, so I could not count their options either.

**Nit.** G7's comment says the count is reka-ui's internal `optionsSet` and that a release
that renames it throws as the list opens.

## What round 2 changed, item by item (round 2's critic held these)

**B1 (a lift the strip never hears).** The root: `start`, the finger's mark, was cleared
only by a `touchend` or `touchcancel` that bubbled to the strip. A touch event goes to the
node the finger came down on, and once the page takes that node out of the strip the lift
never reaches it. The cure is in F-17's row (`useDeckSnap.ts`): at `touchstart` the arm
also listens for `touchend` and `touchcancel` on the touched node itself, which still
receives its own touch events after it has left the document, and drops that listener at
the lift and at unmount. A lift heard twice (on the node and on the strip) is harmless: the
second finds `start` already clear. The listener is a function of its own, so a touch on
the strip itself never adds or removes the strip's own listener. By the same reading of the
code (not filmed), a press waiting under such a lift, which v11.3.0 left held, now goes.

- Unit (`tests/components/deck/snap-travel.test.ts`, F-17's row): the critic's probe,
  adapted, as two tests: the drag's own landing commits at the lift on the detached node,
  and a later wheel commits after a lift the strip never heard. Both fail without the cure
  and pass with it.
- Paint (`swap` cell, `tools/witness.mjs`; the hero with each slide's content keyed on the
  slot's `moving`): Chromium with a real CDP touch, light and dark, 1440 and 390, motion
  allowed and reduced. Round 1's cure: 0 of 8 (rests on member 1 with member 0 active; a
  wheel to member 2 leaves member 0 active), 32 nodes removed per drag. Round 2's cure: 8
  of 8, the same 32 nodes removed. v11.3.0: 8 of 8 (its slot passes no `moving`, so nothing
  is swapped; the cell is a regression guard there). WebKit gets the touch events in the
  page on the swapped node, the lift sent to it after it has left.

**B2 (SITES' atlas row).** Reread. atlas's live line, `u/lv-atlas` d581ebb, pins glass
10.1.0, imports `@mkbabb/glass-ui/carousel` only in `DashboardPreview.browser.spec.ts`, and
mounts no Carousel; `DashboardPreview.vue` reads `useSlideContext()` and `useStageDeck.ts`
the deck core, neither of which these rows change. The home deck round 1 wrote about is
sci-report's `dashboards/home/hero/HeroStage.vue`, on sci-report's live line `u/lv-sci`
(35ec72b3, glass 11.2.0-rc.3) and its newest line `u/o82-int5-sci` (6ad67165, glass 11.3.0),
not on its `origin/master` (09-23, glass 7.0.0). SITES now has an atlas row and letter for
what reaches atlas (the ✕ on its six sheet and dialog files, the touch scale, its nine
Select files, three of them in the dock, its Cards) and a sci-report row and letter for the
home deck, which on the newest line already reads its own `moving` from the strip's
`scroll` and `scrollend`.

**B3 (rows routed to runs that do not exist).** Every row of TOTALITY row 28 now has an
owner that exists: this run (`f-rows-1140`), built in round 2 where it is built, or an
11.4.0 run in section 4.2 (`bm5-slider`, `bm6-presentations`), or the dock redesign
(T-1 on `bl/dock/wi8`) for the dock's own seat. The table is under "Not built here".
**G9 lands with LF-35**: `--ui-coarse-scale` defaults to 1.25 (the owner's yes of
2026-11-19), so a phone sees the ✕ change once (16 px to 20 px at glass's own scale). **Study G7
is built** (the owner's yes of the same evening): a Select of seven options or fewer opens
at its trigger on a phone.

**M1 (a curve that does not parse).** Each leg's animation is now made before the state it
guards: `dipTo()` creates the out leg before it raises the hold, and `reveal()` drops the
hold and cancels the out leg before it creates the in leg; at the out leg's end the seat is
made before the in leg. A bad `--ease-in` throws with the hold untaken and the strip live;
a bad `--ease-apple` throws with the strip seated, on show and live. Failing loud stays the
rule; the Carousel no longer dies or stays hidden with it. Two tests (the critic's second
probe and an in-leg one), each red before the change.

**M2 (two reduced dips in one release).** Stated under Stacking, with an owner question.

**M3 to M7 (lines).** The CHANGELOG now says: what a box inside a page-level Card reads
(205); 20 px and 12 px by width for a room Card, 12 px and 8 px at `sm` (LF-27); that a
finger held still 150 ms counts as rest for `moving`, and when `moving` rises under Reduce
Motion (F-16); and that `<DeckStage register="snap">` and `useDeckSnap()` change too (F-13,
F-16, F-17). No site mounts either; SITES says so.

**Nits.** The no-trailing-zero row is now **F-89**: the train's F-38 is atlas's range
Slider (`RELEASE-TRAIN-ATLAS-1204.md:56`), and PLAN.md's family ids run to F-85, so F-89
is free in both and in every BL and BM record. EasingPicker's `aria-valuetext` prints three
places ("x 0.250, y 1.000"): it is spoken, not seen, and `easing.contract.test.ts:168-173`
pins it, so the read names it and leaves it. G3's hold is cited as glass's own
(`audit/triage-1119/PLACED.md:24`, "HELD: not built until atlas confirms after the owner's
first preview"), not atlas's docket id.

## The rows

Each patch applies alone on v11.3.0 (`git apply --check` on an archive of the tag's `src`
and `tests` outside any repository). `cure.patch` is all of them together and applies on
v11.3.0 the same way (rechecked in round 3 on a fresh archive). Bytes are minified and
gzip -9, each changed module alone (`readings/bytes-r3.txt`, `tools/bytes.mjs`), against
v11.3.0's. Round 3 changed `rows/F-17.patch`, `rows/G7.patch` (a comment) and `cure.patch`;
the other eight row patches are round 2's, byte for byte.

| row | what a site sees | patch (sha256, first 16) | files | bytes |
| --- | --- | --- | --- | --- |
| F-17 (O-421, law 3) | under a finger the Carousel commits nothing; the lift of the finger that came down on the strip commits the slide under it, whatever other fingers are down and wherever its lift is heard; a flick's coast, a trackpad and a wheel commit as the strip passes the middle of a slide | `rows/F-17.patch` (9e02659d47235f10) | `useDeckSnap.ts`, the unit test | `useDeckSnap` 1664 → 1783 B |
| F-16 (`near-snap.patch`, 48f0b439) | `moving` on `CarouselContext`, each slide's slot and `useDeckSnap()` | `rows/F-16.patch` (7814e51a214cfe54) | `useDeckSnap.ts`, carousel `types.ts`, `useCarousel.ts`, `CarouselItem.vue`, the unit test | 1664 → 1691 B |
| F-13 | under Reduce Motion a press dips: 100 ms out on `--ease-in`, the seat while hidden, 100 ms in on `--ease-apple` | `rows/F-13.patch` (a6babb70631000a0) | `useDeckSnap.ts`, carousel `styles.css` (a comment), the unit test | 1664 → 1948 B |
| 205 (O-347's Card half) | every Card publishes its corner and pad on the radius relay; the README's ruled Card | `rows/205.patch` (eedb4124d20b8dfa) | card `styles.css`, `README.md`, `card-corner.test.ts` | card CSS 1068 → 1069 B |
| LF-27 | a room Card pads one step under its corner | `rows/LF-27.patch` (b2e7378300bc223d) | card `styles.css`, `README.md`, `card-corner.test.ts` | card CSS 1068 → 1081 B |
| LF-20 | `activation="manual"` on a single ToggleGroup | `rows/LF-20.patch` (466b8df9b26776ca) | `ToggleGroup.vue`, its test | one prop |
| LF-35 | the Dialog's and the Sheet's ✕ read `--ui-glyph` | `rows/LF-35.patch` (636ff861ee1eacdd) | `DialogContent.vue`, `SheetContent.vue`, dialog `styles.css` (a comment) | a class |
| G9 (study G9, the owner's yes) | the touch scale defaults to 1.25 | `rows/G9.patch` (1f2388f9c85e413f) | `tokens/sizing.css`, `tokens/light-dark.css`, `typography/scale.css` (a comment), `typography.test.ts` (a comment) | tokens 2052 → 2053 B |
| G7 (study G7, the owner's yes) | below 30rem a Select of seven options or fewer opens at its trigger | `rows/G7.patch` (bfba3435c17b9637) | `SelectContent.vue`, `sheet-plate.test.ts`, `sheet-name.test.ts` | SelectContent 2702 → 2757 B |
| F-89 (new train row: no face prints a trailing ".0") | nothing: the read finds no default that prints one; a test pins it | `rows/F-89.patch` (5d261fb702925b71) | `tests/components/no-trailing-zero.test.ts` | 0 |
| all | | `cure.patch` (3e11b78163a6d9ac), 22 files, +690 −80 | | `useDeckSnap` 1664 → 2094 B; card CSS 1068 → 1080 B; SelectContent 2702 → 2757 B; tokens 2052 → 2053 B |

CHANGELOG lines: `CHANGELOG-11.4.0.md`. F-89 has none, since nothing a site sees changes.
The SelectContent figure leaves out the props type it shares with the menus (the same at
every ref); the token figure is the two sheets G9 edits.

### What each row does

- **F-17.** The IntersectionObserver's crossing and `scrollsnapchange` commit nothing
  while a finger is down; the lift commits `restingOn()`, the member the finger lifts
  over, at once. A flick's coast and a wheel still commit at the observer's crossing. A
  waiting press dropped by the finger's move along the strip still commits where the strip
  is, since that is the press being cancelled and not the drag. `scrollsnapchanging` was
  weighed and left out: one engine has it, and Chromium's wheel targets are directional, so
  it would commit a trackpad stroke at its first step. The arm follows the finger that came
  down on the strip by its identifier (round 3's B1), and hears its lift on the touched node
  as well as on the strip (round 2's B1). A flick turned back at the lift shows the member
  under the finger for 25 to 38 ms before the coast's crossing commits the one it carries
  back to (question 1).
- **F-16.** `near-snap.patch` (48f0b439) on v11.3.0, with the lift line the 11.1.2 close
  added after it read as `moving.value` (round 1). `moving` rises at a press or the first
  scroll event and falls at `scrollend` or 150 ms with no scroll.
- **F-13.** Rebuilt on the landed cure's `settle()` (ROOT §13). A reduced press at rest
  dips; a press made while the strip settles waits as 11.1.2 waits, then dips once the
  strip rests, so the strip is never hidden while it moves. During the out leg a press
  moves the seat, a press back to the member on show turns the strip round from the opacity
  on screen, and a finger down or a wheel that starts anew drops the press, fades the strip
  back in and commits where it is. A press during the in leg fades out from the opacity on
  screen. The curves are read from the strip's computed tokens with no fallback, and each
  leg is made before the state it changes (M1).
- **205.** `.card` sets `--radius-ctx: var(--radius-card)` and `--radius-inset:
  var(--card-pad)`, and draws `border-radius: var(--radius-ctx)`; the room rule keeps its
  corner only. Glass has no ruled Card variant and daraksha's ruled plates are its own
  frames, so the row is the relay plus a README recipe (an inner rule on `::after`).
- **LF-27.** 11.3.0's `corner="room"` gave the room's corner and kept the Card's pad; the
  room Card now pads `--space-family` (20 px wide, 12 px narrow), `sm` one step less.
- **LF-20.** One prop; a `multiple` group stays manual whatever it says.
- **LF-35.** `w-4 h-4` becomes `size-(--ui-glyph)` on both glyphs.
- **G9.** `--ui-coarse-scale: 1.25` in `sizing.css`, and the coarse block's fallback reads
  1.25 too, so the default and the fallback agree. The comments that quoted 1.5 say "the
  coarse scale". The dock declines the lift (`dock/styles/density.css`, its coarse
  register re-declares `--dock-scale` to the dock's own identity), so its seats keep their
  44 px; the dock's own comments that cite 1.5 are the redesign's to update.
- **G7.** `SelectContent` counts the root's options (`optionsSet`, filled while the list is
  closed) as the list opens and holds the count, as the width is held, so a list closes in
  the form it opened in. Below 30rem a count of seven or fewer opens anchored; a count of
  none (a list open from its first render) keeps the sheet. The two sheet tests that used
  two options now use eight; a new test has seven options open anchored at sheet width.
  The count is reka-ui's internal `optionsSet`, and the comment says so.
- **F-89.** NumberField prints through reka-ui's `Intl` formatter with no fraction
  options, and Metric prints `String(value)` or `Intl`'s compact form with
  `maximumFractionDigits: 1`; none prints "167.0", "12.0K" or "+2.0". The Slider prints no
  number (its readout is the page's `valueText`), glass has no chart component, and
  EasingPicker's three places are spoken only (Nits). Atlas's "$167.0" came from its own
  format seam, which atlas fixes. The patch is a pinning test.

## The witnesses

`tools/witness.mjs` and round 3's `tools/witness3.mjs` serve a built tree from their own
process, open one browser, and a context per cell, each closed in `finally`. Every run went
through `guarded`, in its browser pool, WebKit under `--exclusive webkit`. Chromium is
Playwright's headless shell; WebKit is Playwright's WebKit, which is not Safari and cannot
send a moving touch. In round 3, RED is v11.3.0 (`master`), R2 round 2's cure (`cure-r2`)
and GREEN round 3's cure (`cure`), each built from the one tree with the harness pages
(`trees/dist-red`, `trees/dist-r2`, `trees/dist-green`; first by 18:06, then again at 18:33
once the harness had `swap=2`, which changes no glass file). `tools/film3.sh` films every cell of
`witness.mjs` on RED and GREEN and the second-finger cells on RED, R2 and GREEN;
`tools/film3b.sh` films `swap2` and the size reading. Light and dark, 1440 and 390; under
Reduce Motion where a row moves. Round 2's films (`*-r2.*.json`, `tools/film2.sh`,
`readings/SUMMARY-r2.md`) stand for what round 3 did not change.

| row | cell | Chromium RED → GREEN | WebKit RED → GREEN |
| --- | --- | --- | --- |
| F-13 | `dip`: Next or a dot under reduced motion on the hero, the 16rem strip and glass's stage | 0 of 12 → 12 of 12 | 0 of 12 → 12 of 12 |
| F-16 | `moving`: a press, motion allowed and reduced | 0 of 8 → 8 of 8 | 0 of 8 → 8 of 8 |
| F-17 | `lift`: a 0.75 carry held 400 ms, and a 0.4 carry (the control), both modes | 8 of 16 (the controls) → 16 of 16 | 8 of 16 → 16 of 16 |
| F-17, round 2's B1 | `swap`: the slide content keyed on `moving`, a 0.75 carry held 300 ms and lifted, then a wheel | 8 of 8 (nothing swapped) → 8 of 8; round 1's cure 0 of 8 | 8 of 8 (nothing swapped) → 8 of 8; round 1's cure 0 of 8 |
| F-17, round 3's B1 | `thumb`, `thumb2` (the critic's): a second finger resting off the strip, down before the drag or during it; then a wheel | 16 of 16 → 16 of 16; R2 0 of 16 | 16 of 16 → 16 of 16; R2 0 of 16 |
| F-17, round 3's B1 | `swap2`: two fingers on two halves of the slide on show, each keyed on `moving`; then a wheel | 8 of 8 (nothing swapped) → 8 of 8; R2 0 of 8 | 8 of 8 (nothing swapped) → 8 of 8; R2 0 of 8 |
| 205, LF-27 | `card`: rule, row and pad radii on the page and inside a Dialog's relay | 0 of 4 → 4 of 4 | 0 of 4 → 4 of 4 |
| LF-20 | `toggle`: ArrowRight then Enter | 0 of 4 → 4 of 4 | 0 of 4 → 4 of 4 |
| LF-35 | `glyph`: the ✕'s width against `--ui-glyph`, Dialog and Sheet, as shipped and at a host's 20 px | 4 of 16 → 16 of 16 | 4 of 16 → 16 of 16 |
| G9 | `coarse`: `--ui-scale` and the ✕ under a touch pointer and a mouse | 2 of 4 (the mouse cells) → 4 of 4 | 2 of 4 → 4 of 4 |
| G7 | `select`: a five-option and a twelve-option Select opened by a tap (a click at 1440) | 2 of 4 (the 1440 cells) → 4 of 4 | 2 of 4 → 4 of 4 |
| F-89 | `format`: the text of four NumberFields and four Metrics | 4 of 4 → 4 of 4 (met on the base) | 4 of 4 → 4 of 4 |
| all of `witness.mjs`, round 3's builds | | RED 28 of 80, GREEN 80 of 80 (`readings/{red,green}-r3.chromium.json`) | RED 28 of 80, GREEN 80 of 80 (`readings/{red,green}-r3.webkit.json`) |

What the round 3 films add:

- **The second finger.** In R2's `thumb` cells the strip's lift reached the strip with one
  finger still listed, the arm read no lift, and a wheel of one pitch left member 0 active
  in every cell; GREEN commits at the lift and after the wheel in every cell.
- **`reverse`** (Chromium; question 1): the readings are under M1 above. RED 0 of 8, R2 2 of
  8, GREEN 1 of 8 hold, the judge counting any member shown after the lift that the strip
  does not rest on; no row claims it.
- **Sizes for the sites** (`sizes`, `readings/{red,green}-sizes.*.json`): under a touch
  pointer, at both widths and in both engines, a one-of-three ToggleGroup's item is 60 px
  tall on RED and 50 px on GREEN, its width (86.77 px at 390), side padding (12 px) and
  words unchanged.

What the round 2 films added to round 1's (round 1's readings stand for the rows round 2
did not change; F-13's figures there hold, since the reorder changes no frame):

- **The swap.** Round 1's cure rests on member 1 with member 0 active in every cell, and a
  wheel to member 2 leaves member 0 active. Round 2's cure rests on member 1 with member 1
  active, and the wheel lands on member 2 with member 2 active, at both widths, both
  schemes and both motion settings, with 32 nodes removed in each drag in Chromium. WebKit
  (touch events in the page) reads the same: round 1's cure 0 of 8, round 2's 8 of 8, the
  touched node out of the document at the lift in every cell.
- **G9.** Under a touch pointer at 390, RED reads `--ui-scale` 1.5 and GREEN 1.25; the ✕
  is 16 px on RED (LF-35 is not in v11.3.0) and 20 px on GREEN; a Button is 44 px tall in
  both (the shared touch floor, `[data-control-target]`, sets its height on a touch
  screen) and its side padding 26 px on RED and 21 px on GREEN
  (`readings/pad-{red,green}.chromium.json`). At 1440 under a mouse both read 1, 16 px,
  40 px and 16 px, in both engines. The first Chromium film also judged a 50 px Button; that judge was wrong
  about the floor and is replaced by the scale and the glyph (`tools/judge.mjs`).
- **WebKit's page errors.** The `select` cell at 1440 logs "ResizeObserver loop completed
  with undelivered notifications" once per scheme, on RED and GREEN alike; no other cell
  logs one.
- **G7.** At 390, RED opens both lists as sheets (the short one 460 px below its trigger,
  at full width); GREEN opens the five-option list 4 px under its trigger, 318 px wide, and
  the twelve-option list as a sheet. At 1440 both open 4 px under their triggers on both.

## Checks

- `vue-tsc --noEmit -p tsconfig.src.json` on round 3's cure: clean
  (`readings/vue-tsc-cure-r3.txt`, the guard's warning line only).
- Unit tests on round 3's cure (`readings/vitest-scoped-cure-r3.txt`), the same folders as
  round 2 (button, card, carousel, deck, dialog, sheet, select, the a11y folder, easing,
  Metric, NumberField, the pin, `tests/styles` and ToggleGroup): 989 passed, 3 failed, 2
  expected fails. The 989 are round 2's 986 and the three second-finger tests. The three
  failures are round 2's, for the archive, not the cure: two read `docs/` files the archive
  leaves out (the dissolve test and the easing consumer addendum), one needs a built `dist/`.
- Each row alone: the deck and carousel tests pass on `f17` (42), the three new tests red
  on round 2's `f17` and on round 2's cure. Round 2's counts stand for `f13` (39) and `g7`
  (32); round 3 changed only a comment in `g7`.
- The round 2 critic ran the whole suite on round 2's cure: no failure beyond v11.3.0's
  own 38, all for `docs/` or a built `dist/` (`critique-r2/vitest-*.txt`). Round 3's change
  is in `useDeckSnap.ts` and its test, which the scoped run covers.
- Not run: the whole suite on round 3's cure, `public-surface` (needs a library build),
  Safari, a phone, Firefox.

## Stacking

- **Within the lane.** F-13, F-16 and F-17 change `useDeckSnap.ts` and its unit test in
  hunks that overlap, so they do not apply one after another; each applies alone, and
  `cure.patch` is the merge. In the merge F-17's lift commit, unconditional, replaces
  F-16's `if (!moving.value)` guard, and F-13's `settle()` reads `moving.value`. 205 and
  LF-27 change the same rules in `card/styles.css`, its README and `card-corner.test.ts`;
  the merge takes 205's publishing with LF-27's pads. G9 and LF-35 are separate files and
  meet only in what a phone shows: the ✕ goes from 16 px to 20 px once.
- **The dock redesign.** No row touches `src/components/dock`, its composables or its
  tokens. `bl/dock/wi8` changes `DialogContent.vue` and `SheetContent.vue` near their
  imports and bindings; LF-35 changes one class on each ✕ glyph further down, so the two
  meet only in a three-way merge, in separate hunks (the critic's merge-file read). G9
  changes `--ui-scale` on a touch screen; the dock re-declares its own scale there, so its
  seats do not move (read from `density.css`, not filmed). G7 changes a Select opened from
  the dock: a short list opens anchored above the dock rather than as the seated sheet,
  which is SelectContent's, not the dock's. The dock run's witnesses that open a Select from
  a dock at 390 read that form, and are for it to reread once G7 lands: trig8's
  `select-touch` and `select-touch-item` (MEASURE-10 and MEASURE-11; RULINGS-10:318) and
  RU-241's "a dock Select's exit". Where their lists hold seven options or fewer, G7 opens
  them anchored. Their harness (`m8/trig8.mjs`) is not under BL's records, so the option
  counts are the dock run's to read. RULINGS-10's "carousel" (RU-224, RU-225) is the dock's
  run on a phone, not this component.
- **BM-3's reduced dip (M2).** BM-3's `playSpring` (`docs/tranches/BM/build/bm-3/cure.patch`,
  `playReduced`) dips any translate or scale it plays under reduce: one 200 ms keyframed
  animation, opacity down to 0 at the middle and back, on the `ease-in-out` keyword on each
  half (its 18:22 cure sets it per keyframe). F-13's dip is two animations because the strip's seat is a scroll made
  between them and either leg can be turned round from the opacity on screen; its legs ride
  `--ease-in` and `--ease-apple`, the pair ROOT §13's P0a table chose. The two read alike
  (an accelerating out and a decelerating in, 100 ms each), but they are two curves. One
  pair for both is a line in BM-3: its two keyframe easings become `--ease-in` on the first
  and `--ease-apple` on the middle one. That is BM-3's file, so it is the owner's question 2, with that as the default.
- **11.4.0's other lanes, read by applying their cures on v11.3.0 and this one over
  them** (round 3, on an archive of the tag without `docs/`, at the cures on disk at 18:40:
  BM-1 a148e89d4a3cc095, BM-3 92ae03e8ca2a7562, BM-5 ae964848a803ccb3, BM-6
  c32ba2023e2c0fd3, BM-13 f6ac98cadb6ee13a). `cure.patch` applies cleanly over BM-1's,
  BM-5's, BM-6's (the Dialog's veil and presence in `DialogContent.vue`, `ModalOverlay.vue`
  and dialog `styles.css`) and BM-13's. Over BM-3's `cure.patch` one hunk conflicts, and it
  is a comment, as in round 2: both rewrite the reduced-motion
  comment in `carousel/styles.css` (lines 99 to 101). The merge keeps both halves: "Under
  reduced motion nothing travels or scales: a press fades the strip out, seats it and
  fades it back in (useDeckSnap). The neighbours still dim, on a short fade of their own:
  their dim rides the dock spring's clock, which reduced motion sets to 0s, and reduced
  motion keeps a fade." Every other hunk applies over BM-3. No 11.4.0 build on disk edits
  `SelectContent.vue` or `onTouch`. `dip-trial.patch` and
  `near-snap.patch` in the carousel study are superseded by `rows/F-13.patch` and
  `rows/F-16.patch`.

## The study harness, restored

The carousel study's `tools/build-tree.sh` copies `audit/animation/harness/app/`, which
went with the main checkout's reset on 11-29 at 16:00:50 and was never tracked. This lane
does not change the carousel study's files; it restores the entry beside its own tools:
`tools/harness/entry.ts` (`boot(c, params)`, `?c=<name>&scheme=dark`, `__animReady`),
`anim.css`, the study's three mounts (the hero with each frame's `data-moving`, and now
`swap=1` and round 3's `swap=2`, the figure and the near window), glass's stage as
`?c=carousel`, and this lane's
pages (`rows-card`, `rows-format`, `rows-dialog` with a Button, `rows-toggle`,
`rows-select`). `tools/build.sh <ref> <label>` builds the tree at a ref with them. A later
carousel round can point its `build-tree.sh` at `tools/harness/` or copy it.

## Not built here: every row has an owner

TOTALITY row 28 gives this run F-15's rows, G-F1, G-F3, the no-trailing-zero read and
O-347's Card half, and the placement (`RELEASE-TRAIN-PLACEMENT.md:108`) adds F-32. Each one
is built above, or goes to the owner named here. Round 2 sent the rows below marked
"follow-on" to a third build round of this run. This is that round, and it is the script's
last: its brief carried the critic's two blocking items, and building a dozen new rows in
the round that has no cure round after it would hand the critic work no build could answer.
So they go to a follow-on run of `f-rows-1140` (a new script), which is the orchestrator's
question 7. Rows a site must see before they are built get a design seat in that run first,
by the owner's rule of 2026-12-01 (design by a Fable agent with the frontend design plugin,
used sparingly).

| row | what | owner | when, and what it waits on |
| --- | --- | --- | --- |
| study G9 | 1.25 as the coarse default | `f-rows-1140` | built, round 2, with LF-35 |
| study G7 | a short select opens at its trigger | `f-rows-1140` | built, round 2 |
| LF-15 | the Dialog's two lenses and the veil | `bm6-presentations` (run 27, F-4) | with BM-6's veil |
| G10 | the paper's blur on floating surfaces (owner question) | `bm6-presentations` | with BM-6's veil, on his answer |
| study G6 | one opening for every popup (O-410) | `bm6-presentations` | F-4's own scope |
| LF-18 | one thumb rung for Switch, Slider and capsule | `bm5-slider` (run 26, F-3) | with BM-5's thumb |
| study G1 | the thumbless Slider | `bm5-slider` | BM-5 itself |
| LF-30's second half | a seat holding two faces | the dock redesign (T-1, `bl/dock/wi8`) | the dock's seats are the redesign's |
| LF-16's feature part, study G10 | the Sheet's drag region (grip, chrome or all) and its dismiss axis | `f-rows-1140` | follow-on: new Sheet props, read against the landed handle-only drag |
| G-F1 | the side sheet's position handle | `f-rows-1140` | follow-on, after LF-16's drag region (it rides keyframes 6.6.0's Draggable on that region) |
| LF-22 | Avatar `status-placement="rim"` | `f-rows-1140` | follow-on |
| LF-31 | an equal-width ToggleGroup and start alignment | `f-rows-1140` | follow-on |
| LF-37 | LabeledSwitch rows: the switch at the row's end, the name's size | `f-rows-1140` | follow-on |
| study G8 | type floors on a phone (13 px captions, 14 px labels, none at 11) | `f-rows-1140` | follow-on, with LF-37 (both change field defaults) |
| G6 | a Command row's chosen mark under `multiple` | `f-rows-1140` | follow-on |
| G11 | a Popover anchored to a point of data | `f-rows-1140` | follow-on |
| LF-28 | the dark Switch (owner question) | `f-rows-1140` | follow-on, on his answer or the default (a light thumb in both schemes), after `bm5-slider`'s thumb rung lands |
| LF-19 | the chosen icon-only ToggleGroup item; `loading` on an item | `f-rows-1140` | follow-on: its design seat shows the look, then it builds on his answer |
| LF-23, LF-24 | the span bar and the rings | `f-rows-1140` | follow-on: design seat, then build |
| LF-36 | a row part (one press opens something) | `f-rows-1140` | follow-on: design seat, then build |
| G14, study G17 (a) | a leading mark in menu and select rows; a head row of toggles | `f-rows-1140` | follow-on: design seat (one row grammar), then build |
| G3, G-F3 | the Card's accent width and fill | `f-rows-1140` | held by glass (`audit/triage-1119/PLACED.md:24`): follow-on: design seat for the owner's first preview, atlas confirms, then build |
| G15 | a drawn icon | `f-rows-1140` | follow-on, once the dock redesign's glyph token is on master; if it is not by then, `v1200-lanes` (run 32) with the redesign |
| F-32 (W-F.3; LT-11, LT-13) | offsets and releases from position: the carousel's lag and the pager worm's trail, read with F-16 and F-17; the scroll-driven reveal and a carousel caught mid-snap, read in WebKit | `f-rows-1140` | follow-on; booked here by the placement, not named in this run's brief |
| F-18 | the one-pass autoplay (CR-06) | `f-rows-1140` | only if a site asks (atlas withdrew, GL-2, O-441); none has |

## Questions for the owner, with defaults

1. **The Carousel's caption and dots change at the lift, not as a drag passes the middle
   of a slide.** Law 3 rules it; the question is whether it reads late to him on a phone,
   and how a flick turned back at the lift reads. As built, such a flick shows the slide
   under the finger for 25 to 38 ms, then the one it carries back to (v11.3.0 shows it from
   the middle of the drag to 26 to 51 ms after the lift). The two other readings: wait for
   the engine's own target, which only Chromium reports and only after the lift, so the
   blink shortens there and stays in Safari; or commit at the lift only when the strip is
   still, so a moving lift changes the dots as the slide lands. Default: at the lift, as
   built.
2. **One curve pair for the two reduced dips.** The Carousel's dip rides `--ease-in` out
   and `--ease-apple` in (ROOT §13); BM-3's reduced dip rides `ease-in-out` on each half of
   its 200 ms. Default: BM-3 takes the same pair on its two halves, one line in its file.
3. **Inside a Card, the relay is the Card's.** A box inside a Card inside a Dialog that
   reads `--radius-ctx` now reads 16 px, not the Dialog's 24, and one inside a Card on the
   page that takes the concentric corner draws 4 px wide and 8 px narrow. Default: yes,
   as built.
4. **A room Card pads 20 px** (12 px on a narrow screen). No site uses `corner="room"`
   yet. Default: as LF-27 asked.
5. **A short Select counts options only.** Seven options or fewer open at the trigger; a
   group label or a separator is not counted, and nothing measures how large the items
   are, so a short list of large items opens at its trigger too. Default: the count alone,
   and a site that needs the sheet for such a list asks for a switch.
6. **The touch scale moves to 1.25 in a minor.** It changes what atlas, sci-report and the
   invitation (its guests' pages and its admin) show on a phone, once each moves its pin
   (the other sites set their own). He said yes on
   2026-11-19; the question is only the release. Default: 11.4.0, with the letters.
7. **For the orchestrator: a follow-on run of `f-rows-1140`** takes the rows marked
   follow-on above, with a design seat for the four marked so. This run's three rounds are
   spent. Default: `release-1140` ships the ten rows built here, and the follow-on run's
   rows ride 11.4.0 if they are built, critiqued and clean before it, else 11.5.0.

## Notes to the sites

`SITES.md`: atlas, sci-report, fourier, value.js, keyframes, daraksha, Home Assistant and
the invitation each get a note; gaggle takes no glass. Round 3 rewrote the invitation's
row and note for the line it serves, and fixed the atlas note's corner and restore line.

## The orchestrator's ruling at the close (2026-12-15 23:42)

The run (`wf_8f9906ea-f14`) ended after three rounds, each holding after fixes. Round 3 left one blocking item. The rows go to the 11.4.0 landing, which builds it in F-17's place, with its witness red on the row and green on the fix in Chromium and Playwright WebKit:

- **B1, the lift inside a slide's shadow root:** `hear()` listens on the touchstart's target as the strip sees it, which inside a slide's shadow root is the host. When the slide swaps the touched node inside its own shadow root as the strip moves, the lift reaches neither the host nor the strip, `start` stays set, and the strip commits nothing until the next touch.
  - **Cure at the root:** listen on the touch's own composed target, `event.composedPath()[0]`, and also on the window for touchend and touchcancel. Or treat `start` as lifted once that node leaves the document. Round 2's fix for the light-DOM case stays.
- **The critic's note on F-13's dip:** under Reduce Motion, `active && !moving` reads `[true, false, true]`. Raise `moving` in `dipTo()` and lower it in `reveal()` when no seat follows. Taken at the landing.
- **Not built, with each row routed by this lane's LANDING:** the critic's B3 of round 1, the orphaned rows, was answered in round 2's table. G9 (the 1.25 touch scale) waits with LF-35's phone size as recorded.
- The owner's questions in this file stand with their defaults.
