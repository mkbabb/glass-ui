# The part names, for 12.0.0

Built 2026-12-30 and finished 2026-12-31, round 3, on `release/12.0.0` at `5d01bf65a`. Nothing was committed on any branch.

## What round 3 changed

Both points the critic held back were in how `useStripFold.ts` read a row. The reading is new.

1. **A neighbour that comes in by a transform folds nothing.** The reading was of rectangles, which hold a transform. It is now of used widths, from each member's computed style, so a slide or a scale is not in it. The critic's try read `offsetLeft` and `offsetWidth`; those are whole pixels, up to 2px out over a row that is exactly full, and an `svg` has neither. A computed `width` is exact and an `svg` has one. Three cells: a CSS entrance as the page loads, a `Transition` later, and one with `transition: none`.
2. **A strip in a box of its own folds.** The old climb stopped at a box with two children. The new one reads every box round the strip, out to the first that scrolls or stands out of the flow: a row by the sum of its members, a wrapping row by its widest, a grid by its tracks, any other box by what it holds. So the wrapping row the critic left as a limit is cured as well, and so are a label over a strip in a flex column, a grid, a table cell and a plain `fit-content` box, which the record had as limits. Eight new rows in the sweep.
3. **Only the strip's own push counts.** The critic's try, with the one-child test gone, would fold a strip in any row that something else runs past its box, a wide table beside it say. When a box is run past, it is read again with the strip at no width, and the strip folds only if that takes some of it away. A cell for it.
4. **A page at its end keeps its place.** That second reading makes the page shorter for a moment, and a page or a scroller at its end lost 4px to it in Chromium. The reading now puts back any scroller it moved. `tools/scroll.mjs` failed before and holds after, in Chromium and in WebKit; with the strip's own writes held off (`still`) nothing moved, which is how the cause was found.
5. **The record was wrong about a box that scrolls.** A strip in one folds as anywhere else once it is wider than the box. It stays a strip only in a seat that takes its width from it, inside such a row (`tools/scroller.mjs`). README and MIGRATION say that now.

README, MIGRATION and CHANGELOG say what those cells read, and name the two boxes that still have room without end. Every line `SITES.md` cites was read again on 31 December at each site's newest refs (`tools/cites.py`), and the letters whose lines had moved are set right.

## What round 2 changed

Seven points: daraksha's exact rule for its rail; a slider under a label at 44px; a strip in a row; a change while the list is open, done once the list has left; the fade of the form that arrives; the popover's row, which the base had met but for the declared prop; and claims rewritten to what the cells read. `critique.md` has each. Home Assistant's "Part of the day" strip picks by the pressed button, so as a Select it would choose nothing, and its letter says so.

## What to apply

| File | Over | When |
| --- | --- | --- |
| `cure-on-ahead.patch` | the base, then the four lanes' cuts below | the landing's, in PLAN's order |
| `rows/on-ahead/`, in number order | the same | one commit a row; together they are `cure-on-ahead.patch`, tree for tree |
| `cure.patch`, and `rows/` | the base alone | only if this lane lands before those four |

- `cure-on-ahead.patch`: 12-31 15:31:26, 191,955 B, sha256 `e1a9e85eee0a`
- `cure.patch`: 12-31 15:31:25, 194,692 B, sha256 `63ff4b935085`

The four cuts it stands on, laid by `tools/ahead.sh`:

| Lane | Its `cure-on-ahead.patch` of | sha256 |
| --- | --- | --- |
| sheets-1200 | 12-30 09:48:35 | `48ab60b116a9` |
| material-1200 | 12-29 12:06:24 | `fa2a0f1e5989` |
| restraint-1200, without its `CHANGELOG.md` | 12-30 07:14:55 | `7cd0e158da44` |
| tile-1200 | 12-30 01:09:07 | `5b34b7300cdc` |

**tile's cut does not apply on restraint's newest.** tile was cut over restraint's of 12-29 20:47. Three files meet (`card/styles.css`, `toggle-group/styles.css`, `control-surfaces.css`), and `tools/tile-on-restraint.py` settles them as tile's own `resolve.py` does. The landing needs that step, or a new cut from tile. sheets' cut needs the layer's new name by `sed`, as before.

**This lane then meets the four in nine files**, settled by `tools/resolve.py`: `MIGRATION.md`, `README.md`, `SheetContent.vue`, `sheet/styles.css`, `SegmentedTabs.vue`, `glass-specular-track.css` (material deletes it, so it stays deleted), `ladder.css`, `material.css` and `overlay-plate.css`. If a lane cuts again: `tools/onto.sh`, then `python3 tools/cut.py`.

## The rows

**1. The rung classes place nothing.** (`1-rungs`.) `ladder.css`, `material.css` and `surfaces.css` set no `position` and no corner on `.glass-wash`, `.glass-quiet`, `.glass-resting`, `.glass-floating`, `.glass-overlay` or `.glass-card`. What had them from the class has them from itself: `Surface` by `:where(.glass-surface)`, which any class of a site's beats; the overlay plate; a sheet's corner; a lifted sortable row; and `Alert`, `Command`, `Configurator` and `DataTable`'s cards, which take `relative`. In the demo, 69 routes were crawled on both builds and 13 plates of the demo's own markup are static where they were relative. Each names its corner, and nothing in them is placed by the plate. A rung is still `contain: paint`, which holds an absolute child whatever the position.
A bare static rung's `::before` light is the size of the nearest positioned box under `data-glass="opaque"` and low power, so `glass-specular-track.css` hides it there. material deletes the file, so that rule exists only in `cure.patch`.

**2. `--slider-touch-target` is gone.** (`2-slider`.) A Slider is a `data-control-target` with a `<HitArea>` in it, as every control has been since `c6d9154eb`. On touch its box is the band's: 12, 20 or 28px, from 44. Its target is 44px across where nothing stands in it. It ends at a button, a link or another slider, and where a box clips, so a bare `sm` slider in a tight clipping box still reads about 20. README, MIGRATION and Home Assistant's letter say to hold the row's height there, and two cells read that recipe at 44. `HitArea` takes `shared`, which writes the crowd's limits on the control, since a slider's thumb has a target of its own to end too.
`crowd.ts` begins to watch a control's box in a task of its own. Observed inside another observer's delivery, it raised the browser's "ResizeObserver loop" error on every page that folded a strip.

**3. A strip that does not fit is a Select.** (`3-strips`.) `responsive` is true by default, and `breakpoint` is gone with the window query behind it. `useStripFold.ts` is new. It folds a strip that runs past its own box, before paint, and one that runs a box round it past its room (above). A strip does not shrink in a flex row, so its neighbours give way first. Of two strips in a row one folds first, and the second only when it must. While folded, the boxes round the Select are watched, and when one grows it is asked once for the width the tabs need. Over a sweep from 960 to 160px and back, in fifteen rows, no row runs past its box on any frame while a strip in it is a strip, and each turns once each way (the pair, twice). Focus stays on the control. `:responsive="false"` and a vertical strip never fold.
**Its limits:**
- A seat that takes its width from the strip in a row that scrolls sideways (a dock's), and an `absolute` or `fixed` box with no width, have endless room, so the strip stays until that box has a `max-inline-size`.
- The second reading, with the strip at no width, lays the page out twice more in that frame. It runs only while a box is past its room.
- A `w-full` strip beside another part in a row asks for the whole row, so it is always a Select. `flex-1` is the class for it. No site read has one.
- A folded strip comes back when a box round it grows, not when its own text gets smaller.
- With `semantics="tabs"` the Select has no tablist, so the panels show without one. MIGRATION says so.

**4. `--control-pill-h` is `--control-h-md`.** (`4-control-h-md`.) The value is the same, 40px. `.input-bar` read `--control-h-sm` and reads this now, so it is 40px from 36. The other two rungs of the scale were in the base (`adce7bf64`).

**5. PagerDots draws the dots its seat holds.** (`5-pager`.) `windowFit` is gone. The count comes from the track's own size, along either axis and right to left, and follows it. A box sized by its content gives it room for every dot. In a row the dots give way first, so a chevron or a number beside them keeps its size. Each dot is "Go to slide 3 of 20".

**6. `text-sm` and `text-xs` are Tailwind's.** (`6-text`.) `bridges.css` no longer clears the two sizes, as it had since `35a30fbbc`. 14px on 20, and 12 on 16. The components' half was in the base: none of glass's own markup wears either.

**7. The latch takes a `foot`.** (`7-latch`.) A number, a ref or a getter, 0 by default, beside `inset` (`05a396420`). A unit wholly under the foot's bar is out, and it comes in a quarter above it. README line and atlas's letter are written.

**8. `PopoverContent` takes `collisionPadding`.** (`8-popover-edge`.) A number or a side record, 16 by default, as `TooltipContent` has since `e25bcad7d`. The base already passed it on undeclared; what is new is the prop, its type and its README. `popover/README.md` is new. In a record a side left out is 0, which README and atlas's letter say.

`rows/9-docs.patch` is `CHANGELOG.md`, `MIGRATION.md`, `README.md` and `DESIGN.md`.

## Defaults that change

- A strip that does not fit its box or its row folds, where it panned or ran over. The change fades.
- PagerDots windows its dots, gives way first in a row, and counts in each name.
- A Slider on touch is its band's height, from 44px. In a LabeledField its line stays 44.
- `input-bar` is 40px, from 36. value.js has eight.
- A rung on a site's own element has no corner and no position.
- `text-sm` is 14px and `text-xs` 12, where each did nothing.

## Bytes

| Gzipped | Base | This lane | |
| --- | --- | --- | --- |
| one-Button page, CSS | 34,497 | 34,484 | -13 |
| one-Button page, script | 37,121 | 37,206 | +85 |
| together | 71,618 | 71,690 | **+72** |

The page was 1,485 B past its bound and this lane adds 72: `crowd.ts` watching in its own task and passing over a control's own label, and `HitArea`'s `shared`. It gives nothing back.

Sixteen payload rows are past their bounds on the base and the same sixteen here: `pager-dots` +251, `expandable-container` +98, `select` +74, `popover` +21, `command` +5, `data-table` +2, `sheet` -15, the other nine unchanged. On the four lanes ahead alone eighteen are past, and the same eighteen with this lane on them. Inside their bounds, `slider` grows 1,903 and `labeled-field` 1,905, the shared hit area, and `tabs` 2,169, of which about 470 came in round 3 with the new reading. The one-Button page was read again on 31 December and is the same.

## The witness

`tools/page/` is two pages (`App.vue`, and `More.vue` for the cells of round 2) and `tools/witness.mjs` reads both, one browser a run and a context a cell: light and dark, 1440 and 390, fine and coarse. Its head lists the checks.

| Tree | Chromium | WebKit |
| --- | --- | --- |
| base | 33 of 73 hold (2 cells, round 2) | 29 of 57 (round 1) |
| this lane, 30 December | 356 of 356 (8 cells) | not read on that build |
| on the lanes ahead, 30 December | 356 of 356 (8 cells) | not read on that build |
| this lane, last build | 47 of 47 (light 1440 fine), scroll 2 of 2 | 42 of 42 (light 390 coarse), scroll 2 of 2 |
| on the lanes ahead, last build | 47 of 47 (light 1440 fine) | not read in round 3; 85 of 85 in round 2 |

By the owner's rule of 31 December each cure was read once on the last build, at one width in each engine. The 356 were read before the fourth point above, which touches one function in `useStripFold.ts`.

The base is red on every row but the popover's, which it already met: some of its reds at 390 are timeouts from pagers that widen the page. The `labels` cells pass there, since its slider's box was 44px; they were red on round 1's build. `tools/loop.mjs` reads the second page for loop errors, each part alone, and found none after the cure.

```sh
~/.claude/guard/guarded --exclusive glass --timeout 12 -- bash tools/r3e.sh chromium    # the strips' cells, light 1440 fine, on both trees
~/.claude/guard/guarded --exclusive webkit --timeout 12 -- bash tools/r3e.sh webkit     # light 390 coarse, and the scroll probe
~/.claude/guard/guarded --exclusive glass --timeout 6 -- node tools/scroll.mjs cure     # a page and a scroller at their ends
~/.claude/guard/guarded --timeout 60 -- tools/gate3.sh        # builds, pages, Chromium on both trees, units, browser tests
~/.claude/guard/guarded --exclusive webkit --timeout 15 -- bash tools/webkit.sh "cure:light 1440 fine,…" …
```

- **`rung paint`** compares a bare rung with the same rung at `position: relative`, pixel for pixel, as drawn, opaque and at low power. It allows 4 levels of 255: on the lanes ahead, in dark, two channel values differ by 3.
- The loop error of an observer is counted on the main page and must be none. The page of docks counts it apart, below under Open.
- **`rung paint` can only compare a tree with itself.** `tools/plate.mjs` reads the six rungs on both trees: each fill, blur and pixel here is the base's, in both schemes (`readings/plate.log`).

**Units:** the whole suite, this lane 3,851 pass and 27 fail; on the lanes ahead 3,842 and 27 (`readings/*-unit.log`). After the last edit `tests/components`, `tests/gates` and `tests/styles` were run again on both trees: 3,086 pass and 26 fail on each (`*-unit-last.log`). The 26 are the 22 rows of `gate-register`, `ci-sparse-checkout` and one `easing.contract`, which read `docs/`, left out of the trees; `boot-graph`'s byte ceiling, past on the base too; and `dissolve`, red there. The whole suite's 27th is `boot-graph`'s age row on this lane, since a source was edited while it ran, and `drive-tokens` on the lanes ahead: restraint removes `--glass-reveal-blur` and a docs table still names it. Types are clean on both trees. On the last build the files that draw a strip pass, 68 on this lane and 77 on the lanes ahead (`readings/r3e-*-unit.log`), and `tests/gates` and `tests/styles` on this lane fail on the same rows as before; the whole suite was **not run** again.
**Browser tests**, one file at a time (`tools/browser.sh`), in Chromium and in WebKit: `slider.touch-target` 4 of 4, `shadow-root` 76 of 76, `caption-floor` 3 of 3, `sheet-flip` 6 of 6 and `run-centre` 37 of 37. The critic ran the other files of that suite on round 1's build in Chromium, all passing; they were **not run** again, and none of that suite was in round 3.

## The census

`tools/census.py` over each site's newest refs at 15:27 on 31 December; every hit is in `readings/census.txt`, and `readings/plates.txt` has each site's plates with the corner and position they set.

| ref | `--control-pill-h` | `--slider-touch-target` | windowFit | text-sm/xs | rung | strip | breakpoint | pager | slider | input-bar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| atlas u/filters-1231-atlas e746d934 | 0 | 0 | 0 | 2 | 11 | 18 | 0 | 0 | 1 | 0 |
| atlas u/o95-r13-speed-atlas aafd31d7 | 0 | 0 | 0 | 2 | 5 | 19 | 0 | 0 | 1 | 0 |
| sci-report u/svf-live-prod-1231 3c7df2b95 | 0 | 0 | 0 | 3 | 15 | 64 | 2 | 1 | 8 | 0 |
| sci-report u/school-grades-saved-1231 20935c73f | 0 | 0 | 0 | 3 | 20 | 62 | 2 | 1 | 9 | 0 |
| sci-report u/eddiediff-tool 2c73356dc | 0 | 0 | 0 | 3 | 15 | 47 | 2 | 1 | 8 | 0 |
| sci-report u/o1230-rc13-sci 08388d1bf | 0 | 0 | 0 | 3 | 15 | 66 | 2 | 1 | 9 | 0 |
| value.js origin/master 769384bf9 | 3 | 8 | 0 | 0 | 52 | 5 | 1 | 0 | 7 | 12 |
| value.js origin/c62g 81f7a2bdc | 3 | 8 | 0 | 0 | 52 | 5 | 1 | 0 | 7 | 12 |
| keyframes.js origin/master fa3914fe | 0 | 0 | 0 | 1 | 5 | 7 | 1 | 0 | 9 | 0 |
| keyframes.js origin/ship-1230 27c13b46 | 0 | 0 | 0 | 1 | 5 | 7 | 1 | 0 | 9 | 0 |
| fourier-analysis origin/master 9f46469 | 0 | 2 | 0 | 8 | 27 | 2 | 1 | 0 | 6 | 0 |
| daraksha origin/master b5545bf | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 9 | 2 | 0 |
| daraksha check-live-hover 2b99f05 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 9 | 2 | 0 |
| gaggle site-r-w6 8630d298 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| gaggle tranche-c 221b6606 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| hassio-config master fd9258a52 | 0 | 8 | 0 | 0 | 7 | 4 | 0 | 0 | 8 | 0 |
| hassio-config apx/wave-a a24c3f1b7 | 0 | 8 | 0 | 0 | 7 | 10 | 0 | 0 | 9 | 0 |
| hassio-config apx/glass-115 da14d7b5d | 0 | 8 | 0 | 0 | 7 | 10 | 0 | 0 | 9 | 0 |
| slides npig 3cec2cb | 0 | 0 | 0 | 0 | 64 | 0 | 0 | 3 | 0 | 0 |
| wedding refine c8969f3 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 |
| wedding grow-1231 dd0bb78 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 |
| speedtest glass-10.1 4af04ba0 | 0 | 0 | 0 | 1 | 112 | 9 | 1 | 0 | 2 | 0 |
| gregg on disk  | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |

- Two plates lose something: fourier-analysis `PaperTocDrawer.vue:101` and speedtest `DashboardMap.vue:67`. All others set their own corner.
- The new rung hits in atlas and sci-report since 30 December are selectors in their own sheets. `readings/plates.txt` is of 30 December and was not drawn again.
- Not read: the wedding tracker, which is read through its own desk.
- `SITES.md` has nine letters. gaggle, slides and gregg are read and not reached. parkway was retired by the owner on 31 December and has none.

## Open

- tile-1200's cut against restraint's, above.
- **A strip that folds in a dock as the page loads raises one "ResizeObserver loop" error**, at 390, on both trees (`readings/ro.log`). The dock attaches its observer again when its content changes, inside the strip's delivery, and first observes the box around itself there (`attach`). Nothing is drawn wrong, and later folds raise none. A site's test that fails on any page error would see it. The cure is in `src/components/dock/`, which this lane may not edit: begin that observer in a task of its own, as `crowd.ts` does now.
- Nothing was read on a real iPhone. WebKit here is Playwright's.
