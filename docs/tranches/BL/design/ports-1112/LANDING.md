# Ports: landing (round 3)

Every patch is in `patches/`, one per row, source and tests only. Each applies with `git apply` from the repo root.

The heads read are:
- release/11.1.2 at `7d760cd54` (11.1.4);
- release/11.2.0 at `d515ec44b` (11.2.0-rc.3).

The readings behind each state are in ROOT.md. `record/r3/landing-order-check.txt` holds the two orders below, each applied in sequence on its head with this round's cuts.

The landing seat runs `git apply --check` for each patch on the head as it then stands. If a cut no longer applies, it re-cuts that hunk and runs the row's own test (named in the patch) before landing.

## Landed

Rows 46, 49, 50, 55 and 56 landed on release/11.1.2 (`9d02f4ae9` to `c61bad04b`) and shipped in v11.1.2. Nothing more is owed on them here. Row 56's root is routed below.

## Ready to land

There are two orders, one per release. A fix may ride the next 11.1.x patch; 52b and 146 ride 11.2.0 only.

- **11.1.x (the fixes)**, on release/11.1.2: 44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a. All apply in that order on `7d760cd54`.
- **11.2.0 (rc.4 or later)**, on release/11.2.0: 44, 45 (the rc.3 cut), 47, 48, 51, 52a, 52b, 53, 54, 60, 61, 62, 64a, 146 (the M-12 cut). All apply in that order on `d515ec44b`.
- **If the fixes land on 11.1.x and merge forward into release/11.2.0**:
  - `src/components/command/CommandInput.vue`: take rc.3's whole file (M-12's). rc.3's field already floors itself, so row 45's Command hunk has nothing to do there.
  - `tests/components/select/coarse-touch-floor.test.ts`: take the rc.3 cut's file (`45-select-coarse-floor.over-rc3.patch`), which holds the trigger and leaves the field to M-12's own test.
  - `useDockState.ts`: any conflict there is 11.1.4's own (`da59e2d5d` against M-10 and M-13), not this batch's. Row 64a's early return sits in the fold timer, apart from 11.1.4's hover wait, and applies on both heads.
  - Row 52a's files have no commits on either branch since their merge base (`330a187a5`), so it merges forward as cut.
  - Rows 51, 54 and 64a merge over M-9, M-25 and M-10/M-13. Each was read applying on rc.3 as cut.

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 44 | `44-select-chevron-own-trigger.patch` | ready to land (a fix): unit and both engines RED on each head, GREEN on the row | `SelectTrigger.vue`, which 45 and 52a also edit, after it. |
| 45 | `45-select-command-coarse-floor.patch` (11.1.x); `45-select-coarse-floor.over-rc3.patch` (11.2.0) | ready to land (a fix): both cuts read in both engines on their heads | Cut over 44. On rc.3, M-12 (`fbb8282c8`) owns `CommandInput.vue` and floors its own field, so rc.3's cut is the trigger alone. |
| 47 | `47-indicator-layout-pixels.patch` | ready to land (a fix): both engines, both heads | No other row or rc.3 row shares `useSelectionIndicator.ts`. |
| 48 | `48-disclosure-armed.patch` | ready to land (a fix): both engines, both heads | None. |
| 51 | `51-dock-cap-scroll-timeline.patch` | ready to land (a fix). Firefox 151, the fault's engine, read by the critic (`record/critic-r2/f-cap.json`, `f-cap-nt.json`): the run's start rounds at 8 px 24 px on h4's base and rests at 20 px 24 px with the row, with no animation attached, on h4's chain and rc.3's. Chromium and WebKit read no change | M-9 (`8f74af564`) on `run.css`: applies. The dock lane (B5) takes it. |
| 52a | `52a-no-overshoot-past-panel.patch` | ready to land (a fix), for 11.1.x and 11.2.0: both engines, both heads. Each of the six lines that borrowed the punch curve is on the panel's own clock or on `--ease-out` at its own length; the chevrons turn on the present spring's clock. Row 178 closes with it | Cut over 44 and 45 (`SelectTrigger.vue`'s comment). The punch alias is in `scheme-motion.css`; BM-3 (B23) stacks over it, and BM-9 removes the token in 12.0.0. `DESIGN.md` changes with it (`:82`, `:122`, `:127`, `:317`). |
| 52b | `52b-selected-chip-fill-and-rim.patch` | ready to land for 11.2.0 as a **new default**: on a pointer pick the rim, fill and label tween together in both engines, both heads, both themes, where round 2's cut and the heads jump. The label keeps 9.5:1 / 8.4:1 | None in rc.3. It is apart from 52a, so either can land alone. It touches the shared control register (`control-surfaces.css`, `defined.css`): every control surface's rim now paints from a registered colour, and each resting rim reads as before in both engines (ROOT, `rest-rim`). |
| 53 | `53-static-dock-hairline.patch` | ready to land (a fix): both engines, both heads | None. B5 takes it. |
| 54 | `54-pager-never-run-destination.patch` | ready to land (a fix): both engines, both heads. No `max-content`: the critic's long-pager reading is the same with and without it. Its narrowed clip also lets a glass `Button` or toggle chip in a dock fill its whole face (SITES) | M-25 (`e25bcad7d`) on `PagerDots.vue`: applies. B5 takes it. |
| 60 | `60-dock-compact-slop.patch` | ready to land (a fix): both engines, both heads. It adds no scroll width at 360, 390 or 430 | None. |
| 61 | `61-aurora-fallback-ellipse.patch` | ready to land (a fix): both engines, both heads | None. |
| 62 | `62-paper-grid-knob.patch` | ready to land (a fix). It adds no public name | None. |
| 64a | `64a-dock-holds-under-resting-pointer.patch` | ready to land (a fix): both engines, both heads | `useDockState.ts`: 11.1.4's `da59e2d5d`, M-10 (`c8740ebb0`) and M-13 (`300a377b1`). It applies on both heads, and 11.1.4's persistent-hover tests pass on both chains. |
| 146 | `146-range-end-and-command-field-rings.patch` (the 11.1.x cut, read on 11.1.4, kept in case the release seat takes it there); `146-range-end-and-command-field-rings.over-M-12.patch` (11.2.0) | ready to land for **11.2.0**: both engines, both heads, both widths. A mouse press and release, a tap or a crossing drag leaves neither end `:focus-visible` and draws no ring; the first key brings the ring back. The ring's contrast over the fill side, and the palette ring in light, are routed to B9 (below) | Over the slider tint (`0ccdc117a`) and M-12. No slider lane patch exists (`design/slider-1112/` was never made). It carries row 210's press half at its root in `Slider.vue`, so the slider lane does not build that half again; row 210's forced-colours half stays with it. |

**Row 52b's CHANGELOG line** (11.2.0, under its changes, not its fixes): "The selected toggle-group item fills at 20 % (24 % on hover) with a 55 % rim, up from 12 % on the shared rim. Its rim and label now ease in with the fill."

**Row 146 moves the focused-end ring from 11.1.2 to 11.2.0.** CLASSIFY §3 told atlas, and section 8 kept for Home Assistant, that from 11.1.2 a two-value range rings its focused end. It is not in 11.1.2 or 11.1.3, nor in 11.1.4 as release/11.1.2 holds it now. It rides 11.2.0, so both are told that, and that it shows on keyboard focus only (SITES.md).

## Routed, with the reason

| row or read | where | reason |
| --- | --- | --- |
| 57 | the dock lane (B5) | No RED on either head. A ring-off pager's active end dot reads whole in both engines with paint containment in place. Its test reads the rule, not the paint. Land it against a page that shows the cut. |
| 64 (b), a hover note's link by keyboard | menus (B6) | Tab skips the note's content in Chromium on both heads. A cure needs a choice of how a hover note takes focus. |
| 64 (c), a Sheet sampling twice | surfaces (B4) | The sheet's backdrop sampler sits over the graded halo's, on the same box, at opacity 1. |
| 64 (d), the tab pill against its track | rings (B9) or controls (B10) | 1.53 / 1.02 in Chromium and 1.36 / 1.03 in WebKit (light / dark). Raising it changes a fill default. |
| 146's ring over the fill side | rings (B9), with the palette's ground | By keyboard, 2.24 to 2.63:1 at its lowest in Chromium and 1.64 to 1.91:1 in WebKit (light to dark), under 3:1 at 21, 2, 33 and 9 of 72 angles, all over the fill side. Under forced colours in Chromium it meets the fill's own `Highlight` there (1.07:1 at 22 angles). The ink is the house perimeter rung, so the lift is the rings lane's. |
| 146's palette ring in light | rings (B9) | 2.26 to 2.39:1 on the dialog's light plate over its scrim. No ink short of full foreground reaches 3:1 on that ground, so the ground is the rings lane's. |
| Row 210's forced-colours half (CSP15) | row 210's lane | Row 146 takes the press half only. |
| A long pager at the coarse floor | B5, or the pager's owner | 12 dots at 44 px make a 572 to 580 px pager, past a 360 to 430 px phone in a row or a dock seat, on both heads. Row 54 does not change its box. |
| Row 56's root | B4, row 167 | The detent recognizer takes capture at pointerdown. The critic's `sheet-label` cell is its RED. |
| The ✕'s rung against a sticky header | B4, row 69 | The critic's `sheet-close-z` cell. |

## Closed

| row | reason |
| --- | --- |
| 176 | The Carousel's dots are 44 × 44 at 360, 390, 430 and 844 on both heads in both engines, with the pager inside the page. Nothing to build. |
| 178 | LT-20's chevron timing on the stack. With 52a the Select's and the Accordion's carets turn 0 to 180° with no dip and nothing past 180°, in about a third of a second, in both engines. Closed with 52a. |

## Superseded files

These are kept for the trail and are not to be landed:
- `superseded/52a-no-overshoot-past-panel.r2.patch`, `superseded/52b-selected-chip-fill-and-rim.r2.patch`, `superseded/146-range-end-and-command-field-rings.r2.patch` and `superseded/146-range-end-and-command-field-rings.over-M-12.r2.patch` are round 2's cuts, which the critic held back. This round's cuts replace them.
- `superseded/52b-selected-chip-fill-and-rim.r3-notation.patch`, `.r3-registered.patch` and `.r3-longhands.patch` are this round's second, third and fourth cuts of 52b. WebKit still changed the rim in one frame with each (ROOT, row 52b).
- This round's first attempt cut 146 with a `data-press-focus` attribute that kept the rings off a pressed thumb while it stayed `:focus-visible`. It was replaced before any file here took it.
- `44-select-chevron-own-trigger.over-stack.patch`, `45-select-command-coarse-floor.over-stack.patch` and `52-no-overshoot-past-panel.over-stack.patch` were cut over sibling lanes that have since landed.
- `49-…over-repin-leave.patch` and `56-…over-repin-leave.patch` were alternative cuts for two of the early five, which have landed.

## After round 3 (2026-12-03 13:15)

Round 3's critic held the lane after fixes with one blocking item: row 146's test file failed `npm run typecheck` (TS2347 at 54:28, then TS2322 at 68 once the element was typed), which CI and the release workflow both run. Its three-line test fix (`record/critic-r3/tsfix.diff`) is folded into both 146 cuts; only the test file changes, so every browser reading stands. The new file's blob is `0802205`, the critic's.

- `146-range-end-and-command-field-rings.patch`: sha256 `609c832359efc5d1…`
- `146-range-end-and-command-field-rings.over-M-12.patch`: sha256 `db88445594e45a3d…`
- The cuts before the fix are `superseded/146-range-end-and-command-field-rings.r3-before-typecheck.patch` and `.over-M-12.r3-before-typecheck.patch`.

Read on an archive of release/11.2.0 at `d515ec44b`: the 11.2.0 order above applies in turn; `npm run typecheck` prints only the base's two errors (`@mkbabb/glass-ui/fourier-math` in FourierField.smoke.test.ts, which needs a built dist); `slider.range-end-ring.test.ts` passes 4 of 4. The tree was removed after the read.

Owed at landing, from the round 3 critique's notes: a CHANGELOG line for 52a (the token's value, the caret's turn of about a third of a second, the lines on the panel clock); SITES' 52b line qualified for Reduce Motion, where the rim, the fill and the label change in one frame on the house's reduced clock; SITES' slider lines agreed with the slider lane's 150 and 152 if both land together; gaggle's freshness sheet (Lamp.vue, side bottom at every width) corrected.
