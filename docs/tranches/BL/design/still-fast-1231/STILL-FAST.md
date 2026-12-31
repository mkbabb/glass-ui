# The side dock's icons stand still, and what a Slider costs as it mounts

Build seat, claude-opus-5-6, round 1, 2026-12-31 10:14 EST; round 2, 2026-12-31 11:18, after `critique.md`. Row 3 is `MOTION-MAP.md`. Each reading is a script in `tools/` and a file in `gates/`. HOUSE-FIRST.md (07:19) cut the testing; what was left out for it is at the end.

## To take

| File | Goes on | Holds |
|---|---|---|
| `rows/1-still-dock.patch` | the arm (`owner-1229/lens/trees/arm`); its `src` also applies to `trial-1231/tree` (`git apply --check`) | the cure, its tests, the README |
| `ready/` | | the arm's whole demo with it, 453 files, published 2026-12-31 round 2, index b11db7cf02 |
| `rows/1-still-1150.patch` | release/11.5.0, checked on 5e6dfe3a9 | the sideways step alone |
| `rows/2-slider-mount-1150.patch` | release/11.5.0, checked on 5e6dfe3a9 | a test; the cure is already on the branch |

## Row 1. What moved

The rail at 1440, every icon's place, size and drawn opacity at every frame, through eleven moves: hover on each, fold and open by pointer, by focus and by touch, each turned round after 110 ms, a press on another place, and the fold after it (`tools/icons.mjs`).

| | Moves, frames | Across | Down | Size |
|---|---|---|---|---|
| Before, Chromium, both themes | 22, 5,461 | **6 px** | **401 px** | 0 |
| After, Chromium, both themes | 22, 5,462 | 0 | 0 | 0 |
| After, Playwright's WebKit, light | 11, 1,381 | 0 | 0 | 0 |

These are the largest change of any one icon while it is drawn. Four causes:

1. **Every icon stepped 6 px left and 6 px up on the first frame of a fold.** An open side dock's run has 8 px of clear room round its seats and a folded one had 2; the run that leaves kept its box and lost the room (`run.css`).
2. **The chosen icon was two drawings.** It faded out where it stood and a second copy, thinner and unfilled, faded in at the head of the rail: at 292 px down one moment and 52 the next.
3. **The sun and the gear rode the glass**, up to 401 px, while they faded.
4. **The run scrolled as the dock opened**, to bring the chosen place to its middle.

## The cure

**The fold keeps the chosen icon where it is.** A side dock with a folded face of its own keeps its open length in the layout. The glass closes round the chosen seat, where that seat stands, and opens from it. Where the face is the seat's own icon, the seat's is the only one drawn: one weight, one fill, no trade. Every other icon fades in its place, as the glass passes it. The capsule's glass still parts and joins; its icons fade in place. (`composables/dockStill.ts`, `useDockGlass.ts`, `layers.css`.) Before over after: `shots/rail-fold-open-light.png`, `-dark.png`.

- **A place chosen while it is folded** (a key, a route): the glass goes to it once. The icon there comes in, the last goes out, and nothing of the capsule is drawn (round 2, below).
- **A rail longer than its window.** The run stays where the fold left it. If the chosen place has been scrolled away, the glass closes at that end of the run, and the place is brought there while nothing shows. Read at 520 px high: the first build moved the icons there by up to 192 px on an open, since a reading of the dock's length lost its scroll; that is cured, and all eleven moves read 0 (`film-short.txt`). With the chosen place scrolled away and with a choice made while folded, 0 as well (`film-away.txt`, on the build before the last one).
- **Opened by a key**, the focus goes to the chosen place, not the first, which would have scrolled the run.
- **Reduce Motion:** 0 in three moves (`film-calm.txt`).
- **A row with a capsule** had the third fault, 77 px; it reads 0 now (`film-base-capsule.txt`, `film-arm-capsule.txt`).

**Where an icon still goes to another place, once:** a side dock with a region that stays (the Section Rail: a crest above, two buttons below) folds round that region, so its two buttons ride 246 px with the glass and come back. Its run's icons no longer step. Holding those buttons still would leave a gap in the folded dock or keep it open length; that is a design choice and was not made here.

**What a site will notice:** a folded side dock with a face now takes its open length in the page's layout. The page beside the glass takes the pointer.

**Tests:** 8 new, and round 2's 6 in a browser. The dock's folder fails the same 45 tests as the arm without the patch, and the whole suite the same 107, before the last change, the focus (`tools/unit.sh`). One line of `g-dock-lattice.test.ts` names two selectors that changed.

## Round 2: the capsule drew itself on a folded dock (the critic's B1)

**What was wrong.** A folded dock's capsule is the dock's round end and shows nothing. `capsule.css` hid it only while the dock was not `[data-carried]`, which every travel sets. Round 1 made a choice on a folded dock a travel, so the moon and the gear were drawn for its length, riding the glass. A choice made during a fold waits for the fold to land and is then the same travel, so they came back after they had gone.

**The cure.** The capsule is seen on a folded dock only while the dock folds, which is `[data-morphing]` (`capsule.css`). In a travel that is no fold and no open, `go()` gives a folded dock's capsule no movement at all (`useDockGlass.ts`, the loop over what stands beside the run).

| Chromium, GPU | Before (`critic/r1`) | After (`gates/choose.txt`) |
|---|---|---|
| The demo's rail, `}` and `{` while folded, 1440 dark | moon and gear at full strength, 48 px | drawn on 0 of 432 frames |
| The same, 1024 light | the same | 0 of 434 |
| Seven other docks (rail, wrapped, label, badge, 300 px high, right to left, a row), chosen while folded | side docks: drawn, 45 to 138 px | 0 of 110 to 113 each |
| Rail, chosen 70 ms into the fold | gone, then drawn again, 526 px | 0.27, 0.15, 0.06, 0.01, then 0 to the end; 0 px |

In the last row the capsule is still on its way out when the choice comes, so it finishes its fade where it stands. Pictures: `shots/choose-folded-after.png`, dark above and light below; the critic's before is `critic/r1/choose-folded-head-over-cure.png`.

**A row had it too.** A folded row whose face is a word drew its capsule when the word grew longer. That fault is in the arm without this patch as well, by its source; the same cure ends it.

**The test.** `GlassDock.still.browser.test.ts` with `dock-still.fixture.ts`: a side dock 700 px long, one 300 px long and a row, each chosen while folded and 40 ms into a fold, read on every frame. On round 1's source 5 of 6 fail; on this one 6 of 6 pass (`gates/still-browser.txt`). It runs with the browser tests (`npx vitest run --config vitest.browser.config.ts`), not in CI. The dock's folder of unit tests fails the same 45 as the arm without the patch, and no other (387 tests against 379).

**Not read in WebKit.** The same test was queued for it (`tools/wk-still.sh`) and taken off the line after eight minutes, with seven other runs ahead; HOUSE-FIRST.md says not to wait. The cure is a CSS selector and a skipped animation. The run on the assembled release can read it with `GLASS_BROWSER=webkit`.

**The critic's other notes.** N4: `MOTION-MAP.md` now says that no part of glass calls the specular writer or `useDragVelocity`, and the order drops the first. The CHANGELOG line for the Sliders claims the layouts and no speed, as it did. Open: N1, a face that is not the chosen icon shows over that icon for 4 or 5 frames of an open; N2, a dock whose face grew too wide for it stays on the old fold when the face is narrow again.

## Row 1 in 11.5.0

Its rail has part of the fault. The folded face was 34 px wide where a seat is 40, so the dock narrowed by 6 px and every icon stepped 3 px aside; the demo's own face, 44 px in a 34 px box, put its icon 5 px off the middle (`rects-1150-old.txt`). The patch lays the face across the seats' column: 0 across in three moves, the icon at the column's middle, the folded dock 64 by 64 (it was 58 by 58) (`film-1150-after.txt`, `rects-1150-dist.txt`). All 452 dock tests pass.

**Not cured there:** the chosen icon still fades out in its place and in again at the head of the rail. That needs the new dock's glass and is not small.

## Row 2. The Slider

**What forces it.** reka reads each thumb's `offsetWidth` as it mounts (`reka-ui/dist/shared/useSize.js`). 11.4.2 wrote `anchor-name` and `position-anchor` in the same moment (`Slider.vue:1337-1339`), so each Slider's write made the next one's read lay the page out again.

**11.5.0 is already cured**, since 24 December (`755cc920c`): a Slider is named only while it floats. So nothing is written as it mounts, a server's page holds no name, hydration has nothing to match, and the names are counted, one to a Slider. Naming in the template, as color did, would bring back a fault that commit cured: Chromium draws nothing of a Slider in a `<fieldset>` that is named from its first layout (`Slider.vue:1287`).

Medians of three runs, processor slowed four times (`tools/slider.mjs`, `slider-1.txt`); range in brackets:

| | Layouts | Forced by script | Style ms | Layout ms | Script ms | Total ms |
|---|---|---|---|---|---|---|
| 11.4.2, 1 Slider | 2 | 1 | 6.5 | 39 | 68 | 115 (104-150) |
| 11.5.0, 1 | 2 | 1 | 14.7 | 37 | 71 | 125 (118-158) |
| 11.4.2, 31 | **32** | **31** | 31 | 80 (74-90) | 234 | 350 (323-372) |
| 11.5.0, 31 | **2** | **1** | 42 | 61 (58-80) | 230 | 338 (324-413) |

At 100 Sliders, five runs with an earlier form of the script: 100 layouts forced against 1, layout 300 ms against 165; its script column was wrong and is not used.

**The gain on this page is small.** The count falls from 31 to 1, but the page is a bare list and each extra layout is under a millisecond. The total is within its range, and 11.5.0 spends about 10 ms more on style, which was not traced. On color's page, where a layout costs more, value.js saw the longest frame go from 284 to 58 ms; that was not repeated here. The one forced layout left is reka's first read, the page's own first layout done early.

The patch is a test: five Sliders mount and no anchor name is written; a server's page hydrates with no mismatch. It fails on 11.4.2 and passes on 11.5.0.

## Lines for the CHANGELOG

12.0.0, or the trial's notes:
- **A side dock's icons stand still.** It folds round the chosen place, where that place is, and opens from it; the other icons fade where they stand. Give `#collapsed` the chosen place's own icon and that icon never changes. The folded dock keeps its open length in your layout. One with `#persistent` or `#persistent-end` folds to its own box, as before.
- **A dock's capsule parts without carrying its icons.** They fade where they stand.
- **Opened by a key, a side dock gives the focus to the chosen place.**

11.5.0:
- **A side dock is as wide folded as open.** It narrowed by 6 px and its icons stepped 3 px aside.
- **A page of Sliders is laid out once as it mounts.** Each Slider used to lay it out again.

## Not done, or not read

- WebKit's film read light, the full-height window, and the build of 07:58. After it came the focus on a key's open and round 2's cure. Dark, the short window, and the simulator's Safari were not read.
- Chromium's both-theme film is of the first build (06:54); the short-window film is of the last. The pictures are of 07:12's.
- Side docks right to left and at 200 % text were not read. Frame times were not read.
- INBOUND-SPEED.md: the selectors with `:has()` were not measured, by its own last note. It is open in MOTION-MAP.md. The arm's one that ends in `svg` is unchanged.
- The Slider ran three times, not five, and 100 was not run again.
- No site was opened. One whose side dock has a region that stays gets the first cause's cure alone.
