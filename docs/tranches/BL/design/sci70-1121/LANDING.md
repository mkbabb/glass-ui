# The sci70 lane, round 1: landing

Build seat, round 1, 2026-12-07 from 03:41 EST. Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. Causes, cures, riders and what is on disk are in `ROOT.md`. The reply to sci-report and atlas is in `SITES.md`.

## Base and version

The base is release/11.2.1 at `ac9de04cd` without `docs/` (`trees/t` branch `base`, `9fee803`), unchanged at 04:47. v11.2.0 (`8c931641b`) without `docs/` is branch `v1120` (`8e33e6f`). The rows go in:
- **11.2.1**, if its landing takes them before 11.2.1 is published. They go in on top of the head, the lines below join 11.2.1's CHANGELOG section, and the ratchet is measured again after.
- **11.2.2** otherwise, over 11.2.1 as published, with the same patches.

No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`. No row adds a public name, an export or a public custom property: `useLayerEscape` is exported from `_shared/overlay/index.ts`, an internal barrel, and from no public entry. R70-3, R70-4 and R70-5 are booked for 11.3.0 and not built here.

## The rows

`cure.patch` is the four rows below, in this order, from the base: `git format-patch --stdout base..rows`, sha256 `6a3d937f86543e49f75010354b218a440efd80e0529808d30405d3808c63ecbc`, 59,259 bytes, 16 files, +816 −75. The row patches are `git format-patch` of the commits on `trees/t` branch `rows`, which `tools/rows.sh` builds from the `cure` branch and checks equal to it.

| Row | State | Stack | Patch | Diffstat | sha256 (first 16) |
|---|---|---|---|---|---|
| R70-2, a static dock's nested surfaces compose at its level | built, witnessed, for review (one look to rule on, below) | alone | `rows/0001-R70-2-a-static-dock-s-nested-surfaces-compose-at-its.patch` | 3 files, +210 −15 | `1424e7d1dd44d4d0` |
| R70-6, every Slider thumb is a 44 px target under a coarse pointer | built, witnessed, for review | alone | `rows/0002-R70-6-every-Slider-thumb-is-a-44-px-target-under-a-c.patch` | 4 files, +157 −46 | `15128a0ee13a875e` |
| R70-6, one Escape closes one glass layer and marks the key | built, witnessed, for review | alone | `rows/0003-R70-6-one-Escape-closes-one-glass-layer-and-marks-th.patch` | 8 files, +352 −14 | `56f3f2c1696f8d6d` |
| R70-1, the segmented tab's 14 px floor pinned at 390 px | built (a test only), green on v11.2.0 | alone | `rows/0004-R70-1-pin-the-segmented-tab-s-14-px-floor-at-390-px.patch` | 1 file, +97 | `a4c05c6d4754a22a` |

The files:
- R70-2: `dock/styles/adaptive-legibility.css`, `tests/styles/dock-static-edge.test.ts` and the new `tests/styles/dock-static-nested.browser.test.ts`.
- R70-6, the thumb: `slider/styles.css`, `slider/Slider.vue`, `tests/components/a11y/coarse-target.test.ts` (its two range-only tests restated for every thumb) and the new `tests/components/slider.touch-target.browser.test.ts`.
- R70-6, Escape: the new `_shared/overlay/escape.ts`, `_shared/overlay/index.ts`, `SelectContent.vue`, `PopoverContent.vue`, `DropdownMenuContent.vue`, `DropdownMenuSubContent.vue`, `CommandList.vue` and the new `tests/components/_shared/layer-escape.test.ts`.
- R70-1: the new `tests/components/segmented-tabs.caption-floor.browser.test.ts`.

## How the rows stack with the other lanes

`tools/applycheck.sh`, logged in `readings/applycheck.log`, applies to a throwaway index read from the base:
- Each row applies alone, and so does `cure.patch`.
- dock-1112's `cure.patch`, rings-1121's `cure.patch` and capsule-fission's `cure-over-1121.patch` each apply with this lane's `cure.patch` in both orders.
- capsule + rings + ours and dock + rings + ours apply in both orders.
- capsule-fission and dock-1112 do not apply together (`dock/styles/capsule.css`), with or without this lane. That is theirs, and the landing seat in `driver/release/land-1121-2/` is recutting them now.

No file is shared with dock-1112 or capsule-fission. With rings-1121 the shared file is `slider/styles.css`: rings changes the ring rules (around lines 201, 258, 312 and 379 on), and this lane changes the coarse block (113-190). They meet in no hunk. Points where they touch in meaning:
- **rings-1121 and the Slider's focus ring (the 6 %-alpha complaint).** Rings row 137 draws the Slider's ring as an outline in `--focus-ring-color` at full strength: the track for a single thumb, and the focused end for a range. Its LANDING reads the Slider track's ring at 1.97-2.11 on the base and 9.85-15.16 on its cure in light, and 1.74-2.04 then 4.61-8.05 in dark. A range's end reads 2.82-2.86 then 9.96-12.12 in light, and 2.70-3.23 then 3.80-5.08 in dark (Chromium; WebKit within 0.2). That meets the complaint: the 6 %-alpha shadow is gone, and every reading clears the 3:1 a focus indicator needs. This lane does not duplicate the ring. The thumb's `::after` target paints nothing, so it does not touch the ring.
- **dock-1112 and capsule-fission** change the dock's capsule, separators, tab seats, press handling and the capsule's seats. They do not touch `adaptive-legibility.css` or the static arm, and this lane's static-dock readings are on the base without them. With either applied, a static dock's nested fills still resolve at the dock (the R70-2 rule is on `.glass-dock[data-backdrop-mode="static"]`, which neither renames).
- **Escape and the dock.** GlassDock's and ExpandableContainer's own Escape handlers ask whether an open `[data-dismissable-layer]` exists before they act, and they bail when one does. A glass layer now also marks the key, so they see `defaultPrevented` as well. The shortcut registry already returns early on `defaultPrevented`.

## The witnesses

Every reading is v11.2.0 / base / cure: each branch's own build of the witness page (`tools/w`, built by `tools/build.sh` into `trees/t/w-dist-<branch>`), served by a route on a fake host. Chromium 149.0.7827.55 and Playwright WebKit 26.5, headless, one browser per run, a fresh context per cell, everything closed in `finally` (`tools/probe.mjs`, `readings/{chromium,webkit}.json`, `tools/summ.py`). The base and v11.2.0 read the same in every cell below.

### R70-2, a static dock (`dock` cell)

The page sets sci's /svf docks as /svf sets them (`orientation="horizontal" shape="pill" backdrop-mode="static" :collapse="false" fit-content anchor="start"`): Show and Rural SegmentedTabs, the NSLP range Slider, a Region Select with a By SegmentedTabs, and a fourth dock with a Switch, a single Slider and a quiet Button. "Paper" adds atlas's rule word for word (`:root { --dock-paper: var(--card) } .glass-dock[data-backdrop-mode="static"] { --glass-veil-ink: var(--dock-paper) }`). "Default" is glass's own ink. Each figure is the per-channel median of the surface's box, so a label is the minority, and the ratio is WCAG contrast against the plate. "Edge" is the darkest pixel in a band from 2 px inside the indicator's bottom to 3 px below it, which is its rim and shadow.

Chromium, v11.2.0 → cure:

| | light, default | light, paper | dark, default | dark, paper |
|---|---|---|---|---|
| plate | `#e8e0d6` | `#fcf4eb` | `#32261e` | `#362a22` |
| segmented track on plate | `#d5cdc2` 1.204 → `#fdf5ec` 1.211 | `#e7dfd5` 1.211 → `#fdf5ec` 1.009 | `#2d2218` 1.058 → `#352a22` 1.052 | `#31261d` 1.060 → `#352a22` 1.004 |
| Select trigger on plate | `#dbd0c1` 1.164 → `#fdf5ec` 1.211 | `#eadfd2` 1.206 → `#fdf5ec` 1.009 | `#322216` 1.040 → `#352a22` 1.052 | `#352519` 1.057 → `#352a22` 1.004 |
| Select trigger's backdrop-filter | `blur(14px) saturate(1.5)` → `none` | same | same | same |
| Select hover on plate | 1.185 → 1.190 | 1.230 → 1.232 | 1.037 → 1.053 | 1.053 → 1.066 |
| indicator fill on track | 1.392 → 1.047 | 1.167 → 1.047 | 1.199 → 1.078 | 1.138 → 1.078 |
| indicator edge on track | 1.140 → 1.201 | 1.134 → 1.201 | 1.008 → 1.000 | 1.013 → 1.000 |

WebKit 26.5, v11.2.0 → cure: track on plate 1.204 → 1.211, 1.211 → 1.007, 1.043 → 1.060 and 1.056 → 1.004. Trigger 1.157 → 1.211, 1.190 → 1.007, 1.043 → 1.060 and 1.060 → 1.004. Indicator on track 1.393 → 1.047, 1.167 → 1.047, 1.192 → 1.078 and 1.142 → 1.078. Edge on track 1.135 → 1.215, 1.137 → 1.215, 1.000 → 1.000 and 1.000 → 1.000. The trigger's blur goes to `none` in both engines.

Unchanged in both engines, in all four columns, to within one level per channel: the plate itself, the Switch, both Slider tracks, the quiet Button, the indicator's own fill (`#fdefdd` light, `#3c2f23` dark), and the tab labels (selected at full ink, the others muted).

- **Red → green.** On v11.2.0 the track and the trigger paint the quiet veil over the plate in both inks (with paper, 1.21:1 darker than the paper; sci measured 1.29:1 on its own paper), and the trigger samples the backdrop. On the cure, with paper they are the paper (1.004-1.009), and with the default ink they are the card. Nothing nested has a backdrop-filter.
- **The look to rule on.** With glass's default ink a static dock's plate is the veil over the card, so in light the wells now read as the card, a step *lighter* than the plate (1.21:1), where a live dock's wells read darker. With either ink the selected segment's fill sits 1.05:1 (light) or 1.08:1 (dark) on its track, down from 1.17-1.39 and 1.14-1.20. In light its lower edge reads 1.20:1 on the track, up from 1.13-1.14. In dark it reads 1.00, as before (1.00-1.01). The selection is still carried by its label (full ink against the muted others) and its lift. R70-4 (the indicator's own edge on a paper plate) is the 11.3.0 answer. This lane flags the step and leaves it to the critic: the row does what R70-2 and the corrected comment say, and a lighter well is the card at level 0.
- `tests/styles/dock-static-nested.browser.test.ts` reads each of the seven plate tokens and `--control-surface-bg` inside a static dock as the card, and the six blurs as `none`. It covers light and dark, with the default ink and a page's own, and checks that the hover is not the card. It is red on the base (8 failures) and green on the cure in Chromium. It did not run in WebKit: see Suites.
- `tests/styles/dock-static-edge.test.ts`'s new block holds the duplicated recipes to `:root`'s byte for byte. Its two recipe tests are red on the base and green on the cure.

### R70-6, the thumb under a coarse pointer (`slider` cell)

The page is 390 × 844 with `hasTouch` and `isMobile`, and `(pointer: coarse)` matches in both engines. Sliders are 9rem wide, as sci's is: a range at both ends of its travel `[0, 6]` (sci's rest), a range one step apart `[3, 4]`, and single thumbs at 0 and at 3.

- **Painted size:** 20 × 20 on every branch and engine. The box is 44 px tall on every branch.
- **The target**, read from `getComputedStyle(thumb, "::after")` and `elementFromPoint` at ±12, ±18 and ±21 px along the track and ±20 px across it:
  - v11.2.0: a single thumb has no `::after` (`auto`), so 18 px beside it is the track. A range's ends at the ends of the travel have `left: 0; right: 0`, a 20 px target, so 12 px inward is the track.
  - Cure: every thumb's `::after` is 44 px wide (for example `0px / -24px` at p = 0 and `-12px / -12px` mid-travel), and every inward and cross point within 21 px is the thumb, in both engines. In sci's dock the NSLP ends at 18 px inward read the track on v11.2.0 and the thumb on the cure.
- **A tap 18 px beside a thumb** (`touchscreen.tap`):
  - WebKit, v11.2.0: the value jumps to the finger: `[0, 6]` → `[1, 6]` and `[0, 5]`, a single thumb 0 → 1 and 3 → 4 or 2.
  - WebKit, cure: the tap takes the thumb and the value stays.
  - Chromium: the value stays on both, since glass's held touch press does not slide on a still tap there. The hit tests above are the reading.
- **Ends one step apart.** On the cure the upper end's target lies over the lower end's disc: `elementFromPoint` at the lower end's centre returns the upper thumb. A tap there focuses the lower end in both engines (`close#0@0` → `thumb0`), and so does a tap 6 px past it. In the CSS-only variant (Slider.vue at the base, `readings/chromium-cssonly.json`) the same taps focus the upper end. So `nearestThumb` is what makes them right.
- **Tests.** `tests/components/slider.touch-target.browser.test.ts` (start, mid, end and a range; 44 px target, 20 px disc, inside the box, the thumb 18 px to either side) is red on the base for all four and green on the cure in Chromium. `coarse-target.test.ts` is restated and passes.

### R70-6, Escape (`escape` cell)

The page adds three `window` keydown listeners on mount, before anything opens. The first is PlaceSheet's (`!e.defaultPrevented` closes the panel). The second is ToolDocks' (closes whether or not the key was handled). The third logs `defaultPrevented`. Each case opens a layer with a pointer and presses Escape once. `place` is the panel on the page; `sheet` is the same inside a glass Sheet (reka's Dialog). The results are the same in both engines.

| Case | v11.2.0 and base | Cure |
|---|---|---|
| `place/select`, `place/popover`, `place/menu` | layer closed, panel closed, `dp=false` | layer closed, panel open, `dp=true` |
| `place/sub` (submenu open) | menu closed, panel closed, `dp=false` | menu closed, panel open, `dp=true`; a second Escape closes the panel (`dp=false`) |
| `sheet/select`, `sheet/popover`, `sheet/menu` | layer closed, Sheet open, panel closed, `dp=false` | layer closed, Sheet open, panel open, `dp=true` |
| `sheet/sub` | menu closed, Sheet open, panel closed | menu closed, Sheet and panel open; a second Escape closes the Sheet and the panel (the Sheet rider) |
| `cmd` (CommandDialog) | dialog closed, panel closed, `dp=false` | dialog closed, panel open, `dp=true` |

- ToolDocks' listener closed in every case on both, as it ignores the mark. That is sci's to change (`SITES.md`).
- reka's own stack already kept a Sheet open under a Select, Popover or menu on v11.2.0. Only the page's listener closed the lower surface.
- `tests/components/_shared/layer-escape.test.ts` (happy-dom) covers a Popover, a Popover kept open by its `escapeKeyDown` listener, a menu, a Select over a Popover (the Popover stays open) and a CommandDialog. In each it asserts the page listener hears the key marked, and that `escapeKeyDown` fires once. It is red on the base (5 of 5: the page heard `false`) and green on the cure. The existing Escape tests (`menu/contract`, `command.contract`, `popover.contract`) pass on the cure.

### R70-1, the caption floor (`tabs` cell)

The same on v11.2.0, the base and the cure, in both engines:

| Case | `(pointer: coarse)` | `--type-caption-floor` | tab font-size |
|---|---|---|---|
| mouse, 390 | no | .875rem | 14px |
| finger, 390 | yes | .875rem | 14px |
| mouse, 390, behind sci's slice | no | 0.75rem | 12.179px |
| finger, 390, behind sci's slice | yes | 0.875rem | 14px |
| mouse, 1280 | no | .75rem | 16px (the tab reads `--type-small` at 640 px and up) |
| finger, 1024 | yes | .875rem | 15.36px (the same) |

The slice row reproduces sci's 12.18 px. The fix is on sci's side: carry glass's `(width < 768px)` block, which holds this one token. `tests/components/segmented-tabs.caption-floor.browser.test.ts` is green on v11.2.0 and on the cure in Chromium. It goes red under each of two mutations of v11.2.0's light-dark.css: without the width block, the mouse case fails; without the coarse block's caption floor, the finger-behind-a-slice case fails, since its slice is built from the sheet's own sizing floor and coarse block. The other cases stay green under each mutation.

### Suites

- vue-tsc `--noEmit` passes on the cure for `tsconfig.json`, and for `tsconfig.test.json` none of its errors are in the files this lane wrote.
- vitest (`--maxWorkers=2`), the whole unit suite: the cure fails 39 tests in 12 files. All 39 fail the same way on the base: they read `docs/`, `dist/`, the built demo or sibling repos, which the archive tree does not have (`easing.contract`, `FourierField.smoke`, `drive-tokens`, `tests/docs/*`, `tests/gates/*`, `public-surface.spec`, `backdrop-prefix-normalization`, `dissolve`). The base run also fails this lane's five Escape tests, and an export check that its own method tripped (escape.ts was left in the tree, unexported). The cure fails nothing the base passes.
- The browser config, all six files, passes 59 of 59 in Chromium.
- The browser config in WebKit (`GLASS_BROWSER=webkit`) did not run. It was queued at 04:51 on 2026-12-07 and stopped at 05:23, still waiting for the WebKit lock, which another lane held through the wait (`readings/webkit-tests.log`). The WebKit probe readings above cover every row's witness; the three new browser tests have not been run in WebKit.

## For the changelog

One line per row, in landing order, for 11.2.1's section:

- In a dock with `backdrop-mode="static"`, the controls inside it rest on the dock's own plate. A SegmentedTabs track or a Select trigger is the dock's colour instead of a second, darker veil, and nothing inside it blurs what is behind the dock. Hovers still show.
- On a touch screen every Slider thumb has a target 44 px wide and as tall as the slider, at every point of its travel, a range's ends included, and its painted size is unchanged. When a range's two ends sit close, a tap goes to the nearer one.
- One Escape closes only the top layer. A Select, Popover, menu, submenu or Command list now marks the key handled before any `window` listener on the page hears it, so a page panel that closes on an unhandled Escape stays open.
- (R70-1 ships no change. If the section lists tests, it reads: "A test holds SegmentedTabs' 14 px label floor at 390 px under a mouse and under a finger.")

## Disk

- Deleted: `trees/t/w-dist-cssonly` (920K), logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` at 04:51:35.
- Kept for the critic and round 2: `trees/t` (35M with its witness builds), as `ROOT.md` lists. Remove `w-dist-*` and `w-src` once the critic has read them. The permission check refuses `rm -rf` on lane trees, so the tree itself is left for the desk.

## The orchestrator's ruling at the close (2026-12-07 05:59)

The lane closed after one round. Round 1 holds after fixes (`critique.md`): nothing blocks, and every row reads red on v11.2.0 and green on the cure in both engines. The part-2 landing had already read its head without this lane (`driver/release/land-1121-2/LANDING.md`, "Not yet"), so the four rows land in the 11.2.1 landing's third part, over its head `fb4c2e290` or later. The third part makes these five fixes as it lands them:
- **S1, R70-2's changelog line.** It says what holds in both inks: the controls inside a static dock rest on the card under the dock's ink, with no second veil. The critic's ruling on the look stands for 11.2.1. SITES tells sci that the paper look comes with atlas's paper rule, which sits on atlas's 8.0.0 line and not in the 7.0.0 sci pins. Without that rule, the wells read a step lighter than the plate.
- **S2, Escape.** Tooltip and HoverCard take the same hook, since both close through reka's DismissableLayer. The critic's tooltip-over-Popover cell is the witness: red before and green after, in both engines. The hook finds its layer in the order `matches`, then `querySelector`, then `closest`, so a non-portaled Popover inside a Popover marks its key. Each fix gets a unit case. If either needs more than the hook at its call sites, the line narrows to what the cure does, and the rest goes to ROOT's riders.
- **S3, the Slider's ring.** SITES says 11.2.1 ships it only if rings lands in 11.2.1. Otherwise the line moves to the release that carries it.
- **S4, parsimony.** A static dock's own `--glass-level` is 0 by its meaning and is never set above it. The row sets `--glass-plate-*: var(--card)` on the static dock, as `[data-surface="opaque"]` does in `surface-axis.css`, and drops the seven copied recipes and the byte-parity walker. The lane's browser test is the witness, read again in both engines, light and dark, with both inks: all seven plates read as the card.
- **S5, the record.** The landing's LANDING states the base it lands on, the files rings also changes (`SelectContent.vue`, `leaving-popper.ts`), the liquid fill's lost backdrop blur in a static dock, and which handlers see `defaultPrevented`: ExpandableContainer's registry handler does, and GlassDock's element-level key handler, which runs first, does not.
- **Notes,** recorded and not built: a Popover its host holds open with a constant marks every Escape, and layers in shadow roots are not counted. No consumer does either.
