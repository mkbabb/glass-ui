# The booking seat: every item's terminal

| field | value |
| --- | --- |
| seat | BUILD seat of the booking run `placement-1204` (the totality audit's launch order 16, launched 2026-12-04 16:08): round 1, then round 2 on its critic's six blocking items (section 10) |
| model | `claude-opus-5-5`, asserted from its own system identity |
| written | 2026-12-04: round 1 from 16:28 EST, round 2 from 17:00, by this Mac's clock |
| base | release/11.2.0 at `b172fbfed` (2026-12-04 10:31, rc.4's bundle-ratchet rebind over `0c8e590a6`), read from its git log first in `~/Programming/.glass-release-1120` with `git -C` only; re-read at 17:00 for round 2, still `b172fbfed` |
| items | the 282 keys of `TOTALITY.json`'s launch entry `placement-1204` |
| writes | this file; `OWNER-DOCKET.md` beside it; `../../../../waves/INDEX.md` (the release column, and rows for W-B.16 to W-B.19); `../../../RELEASE-TRAIN-PLACEMENT.md` (every train row added or changed, for the orchestrator to merge) |
| fences | no src, no test, no branch, no commit, no stage; no build, test or browser run; consumers read from their `origin/master` only |

The brief: for each of BL's band waves and wave pieces with no release, re-measure on release/11.2.0's head, retire what later releases met, place the rest in 11.2.1, 11.3.0, 11.4.0 or 12.0.0 with a lane, or retire it with its reason; give the rider rows their terminal; book or close the halves booked to the old "11.2.0" and "11.3.0"; number W-B.17's five new rows; rule BL's close; write the owner's docket note.

## 1. Base and measurement

The archive of `b172fbfed`, excluding `docs/`, was unpacked into `trees/r1-b172fbfed/` beside this file, made its own git root, with `node_modules` a symlink to the main checkout's; the readings below were taken there with `git grep`; section 8 has the tree's deletion, which the permission check refused. No build, test or browser ran: this seat books, and each lane reads its rows' defects in paint on its own base before building.

Each wave was re-measured by the symbols its spec names (the checks the blplan reader began), and by its §7, which says whether it removes a public name. Readings, as line counts under `src` unless named:

| check | lines | wave |
| --- | ---: | --- |
| `--toggle-tint` | 0 | W-0.2 |
| `--type-card-title` | 0 | W-0.9 |
| `data-reveal` (documented to sites in 11.1.1's CHANGELOG, `CHANGELOG.md:487-489`; written by the root export `vReveal`, `vReveal.ts:21`) | 50 | W-0.4 |
| the menu role's z rung in the overlay seam (`content.ts:44-48`; since `11cc55ea9`, first tagged v10.1.1) | present | W-0.4 |
| `truncate` in `ConfiguratorLayer.vue` | 3 | W-0.3 |
| `paper-aged` in MIGRATION.md | 0 | W-0.5 |
| `reference` in `TooltipContent.vue` (PopoverContent: 7) | 0 | W-0.10 |
| `.dock-layer--full` | 9 | W-0.12 |
| `--glass-bound` | 0 | W-0.1 |
| `--ink-perimeter` | 25 | W-0.1, W-H.1 |
| `--glass-veil-ink` | 22 | W-H.2 |
| `--glass-backdrop-luma` | 17 | W-H.1 |
| `--control-surface-blur` | 7 | W-H.2 |
| `--input-on-glass` | 7 | W-H.5 |
| `--dock-fg-on-aurora` | 14 | W-H.1 |
| `--glass-key-direction` | 5 | O-100 R-3 |
| `verify-ledger` (whole tree) | 0 | W-B.1 |
| npm scripts in package.json; proof scripts | 19; 0 | W-A.2 |
| `it.fails(` latches under tests | 5 | W-A.2 |
| `safe-area-inset`; root safe tokens | 5; 0 | W-E.1 |
| `until-found` (only `html-attributes.d.ts:63`) | 1 | W-K.9 |
| `GlassColorError` (defined, exported from no entry) | 9 | W-L.5 |
| value.js in the lock; on value.js's origin/master | 4.0.0; 4.3.0 | W-L.5 |
| `disableTransitions` in DarkModeToggle (default false at :19) | 3 | W-F.7 |
| `useAnisotropicExtent` | 0 | W-B.10 |
| `DotRing` (three internal importers, no export) | 8 | W-B.8 |
| TagsInput tombstone comments | 8 | W-B.7 |
| `--dock-morph-max-stretch`; `--dock-vertical-*` | 1; 9 | #47b |
| `data-dock-state`; `data-dock-seat` | 0; 0 | #47a, W-I.2 |
| cut cap tokens (`--dock-cap-rest`, `--dock-cap-cut`, `gl-dock-cap-*`) | 42 | W-I.1 |
| `var(--focus-ring-shadow`; `--dock-ring`; `--shadow-focus-ring` | 14; 23; 1 | W-K.4 |
| `GrayText`; `forced-colors` | 0; 41 | W-K.4, O-104 (6) |
| `--skeleton-shimmer-delay` | 0 | O-104 (16) |
| `./accordion`, `./alert`, `./skeleton` in exports | 0 each | O-93, O-104 (19) |
| `(hover: hover)` and kin | 27 | W-I.3 |
| `glass-reveal-out`; `disclosure-open/close`; `--disclosure-content-size` | 3; 4; 4 | W-F.2 |
| `"destroyed"` handling | 5 | W-G.2 |
| `backgroundCanvas` in the dock | 5 | W-G.3 |
| Command `update:open` | 2 | W-K.2 |
| Chip `mode`; `ChipMode` | 18; 4 | W-E.6 |
| `--configurator-stage-min` | 5 | W-E.14 |
| `--radius-panel`; `--radius-strip`; `--radius:` declared | 13; 6; 1 | W-E.8, W-C.4 |
| `DISSOLVE_DIALECTS` | 2 | W-C.2 |
| Sheet `side` "left" and "right" (`SheetContent.vue:74`, `detents/use.ts:122-124`) | present | W-F.5 |
| `velocityGate`; `WARP_RESPONSE` | 6; 10 | W-F.3, W-F.1 |
| `AuroraMedium` crayon or pastel | 15 | W-G.4 |
| `transitioned` | 19 | W-K.7 |
| `.tw-accessible` / `.tw-reserve` | 3 | W-K.10 |
| `tw-animate-css` | 7 | W-L.3 |
| `:host` in src/styles | 0 | W-K.1 |
| `font-display: optional`; `swap` | 5; 9 | W-E.11 |
| print layer `src/styles/print.css` (shipped `9cbb5a314`, 11.1.2) | present | W-E.13 |
| `contain: paint` | 11 | W-E.2, O-61 R-1 |
| `--ui-scale` | 55 | W-E.7 |
| `--collapsible-gap` | 2 | W-F.4 |
| `segmented-indicator--js`; `music-staff-strike` | 2; 2 | W-F.6 |
| `text-wrap: balance` (shorthand) | 11 | O-74c G-2 |
| `--z-tooltip: 120` under `--z-popover: 130` (`scheme-motion.css:185-186`) | present | O-154 |
| `data-glyph`, `data-presence`, `follow`, `no-snap`, `.plate` | 0 each | W-B.17 (all on `bl/intent/proto`) |
| SelectItem slots: default and `description` only (`SelectItem.vue:88-90`) | 2 | O-341 (7) |
| LabeledSlider slots: `error` only (`LabeledSlider.vue:49`) | 1 | O-342 (7) |
| MetricStack props: `density` only (`MetricStack.vue:10`) | 1 | O-337 |
| SegmentedTabs `semantics` with no link mode | present | O-337a |
| pointer handlers under `components/carousel` | 0 | O-350 (6) |
| toast de-duplication | 0 | O-355 G-9 |
| Safari's `AllowRemoteAutomation` (plist mtime 2026-11-04 11:16) | true | OW-3, W-A.6 |

No wave in the brief's list was met whole by a later release. Met in part: W-0.4's menu-contract wait (11.1.2), W-0.10's Popover half (11.1.0), W-E.13's deck `@page` (10.1.4) and print layer (11.1.2), W-I.3's CSS half (O-161), W-A.2's gate collapse (BI and BK), and the "ahead of it" rows INDEX lists. W-E.13 is retired as met; the others carry their remainder.

## 2. The inbound critiques and the last-ten findings, read against the brief's list

All 26 files of `audit/inbound-critiques/` and `audit/last-ten/FINDINGS.md` were read by subject against the list of halves, with a grep for every booking to the old numbering (`11.2.0`, `11.3.0`, "next minor", "later minor").

- **Confirmed at source**, each with its booking in section 3.4: the carousel's mouse drag (atlas's last-ten §6 and 11.1.0 re-read GF-6, which asks for a pointer path that writes the scroll position and releases into the snap with the drag's velocity); the drag-to-close sheet (atlas's phone audit §6, "every bottom sheet follows a downward drag and closes past a threshold, with a grip shown when that gesture is available"; re-read G-6); MetricStack across and SegmentedTabs' links (speedtest's two ask files); R-02 and R-03 (color-for-glass); LT-6, LT-7, LT-15 and the three reads (last-ten's table, whose release column the seat proposed and O-354 placed).
- **One half no row names, found here:** O-348 (3), a long press on an icon-only control fires it and shows no name (Tooltip has no touch path). O-348 booked it to the old "11.2.0" with "W-B.17's intent grammar"; atlas's phone audit §3 and its 11.1.0 re-read (G-3) both list it; no train row, brief or TOTALITY item names it. Booked as T-50 (B28, 11.3.0), on M-25's long-press path, with the dock's icon-only seats read in B19.
- **Bookings to the old numbering that already have a row:** the dock's fixed hold before the fold, a dwell linger (atlas GF-5; T-7); the theme seat that splits from the dock (color C-05, fourier; M-26 in 11.2.0); speedtest's stacked swap, accepted for "11.2.0" as O-343 (bm6-presentations, F-4's lane); the Metric voice (T-17); the primary Button's intent (row 191); the dock tab's glyph (row 199); the measured-block tween (W-I.8's width glide, T-1, and W-B.17's follow, F-29). atlas's carry list books its u/dp line as one intake for "11.2.0" (O-217, O-226); TOTALITY routes both.
- **Nothing in `valuejs-popup-marks-2026-11-15.md`** is booked to either old number.

## 3. Every item key with its terminal

282 keys, every one with a terminal: 246 booked, 29 retired, 3 closed, 2 written, 1 drafted, 1 ruled. Every B27 and B28 row (11.3.0) moves to 11.4.0's lane for its files if it misses 11.3.0's cut; the train file's section 7 asks the orchestrator to rule their seats before rc.5's letters go. "booked" names the release, the lane and the train row (rows 225 and up are 11.2.1's; T-, F- and Z- rows are in `../../../RELEASE-TRAIN-PLACEMENT.md`). "retired" and "closed" give the reason and the evidence. "ruled", "written" and "drafted" name the record that holds the outcome. Line counts are `git grep` on `b172fbfed`.

### 3.1 The band waves and wave pieces (89)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `BL-W-0.1` | booked | 11.4.0 | B29 `bl-1140-material.js` | F-19 | D3's minor-lawful part, re-derived over 11.3.0's plate (T-4). At b172fbfed `--glass-bound` has 0 lines and `--ink-perimeter` reads 0.48 (25 lines): not met. Token values only; each named in the CHANGELOG. |
| `BL-W-H.2` | booked | 12.0.0 | B32 | Z-18 | `--glass-veil-ink` (22 lines) and `--control-surface-blur` (7) leave; OW-8's glance is decided with the blur register (Q-26). |
| `BL-W-H.1` | booked | 12.0.0 | B32 `bl-1200-material.js` | Z-18 | Removes `--dock-fg-on-aurora` (14 lines) and changes `--ink-perimeter`'s role; with the low-blur register (Z-13). |
| `BL-W-D.1` | booked | 12.0.0 | B34 | Z-20 | The owner's 2026-09-23 colocation edict; subpath moves are breaks. The three missing subpaths (`./alert`, `./skeleton`, `./accordion`, 0 lines each) are additive and go first, in T-33. |
| `BL-W-0.2` | booked | 11.4.0 | B29 | F-20 | `--toggle-tint` has 0 lines under src at b172fbfed: not met. Additive. |
| `BL-W-0.3` | booked | 11.2.1 | surfaces-1121 | 225 | `truncate` still on ConfiguratorLayer.vue (3 lines) at b172fbfed. A cut label is a measured fault (fourier, keyframes), so a patch. |
| `BL-W-0.4` | booked | 12.0.0 | B33 `bl-1200-overlay.js` | Z-19 (row 226 met) | The z leg is met: since 10.1.1 (`11cc55ea9`) the overlay seam gives the menu role `z-popover` (content.ts:44-48). The rest is the register's move off `data-reveal` (50 lines under src), a public rename: 11.1.1's CHANGELOG (CHANGELOG.md:487-489) documents `data-reveal="overlay"` on a site's own `.glass-reveal` element, and the root export `vReveal` (src/index.ts:515) writes `data-reveal` (vReveal.ts:21). The spec's "never published" (W-0.4.md:102) was true at 10.2.0's writing and not since. It rides Z-19 with its MIGRATION row; B24's census reads it (Z-27). |
| `BL-W-0.5` | booked | 11.3.0 | B16 | T-32 | MIGRATION.md at b172fbfed has 0 `paper-aged` lines and no variant table. Docs that ship in the package. |
| `BL-W-0.6` | booked | 11.3.0 | T-17 `bl-1130-marks-depth.js` | T-28 | A seeded layout is published behaviour, so this is the train's own reading, not an owner ruling: the 3.13.0 draw order restored with a MIGRATION row, in the lane that owns the Constellation files in 11.3.0, beside O-375 L1's Constellation props. (Round 1 cited W-0.6's header, `FORMATION-PROGRESS.md:48`, which rules O-62 and O-66 in a 10.x minor, not the seed order.) |
| `BL-W-0.8-rest` | booked | 11.3.0 | B19 | T-20 | W-I.8.md:241-243 hands the remainder back; additive parts here, its two breaks (`useDockSearch`'s scroll options, the summary's `aspect-ratio`) ride Z-15 in 12.0.0. |
| `BL-W-0.9` | booked | 11.3.0 | B16 | T-29 | `--type-card-title` has 0 lines at b172fbfed. One token added. |
| `BL-W-0.10-tooltip` | booked | 11.3.0 | B16 | T-30 | TooltipContent.vue has 0 `reference` lines; PopoverContent has 7 (O-178, 11.1.0). Additive prop. |
| `BL-W-0.12` | booked | 11.3.0 | B19 | T-21 | `.dock-layer--full` has 9 lines; decided on W-I.8's carrier (take the morph gate or strike the rule). B19's brief already names it. |
| `BL-W-A.1` | retired | — | — | — | A harness repair with no published surface. The owner's 2026-07-13 gates ruling (most gates are contrived) and the sworn 07-20 discipline (code and visual reads over process) set it aside; a release battery that meets a harness fault fixes it in that release's close. |
| `BL-W-A.2` | retired | — | — | — | Met in substance: the BI and BK collapse left 19 npm scripts and no proof-*.mjs at b172fbfed. Its residue, five `it.fails` latches, rides the waves that own their subjects: g-dock-lattice:977 (T-20), comment-ratio:209 (Z-20), radius-role-canon:484 (Z-21), engage-ladder:134 (Z-17), gl-excise:112 (13.0.0's W-G.1). |
| `BL-W-A.4` | retired | — | — | — | Retired as a wave: the GPU lane is how each viz lane reads already (B21's FourierField cells, B30's mount cells). The WebGPU floors, the chroma floor and the receipt fold into W-G.1 (13.0.0), which owns the pixel floors on WebGPU. |
| `BL-W-A.5` | booked | 12.0.0 | B34 `bl-1200-structure.js` | Z-20 | The exact-equality `.bundle-ratchet` still rebinds every release (b172fbfed is such a rebind). One per-subpath gate in its place cuts process, the direction the gates ruling asks for. |
| `BL-W-A.6` | booked | 11.3.0 | release-1130 (lists and records) | T-49 | Step 0 met: AllowRemoteAutomation reads true (plist mtime 2026-11-04 11:16, read 16:28 today). The owed cells are the owner's own reads in real Safari on the candidate (TOTALITY §6.6): safaridriver drives the Safari app, which has no headless mode, and his machine law bars headed browsers. The owner note asks him whether he lifts it for one serialized session under `guarded`; only then does a seat drive Safari. |
| `BL-W-B.1` | retired | — | — | — | A verifier over the ledger's terminals: a gate, set aside by the gates ruling; the 2026-12-04 totality audit walked the ledger, and this record gives every wave a terminal. |
| `BL-W-B.2` | drafted | rc.5's letters | the orchestrator | — | The reply letter (the value.js rows of September and October and lot-assay's dock rows, with landing releases) is drafted in section 7.3; the mail intake retires (sites write to INBOUND through their relays today). Its 7.0.0 `.btn-interactive` MIGRATION row rides T-32. |
| `BL-W-B.3` | retired | — | — | — | The totality audit (TOTALITY.md, 2026-12-04) carried every owner ask to a run; D-3's laws stand in the precepts repo. Nothing left to carry. |
| `BL-W-B.4` | retired | — | — | — | Retired into the owner note (OWNER-DOCKET.md, OW-7): each glance's subject rides its lane (the rim seat T-20; the confirm F-25; the slider's 44 px floor is M-15, on release/11.2.0 for rc.4 (`237e9fa69`); per-page aurora row 243; the overlay's stacked under-stamp, still at overlay-plate.css:347-350, Z-19's one cast). |
| `BL-W-B.5` | retired | — | — | — | Its own decision was RETIRE (V-A95, the reverse-drag black backdrop); the tracked drag e2e it added is a gate the gates ruling sets aside. |
| `BL-W-B.7` | retired | — | — | — | Its own decision was RETIRE (no consumer asks a tags field); the eight tombstone comment lines (src/index.ts:346, radius.css, bridges.css, control-edge.css) leave with W-C.2 (Z-20). |
| `BL-W-B.8` | booked | 11.3.0 | B16 | T-31 | Decided BUILD (fourier asked twice, O-59 and O-74); DotRing has 3 internal importers and no export at b172fbfed. |
| `BL-W-B.10` | retired | — | — | — | Its decision is a default with no code: the Σwidth denominator kept (OW-6's default, in the owner note). `useAnisotropicExtent` (0 lines) folded into W-I.6 as hallmark 1's candidate mechanism, no symbol owed (W-B.10.md:26); with hallmark 1 it is not built on the owner note's default (item 1), under the November restraint ruling, and returns only if he names the dock's growth among his morphs. |
| `BL-W-B.11` | retired | — | — | — | Its own decision was RETIRE (the salvaged canon body and emitter); nothing ships. |
| `BL-W-B.12` | retired | — | — | — | Its own decision was RETIRE (the IDIOM-CLEARED column); nothing ships. |
| `BL-W-B.14` | retired | — | — | — | RETIRE on OW-9a's default (seven old colour-register asks, none with a consumer), asked once in the owner note. |
| `BL-W-B.15` | booked | 11.3.0 | B19 | T-21 | R56 (the dock run's continuous glide) rides W-I.1's parts in T-21; R11 (a scripted page scroller) retires on OW-9b's default, in the owner note. |
| `O:O-278 (unrowed W-B.17 pieces)` | booked | 11.2.1, 11.3.0, 11.4.0 | B9, B11, B20, bm6-presentations | 236, 241, T-25, T-26, F-29 | None of the pieces is on release/11.2.0 (0 lines for `data-glyph`, `data-presence`, `follow`, `no-snap`, `.plate`); they sit on `bl/intent/proto`. The focus ring's tween (236) and the authorized fades (241) are cuts, so patches; the glyph and the no-snap check go with the plate in B20; presence and follow go with BM-6's presence (F-29). The dock seats already have their rows: their hover and current values ship in 11.3.0 through `--dock-control-hover-bg` and `--dock-control-active-bg` (T-5), and the move onto `.plate` stays in 12.0.0 (Z-12), as BL answered BM on 2026-11-27 (BM/BM.md §8, "BL's answers", the dock seats' plate). |
| `BL-W-C.1` | retired | — | — | — | Drivers, tools and captures are this tranche's durable records under the owner's 2026-10-06 rule (what must survive a run lives in the repo, never /tmp), and live-verify needs its captures beside the record. The wave's premise is reversed. |
| `BL-W-C.2` | booked | 12.0.0 | B34 | Z-20 | Tranche ids still narrate src comments (src/index.ts:346 and others); the comment sweep rides the file moves. `DISSOLVE_DIALECTS` (2 lines) leaves with Z-27. |
| `BL-W-C.3` | booked | 12.0.0 | B34 | Z-20 | Docs truth-up beside the moves; the generated value tables are dropped (a generator is process the gates ruling sets aside). |
| `BL-W-C.4` | booked | 12.0.0 | B34 | Z-20 | `--radius:` is still declared (1 line); removals need the major. #47b's dead dock tokens go earlier, with the redesign (T-21). |
| `BL-W-C.5` | booked | 12.0.0 | B34 | Z-20 | Browser targets and the dark authority change what a consumer's page does (safari16 targets still at 2 lines). |
| `BL-W-D.2` | booked | 12.0.0 | B34 | Z-20 | On W-D.1's shape; the demo half re-read against the rebuilt demo (its 40-file move list is stale). |
| `BL-W-E.1` | booked | 11.4.0 | bm6-presentations | F-30 | Only the deck stage and the Sheet read `env(safe-area-inset-*)` (5 lines); no root tokens. Additive tokens and a new default; the Toaster and ExpandableContainer are BM-6's surfaces. |
| `BL-W-E.2` | booked | 12.0.0 | B35 `bl-1200-parts.js` | Z-21 | Its geometry half removes `position: relative` from the rungs (a break). Its containment row, O-61 R-1, is a fault and goes first (row 229, 11.2.1). |
| `BL-W-E.3` | booked | 12.0.0 | Z-3's lane (BM-10) | Z-24 | BM-10 rebuilds detented sheets as a native snap scroller in 12.0.0 and 11.x keeps today's engine (BM-10.md:24); a resolved ladder built twice is waste. `--dock-reach` has 0 lines. The peek floor (O-137) is a fault and goes first (row 248). |
| `BL-W-E.4` | booked | 12.0.0 | B33 `bl-1200-overlay.js` | Z-19 | Removes DialogContent's `scroll`, `--z-fullscreen` and `useModalShortcutBarrier`; with the top layer (O-358 (2), LF-6). Its fault riders go first in 11.2.1 (rows 246, 247). |
| `BL-W-E.5` | booked | 11.4.0 | bm6-presentations | F-28 | No first-owner viewport in Toaster.vue at b172fbfed. Behaviour changes with no removed name; with BM-6's presence and O-355 G-9. |
| `BL-W-E.6` | booked | 12.0.0 | B35 | Z-21 | Chip's `mode` (18 lines) and `ChipMode` (4) become booleans: a break. |
| `BL-W-E.7` | booked | 12.0.0 | B35 | Z-21 | `--ui-scale` still multiplies control text (55 lines); pads, coarse type and the display floor move together, with LF-1's base size (RULINGS-6:195). |
| `BL-W-E.8` | booked | 12.0.0 | B35 | Z-21 | `--radius-panel` (13 lines) and `--radius-strip` (6) leave; radius-role-canon.test.ts:484's latch closes with it. |
| `BL-W-E.9` | booked | 11.4.0 and 12.0.0 | bm6-presentations; B35 | F-11 (changed); Z-21 | The SegmentedTabs fold is F-11's subject (MB-44) and rides it; the rest (components and specimens by container, LabeledField's arm) is a major's (defaults and a removed prop). |
| `BL-W-E.10` | booked | 11.2.1 | B12 | 243 | The demo was rebuilt (P0 to P17, live 11-22) on the owner's 11-15 rule; each item is read against it and closes if met or superseded. |
| `BL-W-E.11` | booked | 12.0.0 | B34 | Z-20 | Fonts as files shipped in 11.1.0; `font-display: optional` still in fonts.css (5 lines) beside `swap` in font-files.css; one path changes a stylesheet path, so with W-G.7 (Z-8). |
| `BL-W-E.13` | retired | — | — | — | Met: the deck's @page half in 10.1.4 (the entry at `CHANGELOG.md:1641-1660` on `b172fbfed`; `fd494d7ab` is only that release's CHANGELOG date) and the print layer in 11.1.2 (9cbb5a314, src/styles/print.css: chrome hidden, surfaces flattened, nothing transitions into print). The one residual, a dark page's ink on paper, is a read in row 233. |
| `BL-W-E.14` | booked | 11.2.1 | surfaces-1121 | 230 | A squeezed controls region is a fault; `--configurator-stage-min` (5 lines) stays defined until Z-27. |
| `BL-W-F.1` | booked | 11.4.0 | B23 | F-31 | BM-3 makes the springs single curves with one settle player, which is W-F.1's subject; its removals (`WARP_RESPONSE`, 10 lines; the warp options) are Z-27. |
| `BL-W-F.2` | retired | — | — | — | Retired into what replaced it: 11.1.1's reversal rows (O-313, O-319, O-321), BM-6's presence on its own legs (F-4) and BM-9's removal of `useSpringMount` (Z-2). The end-of-gesture helper, the one leg none of them names, is read in F-30. |
| `BL-W-F.3` | booked | 11.4.0 | f-rows-1140 | F-32 | The carousel's lag and the worm's trail sit with the carousel rows (F-16, F-17); the detent throw goes to Z-24; `velocityGate` (6 lines) leaves with Z-27. |
| `BL-W-F.4` | booked | 12.0.0 | Z-7's lane (W-R.1) | Z-25 | The extent rows want W-R.1's one height engine (§2.7); `--collapsible-gap` exists (2 lines), so the Collapsible's gap is read as met first. |
| `BL-W-F.5` | booked | 12.0.0 | B35 | Z-21 | Sheet `side` still takes "left" and "right" (SheetContent.vue:74, detents/use.ts:122-124); start and end rename a published value. |
| `BL-W-F.6` | booked | 11.4.0 | B30 `bl-1140-idle-mount.js`; bm4-bm7 | F-24; F-34 | Idle loops on the compositor (music-staff strike 2 lines, the Skeleton); the segmented indicator's parts go with BM-4's one selection mark. |
| `BL-W-F.7` | booked | 11.3.0 | B20 | T-27 | DarkModeToggle.vue:19 still defaults `disableTransitions` to false. BM-1's one crossfade (T-3) is the cure the owner ratified; the prop leaves in 12.0.0 once it has no reader (Z-27). |
| `BL-W-G.2` | booked | 11.4.0 | B30 | F-21 | useWebGPUCanvas.ts treats a `"destroyed"` loss as terminal (5 lines). No export changes. |
| `BL-W-G.3` | booked | 11.4.0 and 12.0.0 | B30; B32 | F-23; Z-18 | The clock half (no loop without a source; 30 Hz at rest) is a cure; the luma half removes `backgroundCanvas` (5 lines in the dock) and rides the dock that samples nothing (G-6). |
| `BL-W-G.4` | booked | 12.0.0 | B37 `bl-1200-aurora.js` | Z-23 | `AuroraMedium`'s values are renamed (15 lines name crayon or pastel): a break. INBOUND O-341 (9) already names the 12.0.0 aurora greenfield. Design first, by a Fable design seat (the owner's 12-01 15:47 rule). |
| `BL-W-G.6` | booked | 11.4.0 | B30 | F-22 | No API removed (its MIGRATION says so); the mount cost is a fault. |
| `BL-W-H.3` | retired | — | — | — | Its RETIREs stand on OW-9c's default (owner note); its one BUILD was a coverage invariant (a gate, set aside by the gates ruling) whose subject is W-H.2's frost detector (Z-18); S6's breathing preset rides W-J.2 (Z-17). |
| `BL-W-H.4` | booked | 11.2.1 and 12.0.0 | B12; B32 | 244; Z-18 | The boot shell is the demo's first paint (row 244, with P17's owed cold reads); the low-power register is Z-18's; the count gates retire under the gates ruling. |
| `BL-W-H.5` | booked | 12.0.0 | B32 | Z-18 | `--input-on-glass` (7 lines) leaves for the well rung. |
| `BL-W-H.6` | booked | 12.0.0 | B32 | Z-18 | The edge sample changes where a rung's `backdrop-filter` sits; with the material. |
| `BL-W-I.1` | booked | 11.3.0 | B19 | T-21 | Its carrier is W-I.8's; the additive parts ride the tenth pass. The cut cap's tokens (`--dock-cap-rest` still read at morph.css:239) leave with Z-27. |
| `BL-W-I.2` | booked | 11.3.0 | B19 | T-21 | `data-dock-seat` has 0 lines; the dock keyboard is the redesign's. |
| `BL-W-I.3` | booked | 11.2.1 | B10 | 239 | O-161 shipped the CSS half (27 `(hover: hover)` lines); the script half joins B10's row on the slider's hover after a tap. |
| `BL-W-I.4` | retired | — | — | — | Three RETIREs stand on OW-9d's default (owner note): the fullscreen bloom, three docks as islands, the detached satellite. Two of its RETIREs were overturned by the owner since: the split leg returned as his capsule slot (M-26, planned for 11.2.0; not on release/11.2.0 at `b172fbfed`) and the goo merge as BM-12 (Z-5, ratified 11-23). S1's link verb rides W-K.6 (Z-22); S4 and S6's flip ride W-I.1 (T-21); S7's organism and S8's search bloom are T-11's inputs in T-21. |
| `BL-W-I.5` | retired | — | — | — | Decided since by the owner: fission returned as the capsule slot he asked for on 12-03 (M-26, planned for 11.2.0) and as BM-12's goo (12.0.0, Z-5). The wave's comment sweep leaves with W-C.2 (Z-20). |
| `BL-W-I.6` | booked | 11.3.0 | B19 | T-21 | Hallmark 5 (the stagger, partial in layers.css) is read on the redesign. Hallmark 1 (the plate's cross-axis stretch in proportion to the extent's speed, W-I.6.md:20, design/dock/PORTFOLIO.md:331) is a gel squish on the dock's growth, which is none of the spatial morphs the owner's November ruling names (precepts `restraint.md:125-127`; `affordance-map.md:18-24`; "one primary motion per interaction", `restraint.md:123-124`; W-R.1 deletes `--lq-stretch-x` and `--lq-stretch-y` in 12.0.0, `W-R.1.md:64`): on the owner note's default it is not built, its LEDGER row quotes the ruling, which W-I.6.md:33 accepts as his words, and it is built only if he names the dock's growth among his morphs. Hallmark 2 (a bounded overpull at the run's edge under the finger) is built on the default as a follow past the run's end that returns without passing it, DRAG-MORPH's follow and snap, with its witness, and shown on the candidate; it retires on his word. His 2026-06-23 law (D-1) is the counterweight the note names. The R-7 captures are OW-5's, asked separately. |
| `BL-W-I.7` | booked | 11.3.0 | B19 | T-21 | B19's brief names W-I.7's box read on the carrier; O-63's ring reserve with it. |
| `BL-W-K.1` | booked | 11.3.0 | B28 `bl-1130-asks.js` | T-46 | Tokens are declared on `:root` only (0 `:host` lines). Additive; with O-358's shadow-root rows. |
| `BL-W-K.2` | booked | 12.0.0 | B35 | Z-21 | Command still takes `open` and emits `update:open` (2 lines); their removal is a break. |
| `BL-W-K.3` | booked | 11.4.0 | bm6-presentations | F-30 | Focus on the logical open rests on when content mounts, which BM-6's presence changes; built once there. O-104 (11)'s dock half goes to T-21. |
| `BL-W-K.4` | booked | 11.2.1 and 12.0.0 | B9; B24 | 234, 235; Z-10 (changed) | Paint and the forced-colours arm are cures (`GrayText` 0 lines); the token removals (`--dock-ring` 23 lines, `--shadow-focus-ring` 1, 14 `var(--focus-ring-shadow` readers) are Z-10's. |
| `BL-W-K.5` | booked | 11.4.0 | bm6-presentations | F-30 | A menu row's hover stops painting the highlight: a new default, with BM-6's menus. |
| `BL-W-K.6` | booked | 11.2.1 and 12.0.0 | B10; B36 `bl-1200-a11y.js` | 237; Z-22 | Its naming misses are faults (row 237); the role changes (SegmentedTabs' radiogroup, 0 lines today) and the rest are a major's. |
| `BL-W-K.7` | booked | 12.0.0 | B36 | Z-22 | `transitioned` (19 lines) and `finished`'s type change: a break. |
| `BL-W-K.8` | booked | 12.0.0 | B36 | Z-22 | Form reset and a disabled fieldset change what a consumer's form does. |
| `BL-W-K.9` | booked | 12.0.0 | B36 | Z-22 | `until-found` appears only in html-attributes.d.ts:63; closed content stays unmounted. |
| `BL-W-K.10` | booked | 12.0.0 | B36 | Z-22 | `.tw-accessible` and `.tw-reserve` (3 lines) leave for one text node. |
| `BL-W-K.11` | booked | 12.0.0 | Z-9's lane (W-J.1) | Z-26 | Card.vue:68 still writes `tabindex` from `selectable`; the tile owns the selectable card's focus model. |
| `BL-W-L.1` | booked | 11.4.0 | B31 `bl-1140-api.js` | F-25, F-26 | Additive answers in F-25 and the easing family in F-26; its breaks (SelectTrigger's `w-full`, EasingCurve's `travel`, 9 lines) are Z-27's; its four declines close with their recipes. |
| `BL-W-L.2` | booked | 12.0.0 | B36 | Z-22 | Typed fallthrough and rejected root attributes turn consumer builds red: a major's. O-104 (7) goes first (row 237). |
| `BL-W-L.3` | booked | 12.0.0 | B34 | Z-20 | `tw-animate-css` is still a peer (7 lines); peers change. |
| `BL-W-L.4` | booked | 11.2.1 | B10 | 238 | The bank (`bank/segmented-tabs-8.0.2`, 67f8f34cf) is already in B10's brief; each leg gets a commit or a retirement there. |
| `BL-W-L.5` | booked | 11.4.0 | B31 | F-27 | `GlassColorError` is defined (color/value.ts:20) and exported from no entry; the lock resolves value.js 4.0.0 while value.js is at 4.3.0 on origin/master. The peer floor `^4.1.0` rides with the export because it is the cure (value.js 4.0.0 throws raw `TypeError`s that 4.1.0 returns as diagnostics, W-L.5.md:37-51) and stays inside value.js's major; other peer changes ride Z-20 (the train file's peer rule). |
| `BL-W-L.8-close` | ruled | 12.0.0 | v1200-lanes' close | Z-28 | Ruled: BL closes with 12.0.0. See section 5.1. |

### 3.2 BJ's riders, and OW-3's device lane (69)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `bj-gates-w1` | retired | — | — | — | With W-A.2: the collapse it asked for happened in BI and BK. |
| `bj-material-w1` | booked | 12.0.0 | B35 | Z-21 | With W-E.8 (the radius role). |
| `bj-material-w3` | retired | — | — | — | With W-H.3 (OW-9c's default); the graded-backdrop judge is W-H.2's detector (Z-18). |
| `bj-reduction-w3` | booked | 11.2.1 | B12 | 243 | The compositions prune (auth-shell, settings, empty-states still in the demo) read and done in the demo. |
| `bj-reduction-w5` | retired | — | — | — | With W-B.10: GF-TIMELINE landed (c17ffe0b, 9bc8d25f); the denominator kept on OW-6's default. |
| `bj-reduction-w9` | booked | 11.4.0 | f-rows-1140 | F-32 | The scroll-reveal family read with W-F.3 and LT-11; the reveal page is gone, motion/scroll stays. |
| `bj-story-taxonomy` | booked | 11.2.1 | B12 | 243 | Read against the rebuilt demo; closes if the owner's 11-15 rule met it. |
| `bj-story-copy-canon` | booked | 11.2.1 | B12 | 243 | As above; its comment half rides W-C.2 (Z-20). |
| `bj-story-configurator-std` | booked | 11.2.1 | B12; surfaces-1121 | 243; 230 | The demo's configurator pages in B12; the envelope (C-13c) in row 230. |
| `bj-story-width-hierarchy` | booked | 11.2.1 and 12.0.0 | B12; B35 | 243; Z-21 | The demo read in B12; the container layout with W-E.9's rest. |
| `bj-story-preview-card` | booked | 11.2.1 | B12 | 243 | Read against the rebuilt demo. |
| `bj-story-transitions` | booked | 12.0.0 | B36 | Z-22 | With W-K.7; B12 reads first whether the rebuilt demo's story transitions still flash. |
| `bj-perf-w1` | booked | 11.2.1 | B12 | 244 | The boot diet with the boot shell and P17's cold first paint. |
| `bj-perf-w3` | booked | 11.2.1 | B12 | 244 | Deferred paint, as above. |
| `bj-perf-w4` | booked | 12.0.0 | B36 | Z-22 | Route pending, with W-K.7. |
| `bj-a11y-w5` | booked | 11.3.0 | B19 | T-21 | The dock keyboard, with W-I.2. |
| `bj-colo-w1` | booked | 12.0.0 | B34 | Z-20 | With W-D.1. |
| `bj-colo-w3` | booked | 12.0.0 | B34 | Z-20 | With W-D.1. |
| `bj-doctruth-truthup` | booked | 12.0.0 | B34 | Z-20 | The sweep landed (6bcd4c610); the triggered roster (#61) rides W-C.3. |
| `bj-doctruth-idioms` | booked | 12.0.0 | B34 | Z-20 | Ceded to colocation; with W-D.1. |
| `bj-fm-w1` | booked | 11.4.0 | bm6-presentations | F-28 | Parity landed (937aa510f); the toast's own wave is W-E.5. |
| `bj-fm-w7` | booked | 11.2.1 | sheets-1121 | 248 | W7 (a) to (d) are already sheets-1121's; the wave level closes with them and with RT-39C's cost read. |
| `bj-pex1` | retired | — | — | — | With W-A.2. |
| `bj-pex2` | written | — | this record | — | Every band wave now has a release or a retirement in waves/INDEX.md; the pipeline item closes with it. |
| `bj-carry-va95` | retired | — | — | — | With W-B.5. |
| `bj-carry-overfit` | booked | 12.0.0 | B24; v1200-lanes' close | Z-28 | W-L.6's whole-surface P-6 pass (B24) is the audit; FINAL.md records it. |
| `bj-row93-scrim` | retired | — | — | — | A roster entry (G-SCRIM-NO-BLUR) of W-A.2's roster, which retires; the no-blur-under-a-scrim rule lives in BM-6's "one blur under a dialog". |
| `bj-annotations` | booked | by its rows | the LEDGER rule (section 6) | — | K4, K5, K6, J1, J3, J5 and K1 follow their BK rows into the LEDGER; each takes its wave's terminal. |
| `bj-atlas-grows` | booked | by its rows | the LEDGER rule (section 6) | — | G-1 to G-4, G-6 and G-CLOSE follow their bands (A11Y to W-K.*, MATERIAL to W-0.1 and W-H.*, REDUCTION W3 to row 243, IOS27-MICRO W-5 to W-I.6). |
| `BL-OW-3-device` | closed | — | — | — | OW-3 met: AllowRemoteAutomation reads true (plist mtime 2026-11-04 11:16). W-A.6's owed cells are the owner's own Safari reads (T-49); a scripted session waits on his word (owner note). |
| `bj-ask-4` | booked | 11.4.0 | f-rows-1140 | F-32 | With W-F.3 (the reveal family). |
| `bj-ask-7` | retired | — | — | — | With W-B.10: the timeline was redesigned (9bc8d25f); the denominator kept on OW-6's default. |
| `bj-ask-8` | booked | 11.3.0 | B27 `bl-1130-table.js` | T-38 | DataTable shipped as atlas's minor (M-1 to M-6, 11.2.0); B27 reads what of ASK-8 stands and closes the rest. |
| `bj-ask-9` | booked | 11.4.0 | B21 | F-37 | FourierField's rows read with BM-13 on `@mkbabb/fourier`. |
| `bj-ask-13` | booked | 11.2.1 | B12 | 243 | The compositions prune in the demo. |
| `bj-ask-14` | retired | — | — | — | With W-I.5: D2's Q-9 (a) struck fission; the capsule slot (M-26) is the owner's own split facility. |
| `bj-ask-17` | booked | 12.0.0 | B34 | Z-20 | The comment truth-up with W-C.3; the dock keyboard itself in T-21. |
| `bj-ask-20` | booked | 12.0.0 | B37 | Z-23 | With W-G.4. |
| `bj-ask-28` | booked | 12.0.0 | B37 | Z-23 | With W-G.4. |
| `bj-f01` | booked | 11.2.1 | B12 | 243, 244 | Preview cards in 243; the slow load in 244. |
| `bj-f03` | booked | 11.2.1 | B12 | 243 | Copy, read against the rebuilt demo. |
| `bj-f05` | booked | 12.0.0 | B36 | Z-22 | Route pending with W-K.7; the dock's no-layout-shift half is T-21's. |
| `bj-f06` | booked | 12.0.0 | B36 | Z-22 | The white flash cleared; cold navigation with W-K.7. |
| `bj-f07` | booked | 12.0.0 | B36 | Z-22 | With W-K.7. |
| `bj-f09` | booked | 11.2.1 | B12; surfaces-1121 | 243; 230 | The configurator pages and the envelope. |
| `bj-f10` | booked | 11.2.1 | B12 | 243 | Section hierarchy in the demo. |
| `bj-f11` | booked | 11.2.1 | B12 | 243 | Gaps in the demo's configurator pages. |
| `bj-f14` | booked | 11.2.1 and 12.0.0 | B12; B35 | 243; Z-21 | The responsive audit landed (1be917656); the width hierarchy rides W-E.9's rest. |
| `bj-f15` | booked | 12.0.0 | B35 | Z-21 | The rounding half with W-E.8 (the type half landed at #68). |
| `bj-f20` | booked | 11.4.0 | bm6-presentations | F-28 | With W-E.5. |
| `bj-f29` | booked | 11.2.1 | B12 | 243 | The springs page in the demo. |
| `bj-f42` | booked | 11.4.0 | f-rows-1140 | F-32 | With W-F.3. |
| `bj-f43` | booked | 11.2.1 | B12 | 243 | The auth-shell composition, pruned or recoloured in the demo. |
| `bj-f44` | booked | 11.2.1 | B12 | 243 | The settings composition, as above. |
| `bj-f45` | booked | 11.2.1 | B12 | 243 | The gate-pattern page is gone; the section prune is the rest. |
| `bj-f48` | booked | 12.0.0 | B32 | Z-18 | Blur and hierarchy with the low-blur register (W-0.11 retired into it); OW-8. |
| `bj-a05` | booked | 11.2.1 and 12.0.0 | B12; B24 | 243; Z-28 | The prune in the demo; the overfitting pass in B24. |
| `bj-a06` | booked | 11.2.1 | B12 | 243 | The story framework read against the owner's 11-15 demo rule (one live component, a line of text); closes if superseded. |
| `bj-a07` | booked | 12.0.0 | B34 | Z-20 | With W-D.1. |
| `bj-a17` | booked | 11.2.1 | B12 | 244 | The slow-load stutter with the boot shell. |
| `bj-luna-backlog` | booked | 12.0.0 and 11.3.0 | B34; B35; release-1130 | Z-20; Z-21; T-49 | Its W-A.2 rows retire with W-A.2; #62 rides W-D.1, #86a W-E.2, #88a W-A.6. |
| `bj-refinement-waves` | booked | by its rows | the LEDGER rule (section 6) | — | Its open rows are BK carries in LEDGER §1; each takes its wave's terminal. |
| `bj-gf-dock #47a` | booked | 11.3.0 | B19 | T-20, T-21 | `data-dock-state` (0 lines) and g-dock-lattice.test.ts:977's latch, cured or deleted on the redesign. |
| `bj-gf-dock #47b` | booked | 11.3.0 | B19 | T-21 | `--dock-morph-max-stretch` (1 line) and `--dock-vertical-*` (9): not in the manifest, so they can go in the minor that rewrites the dock. |
| `bj-gf-aurora #49a` | booked | 12.0.0 | B37 | Z-23 | GF-AURORA, F08, A13, P-EX4 and A14's aurora half, with W-G.4. |
| `bj-perf-w2 #60b` | booked | 11.4.0 | B30 | F-23 | The quiescence arm with W-G.3's clock half. |
| `bj-perf-w2 #69` | booked | 12.0.0 | B32 | Z-18 | The low-power register; the count gates retire (gates ruling). |
| `bj-pex3 #67a #67c #67d` | booked | 11.3.0 | B19 | T-21 | #67a's hallmark 5 is read on the redesign; hallmark 1 is not built on the owner note's default (the November restraint ruling; built only if he names the dock's growth among his morphs), and hallmark 2 is built as a follow past the run's end that returns without passing it, with its witness; #67c follows hallmark 1; #67d's R-7 captures on OW-5's default (not needed). |
| `bj-a14 W-A.4` | retired | — | — | — | Folded into W-G.1 (13.0.0, the blob run), which owns the WebGPU pixel floors; ASK-9 rides F-37 and ASK-10's greenfields the blob run. |

### 3.3 INBOUND's riders (75)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `O:O-54` | booked | 11.4.0 | B30 | F-21 | With W-G.2. |
| `O:O-57` | booked | 12.0.0 | B36 | Z-22 | With W-L.2. |
| `O:O-59` | booked | by its rows | the LEDGER rule (section 6) | — | 290 rows routed through INBOUND-MAP families; each takes its family's wave. |
| `O:O-62` | booked | 11.4.0 | B29 | F-19 | With W-0.1. |
| `O:O-66a` | booked | 11.4.0 | B29 | F-19 | With W-0.1. |
| `O:O-74` | booked | by its rows | the LEDGER rule (section 6) | — | 62 rows in 14 groups; each takes its wave. Its §4 and §9 are OW-7's (owner note). |
| `O:O-76` | booked | 11.4.0 | B29 | F-20 | With W-0.2. |
| `O:O-77` | booked | 11.2.1 | surfaces-1121 | 225 | With W-0.3. |
| `O:O-79` | booked | 11.3.0 | B16 | T-32 | With W-0.5. |
| `O:O-82` | booked | 11.3.0 | B16 | T-30 | With W-0.10's Tooltip half. |
| `O:O-84` | booked | 11.3.0 | B19 | T-20 | Q-10, ruled in rulings-10. |
| `O:O-84a` | booked | 11.3.0 | B19 | T-20 | The metric token, with W-0.8's remainder. |
| `O:O-74b` | booked | 11.3.0 | B16 | T-29 | With W-0.9. |
| `O:O-86` | retired | — | — | — | Declined with a recipe (W-L.1 §3.20): a transport is a Button for play and pause, a Slider with marks as the scrubber and a Select for the rate. B31 writes it into slider/README.md (F-25); the reply letter (7.3) carries it. |
| `O:O-77a` | booked | 11.2.1 | surfaces-1121 | 225 | With W-0.3. |
| `O:O-87` | booked | 12.0.0 | B32 | Z-18 | W-0.11 retired into the low-blur register (Z-13); its token rows (lower radii, a one-layer modal shadow, no dock glow) ride Z-18. |
| `O:O-89` | booked | 11.2.1 | surfaces-1121 | 225 | With W-0.3; the picker that replaces EasingPicker (F-26) keeps the rule. |
| `O:O-90` | booked | 11.4.0 | bm6-presentations | F-28 | With W-E.5. |
| `O:O-92` | booked | 11.2.1 | B9 | 235 | The forced-colours arm. |
| `O:O-93` | booked | 11.3.0 | B16 | T-33 | `./alert` and `./skeleton`, additive. |
| `O:O-96` | booked | 11.3.0 | B16 | T-30 | With W-0.10's Tooltip half. |
| `O:O-97` | booked | 11.4.0 | B31 | F-26 | With the shared easing picker. |
| `O:O-98` | booked | 11.4.0 and 12.0.0 | B29; B32 | F-19; Z-18 | The light producer rows with W-0.1; the dark with W-H.1. |
| `O:O-106` | booked | 11.2.1 | B6 | 247 | A fault in deliberate dismissal. |
| `O:O-108` | booked | 11.4.0 | B30 | F-22 | With W-G.6. |
| `O:O-109` | booked | 11.4.0 | B29 | F-19 | A text floor over a mid-tone, with W-0.1. |
| `O:O-111` | booked | 11.4.0 | B29 | F-19 | As above, over a saturated ground. |
| `O:O-114` | booked | 11.4.0 | B30 | F-23 | The grain flicker the owner saw, read first on release/11.2.0 (the canvas lifecycle changed in 11.1.2 and 11.2.0). |
| `O:O-116` | booked | 11.2.1 | B10 | 238 | With W-L.4. |
| `O:O-117` | booked | 12.0.0 | B32 | Z-18 | The sampler's readback leaves with the dock that samples nothing; its mount half shipped as O-293 (b) in 11.1.1, read in F-22. |
| `O:O-119` | booked | by its rows | the LEDGER rule (section 6) | — | Gregg's nine root fixes: 10.1.4's are done; the rest take their waves. |
| `O:O-130` | booked | 11.4.0 and 12.0.0 | B29; B37 | F-19; Z-23 | The plate floor with W-0.1; the aurora half with W-G.4. |
| `O:O-131` | booked | 11.2.1, 11.3.0 and 12.0.0 | B10; B19; B35 | 239; T-21; Z-21 | Its hover rows with W-I.3, its dock rows with the redesign, its density rows with W-E.7. |
| `O:O-135` | booked | 11.4.0 | B29 | F-19 | The plate L-floor with W-0.1. |
| `O:O-136` | booked | 11.4.0 and 11.3.0 | B30; B19 | F-21, F-22; T-20, T-21 | Its rows follow W-G.2, W-G.6, W-I.1 and W-0.8; W-G.5's go to the blob run (13.0.0). |
| `O:O-137` | booked | 11.2.1 | sheets-1121 | 248 | The peek floor, read on MB-08's tree. |
| `O:O-138` | booked | 11.2.1 | surfaces-1121 | 225 | With W-0.3. |
| `O:O-140` | booked | 11.2.1 | B11 | 242 | A read: 11.1.1 gave the Tooltip its fade; closes if the reveal plays. |
| `O:O-141` | booked | by its rows | the waves it names | 225, 238, 235, T-30, F-22 | Its KFA rows follow W-0.3, W-L.1, W-K.4, W-D.1, W-0.10 and W-G.6; W-0.7's retire with it. |
| `O:O-145` | booked | 11.4.0 | bm6-presentations | F-28 | With W-E.5. |
| `O:O-146` | booked | 11.4.0 | B29 | F-19 | Contrast-floor pairs, with W-0.1. |
| `O:O-150` | booked | 11.4.0 | B31 | F-25 | value.js's routed rows, read one by one. |
| `O:O-152` | booked | 11.4.0 | B31 | F-25 | A text trigger, additive. |
| `O:O-154` | booked | 11.2.1 | B6 | 247 | `--z-tooltip: 120` under `--z-popover: 130` (scheme-motion.css:185-186): a tooltip inside a popover paints under it. |
| `O:O-182` | booked | 12.0.0 | B32 | Z-18 | Its halo half shipped in 10.1.5; its blur half with the low-blur register (Z-13, O-260), as the brief expected. |
| `O:O-55 R-1 R-2` | booked | 11.3.0 | B19 | T-20 | Scroll compact and the rim seat, both opt-in. |
| `O:O-56 G-2` | booked | 11.4.0 | B29 | F-19 | The login and @user pill plates, with W-0.1. |
| `O:O-60 non-dock rows` | booked | 11.4.0, 11.3.0, 12.0.0 | B30; B20; B37 | F-23, F-24; T-27; Z-23 | KFA-23 and -74 with W-G.3's clock; W-F.6's with F-24; W-F.7's with T-27; W-G.4's with Z-23. |
| `O:O-63 ring reserve` | booked | 11.3.0 | B19 | T-21 | With W-I.7. |
| `O:O-65 P-2` | retired | — | — | — | Declined with a recipe (W-L.1 §3.2): a Collapsible whose content sits in a grid track behind the paper, its inline size on the disclosure spring; non-modal, so no trap and no scrim. B31 writes it into collapsible/README.md (F-25); the reply letter (7.3) carries it. |
| `O:O-66 §1` | booked | 11.4.0 | B29 | F-19 | One field surface, with W-0.1. |
| `O:O-67 edges` | booked | 11.3.0 | B19 | T-21 | The edges and the badge seat, with W-I.1. |
| `O:O-81 (4)` | booked | 12.0.0 | B33 | Z-19 | With W-0.4's rename, a public name since 11.1.1's CHANGELOG. The site that met the collision is slides (`src/styles/deck.css:989`, `[data-reveal] { opacity: 0 }` on origin/main, which pins glass 3.13.0); until 12.0.0 a site scopes such a rule to its own stage. value.js, which relayed slides' repin, is told (7.3). |
| `O:O-81 (5)` | booked | 11.3.0 | T-17 | T-28 | With W-0.6. |
| `O:O-122 G-15` | booked | 11.4.0 | B29 | F-19 | `.glass-overlay-plate` with O-111. |
| `O:O-122 G-16` | booked | 12.0.0 | B34 | Z-20 | The brand face, with W-E.11. |
| `O:O-100 R-3` | booked | 11.4.0 | B29 | F-19 | The under-shadow's key direction; `--glass-key-direction` exists (5 lines), so the row reads whether it is a token already. |
| `O:O-104 (3)(4)(21)` | booked | 11.2.1 and 11.4.0 | B9; B29 | 234; F-19 | Rows 3 and 4 break the 3:1 ring floor, so a patch; row 21 (SelectContent's α) with W-0.1. |
| `O:O-104 (5)` | booked | 11.2.1 | B5 | 245 | 4.23:1 against the 4.5:1 floor: read first, cured if it stands. |
| `O:O-104 (6)` | booked | 11.2.1 | B9 | 235 | No forced-colours channel for a disabled Button. |
| `O:O-104 (7)` | booked | 11.2.1 | B10 | 237 | A Slider's `aria-label` on both root and thumb. |
| `O:O-104 (10)(15)` | booked | 11.2.1 | B5; B6 | 246; 247 | Row 10 the dock's Select over its plate; row 15 PopoverContent's height. |
| `O:O-104 (11)` | booked | 11.3.0 | B19 | T-21 | The dock layer's entry-focus target, on the redesign. |
| `O:O-104 (13)` | booked | 11.3.0 | B19 | T-20 | DockLayerGroup's inline size, read on W-I.8's width glide. |
| `O:O-104 (16)` | booked | 11.4.0 | B30 | F-24 | The Skeleton's stagger delay (0 `--skeleton-shimmer-delay` lines; a new knob). |
| `O:O-104 (18)` | booked | 11.4.0 | bm4-bm7 | F-34 | The indicator's offset, with BM-4's one selection mark. |
| `O:O-104 (19)` | booked | 11.3.0 | B16 | T-33 | `./accordion`, additive. |
| `O:O-104 (20)` | booked | 11.4.0 | B31 | F-25 | CardHeader's shrink source, with W-L.1's CardHeader rows. |
| `O:O-112 (1)` | booked | 11.4.0 | B30 | F-22 | The compile and link in one main-thread task, with W-G.6. |
| `O:O-120 G-14` | booked | 11.3.0 | B27 | T-37 | A column key read as a path against its documented contract. |
| `O:O-61 R-1` | booked | 11.2.1 | surfaces-1121 | 229 | `contain: paint` (11 lines) clips a seated control's halo. |
| `O:O-61 R-3` | booked | 11.4.0 | B31 | F-25 | DarkModeToggle as a menu row, on BM-1's toggle (11.3.0). |
| `O:O-94 R-3` | booked | 11.4.0 | B29 | F-19 | One field surface for SelectTrigger, with W-0.1. |
| `O:C-2 (1)` | booked | 11.2.1 | B5 | 245 | Read with sampling unavailable. The cure the floor admits is the dock's resting plate, the declarative floor the sampler only refines (GlassDock.vue:286-293), reaching 4.5:1 on its own; a raised fallback veil is the masking fallback O-104-TRIAGE row 12 declined, and `aa34d832c` bars a substituted static sample. The mechanism leaves with Z-18. |
| `O:O-74a easing` | booked | 11.4.0 | B31 | F-26 | E-3's preset strip and EasingCurve's marker API, with the shared picker. |

### 3.4 The halves booked to the old "11.2.0" or "11.3.0" (20)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `O:O-337/metric-across` | booked | 11.3.0 | B28 | T-41 | speedtest's ask (ASK-GU-METRIC-STACK-ACROSS); MetricStack takes `density` only (MetricStack.vue:10). |
| `O:O-337a/segmented-links` | booked | 11.3.0 | B28 | T-42 | speedtest's ask (ASK-GU-SEGMENTED-NAV-LINKS); SegmentedTabs' `semantics` has no link mode. |
| `O:O-348 (6)` | booked | 11.3.0 (11.4.0 if it misses the cut) | B28 | T-39; Z-24 keeps it in 12.0.0 | With O-349 (1) and O-358 (6); atlas's R-191 and its phone audit §6. BM-10's scroller (12.0.0) is scoped to detented sheets, so Z-24 names this gesture and grip as behaviour the scroller keeps and re-runs T-39's witness. atlas (7.1), gaggle (7.4) and Home Assistant (7.5) are told, with the condition. |
| `O:O-350 (6)` | booked | 11.3.0 (11.4.0 if it misses the cut) | B28 | T-40 | No pointer handler under components/carousel at b172fbfed; atlas's GF-6 and R-191. atlas is told in rc.5's letter (7.1), with the condition. |
| `O:O-341 (7)` | booked | 11.3.0 | B28 | T-43 | SelectItem has the default and `description` slots only (SelectItem.vue:88-90). |
| `O:O-341 (10)` | booked | 11.4.0 | B31 | F-26 | keyframes' newer picker; value.js names the source first. |
| `O:O-341 (12)` | booked | 11.3.0 | B19 | T-22 | One dock halo token, one value; the redesign sets the dock's tokens. |
| `O:O-342 (7)` | booked | 11.3.0 | B28 | T-44 | LabeledSlider forwards the error slot only (LabeledSlider.vue:49). |
| `O:O-354 LT-6` | booked | 11.4.0 | bm6-presentations | F-30 | Mount before motion is BM-6's presence on its own legs. |
| `O:O-354 LT-7` | booked | 11.4.0 | B30 | F-22 | The route paints first and a canvas fades in after, with the mount path. |
| `O:O-354 LT-15` | booked | 11.4.0 | bm6-presentations | F-30 | One behaviour for a non-modal Menu or Select over a page scroll: a new default. |
| `O:O-354 reads` | booked | 11.4.0 | f-rows-1140; bm6-presentations | F-32; F-30 | LT-11 and LT-13 in WebKit with the carousel and reveal rows; LT-22 on a quiet machine with BM-6. |
| `O:O-355 G-9` | booked | 11.4.0 | bm6-presentations | F-28 | The toast de-duplication option, built with W-E.5's queue. |
| `O:O-358 (2)` | booked | 12.0.0 | B33 | Z-19 | Top-layer modals with LF-6, with the layer contract; a consumer's z-index stacking stops reaching them, so a major's. |
| `O:O-358 (3)` | booked | 11.3.0 | B28 | T-45 | A `to` prop on DialogContent and SheetContent; additive. |
| `O:O-358 (5)` | booked | 11.3.0 | B28 | T-46 | A documented class or attribute that carries the dark arm into a shadow root. |
| `O:O-358/harness` | booked | 11.3.0 | B28 | T-46 | One shadow-root harness page in the release gates. |
| `O:O-377a LF-1` | booked | 12.0.0 | B35 | Z-21 | RULINGS-6:195: it touches every row of density.css, which 12.0.0 collapses; now with a Z row. |
| `O:O-377a LF-5` | booked | 11.4.0 | B22 | F-36 | A new control: design first beside BM-14's discrete slider, shown to the owner. |
| `O:O-293 (a)` | booked | 11.4.0 | B30 | F-22 | Aurora's context after first paint, the canvas arriving on a fade; row 92 carried (b) and (c) only. |

### 3.5 W-B.17's five new rows, and O-338's ruled Card (6)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `W-B.17/new-3` | booked | 11.3.0 and 11.4.0 | B27; bm6-presentations | T-38; F-28 | N3: DataTable's rows make room by a tween (O-334 (c)); the toasts' half with W-E.5. |
| `W-B.17/new-4` | booked | 11.4.0 | bm6-presentations | F-30 | N4: a popover or tooltip changes sides by a move, not in one frame. |
| `W-B.17/new-7` | booked | 12.0.0 | Z-7's lane | Z-25 | N7: the Surface's rim class, on W-R.1's rim ruling. |
| `W-B.17/new-8` | booked | 12.0.0 | Z-7's lane | Z-25 | N8: the configurator's reveal on W-R.1's height engine. |
| `W-B.17/new-11` | booked | 12.0.0 | Z-7's lane | Z-25 | N11 (O-334 (d)): a row only if the owner sees the turn in follow's strip, shown with W-R.1's design pass; it closes if he does not. |
| `O:O-338/ruled-variant` | booked | 11.2.1 (the read) | surfaces-1121 | 232 | The read is ordered beside row 84: a consumer's frame closes with a README recipe; a variant is built in B28 (11.3.0). |

### 3.6 The "later minor" items, and the closes the brief names (20)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `117` | booked | 11.3.0 | B27 | T-34 | Only the sorted column carries the arrow: "the next minor with DataTable work" (RELEASE-TRAIN.md:282) is 11.3.0's table lane. |
| `164` | booked | 11.3.0 | B28 | T-47 | The owner's own order of a value ("not rounded enough"); a new default, so a minor. |
| `216` | booked | 11.4.0 | bm6-presentations | F-29 | A SegmentedTabs panel, design first, built on W-B.17's presence swap. |
| `N/flip-tween` | booked | 12.0.0 | Z-3's lane (BM-10) | Z-24 | Row 68's corner and pad flip tweened on BM-10's sheet; on today's engine it is a layout per frame (surfaces-1112 LANDING:39), and only Home Assistant moves an open sheet. |
| `N/atlas-minor-later` | booked | 11.3.0 | B27 | T-36 | The fold's remount and the empty cards' caption: markup at rest changes, so a minor's. |
| `L6/R02` | booked | 11.4.0 | B31 | F-26 | R-02 and R-03 go with O-341 (10), the picker that replaces EasingPicker (surfaces r2a ROOT:133). |
| `L6/O341lattice` | booked | 11.2.1 | surfaces-1121 | 231 | Specular closed at round 4 without reading it; a read, and a cure if the lattice still paints. |
| `lanesA:car/media-dock` | booked | 11.3.0 | B19 | T-24 | A dock entrance on the redesign; the carousel's media dock adopts it (carousel ROOT:936). |
| `O:O-253` | booked | 11.4.0 | B22, then a build lane | F-35 | B22 forms the design (section 4.2's brief); the build rides the minor after the owner's word. |
| `O:O-255` | booked | 11.3.0 | B27 | T-34 | DataTable's column head takes markup by a slot. Additive. |
| `lanesB:slider/finer-travel` | booked | 11.4.0 | bm5-slider | F-33 | The owner's question 3 default (slider OWNER-READ:46): its own piece of work, after the expanded view. |
| `lanesB:reference/M-08-RV` | booked | 11.4.0 | B23 | F-31 | W-F.1's seat is BM-3's lane now (F-31). |
| `O:O-174` | booked | 11.4.0 and 12.0.0 | B29; B37 | F-19; Z-23 | (1) the seam flip with W-0.1; (2) and (3) with W-G.4. |
| `O:tracker Popover tap mode` | booked | 11.3.0 | B28 | T-48 | Read the tracker's composition first; built only if it still asks. |
| `O:G-PV-1` | booked | 11.3.0 | B27 | T-35 | DataTable column groups, atlas's. |
| `O:O-74c` | booked | 11.2.1 | surfaces-1121; sheets-1121 | 227; 228 | G-2 stands (11 `text-wrap: balance` lines in typography/semantic.css): a one-line cure. G-1 read on MB-08's tree. The owner's question in TOTALITY 6.5 takes this as its default. |
| `O:O-74d` | booked | 11.4.0 and 11.2.1 | B31; B10 | F-25; 240 | Proposed: `useConfirm`, Pagination, the compact Tooltip, the easing preset strip and EasingCurve's marker ride W-L.1's answers (F-25, F-26); K-1, a static Chip forwarding `role`, is a fault (240); the dock attribution menu is declined with W-L.1 §3.8's recipe; K-2 stays one owner per app. CopyButton, TocTree, Aurora's `followPointer`, the `.ios` no-zoom installer and the PaneHeader veil are closed under the overfitting rule (one site each, value.js); a second site's ask reopens each. This is the default for the owner's question (TOTALITY 6.5). |
| `O:G-C2-1` | closed | — | — | — | Closed: no host asks a host-asked collapse with a focus hand-off (atlas's relay, GLASS-RELAY.md:56, withdrew its need). An API with no site breaks the overfitting rule; a host's ask reopens it. |
| `O:O-211` | closed | 12.0.0 | B24 (Z-2) | Z-2 (changed) | Closed on BM-9's removal of the switcher in 12.0.0 (row 177): no site shows it (daraksha and value.js pass `:show-switcher="false"`), and a split before then needs the public shape change O-236 reverted. B19 reads whether the tenth pass already drops the import. daraksha is told (7.2). |
| `O:O-332` | booked | 11.2.1, 11.3.0, 11.4.0 | B11; B20; bm6-presentations | 241; T-25; F-29 | (1) with the authorized fades and OWNER-READ question 2; (2) and (3) join the pieces' site tables; (4) the hover clocks with the plate (T-4, T-25). |

### 3.7 Records (3)

| key | terminal | release | lane | row | evidence and reason |
| --- | --- | --- | --- | --- | --- |
| `BL-records-INDEX` | written | — | this record | — | waves/INDEX.md rewritten: every row's release column from the train and this placement, and rows for W-B.16 to W-B.19 (110 rows). PLAN.md §1-§2's release lines are superseded by INDEX's column; PLAN.md:24's close by Z-28 (the orchestrator amends PLAN.md, which this seat does not write). |
| `BL-DOCKET-Q-10` | booked | 11.3.0 | B19 (rulings-10) | T-20 | D2 rules Q-10, not the owner (LEDGER:340); D2 closed into W-I.8, so the tenth pass's rulings-10 rule it with O-84's ask and O-88 (1)'s "content-sized". |
| `BL-LEDGER-rows` | booked | by wave | the LEDGER rule (section 6) | — | 635 BUILD or FOLD row-wave pairs; each follows its wave's terminal in INDEX (counts in section 6). |

## 4. The lanes

`../../../RELEASE-TRAIN-PLACEMENT.md` holds the rows and the briefs. In short form:

- **11.2.1:** rows 225 to 248 into the eight lanes already planned (B5, B6, B9, B10, B11, B12, surfaces-1121, sheets-1121). No new lane. Each row is a cure under the patch rule, or a read; row 226 is met (10.1.1), and W-0.4's rename rides Z-19.
- **11.3.0:** T-20 to T-50. B19 takes the dock waves (W-0.8's remainder, W-I.1, W-I.2, W-I.6's stagger, its hallmark 2 as a follow that returns without passing the run's end, and hallmark 1 only on the owner's word, W-I.7, W-0.12, the halo token, a dock entrance); the dock seats' values are T-5's, and their move onto `.plate` stays Z-12's; B20 takes W-B.17's glyph and no-snap check and W-F.7 through BM-1; B16 takes the small additions (W-0.5, W-0.9, W-0.10's Tooltip half, W-B.8, three subpaths); T-17's lane takes W-0.6. Two new lanes: B27 (`bl-1130-table.js`, DataTable's minor rows, B13's successor) and B28 (`bl-1130-asks.js`, the sites' additive asks: the drag-to-close sheet, the carousel's mouse drag, MetricStack across, SegmentedTabs' links, two slots, the `to` prop, shadow roots, the Configurator's radius, the tracker's tap mode, a Tooltip's touch path), each in a seat an 11.3.0 lane frees, never a fifth glass seat; a row that misses the cut rides 11.4.0. The release seat sends the owner W-A.6's Safari reads with the candidate and records them.
- **11.4.0:** F-19 to F-37. Three new lanes: B29 (D3's minor-lawful material, over 11.3.0's plate), B30 (the idle and mount costs), B31 (W-L.1's answers, the shared easing picker, `GlassColorError`). bm6-presentations takes the toast, W-B.17's presence and the overlay rows; B23 takes W-F.1 and M-08-RV; f-rows-1140 takes W-F.3 and two LT reads; bm5-slider the finer travel; bm4-bm7 the indicator; B22 the haptics and slide-to-confirm designs; B21 ASK-9.
- **12.0.0:** Z-18 to Z-28. Six new lanes (B32 material with Z-13, B33 overlay contract with the top layer and W-0.4's rename, B34 structure with Z-8, B35 parts, B36 accessibility and types, B37 the aurora); Z-24, Z-25 and Z-26 in the lanes of Z-3, Z-7 and Z-9; Z-27 in B24's census; Z-28 the close.

The cost to the dates is in the train file's section 7: 12.0.0 grows from 17 Z rows to 28 with six lanes, and its mid-January date does not hold with them.

## 5. Rulings this seat makes

### 5.1 BL's close vehicle

BL closes with 12.0.0: `docs/tranches/BL/FINAL.md` lands in the v1200 lanes' close, beside BM's FINAL.md (Z-28). Grounds: PLAN.md:24 tied the close to the 11.0.0 tag, and 11.0.0 shipped on 2026-11-09 without the band waves, so that close cannot happen; the last band waves this record places ride 12.0.0; BM's own close is set at 12.0.0 (TOTALITY §4.2, run 32), and the two tranches share the major's removals. FINAL.md records every INDEX row's terminal (shipped with its release, or retired with its reason), W-L.6's whole-surface overfitting pass from B24 (with BJ's carried overfit audit), the archaeology duty, and DOCKET-Q063 on the owner's answer. The blob run (13.0.0: W-G.1, W-B.9, W-G.5, W-G.5b) keeps its own record, on a branch cut after v12.0.0 merges, and does not hold BL open; FINAL.md names it as handed on. PLAN.md:24 is superseded by this ruling (the orchestrator amends PLAN.md; this seat does not write it).

### 5.2 The retirements under the owner's standing rules

- **Gates.** W-A.1, W-A.2, W-B.1, W-B.5's tracked e2e, W-H.3's coverage invariant and W-H.4's count gates retire under the owner's 2026-07-13 ruling ("Most of these 'gates' are contrived and overfit nonsense") and the 2026-07-20 sworn discipline (code and visual reads over gates and process). W-A.2's collapse itself is done: the BI and BK passes left 19 npm scripts and no proof scripts. Its five remaining latches each ride the wave that owns its subject.
- **Durable records.** W-C.1 asked for no tooling and no media under `docs/`; the owner's 2026-10-06 rule puts what must survive a run in the repo, and the live-verify rule keeps captures beside their record. Retired.
- **The dock's hallmarks 1 and 2, under the November ruling.** Round 1 retired both as overshoots, which was the wrong ground: hallmark 1, the plate's stretch across its width in proportion to its speed (W-I.6.md:20, design/dock/PORTFOLIO.md:331), passes no target. Round 2 then defaulted both to built, citing "BM.md §2 item 2" and reading the November rule as covering only a control or an entrance; that misread it. The ruling as written: "Overshoot and goo belong to the spatial morphs he ruled: dock fission and fusion, the blob, the card shuffle" (precepts `restraint.md:125-127`, origin/main); DRAG-MORPH "keeps its follow and its snap; its gel squish is allowed only on the spatial morphs the owner ruled" (`affordance-map.md:18-24`, the restraint ruling of 2026-11-09, which BM's union critique applied to refuse a squash, `BM/study/union-critique-restraint.md:102`); and "one primary motion per interaction, plus its coupled fade" (`restraint.md:123-124`), which W-R.1 reads as "never a squish" (`W-R.1.md:56`) when it deletes `--lq-stretch-x` and `--lq-stretch-y` with their squish stops in 12.0.0 (`W-R.1.md:64`). The line that keeps overshoot is `BM.md` §3 item 2: "Overshoot on the spatial morphs the owner ruled, and nowhere else in glass". Hallmark 1 is a gel squish on the dock's growth, none of the three morphs: its default is not built, its LEDGER row quotes the ruling (W-I.6.md:33 lets a hallmark retire on his words, and the ruling is his words), and it is built only if he names the dock's growth among his morphs. Hallmark 2 is DRAG-MORPH's follow past the run's end: built as a follow that returns without passing the end, with its witness, and retired on his word. His 2026-06-23 law (D-1, "inertia, weight and bounce in all motion", design/engagement/PORTFOLIO.md:27; the ground D2 gave the squish, PORTFOLIO.md:327) is the counterweight the owner note names beside the ruling. The R-7 captures (OW-5) are asked on their own.
- **Decided since.** W-I.5 retired fission and W-I.4 retired the goo merge and the split leg; the owner since asked for the capsule slot (M-26, 2026-12-03, planned for 11.2.0) and ratified BM-12's goo (2026-11-23), so those two are carried by his later word, not retired. W-F.2's interruption work shipped through 11.1.1's reversal rows and BM-6 and BM-9 carry its rest. W-0.11's token refinement is the low-blur register's (Z-13). W-B.6's HandMark leaves in 12.0.0 and its scroll ink lag was dropped by M-14 in 11.2.0, which also closes OW-4 (keep or kill the 0.36 px lag).
- **Their own decisions.** W-B.5, W-B.7, W-B.11 and W-B.12 decided RETIRE in formation; their terminals are their decisions. W-B.10, W-B.14, W-B.15 (R11), W-H.3 and W-I.4 rest on docket defaults (OW-6, OW-9a to OW-9d), asked once in the note. W-B.10's other half, `useAnisotropicExtent`, folded into hallmark 1, which is not built on the note's default.

### 5.3 O-211, the switcher split

Closed on BM-9's removal of the switcher in 12.0.0 (row 177, Z-2). No site shows the switcher: daraksha and value.js pass `:show-switcher="false"` (BM-9.md:22). A split inside an 11.x minor needs the public shape change O-236 reverted from 11.1.0. B19 reads whether the tenth pass's DockLayerGroup still imports it; if the redesign drops it, the cost leaves in 11.3.0. daraksha is told (7.2).

### 5.4 G-C2-1, a host-asked collapse with a focus hand-off

Closed. atlas, the one host that asked, withdrew the need (its relay, GLASS-RELAY.md:56: "No ask. Atlas no longer needs a host-asked collapse with a focus hand-off"), and no other host has asked. An API with no site fails the overfitting rule. A host's ask reopens it. atlas is told in 7.1.

### 5.5 O-338's ruled Card, the read ordered

Row 232 (surfaces-1121, 11.2.1) reads it beside row 84: if a consumer's own frame around `surface` makes the three-rule card with `card-scroll-host`'s fade, the row closes with a recipe in Card's README; if it needs a variant, B28 builds it in 11.3.0. The read comes before any design, as O-338 asked.

### 5.6 OW-3 met

`~/Library/WebDriver/com.apple.Safari.plist` reads `AllowRemoteAutomation => true`, modified 2026-11-04 11:16 (read 16:28 today). LEDGER's OW-3 row reads `pending` and should read met; this seat does not write LEDGER.md, so the orchestrator marks it. OW-3 met does not open a scripted Safari session: safaridriver drives the Safari app, which runs headed, and the owner's machine law bars a headed browser. W-A.6's cells are his own Safari reads (T-49), and the owner note asks whether he lifts the law for one serialized session under `guarded`.

### 5.7 The demo's items

W-E.10 and its seventeen BJ riders were written against a demo since rebuilt (P0 to P17, live 2026-11-22) on the owner's 2026-11-15 rule (the live component large and first, a line of text, one instance, no screenshots, big editors). Row 243 reads each against that demo and that rule; an item the rebuild met or the rule superseded closes with the reading.

### 5.8 The owner note's items and their docket rows

`OWNER-DOCKET.md` carries no ids. Its items map to the docket as follows; the orchestrator quotes his answers into each LEDGER row.

| note item | docket row | default |
| --- | --- | --- |
| 1, the dock's stretch and overpull | W-I.6 §3.1 (hallmarks 1 and 2; LEDGER `#67a`), W-B.10's folded mechanism | hallmark 1 not built (the November restraint ruling quoted in its LEDGER row; built only if he names the dock's growth among his morphs); hallmark 2 built in T-21 as a follow past the run's end that returns without passing it, with its witness, shown on the candidate |
| 2, three reference recordings | OW-5 (LEDGER `#67d`, `#90a`) | not needed |
| 3, a timeline's completion | OW-6 (W-B.10) | the Σwidth denominator kept |
| 4, five look checks | OW-7 (W-B.4; O-74 §4, §9) | as stated, each on its lane |
| 5, light frost and the blur ladder | OW-8 (W-H.2) | decided with the blur register in Z-18 |
| 6, seven colour ideas | OW-9a (W-B.14) | retired |
| 7, a scripted page scroll | OW-9b (W-B.15 R11) | retired; R56 built in T-21 |
| 8, eight glass variants | OW-9c (W-H.3) | retired |
| 9, three dock compositions | OW-9d (W-I.4) | retired |
| 10, the July 27 recording | DOCKET Q063 | let go |
| 11, real-Safari checks | W-A.6 (T-49); OW-3 met | his own reads; a guarded session only on his word |

## 6. BL LEDGER's carried rows

LEDGER.md's tables hold 635 row-to-wave pairs whose terminal is BUILD or FOLD (one row can name two waves; parsed from every table with a `terminal` and a `wave` column, §1 to §8 and Appendix A). Each row takes its wave's terminal in INDEX. A row riding a retired wave retires with it unless its own defect still stands, in which case the lane that owns its files reads it at its base. A row riding a decide wave whose default is asked (OW-6, OW-9a to OW-9d) takes the default unless the owner answers otherwise.

| wave | rows | terminal the rows take |
| --- | ---: | --- |
| W-E.7 | 50 | Z-21 (12.0.0) |
| W-0.8 | 45 | T-1, T-20 (11.3.0); breaks Z-15 |
| W-H.1 | 34 | Z-18 (12.0.0) |
| W-L.1 | 33 | F-25, F-26 (11.4.0); Z-27 |
| W-I.1 | 29 | T-21 (11.3.0) |
| W-E.4 | 27 | Z-19 (12.0.0); 246, 247 |
| W-B.2 | 21 | the reply letter (7.3); T-32 |
| W-C.3 | 21 | Z-20 (12.0.0) |
| W-A.2 | 16 | retired with the wave; a latch rides its subject's wave |
| W-A.6 | 16 | T-49 (11.3.0), the owner's Safari reads |
| W-H.2 | 16 | Z-18 (12.0.0) |
| W-J.1 | 16 | Z-9 (12.0.0) |
| W-L.7 | 15 | retired with the wave; each release's letters relay |
| W-B.4 | 13 | the owner note (OW-7) and each subject's lane |
| W-C.4 | 13 | Z-20 (12.0.0); dock tokens T-21 |
| W-E.2 | 12 | Z-21 (12.0.0); 229 |
| W-G.1 | 12 | 13.0.0 |
| W-K.5 | 12 | F-30 (11.4.0) |
| W-0.1 | 10 | F-19 (11.4.0) |
| W-G.5 | 10 | 13.0.0 |
| W-E.10 | 9 | 243 (11.2.1) |
| W-D.1 | 8 | Z-20 (12.0.0); subpaths T-33 |
| W-K.4 | 8 | 234, 235 (11.2.1); Z-10 |
| W-K.7 | 8 | Z-22 (12.0.0) |
| W-J.2 | 7 | Z-17 (12.0.0) |
| W-L.2 | 7 | Z-22 (12.0.0) |
| W-0.3 | 6 | 225 (11.2.1) |
| W-C.2 | 6 | Z-20 (12.0.0) |
| W-E.3 | 6 | Z-24 (12.0.0); 248 |
| W-E.5 | 6 | F-28 (11.4.0) |
| W-G.4 | 6 | Z-23 (12.0.0) |
| W-I.6 | 6 | T-21 (11.3.0); hallmarks 1 and 2 on the owner's answer |
| W-L.6 | 6 | B24 (12.0.0) |
| W-E.9 | 5 | F-11 (11.4.0); Z-21 |
| W-F.1 | 5 | F-31 (11.4.0) |
| W-H.5 | 5 | Z-18 (12.0.0) |
| W-L.8 | 5 | Z-28 (12.0.0) |
| W-B.3 | 4 | retired with the wave |
| W-C.5 | 4 | Z-20 (12.0.0) |
| W-F.2 | 4 | retired with the wave; F-30 reads the helper |
| W-H.3 | 4 | retired on OW-9c's default |
| W-L.3 | 4 | Z-20 (12.0.0) |
| W-0.4 | 3 | Z-19 (12.0.0); the z leg met in 10.1.1 |
| W-0.7 | 3 | retired with the wave |
| W-A.3 | 3 | retired with the wave |
| W-B.1 | 3 | retired with the wave |
| W-B.13 | 3 | the owner act (OW-1, OW-2) |
| W-B.8 | 3 | T-31 (11.3.0) |
| W-E.1 | 3 | F-30 (11.4.0) |
| W-E.8 | 3 | Z-21 (12.0.0) |
| W-F.3 | 3 | F-32 (11.4.0) |
| W-G.3 | 3 | F-23 (11.4.0); Z-18 |
| W-H.4 | 3 | 244 (11.2.1); Z-18 |
| W-0.11 | 2 | Z-18 (12.0.0), the wave retired into Z-13 |
| W-0.2 | 2 | F-20 (11.4.0) |
| W-0.5 | 2 | T-32 (11.3.0) |
| W-0.9 | 2 | T-29 (11.3.0) |
| W-A.5 | 2 | Z-20 (12.0.0) |
| W-B.10 | 2 | retired on OW-6's default |
| W-B.14 | 2 | retired on OW-9a's default |
| W-B.15 | 2 | T-21 (R56); R11 on OW-9b |
| W-B.6 | 2 | retired with the wave (Z-11, T-17) |
| W-B.9 | 2 | 13.0.0 |
| W-E.6 | 2 | Z-21 (12.0.0) |
| W-I.4 | 2 | OW-9d's default; T-21 |
| W-K.3 | 2 | F-30 (11.4.0) |
| W-K.6 | 2 | 237 (11.2.1); Z-22 |
| W-L.5 | 2 | F-27 (11.4.0) |
| W-0.10 | 1 | T-30 (11.3.0) |
| W-0.12 | 1 | T-21 (11.3.0) |
| W-0.6 | 1 | T-28 (11.3.0) |
| W-A.1 | 1 | retired with the wave |
| W-A.4 | 1 | W-G.1 (13.0.0) |
| W-B.11 | 1 | retired with the wave |
| W-C.1 | 1 | retired with the wave |
| W-D.2 | 1 | Z-20 (12.0.0) |
| W-E.12 | 1 | shipped in 11.0.2 |
| W-E.14 | 1 | 230 (11.2.1) |
| W-F.4 | 1 | Z-25 (12.0.0) |
| W-F.6 | 1 | F-24 (11.4.0) |
| W-F.7 | 1 | T-27 (11.3.0) |
| W-G.2 | 1 | F-21 (11.4.0) |
| W-G.7 | 1 | Z-8 (12.0.0) |
| W-H.6 | 1 | Z-18 (12.0.0) |
| W-I.2 | 1 | T-21 (11.3.0) |
| W-I.5 | 1 | retired with the wave |
| W-K.1 | 1 | T-46 (11.3.0) |
| W-K.11 | 1 | Z-26 (12.0.0) |
| W-K.2 | 1 | Z-21 (12.0.0) |
| W-L.4 | 1 | 238 (11.2.1) |

## 7. Letters

Drafted here; the orchestrator sends them with rc.5's letters. Each is linted with the register pattern.

### 7.1 atlas (with rc.5)

The orchestrator ruled B27's and B28's seats at 17:24 (`RELEASE-TRAIN.md` §8; the train file's section 7): each takes a seat that T-17's lane or B16 frees, and a row that misses 11.3.0's cut moves to 11.4.0. The condition in the second and fourth paragraphs says exactly that, so it stays as written; 7.4 and 7.5 say the same.

> Hi,
>
> Two pieces your plan counts on from 11.2.0 are not in it, and I'd like you to have their new home before you schedule around them.
>
> The first is a bottom sheet without snap points that follows a downward drag and closes past a threshold, with a grip shown wherever the gesture is available. The second is a mouse drag on the Carousel: the strip follows the pointer and lets go into the snap with the drag's speed, while a trackpad and a finger behave as they do today. Both are planned for 11.3.0, the dock release, which we expect between December 12 and 18. They're built beside the dock work as a builder frees up, so if either misses that release's cut it comes in 11.4.0, about December 22 to January 5. I'll tell you which when 11.3.0's release candidate goes up under `next`. The sheet is built on today's sheet engine, so it doesn't wait for the native-scroll sheets planned for 12.0.0, and those keep the same drag and grip.
>
> A third piece from your phone audit rides with them: a long press on an icon-only control shows its name and doesn't fire it, while a tap still does.
>
> Four DataTable pieces you asked for are planned on the same terms: column groups; a header that takes markup through a slot, so a hyphenated label stays whole without a helper on your side; the sort arrow on the sorted column only; and the fit fold keeping a moving column's content mounted, with the cards keeping their caption while they hold no rows. Rows that are added, removed or re-sorted will make room with a tween instead of a jump.
>
> Your earlier ask for a collapse your page triggers itself, with focus handed back, is closed, since you told us you no longer need it. If another page of yours turns out to want it, tell me and it comes back.
>
> Thanks,
> Mike

### 7.2 daraksha (now)

> Hi,
>
> About the dock group that loads its layer switcher's code even when the switcher is hidden: it costs about 5.8 KB gzipped, which is what put your route over its 120 KB budget. Splitting the switcher out inside an 11.x release would change the component's public shape, so we won't do it there. In 12.0.0 the switcher is removed outright, since no site shows it and you already pass `:show-switcher="false"`, and its cost leaves with it. If the dock redesign in 11.3.0 drops the import sooner, I'll tell you the day its release candidate is out. Until then the 5.8 KB stays in that route, so please keep room for it in the budget.
>
> Thanks,
> Mike

### 7.3 value.js, and the lot-assay desk (W-B.2's reply)

To value.js, answering its September and October letters:

> Hi,
>
> Here is where each of your September and October rows lands, now that the whole release line is set. The order is 11.2.1 (a patch after 11.2.0), 11.3.0 (the dock redesign, about December 12 to 18), 11.4.0 (the parts release, about December 22 to January 5) and 12.0.0 (mid-January at the earliest). Each goes up as a release candidate under `next` while its work closes.
>
> Shipped already: the configurator layer's header actions and the detached configurator pane (10.1.0). In 11.2.0, out this week: the slider's 44 px touch target on a coarse pointer.
>
> In 11.2.1: the paint clip on glass surfaces that cuts a seated control's halo by about 10 px.
>
> In 11.3.0: the dock's opt-in compact state on scroll and its rim as an opt-in seat; the collapsed dock wrapping its seats, and the first morph and the layer change as one movement; the side dock's edges and badge seat; the trigger capsules cut at top and bottom; DotRing as an export, which fourier asked for.
>
> In 11.4.0: the light veil that composites grey over paper; the grey plate a Select trigger paints beside text inputs, and keyframes' channel fields on that same surface; the login and user pills' plates; a page that forces a device loss now re-acquires it, so a test can drive the case; the slider spectrum's fill hook and the theme toggle as one menu row; `useConfirm()` over the Dialog; one shared easing picker, built from keyframes' newer one once you name the source.
>
> In 12.0.0: the shader-free aurora derive subpath; typed fallthrough attributes for strict templates; the preset tiles as the selectable tile. The Blob's tone in dark goes with the Blob's own rework after 12.0.0.
>
> Three asks are declined, each with a way to build it from what ships, written into the component's README in 11.4.0: an edge drawer under a content surface (a Collapsible whose content sits in a grid track behind the paper, sized on the disclosure's spring, non-modal); a presentation-only identity block (a menu row with the avatar leading, the name as its label and the handle as its description); and a search subpath (Input's adornment slots carry the search field). The page gutter you asked for is `--space-section`.
>
> The deck's own `[data-reveal] { opacity: 0 }` rule that hid the gear menu after the slides repin: glass's overlays still write that attribute, and since 11.1.1's notes told sites its name, renaming it waits for 12.0.0. Until then, scope the deck's rule to its slides (`.slide [data-reveal]`), and glass's menus stay visible.
>
> The full UI audit's 290 rows, the animation audit's 33 and the mobile audit's 62 each go with the part they name. If a table by release would help you plan, I'll send it.
>
> Thanks,
> Mike

To the lot-assay desk, answering its note on the live dock:

> Hi,
>
> About the live dock on a page where sampling is unavailable: it falls to a near-clear veil, and the text behind it reads through. We'll read it on 11.2.0, and if the dock's words miss 4.5:1 there, 11.2.1 makes the dock's own resting plate carry them at 4.5:1 without the sample, rather than laying a heavier veil over the gap. In 12.0.0 the dock stops sampling the page at all, so the case goes away.
>
> Thanks,
> Mike

### 7.4 gaggle (with rc.5)

> Hi,
>
> Two things from your November audit of the student-safety app were booked for 11.2.0 and aren't in it. A bottom sheet without snap points will follow a downward swipe and close past a threshold, so your 270 px swipe dismisses it, with a grip where the gesture is available. And a Tooltip gets a touch path: a long press on an icon-only control shows its name and doesn't fire it. Both are planned for 11.3.0, about December 12 to 18. If either misses that release's cut it comes in 11.4.0, about December 22 to January 5, and I'll tell you which when 11.3.0's release candidate goes up under `next`.
>
> Thanks,
> Mike

### 7.5 Home Assistant (with rc.5)

> Hi,
>
> Four of the shadow-root items from your dashboard work were booked for 11.2.0 and aren't in it, so here's where each goes. A `to` prop on DialogContent and SheetContent; the dark theme reaching inside a shadow root through a documented class, since `:host-context` isn't in Safari; the library's tokens declared on `:host` as well as `:root`; and a plain bottom sheet you can pull closed, with a grip. These are planned for 11.3.0, about December 12 to 18, with a shadow-root test page in that release's checks. Any that misses its cut comes in 11.4.0, about December 22 to January 5, and I'll tell you which when 11.3.0's release candidate goes up under `next`. Until then, `.dark` on each root is still the way to carry the dark theme in.
>
> Dialog and Sheet moving into the top layer, so they sit above your host's toolbar, changes how a page's own stacking reaches them, so that one goes in 12.0.0 after its own design pass.
>
> Thanks,
> Mike

## 8. The tree, and its deletion

`trees/r1-b172fbfed/` beside this file (28 MB, `node_modules` a symlink) held the archive of `b172fbfed` for the readings in section 1 and round 2's line checks (section 10). Round 1's deletion was refused by the permission check at 16:42; round 2 deleted it at 17:11 after re-reading every line it cites, and `~/.dev-logs/disk-reclaim/DELETED.tsv` carries the line (round 1's line beside it reads NOT DELETED). The empty `trees/` folder stays: its `rmdir` was refused with the log line in one command, and git does not track an empty folder. Nothing else was created outside this folder and the two train and wave files.

## 9. Not read, not run, and what the critic should check

- **Not read one by one:** each wave spec's §2 defect rows (the lanes' re-read does that on their bases); LEDGER.md's 808 carried rows and the 442 INBOUND-MAP rows (they follow their waves, section 6); the bodies of W-B.17's prototype records on `bl/intent/proto`.
- **Not run:** no build, test, probe or browser. The readings are symbol counts; a count of 0 shows a piece absent, and a non-zero count does not show a defect present.
- **Assumptions the critic should test:** that B27 and B28 fit in seats that T-17's lane and B16 free while B19 and B20 run, with glass at four (the train file's section 7), and that the letters' 11.4.0 fallback is what the orchestrator wants if they do not; that W-0.1's values are better re-derived after 11.3.0's plate than landed before it; that Z-24's lane can carry a sheet with no ladder on BM-10's scroller (one open rung and the close past it), which BM-10 does not yet state; that W-E.3 waits for BM-10 rather than landing on today's engine; that the patch rule admits row 236 (a ring's colour tween, now with a resting transparent outline); that the dock's resting plate can reach 4.5:1 without a sample (row 245) and is not itself a masking fallback; that the 12.0.0 load (28 Z rows, six new lanes) is acceptable or calls for the orchestrator to move W-C.3, W-A.5, W-K.8 and W-K.9 into 11.4.0.
- **Records the orchestrator amends** (this seat does not write them): LEDGER.md's OW-3 row to met, and OW-4 closed by M-14; W-0.4.md:102's "never published", which 11.1.1's CHANGELOG overtook; PLAN.md:24's close to Z-28; RELEASE-TRAIN.md with the rows in `RELEASE-TRAIN-PLACEMENT.md`; TOTALITY's section 2.10 owner questions for O-74c and O-74d, whose defaults are this record's proposals (section 3.6).

## 10. Round 2: the critic's blocking items, and how each was cured

The critic of round 1 (`critique.md`, 16:43 to 16:59) held the booking after fixes, with six items blocking. Each was read at its source first, then cured at its root. Base re-read at 17:00: release/11.2.0 still at `b172fbfed`.

- **B1, a documented attribute renamed in a patch.** Confirmed: 11.1.1's CHANGELOG (`CHANGELOG.md:487-489`) documents `data-reveal="overlay"` on a site's own `.glass-reveal` element, and the root export `vReveal` writes `data-reveal` (`src/index.ts:515`, `vReveal.ts:21`). The root of the error was W-0.4.md:102's "never published", true when written for 10.2.0 and overtaken by 11.1.1. Reading the z leg on the base found it met since 10.1.1 (`11cc55ea9`: `content.ts:44-48` gives the menu role `z-popover`, applied at `:74`), so row 226 now reads met, nothing of W-0.4 rides 11.2.1, and B6 keeps row 247 only. The rename (to `data-glass-reveal`, W-0.4 §3.2) rides Z-19 in B33 with a MIGRATION row for the documented case, and B24's census reads it (Z-27). The collision O-81 (4) reported is slides' global rule (`src/styles/deck.css:989` on origin/main, glass 3.13.0); value.js, which relayed it, is told how to scope it until 12.0.0 (7.3). INDEX's W-0.4 cell, section 3's W-0.4 and O-81 (4) rows and section 6's W-0.4 line follow.
- **B2, T-23 against BL's 2026-11-27 answer.** Confirmed at `BM/BM.md` §8, "BL's answers", the dock seats' plate. T-23 is withdrawn, its number not reused; the seats' values are T-5's and the move onto `.plate` is Z-12's. INDEX's W-B.17 cell, the `O:O-278` row, section 4's B19 line, and B19's and B20's brief lines lose it.
- **B3, the dock's hallmarks retired on a ground that does not hold.** Confirmed: hallmark 1 is a stretch in proportion to speed that passes no target (W-I.6.md:20, PORTFOLIO.md:331), D-1 is the law D2 built it on (PORTFOLIO.md:327), P2 covers a control or an entrance, and W-I.6.md:33 lets a hallmark retire only on the owner's words. Hallmarks 1 and 2 are now an open question on T-21, put to him as note item 1 with both grounds (his June law, and W-R.1's restraint removing the press squish, W-B.17.md:653, one line below the critic's :652); on its default each is built with its witness and shown on the candidate. The R-7 recordings are asked on their own (item 2). INDEX's W-I.6 and W-B.10 cells, section 3's W-I.6, W-B.10 and #67 rows, and section 5.2 follow.
- **B4, a headed Safari session, and "nothing needed".** Confirmed: safaridriver drives the Safari app, which has no headless mode, and the machine law bars headed browsers. T-49's cells are now the owner's own Safari reads on the candidate (TOTALITY §6.6), which release-1130 lists and records; note item 11 asks whether he lifts the law for one serialized session under `guarded`, with the October 14 abort named. The note's "Nothing needed" line is gone. INDEX's W-A.6 cell, section 3's W-A.6 and OW-3 rows and section 5.6 follow.
- **B5, atlas's letter without the record's condition.** Confirmed: five 11.3.0 launches (TOTALITY.json orders 18 to 22), glass's peak at four (TOTALITY §4.3). B27 and B28 now take seats that T-17's lane and B16 free, never a fifth glass seat, each landing the rows sites wait on first; a row that misses 11.3.0's cut rides 11.4.0. The train file's section 7 asks the orchestrator to rule the two seats before rc.5's letters go. Letter 7.1 states 11.3.0 as the plan and 11.4.0 as the fallback for the sheet, the carousel drag, the touch path and the DataTable pieces; the new letters to gaggle (7.4) and Home Assistant (7.5) state the same.
- **B6, T-39's gesture with no 12.0.0 carrier.** Confirmed: BM-10 is scoped to detented sheets (`BM-10.md:15-24`), and a sheet without detents hands today's engine a one-rung ladder and never runs it (`SheetContent.vue:175-183`). Z-24 now names T-39's drag-to-close, spring-back and grip as behaviour the scroller keeps, has its lane state how the scroller carries a sheet with no ladder before it builds, and re-runs T-39's witness there; T-39's row and the v1200 lanes' brief say so, and letter 7.1 tells atlas the native-scroll sheets keep the same drag and grip.

The critic's notes, taken as well:

- **O-61 R-2 twice:** dropped from F-25; it stays with BM-5 (F-3, bm5-slider).
- **F-27's peer floor:** kept in 11.4.0, with the reason stated and a peer rule added to the train file: a floor raised inside the peer's own major rides with the cure it carries (value.js 4.1.0 returns diagnostics where 4.0.0 throws, W-L.5.md:37-51); every other peer change rides Z-20.
- **Row 236:** the ring rests as a `transparent` outline so its colour can tween, with row 235's forced-colours arm keeping that outline from painting in the system colour; the witness reads both.
- **Row 245 and the lot-assay letter:** the cure is the dock's resting plate, its declarative floor, reaching 4.5:1 without the sample (`GlassDock.vue:286-293`), not a raised veil (O-104-TRIAGE row 12) and not a substituted static sample (`aa34d832c`).
- **T-46:** RED witnesses for the new parts (`:host` tokens, the dark-arm class, the harness page); the accessibility tree inside shadow roots is O-358 (1), on the base as `0db4bdf0d`, a hold line.
- **F-22:** the fade is on the base (`c0583ccaf`); the row now names what remains, the synchronous context creation in the route's first frame.
- **T-50:** sources O-348 (3) and gaggle's O-349 (5); atlas (7.1) and gaggle (7.4) are told.
- **O-74d's waiting items:** closed under the overfitting rule, each reopened by a second site.
- **The train file's section 2 heading** reads T-20 to T-50.
- **12.0.0's load:** W-C.3, W-A.5, W-K.8 and W-K.9 are named in the train file's section 7 as parts the orchestrator may move into 11.4.0; this record keeps them in 12.0.0's lanes.


## 11. Round 2's critic items, cured by the records seat (2026-12-04 from 17:30)

The orchestrator gave round 2's blocking item and eight notes to the records seat (`records-1204`, `claude-opus-5-5`, asserted from its own system identity). It changed only this file, `OWNER-DOCKET.md`, `../../../RELEASE-TRAIN-PLACEMENT.md` and `../../../../waves/INDEX.md`; RELEASE-TRAIN.md's section 9 already points at the placement file.

- **R2-B1, cured.** Owner note item 1 quotes the November ruling as written: overshoot and goo only on dock fission and fusion, the blob and the card shuffle (precepts `restraint.md:125-127`, origin/main `2daa6ac`); the gel squish only on those morphs (`affordance-map.md:18-24`); "one primary motion per interaction, plus its coupled fade" (`restraint.md:123-124`); and 12.0.0's deletion of the stretch channels (`W-R.1.md:64`), with his June law beside them. Hallmark 1's default is not built, its LEDGER row quoting the ruling, and it is built only if he names the dock's growth among his morphs. Hallmark 2's default is a follow past the run's end that returns without passing it, with its witness, retired on his word. T-21, B19's line in the train file's §6, INDEX's W-I.6 and W-B.10 cells, §3's W-I.6, W-B.10 and `#67` rows, §4's 11.3.0 line, §5.2, §5.8, and "Their own decisions" follow, and "BM.md §2 item 2" became `BM.md` §3 item 2.
- **B20's line.** The train file's §6 now says T-5 is B19's row (`RELEASE-TRAIN.md:488`), not B20's; B19's line names it.
- **T-39's grip.** Today's engine takes a drag from any primary button, mouse included (`detents/use.ts:310`), so on 11.x the grip shows on every pointer that can drag, as atlas's ask reads; T-39, B28's witness and Z-24 say so, and the coarse-pointer-only grip is the 12.0.0 scroller's.
- **T-50 against the dock's long press.** The row states the rule before B28 builds: on a dock seat the dock's long press wins (a collapsed dock pins open with no name shown); on an expanded dock a long press on an icon-only seat shows its name and fires nothing. Its witness reads both; B19 reads the rule and does not set it.
- **Row 236's reach.** The row claims every rule that restates the ring (`disclosure.css:54`, `.menu__trigger`, `overlay-plate.css:198`) and any component transition shorthand that would drop `outline-color`; the dock's `--dock-ring` is named as left (Z-10, T-21). The witness reads each claimed ring.
- **T-28's citation.** §3's W-0.6 row no longer says the owner ruled the seed order a minor's; it states the train's own reading (a published order restored with a MIGRATION row).
- **W-E.13's citation.** §3's W-E.13 row cites the `@page deck` entry at `CHANGELOG.md:1641-1660` on `b172fbfed`; `fd494d7ab` is that release's CHANGELOG date commit.
- **Owner note item 9** says the capsule is "planned for 11.2.0", and §3's W-I.4, W-I.5 and §5.2's lines say the same; M-26 is not on release/11.2.0 at `b172fbfed`.
- **B27's and B28's seats (B5's three claimants).** The orchestrator ruled at 17:24 (`RELEASE-TRAIN.md` §8): each takes a seat that T-17's lane or B16 frees, and a row that misses 11.3.0's cut moves to 11.4.0. The train file's §7 and both lanes' seat lines say so, and §7 names the three claimants: the ruling gives those two seats to B27 and B28, and B21 and B22 keep TOTALITY §4.3's terms (any spare seat as soon as one exists). §7.1's lead note records the ruling; the letters' 11.4.0 condition already states it.
- **Left to the orchestrator, as the critic says:** dropping row 226 at the merge, and moving W-C.3, W-A.5, W-K.8 and W-K.9 out of 12.0.0.

The register pattern finds nothing in the four files after these edits.
