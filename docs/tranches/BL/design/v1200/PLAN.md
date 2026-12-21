# glass-ui 12.0.0: every row, the release rule, the order, the lanes

- **Seat.** The planning seat, round 2, `claude-opus-5-5` (asserted from its own system identity). Written from 14:10 EST on 2026-12-21 (time from `date`). Round 1's PLAN.md and briefs were in this folder with its critic's record (`critique.md`, round 1); this round keeps what held and cures B1 to B6 and the twelve notes at their root (section 0).
- **Read-only.** No build, test or browser. Glass was read with `git -C /Users/mkbabb/Programming/glass-ui show`, `log`, `grep`, `blame` and `ls-tree`; every site with `git -C <repo> grep` at the refs in section 2 (gregg, which has no commit, with `git grep --no-index` in its tree). Nothing was staged or committed anywhere. This file and `briefs/` are the seat's only writes.
- **Read for this round, beside round 1's list.** `critique.md` whole; `RULINGS-6.md` whole (its slot inference, its 12.0.0 table and its budget, `:120-200`, `:290-340`); `RULINGS-9.md`'s RU-144 and RU-145 (`:200-230`); `RULINGS-13.md`'s releases and budget (`:222-236`, `:634-700`); `RELEASE-TRAIN-PLACEMENT.md` lines 1 to 30 and 90 to 237; `BM.md:28-40` and `:200-210`; `W-R.1.md:1-140` with `git blame` of its line 5; `W-H.1.md`, `W-H.2.md`, `W-H.4.md`, `W-H.5.md`, `W-H.6.md` at their heads and MIGRATION sections; `W-G.3.md:1-81`; `W-J.1.md` section 7; `W-K.11.md` section 7; `W-E.4.md` section 7; `W-E.3.md` section 7; `BM-9.md:14-35`; `BM-11.md` whole; `MIGRATION.md` every row heading and `:89-116`, `:150-210`, `:388-391`, `:430-440`; `CENSUS.md:684-694` and `:4262-4295`; D3's `pass-13/D3-critique.md` verdict and `REGISTRY.md`'s last section; the dock folder's code at `release/11.4.0` (`380ec2b57`, 13:46) and `bl/dock/wi8` (`3645942f2`) for every name a library lane removes; and the site lines each blocking item names.

Short names used below: TOT `BL/driver/resume/totality/TOTALITY.md`; RT `BL/driver/RELEASE-TRAIN.md`; PL `BL/driver/RELEASE-TRAIN-PLACEMENT.md`; RTA `BL/driver/RELEASE-TRAIN-ATLAS-1204.md`; BM `BM/BM.md`; CEN and MIG the census's `CENSUS.md` and `MIGRATION.md` (`BM/build/census-12/`); VEH `BL/design/owner-95-1215/VEHICLES.md`; IN `BL/audit/INBOUND.md`; R*n* `BL/design/dock/wi8/RULINGS-n.md`; L3 `BL/driver/release/land-1140-3/LANDING.md`; CL the 11.4.0 section of `CHANGELOG.md` on `release/11.4.0`; wi8 the branch `bl/dock/wi8` at `3645942f2`; 114 the branch `release/11.4.0` at `380ec2b57`. Paths are under `docs/tranches/` unless they start `src/`.

---

## 0. What round 2 changed, item by item

| item | the defect | the cure, and where it lives |
| --- | --- | --- |
| B1 | The library group removed names the dock reads or writes (`--scale-press-dock`, the plate grain, `--glass-backdrop-luma` with its observer, W-C.2's dock lines) while section 1.1 said it never reached the dock | Section 1.3 lists every name a library lane removes or renames against the dock's code on 114 and wi8 (a grep of 70 names) and rules each one: the plate grain and `--glass-backdrop-luma` move whole to dock-plate-1200 (form b); `useLiquidPress` and `--scale-press-dock` split, the library lane removing every use outside the dock and dock-plate-1200 finishing the dock's (form a); `--control-surface-blur`, which the dock only writes, leaves in material-1200 with dock-plate-1200 deleting the dead write; the `data-reveal` rename carries its one dock reader in overlay-1200, the only line a library lane edits under `src/components/dock/`; W-C.2 runs once at the close over the merged tree, the dock included. The restraint, material, overlay and structure briefs say so |
| B2 | `DockControl`'s `as` and `asChild`, and the `#search` slot, were left with the redesign without reading the sites | Section 1.4: atlas, fourier and the invitation pass `as="a"`, so RULINGS-6's condition (`R6.md:298`) fails and the link seat's form is 12.0.0's (MIG `:172`, form A) in dock-names-1200. wi8 still honours `as` through the control's attributes (`DockControl.vue:116-119`, `:151-153`), so no link breaks in the redesign minor, and its comment at `:63` is wrong. gaggle fills `#search` at `site-r-w6`; the redesign's letter to gaggle carries its lines, or the slot comes back to 12.0.0. `--dock-search-shrink-start` and `-end` (wi8 `density.css:54-55`) are named. Section 7 gives the redesign's orchestrator these lines |
| B3 | Rows booked to 12.0.0 that no lane carried | `hoverIntent` (MIG `:201`) in dock-names-1200 with atlas's line; W-G.3's luma half with O-117, C-2, O-98's dark rows and "no dock glow" in dock-plate-1200; MB-13's content-height detents in sheets-1200's row and gate; RULINGS-6's slot inference as owner question 20 with its default, and the dock's 12.0.0 size bound (`R6.md:195`, `:325`) read against RULINGS-13's budget in dock-names-1200 and dock-fold-1200 (section 3.20, section 4.4) |
| B4 | No row was tested against the release rule | Section 1.1 states the rule, says which line governs a changed default, and gives every row a kind. Section 3's tables carry a kind and a release with the reason for each addition, cure or record kept in the major. 39 rows move to **the library minor**, a minor after 11.4.0 that ships ahead of 12.0.0 and needs nothing from the dock redesign; owner question 19 tells him |
| B5 | Question 7 said atlas uses MetricStack | atlas's one line is a comment (`u/o95-r12-atlas:src/interaction/HoverCard.vue:61`). Three sites use it: gaggle, the invitation's admin and gregg. Section 3.8, question 7 and the names brief say three |
| B6 | material-1200 was more than one run | Split by the release rule: material-minor (F-19, F-20, W-H.4, O-245; the minor) and material-1200 (Z-13, W-H.1, W-H.2, W-H.5, W-H.6 and the removals outside the dock, O-338's reading; 12.0.0), each sized against PLACEMENT's own measure (section 4.4) |
| notes 1 to 12 | | 1: `rounded`'s row is `VEH.md:55`. 2: atlas's `--dock-morph-t` lines are `Dock.css:120` and `useRailPosture.ts:48` (`:10` a comment). 3: the invitation's `admin/App.vue:54` joins `disableTransitions`. 4: daraksha's `HeadDock.vue:202` and `PhraseTray.vue:395` are dock-plate-1200's. 5: Home Assistant's `unstyled.component.ts:112`, `:122`, `:127` and daraksha's `e2e/dock.spec.ts:121` are in the `loupe` row. 6: the run's caps are ruled (section 3.20). 7: O-278's defaults half is in defaults-minor. 8: MIG `:435`'s four renames are a11y-1200's, value.js's `AuroraHarmony` lines named. 9: a11y splits (a11y-minor, a11y-1200); parts splits (parts-minor, parts-1200). 10: every brief's base reads v11.4.1 if it has published. 11: section 4.2 says which lanes wait. 12: section 2 carries the refs read today |

---

## 1. The release rule, the three releases, and where the library meets the dock

### 1.1 The rule, row by row

Three house lines state the rule:

- PLACEMENT, 2026-12-04: "A wave that removes or renames a public name rides 12.0.0, and only its removal half when the rest is a cure or an addition … A new default or a new public name rides a minor" (`PL.md:15`); a peer change rides the major with W-L.3 (`PL.md:18`).
- BM, 2026-11-27, restating BL's rule (`audit/triage-1119/PLACED.md:28`) in the tranche whose study the owner ratified on 2026-11-23 (O-426): "A changed default look, boxes included, goes in a minor; a removed or renamed public name, or one whose meaning changes, goes in a major", and a public prop whose behaviour a wave would end keeps it until the major removes it (`BM.md:35`).
- W-R.1, 2026-11-11: "a line is here only if it removes an export or a token, or changes a default every consumer sees" (`W-R.1.md:5`, by `git blame`).

**Ruling.** BM's and PLACEMENT's lines govern a changed default: both are later than W-R.1's, they agree with each other and with the placement record they cite, and the minors since have been cut by them (11.3.0's thumbless slider, `audit/triage-1119/PLACED.md`'s value.js G1; 11.4.0's corners for every app, `VEH.md` question 2). A changed default look goes in a minor. W-R.1's own line stays the test of what belongs in that wave; its rows that remove nothing ride the minor.

Every row carries one kind:

| kind | what it does | release |
| --- | --- | --- |
| **R** | removes or renames a public name (an export, prop, slot, event, token, class, attribute, entry or stylesheet path) | 12.0.0 |
| **M** | changes what a public name means: a prop's default, a token's role, a prop or token whose behaviour ends, a class that stops matching, a value updated at another moment | 12.0.0 (`BM.md:35`) |
| **P** | a package change a site must act on: a peer added or raised, a browser dropped, an install path | 12.0.0 (`PL.md:18`) |
| **D** | changes a default look or behaviour, with no name's meaning changed | the library minor |
| **A** | adds a public name or part | the library minor |
| **C** | cures a measured defect | the library minor (a cure may ride any release) |
| **K** | records, documents, gates and CI, with nothing a site imports changed | the release whose code it describes |

A D, A, C or K row rides 12.0.0 only with a stated reason: it is built on an R or M row (it cannot exist while the old name stands), or it would build the same thing twice. Each such reason is in section 3.

### 1.2 Three releases from one plan

- **The library minor.** Its 39 rows (sections 3.1 to 3.6) remove nothing and need nothing the dock redesign builds. Its six lanes start on v11.4.0 (v11.4.1 if it has published) the day 11.4.0 publishes. It takes its number at its cut, by the order releases ship (`IN` O-429): 11.5.0 if it cuts before the dock redesign, the next number if not. If it ships first, the redesign merges it before its tag, as it merges 11.4.0 (`R13.md:224`, RU-409); if the redesign ships first, each minor lane re-applies on the redesign's tag before its gate.
- **12.0.0's library group.** Thirteen lanes (sections 3.7 to 3.19). Each builds on the library minor's tag once it exists, and before that on v11.4.0 with the minor patches its files need. When they have landed, the landing cuts **12.0.0-rc.1 under `next`**, so every site can move to the major's names while the dock group builds.
- **12.0.0's dock group.** Four lanes (section 3.20) written against the redesign's code: BM-11 deletes the redesign's carrier (`useDockBody.ts`, 1,677 lines on wi8, none on 114); Z-12 moves the redesign's seats onto `.plate`; BM-12 mounts on its `beside` seat; question 7's `pill` removal follows `rounded` becoming the default (`VEH.md:55`; wi8 `useDockShellProps.ts:172`). Their base is **the redesign's tag**.

**Ruling: the dock redesign ships before 12.0.0 final.** The dock group can only build on its tag, and 12.0.0 final carries the dock group. The library minor and rc.1 do not wait for it. If the owner sends 12.0.0 out without the redesign (question 1), 12.0.0 is the library group alone and the dock group's removals wait for the next major, since a removal cannot ride a minor. The redesign itself waits on its question 26 (`R13.md:230-235`, default A, the release waits), so that answer also sets 12.0.0's date.

### 1.3 Where the library group meets the dock

The library lanes build on v11.4.0, whose dock the redesign replaces. I grepped 70 names the library lanes remove or rename against `src/components/dock/` on 114 and wi8. Most meet the dock only in comments on wi8 (`--glass-specular-size`, `--focus-ring-shadow`, `useSelectionIndicator`, `useLiquidReveal`, `--radius-xl`, `FadingScroll`, `useScrollChrome`, `--glass-veil-ink`, `tap-squish`, `--scale-hover`), and those comments go with W-C.2 at the close. On 114 a few touch the old dock's code (`--glass-specular-size` set at `controls.css:82`, `useDockSearch.ts:293` composing `useScrollChrome`, `DockControl.vue:93` writing `glass-capsule-hover`); the redesign deletes each, so the library lanes leave them and their witnesses skip them. Six names meet the dock's live code, and each is ruled:

| name | library lane | the dock's use (wi8; 114) | form | who finishes |
| --- | --- | --- | --- | --- |
| `useLiquidPress` and `--scale-press-dock` | restraint-1200 | `DockControl.vue:11`, `:129` (114 `:11`, `:134`) calls the press; `icon-button.css:135`, `tab-button.css:92`, `triggers.css:136` read the token (114 `:136`, `:96`, `:98`); the token is declared outside the dock as `--scale-press-dock: var(--scale-press)` (`src/styles/tokens/scale-paper.css:25`) | **(a)** restraint-1200 removes `useLiquidPress` from `./motion` and every caller outside the dock (Button, Timeline, and DarkModeToggle on 114), `tap-squish`, `interactive-item`'s press, `--scale-press` and `--scale-press-sm`. `useLiquidPress.ts` and its private `useSpringPress` stay as the dock's internal, and `--scale-press-dock` stays declared on the literal value `--scale-press` held, since its alias would otherwise resolve to nothing. rc.1's CHANGELOG says the token is still declared | dock-plate-1200: the seats' press becomes tone (W-R.1 §2.3), DockControl's call, the file, `useSpringPress`, the three readers and the declaration leave; it adds `--scale-press-dock` to MIG `:89` |
| the plate grain: `--glass-grain-opacity`, `--glass-grain-engage-duration` | restraint-1200 | `dock.css:222` reads it (114 `:211`); `adaptive-legibility.css:97` sets it; outside the dock only zeroings (`a11y-fallback.css`, `print.css`), the declarations (`glass-fx.css:10`, `:22`) and the paper grain's fallback (`paper.css:113`, `:158`) | **(b)** the whole row moves to dock-plate-1200: "The dock is the only live reader of `--glass-grain-opacity`" (`W-R.1.md:41`) | dock-plate-1200, with MIG `:109`; `paper.css`'s fallback becomes the paper grain's own value |
| `--glass-backdrop-luma`, `--glass-backdrop-luma-knee`, its `@property` and the observer `useGlassBackdropLuminance` (internal; no entry exports it) | material-1200 | `GlassDock.vue:37`, `:309` call the observer (114 `:44`, `:307`; `useGlassBackdropLuminance.ts:285` writes the token, 114 `:282`); `adaptive-legibility.css:103` sets it; outside the dock `veil.css:65` reads it, at 0 wherever nothing samples | **(b)** the token, knee, registration and observer move to dock-plate-1200 beside G-6: the dock is the observer's only caller, and it cannot stop sampling before G-6 | dock-plate-1200, with its clause of MIG `:388` |
| `--control-surface-blur` | material-1200 | `adaptive-legibility.css:117` writes `none`; no dock file reads it | **(a)**, with the MIGRATION line in the library lane: material-1200 removes the declaration (`tokens/glass.css:249` on 114) and every reader (114: `_shared/field/control.css:105`, `glass/control-surfaces.css:63`, `:112`), so the dock's write reads nothing ("a rule that set a removed token does nothing", MIG `:388`) | dock-plate-1200 deletes the dead write |
| `data-reveal`, renamed `data-glass-reveal` | overlay-1200 | `useDockState.ts:681` selects `:not([data-reveal=tooltip])` (114 `:796`) | a rename lands in one commit across every writer and reader (`waves/W-0.4.md` §3.2), so overlay-1200 edits that one dock line on its base and re-applies it on the redesign's tag. **This is the only line a library lane edits under `src/components/dock/`** | overlay-1200 |
| `.glass-capsule-hover` | names-1200 | none on wi8; on 114 DockControl writes it (`:93`) and the one rule that matches it is the dock's (`glass/glass-capsule.css:146`) | names-1200 removes the library's own writes outside the dock (Button, Chip, Configurator, SelectTrigger, ToggleGroupItem), which match no rule; the dock's write and rule are gone on the redesign. MIG `:101`'s premise ("the library writes it there and nowhere else") is false on both refs, so the row is rewritten as a removal | complete with the redesign's merge |
| W-C.2's tranche meta | the close | 18 lines on 114 and 7 on wi8 by the critic's count | W-C.2 runs once in structure-1200 on the merged tree, the dock included (section 3.21) | structure-1200 |

Three dock rows also reach outside the dock, and the dock group may edit there: G-6's luma half reads what W-H.1 publishes (material-1200), the dock's reach writes tokens the Sheet reads (sheets-1200), and LF-1's dock share multiplies parts-minor's base size.

### 1.4 What the redesign carries, and what it must tell the sites

| row | where it goes | evidence |
| --- | --- | --- |
| Z-15, the dock release's 17 names (`TOT.md:711`, `RT.md:568`), with the tracker sweep's (3) and (4) (`TOT.md:563`) and question 20 (`TOT.md:1382`), **except** `DockControl`'s `as` and `asChild` | the redesign, by the owner's ratified default on question 12 ("delete now", `R10.md:440`; `R13.md:676`) | on wi8: `DockBackgroundToggle` and `useDockSearch` remain only in comments (`dock/index.ts:37`, `:69`); `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY` leave the barrel (`:54`); DockLayerGroup's `orientation`, `switcherPosition`, `motion` are gone (`DockLayerGroup.vue:36-37`); DockSeparator's `anchor` is gone (`DockSeparator.vue:29`). dock-names-1200 re-reads that none survives on the tag; one that does is its row |
| `DockControl`'s `as` and `asChild` | **12.0.0, dock-names-1200**, MIG `:172` in form A (a link seat is a `DockControl` with `as-child` around the site's own link; the host stops taking its tag from `as`) | RULINGS-6 brought them forward "only if the step-2 grep finds no use in any app's source or tests" (`R6.md:298`). Three sites pass `as="a"`: atlas `u/o95-r12-atlas:src/charts/frame/PlateReadingDock.vue:104-106`; fourier `f62g:web/src/components/layout/AppDock.vue:620-621`; the invitation `gallery-paper-1219:src/parts/SiteDock.vue:791-793`. wi8 drops the declared props but its host still takes `as` through its attributes (`DockControl.vue:116-119`: "a seat whose host tag comes through its attributes (`as="a"` with an `href`) keeps its anchor"; the `Primitive` at `:151-153` with the attributes spread), so the three links keep working through the redesign minor. Its comment at `:63` ("no app passed them") is wrong |
| The `#search` slot and its helper | the redesign, as ratified, **on one condition**: its letter to gaggle carries gaggle's lines | gaggle fills it at `site-r-w6` (`fde26852`, 13:39): `dashboard/src/report/page/dock/DockMain.vue:159` (`<template #search><slot name="search" /></template>` inside its `GlassDock`), fed by `dashboard/src/report/page/PageDock.vue:165`, with `DockSearch.vue` and `dashboard/src/report/styles/dock.css:304-323`. CEN `:4274` warned of it; `R13.md:676` names only the tracker. If the redesign's letter does not carry them, the slot stays through the redesign and dock-names-1200 removes it with MIG `:156` |
| `--dock-search-shrink-start`, `--dock-search-shrink-end` | with the slot (MIG `:156`: "the `--dock-search-*` tokens go with the slot") | still declared on wi8 (`styles/density.css:54-55`), read by nothing since `useDockSearch` left. Whatever of them survives on the tag is dock-names-1200's |
| `fitCurve` (CEN `:1300`) | gone | `git grep fitCurve bl/dock/wi8 -- src`: no file |
| DockControl's `type` (CEN `:645`, MIG `:181`) | kept | value.js passes `type="submit"` (wi8 `DockControl.vue:63-64`) |
| A press-opened dock that lingers (MIG `:189`, CEN `:1007`) | built by the redesign (6 s, 3 s for a controls dock) | `R13.md:690` (question 32); dock-plate-1200 closes it on reading |

### 1.5 Rows that leave 12.0.0

| row | where it went | evidence |
| --- | --- | --- |
| "Under reduced motion the library no longer stops animations it does not own" (MIG `:126`) | met in 11.4.0 by BM-3 | CL `:345`; part 4's letters |
| The Metric voice (O-218's first half, `IN.md:193`) | 11.2.0 by the owner's word (`IN.md:323`, O-344) | defaults-minor re-reads Metric's label and value and closes the half that shipped |
| O-215 (`IN.md:190`) | not 12.0.0's (`W-R.1.md:13`) | |
| The aurora derive subpath (MIG `:365`; O-53, O-107) and `resolveRenderMode` (CEN `:4283`) | 13.0.0, with W-G.1 (W-R.1 OQ-12, `TOT.md:772`, `:776`) | |
| BM-4 and BM-7 (`TOT.md:685-688`) | a minor after the redesign; not 12.0.0 rows | `useSelectionIndicator`'s export still leaves in 12.0.0 (scroll-1200); the file stays internal |
| F-21 to F-27 (B30, B31) | the minor they were booked to; not built in 11.4.0 (`useConfirm` in no file on 114) | Z-27's "prop the shared easing picker drops" closes unless F-26 lands before names-1200's gate |
| atlas's R12 rows of 2026-12-21 (`IN.md:676-678`) | "a minor after 11.4.0" | |
| `data-morphing`, `--dock-plate-border-width`, `--spring-press` and its family | stay public (`RT.md:572`; CEN `:4294`; CEN `:3486`) | no row |

---

## 2. Sites and the refs read (13:20 to 13:30, and again 13:55 to 14:05, on 2026-12-21)

| site | repo and ref | sha, time | glass pin |
| --- | --- | --- | --- |
| atlas | `~/Programming/atlas` `u/o95-r12-atlas` | `b328ecd3`, 12-21 13:11 | 11.3.1 (dev), ^11.3.0 |
| sci-report | `u/school-grades-sci` (newest); `u/o95-r12-sci` | `e0b267633` 13:46; `428050c70` 13:26 | 11.3.0 |
| value.js and color | `origin/master`; `val-431` | `b447e4304` 11-29; `8d68b2a4f` 12-04 | 11.1.0 |
| keyframes.js | `origin/master`; `kf662` | `fae4b7c4` 12-04; `d1265c38` 12-04 | 11.1.0 |
| fourier | `fourier-analysis` `origin/master`; `f62g` | `8fa4188` 11-28; `fdee343` 12-04 | 11.1.0; 11.1.4 |
| daraksha | `origin/master` | `33b37e7` 12-14 | 11.1.4 |
| gaggle | `site-r-w6`; `tranche-c` | `fde26852` 13:39; `788adf5c` 13:17 | 11.2.2 (`dashboard/`), 11.1.0 (`proto/`) |
| Home Assistant | `hassio-config` `master`; `apx/core-w1b` | `caf73eb8d` 13:27; `e9f380dc0` 13:15 | 11.3.0 |
| slides | `npig` | `3cec2cb` 11-09 | 10.1.4 |
| the invitation | `~/Programming/wedding` `gallery-paper-1219`; `refine` (served) | `81f8709` 12-21 08:40; `166543a` 12-18 | 11.2.2 |
| the wedding tracker | `~/Documents/wedding-venue-scout`: closed to sessions; read from its deployed bundle | | the 11.1 line |
| gregg | `~/Programming/gregg`, a working tree with no commit | | 11.1.0 |
| speedtest | `glass-10.1`; `origin/master` | `4af04ba0` 11-15; `70b66790` 06-12 | 11.0.1; ^3.10.0 |
| parkway | `npig/v3` | `cc8e18a` 11-06 | 10.1.4 |

A site line is a line that names the thing, comments and tests included; each lane re-reads its rows at every site's newest ref on its own day and separates glass's names from a site's own (value.js's eyedropper has its own `loupe`; the invitation's 16 `draggable` lines are its own images; Home Assistant's `MetricRow` in `frontend/src/tiles/quick.ts:194` is its own). Single-line keys miss a tag split over lines, so the census's multi-line readings (CEN `readings/tags-*.tsv`) stand beside these.

---

## 3. Every row

Columns: the row; its source; what it removes or changes; the sites it reaches (section 2's refs; a file with more lines than shown is counted); **kind** (section 1.1); **release**, with the reason when a D, A, C or K row stays in 12.0.0; and **redesign**: *no* (needs nothing the redesign builds), *after* (written against the redesign's code), *carried* (the redesign removes it).

### 3.1 upkeep-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-A.5 | `PL.md:125`, `:228` | one CI gate on what a consumer loads, in place of the bundle ratchet's rebind each release (11.4.0 rebound it twice on 21 December) | none | K | minor; paths-1200 re-keys it to 12.0.0's entries | no |
| W-L.3's consumer matrix and SSR hydration | `PL.md:125`; MIG `:466` (its peers are paths-1200's) | a matrix of each site's build against the packed tarball; SSR hydration with no mismatch | every site's build | K, C | minor | no |
| R-314 | `RTA.md:72`; CEN `:3892`; MIG `:478` | MIGRATION rows for exports earlier majors removed with none (`critical-partition`, `useBloomUp`, `useDockFission`, `useDockContextSilhouette`, `useLiquidSpine`, `docs/canon/primitives.json`) | none | K | minor | no |
| W-C.5's last item | `PL.md:125`; CEN `:3056` | no Chrome-only branch in a component; an `@supports` enhancement over a cross-engine base kept | none | C | minor | no |
| `--shadow-card`'s own value | CEN `:4284` | the role reads `--shadow-md` today; it takes its own declaration, same value | none | C | minor | no |
| `--focus-ring-offset` declared | CEN `:1379`, `:4281` | declared beside `--focus-ring-width` and `--focus-ring-color` | none | A | minor; names-1200's `.focus-ring` and dock-names-1200's seat ring read it | no |
| W-K.4's state edge under forced colours | `PL.md:137`; W-K.4 §7 | a 2 px edge marks a selected state under forced colours | none | C | minor | no |
| The class merge | MIG `:344`; CEN `:2253` | in a glass part's `class`, a shorthand after a longhand of its family overrides it (`px-2 p-4` gives `p-4`) | every site that passes a class to a part, read on the minor's candidate | C | minor: Tailwind's own rule, which glass broke | no |

### 3.2 material-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| F-19, W-0.1 | `PL.md:95`, `:166-170` (B29, rounds 1 to 3, not built in 11.4.0: no `--toggle-tint` and no `--glass-bound` on 114); D3's minor split (`design/material/pass-13/`, `REGISTRY.md` P13-C) | D3's minor-lawful values on 11.4.0's plate: the light veil recut (O-62); Select and Input on one field surface (O-66, O-94 R-3); the menu's selected row off the veil-ink plate; the light rungs and their bound; the dark resting rung's plate floor; the seam flip; SelectContent's α; text floors over mid-tone and saturated grounds (O-109, O-111, O-146, O-98's pairs); the login and `@user` pill plates; `.glass-overlay-plate`; the under-shadow's key direction | every site (a look; no line to change) | D | minor: "D3's minor-lawful part" (`PL.md:95`), as B29 was booked | no |
| F-20, W-0.2 | `PL.md:96` ("Additive") | a pressed ToggleGroupItem takes `--toggle-tint` | keyframes.js, value.js | A | minor | no |
| W-H.4 | `waves/W-H.4.md` §7 ("Additive: the low-power head script export and the `data-glass-power` attribute") | count gates, the boot shell, solid plates where no GPU composites | every site may add the head script | A, K | minor | no |
| O-245 | `IN.md:220`; `TOT.md:748` | a PopoverContent's own warm glow in dark goes | daraksha | C | minor | no |

### 3.3 a11y-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-K.6's rest | `PL.md:127`; `waves/W-K.6.md` | `document.title` set a route; Shift+F10 opens the context menu where one is offered. Its radiogroup half is tile-1200's (an M row) and its link seat in a dock is dock-names-1200's | every site | A, C | minor | no |
| W-K.7 | `PL.md:127` | one owner for each arrival's focus and announcement; `startViewTransition`'s `finished` awaited | every site | C | minor | no |
| W-K.8 | `PL.md:127`, `:228` | form participation: a form's reset and a disabled fieldset reach every glass field | every site with a form | A | minor (`PL.md:228` names it) | no |
| W-K.9 | `PL.md:127`, `:228` | closed content findable through `hidden="until-found"` | every Accordion and Collapsible | A | minor (`PL.md:228`) | no |
| W-K.10 | `PL.md:127` | text said once to a reader | every site | C | minor | no |

### 3.4 defaults-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-R.1 §1, the budget design pass | `W-R.1.md:16-31`, `:171-196` | the captures for OQ-1, OQ-3, OQ-6, OQ-8; OQ-4, OQ-5, OQ-7, OQ-9 to OQ-14 ruled by measurement; restraint-1200 builds on its rulings | | K | minor | no |
| §2.2's motion half | `W-R.1.md:44-71`; `IN.md:196` (O-221) | every enter is opacity plus one motion on `--spring-present`, a fade under Reduce Motion; read on v11.4.0 first (BM-3 and BM-6 moved springs to one curve) and close what shipped. Its deleted legs and tokens are restraint-1200's | every site | D | minor | no |
| Route clocks | `IN.md:203` (O-228), `:217` (O-242), `:224` (O-249); `TOT.md:745`, `:747`, `:749` | one page clock for a crossing; `lateral` reads its exit clock; the root group's clock is the grammar's; a crossing slides from the side | daraksha's `--route-world-clock` and its interim rules | C | minor | no |
| Z-17, W-J.2 in §2.3 | `RT.md:570`; `TOT.md:727`; `waves/W-J.2.md`; `W-R.1.md:72-97` | the declaration table; one writer each for `data-engaged`, `data-held`, `data-press`; the held grow on the block axis; the release rule; the mount; reduced motion. The press shown as tone is restraint-1200's | every site | D, A | minor | no |
| BJ's engagement rows | `TOT.md:728`, `:730`, `:731`, `:732`, `:734` | FM W5's idle breath with ASK-27, P-EX3 #67b, W-ENGAGE-AFFORD's grow, A11: each built where §2.3 places it or closed with its reason | | D, K | minor | no |
| OQ-1 | `W-R.1.md:85`, `:183`; `TOT.md:1397` | a held control moves with the page; owner question 5 | | D | minor | no |
| §2.4, weight | `W-R.1.md:98-116`; `IN.md:193`, `:195` | `--type-weight-display` 400; heading and title (OQ-8); Button and ToggleGroup's 500 (OQ-9); StatusDot's quiet tone (OQ-10); Metric's half re-read against O-344 | every site | D | minor | no |
| §2.5, budgets | `W-R.1.md:117-125` | three radius tokens a view (OQ-13); the gradient list (OQ-3); each a gate | | K, D | minor | no |
| §2.6, component defaults | `W-R.1.md:126-134`; `IN.md:183` (O-208 G4, G5, G6, G9, G12), `:184` (O-209 K1, K9) | ToggleGroup's tint; DockControl's hover against active outside the dock; listbox, menu and popover surfaces against their ground; the easing selector; one field skin; EasingPicker's hide-presets prop. A default that would remove a prop or token sends that removal to restraint-1200 with its MIGRATION line | value.js, keyframes.js | D, A | minor; G5's dock seat half is the redesign's | no |
| O-210 | `TOT.md:742`; `IN.md:185` | the Configurator's left aside keeps the right aside's widths | | C | minor | no |
| O-278's defaults half | `IN.md:253` ("12.0.0 (defaults)") | W-B.17's defaults: the morphing hover plate, the four states of large elements, read against §2.3 and built or closed | every site | D | minor | no |

### 3.5 parts-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-E.7's looks, with O-131 | `PL.md:126`; CEN `:2459`; MIG `:301`, `:408` | a plate's padding from its corner, constant for its role; gaps by width; one coarse type model; menu rows 32 px on a fine pointer with a 44 px hit area on a coarse one | Home Assistant, value.js, keyframes.js, fourier, daraksha (CEN `:2459`) | D | minor: a changed look, boxes included (`BM.md:35`); `--control-pill-h`'s rename is parts-1200's | no |
| LF-1, the library's base size | `IN.md:374` (O-377a); `TOT.md:1193`; `R6.md:195`; `R10.md:999` | one base size a host sets in px, which the library's geometry multiplies | Home Assistant `frontend/src/styles/scale.css:24-27`; keyframes.js `demo/components/instrument/transport/TransportDock.vue:458`; slides `src/deck/DeckView.vue:217`; speedtest `src/components/Dock.vue:445`; sci `dashboards/vite/critical-css.mjs:225` | A | minor; its dock share (`--dock-scale` multiplying it) is dock-plate-1200's | no |
| W-E.9's LabeledField half | MIG `:260`; CEN `:2537` | a horizontal LabeledField stacks when the field, not the window, is narrower than 36rem | read on the candidate | D | minor; SegmentedTabs' `breakpoint` is parts-1200's | no |
| W-E.2's coarse hit area | MIG `:340`; CEN `:2651` | a coarse 44 px target is a hit area around a control, not its size | fourier's two coarse layouts | D | minor; `--slider-touch-target` keeps its meaning until parts-1200 removes it | no |
| W-F.5's direction | MIG `:297`; CEN `:2829` | the parts take the page's direction where they are mounted | daraksha, the invitation, Home Assistant for a right-to-left user | D | minor; the Sheet's `side` values are sheets-1200's | no |
| R-332's own half | `RTA.md:71`; MIG `:462` | glass's parts set type on the glass scale, with no `text-xs` or `text-sm` class | every site | D | minor; the theme's `text-sm` and `text-xs` are parts-1200's | no |
| SelectTrigger's width | MIG `:305`; `PL.md:132` | a SelectTrigger sizes to its content (`w-full` where meant; inside a LabeledField it still fills) | read on the candidate | D | minor | no |

### 3.6 tile-minor (the library minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-9, W-J.1's tile | `RT.md:562`; `TOT.md:721`; `waves/W-J.1.md` (D4 converged) | the selectable multi-line tile as a ToggleGroup item form, its own selected layer, a multi-line item on the field corner, a one-line label held to one line | keyframes.js's preset tiles; value.js | A, D | minor: a site can move to it before 12.0.0 removes the Card's option arm (tile-1200) | no |
| O-58, O-94 R-1 and R-2, O-94a, O-142, O-151 | `IN.md:21`, `:55`, `:56`, `:118`, `:126`; `TOT.md:736-740`, `:1405` | the preset tiles ruled on the tile; EasingPicker's `initial`, `playback`, `label`, `surface` | keyframes.js, value.js | D, A | minor | no |
| `--focus-ring-reach` | W-J.1 §7 ("additive token") | ring clearance read by the group, in place of per-site padding | keyframes.js | A | minor | no |
| The tile's owed items | `TOT.md:1400` | the tint floor, the travelling body, the safaridriver checkbox, a capture of Apple's option cards; owner question 12 | | K | minor | no |

### 3.7 paths-1200 (12.0.0)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-8, W-G.7's CSS half | `RT.md:561`; `TOT.md:720`; `PL.md:125`; `waves/W-G.7.md` §3, §11; CEN `:1591-1773`; MIG `:34`, `:45`, `:49`, `:53` | `./styles` carries the foundation only; `./styles.css` and `dist/component-styles.css` are removed; each part's sheet ships with its entry, so no Tailwind `@source` over glass's `dist`; stylesheet `dist/` paths move to an entry-keyed layout that no longer follows `src` | atlas `styles/index.css:7`, `src/vite/preset.ts:17`, `:34` (17 files); sci `dashboards/styles.css:6`, `dashboards/index.html:117` (10); value.js `demo/styles/foundation.css:32`, `:69-70` (12); keyframes.js `demo/styles/style.css:3`, `demo/app/App.vue:138` (7); fourier `web/src/components/ui/tooltip/index.ts:15`, `:37` (5); daraksha `src/styles.css:3`, `vite.config.ts:73`; gaggle 16 files; Home Assistant `frontend/src/core/glass_css_route.ts:16`, `:32` and its 42 sheets by `dist/` path (`frontend/src/core/sheet.css:23-64`; CEN section 13 maps each); slides `src/styles/index.css:13`, `:15`; the invitation `admin/style.css:5-24`; speedtest `src/design/index.css:17`, `:42`; parkway `src/style.css:3-4`; gregg `src/style.css:3-4` | R, M | 12.0.0 | no |
| O-231, O-120 G-10, O-208 G11 | `IN.md:206`, `:100`, `:183`; `TOT.md:738`, `:746` | folded into Z-8: the index sheet's first style pass (gregg's red reading), the barrel's deck and staff sheets, per-part sheets | gregg; every `./styles` site | A, C | 12.0.0: a per-part sheet serves a page only once `./styles` stops carrying every part (M), so the two are one move | no |
| COLO-2, `./sidebar` | `TOT.md:705`; `BJ/waves/BAND-COLOCATION.md:261`; CEN `:3706-3728`; MIG `:332` | `@mkbabb/glass-ui/sidebar` removed; its helpers live in the demo | fourier `web/src/components/paper/PaperView.vue:12`, `paperToc.ts:25` | R | 12.0.0 | no |
| W-L.3's peers, W-L.4 | `PL.md:18`, `:125`; MIG `:466` | `tw-animate-css` no longer a peer; `@vueuse/core` required; `vue` ^3.5.25; `typescript` optional at >=6.0 | every site's `package.json` | P | 12.0.0 | no |
| W-E.11 | `PL.md:125`; MIG `:470`; O-122 G-16 | the brand faces load by URL from `@mkbabb/glass-ui/fonts/*`, `font-display: swap`, preloaded; the fallback families per platform, so a stack naming the old fallback family changes | gregg loads the faces by `dist/` path (`src/style.css:19`, `:27`) | M | 12.0.0 | no |
| W-D.2's install half | MIG `:474` | a git-URL install no longer builds `dist/` | none read | P | 12.0.0 | no |

### 3.8 names-1200 (12.0.0)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| BM-9, the maths subpath | `BM-9.md:21`; CEN `:278`; MIG `:350` | `./fourier-math`; `dftFromPoints`, `partialSumAt`, `positionsAt`, `BasisComponent` from `./fourier-field`; glass's own DFT in `math.ts` | none imports glass's (fourier's 32 lines are its own `packages/fourier`) | R | 12.0.0 | no |
| Z-16, `--ease-cartoon-punch` | `RT.md:569`; `BM-9.md:23`; `L3.md:483`; CL `:326`; MIG `:117` | removed; read `--spring-present` | value.js `demo/palettes/inspector/PaletteInspector.vue:531`; keyframes.js `demo/scenes/spring/SpringPhysicsFacet.vue:532` | R | 12.0.0 | no |
| Z-2, the Slider's `loupe` | `RT.md:555`; `L3.md:496`; CL `:499`; MIG `:264` | removed (inert since 11.4.0) | Home Assistant `tests/frontend/component/core/unstyled.component.ts:112` passes `loupe: true` and selects `.glass-loupe` (`:122`, `:127`); daraksha `e2e/dock.spec.ts:121` selects the class; keyframes.js `demo/components/EasingCatalogue/EasingCatalogue.vue:39` read for whose it is | R | 12.0.0 | no |
| Z-11, HandMark | `RT.md:564`; `TOT.md:708`; CEN `:1507`; MIG `:317` | `HandMark`, `./handmark`, its pen, its tokens and `--hm-ink`; TextMark (11.3.0) is the way across | atlas 66 lines in 25 files (`src/charts/frame/PlateReading.vue:16`); sci 6 files (`dashboards/home/HomeView.vue:17`); speedtest `src/features/speedtest/ui/CompleteBadge.vue:40`; gregg 37 lines in 9 files (`src/components/Section.vue:3`); value.js `demo/shared/ui/watercolor-dot/WatercolorDot.vue:20` read for whether it is glass's | R | 12.0.0 | no |
| Z-10 outside the dock | `RT.md:563`; `PL.md:137`; `IN.md:200` (O-225); CEN `:1379`; MIG `:132` | `--focus-ring-shadow`, `--shadow-focus-ring`, the `shadow-focus-ring` utility removed; `.focus-ring` rewritten to paint the focus ring's colour as an outline (it paints from `--ink-perimeter` today) | value.js 10 files (`demo/picker/controls/ComponentSliders/ConsoleRail.vue:410`); keyframes.js 5 (`demo/styles/design-idioms.css:84`); fourier `web/src/style.css:600`; daraksha 5 (`src/styles.css:124`); Home Assistant `frontend/src/tiles/css/device.css:107`; speedtest `src/design/tokens.css:813` | R, M | 12.0.0 | no |
| Specular's two deprecations | `TOT.md:704`; `design/specular/ROOT.md:323`; CEN `:3641-3705`; MIG `:97`, `:101` | the Button stops writing `--glass-btn-press-t` (M); `.glass-capsule-hover` is removed (R): it matches no rule outside 114's dock, none at all on wi8, and the library's five writes outside the dock go (section 1.3) | value.js `demo/shared/ui/SwatchButton.vue:175`; keyframes.js `demo/components/instrument/pane/channel-controls/EasingField.vue:40`; Home Assistant `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5` | M, R | 12.0.0 | no |
| BM-9, `useLiquidReveal` | `BM-9.md:20`; MIG `:67` (its non-dock half) | removed from `./motion` | gregg `src/figures/where/PlaceDetail.vue:3`, `:73` | R | 12.0.0 | no |
| R-338, MetricStack | `RTA.md:72`; CEN `:3911`; MIG `:328` | `MetricStack` and `MetricRow` leave `./metric` (the 2026-06-07 ruling made them speedtest's); owner question 7 | gaggle `dashboard/src/roles/total/NowView.vue:11`, `:157-159`; the invitation `admin/pages/MessagesPage.vue:10`, `:77-80`, `admin/pages/RepliesPage.vue:9`, `:96`; gregg `src/figures/where/HomeStrip.vue:5`, `:165-169`. atlas's one line (`src/interaction/HoverCard.vue:61`) is a comment | R | 12.0.0 | no |
| Z-27's halves outside the dock | `PL.md:132`; CEN `:3732`, `:3800`, `:3821`, `:3842`, `:3988`; MIG `:79`, `:83`, `:309`, `:429` | `--configurator-stage-min`; `WARP_RESPONSE`, `WARP_ZETA` and the warp's options; `DISSOLVE_DIALECTS`, `dissolveDialect` and types; EasingCurve's `travel`; F-26's dropped prop if F-26 lands first | none | R | 12.0.0 | no |

### 3.9 scroll-1200 (12.0.0)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| BM-9, FadingScroll | `BM-9.md:27`; `VEH.md:151` ("in 12.0.0 it becomes a fixed edge with no script"); `study/pass-2/delivery/sketch/fading-scroll.next.css` | fixed ramps over native scroll; the script goes, and with it `useFadingScroll` and its two types (`fading-scroll/index.ts` on 114); `fadeStart` and `fadeEnd` ("feather the start edge once scrolled past the start") keep their names only if they keep their meaning, which the lane reads from the sketch | atlas `src/design/recipes/recipes.css:371`; sci 9 files (`dashboards/eddiediff/tool/row/PlaceField.vue:24`); value.js 15 (`demo/palettes/PalettesPane.vue:19`); keyframes.js 16 (`demo/app/dock/menu/KeyboardShortcutsModal.vue:3`); fourier 6 (`web/src/components/equation/EquationResult.vue:4`); speedtest `src/components/survey/SurveyWizard.vue:77`; gaggle `dashboard/proto/F0/DayStrip.vue:10`; Home Assistant tests | R, M | 12.0.0 | no |
| BM-9 and Z-27, the collapsing bar | `BM-9.md:28`; `PL.md:132`; CEN `:421`; MIG `:75` | `useScrollChrome` sets one attribute once per direction change and plays one curve; `velocityGate` removed; `scroll-chrome.css` keeps its path | Home Assistant `frontend/src/core/sheet.css:41` (the path), `frontend/src/tiles/dock_fold.ts:21`; atlas's `useScrollChrome` (`src/platform/chrome/dock/Dock.vue:42`) is its own | R, M | 12.0.0 | no; 114's `useDockSearch.ts:293` composes it and the redesign deletes it |
| BM-9, the strip's drag | `BM-9.md:18-19`, `:22`; `VEH.md:211`; CEN `:194-250`; MIG `:63`, `:252` | `:draggable` on SegmentedTabs with its drag path, `useTabDragMorph`, the strip's `motion` prop, and `useSelectionIndicator`'s export | Home Assistant (one import, CEN `:235`); value.js `demo/palettes/PalettesPane.vue:156` and daraksha's three `draggable` lines read for whose they are | R | 12.0.0 | no |
| R-19 | `VEH.md:159`; CL `:298` | `[data-scroll-reveal]`, `.scroll-cascade`, `--scroll-cascade-rise`; `v-latch` (11.4.0) is the way across | Home Assistant `frontend/src/styles/scale.css:90`; speedtest `src/components/survey/SurveyWizard.vue:64`, `:73`, `:84`, `:87` | R | 12.0.0 | no |

### 3.10 corners-1200 (12.0.0)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| R-5's names | `VEH.md:126`, `:98`; CL `:94-99` | `--radius-bar`, `data-shape="bar"`, `useBarShape` and the three rules | atlas `src/contract/theme.ts:203`, `src/design/tokens/radius.css:27`; sci `dashboards/eddiediff/styles/eddiediff-tokens.css:78`, `school-grades/styles/grades-tokens.css:206`; keyframes.js `demo/styles/playback-idiom.css:28`; Home Assistant `frontend/src/core/sheet.css:136`; the invitation `src/styles.css:352`; speedtest `src/design/tokens.css:677` | R | 12.0.0 | no |
| W-E.8: `--radius-strip`, `--radius-panel`, `rounded-panel`, `--radius-xl` | `VEH.md:43`, `:98`; `PL.md:126`; CEN `:2291`; MIG `:396`, `:400` | removed, with the 12 px rung re-seated and `radius-role-canon.test.ts`'s latch | atlas `theme.ts:203`, `:205`, `radius.css:29`; sci 3 files; value.js 6 (`demo/scenes/about/SpaceCode.vue:142`); keyframes.js `demo/app/embed/EmbedCube.vue:442`; fourier 7; Home Assistant `frontend/src/styles/scale.css:129`, `frontend/src/tiles/css/home.css:52` | R | 12.0.0; the re-seat (D) is what leaves the names with no reader | no |
| The alias census | `VEH.md:98`, `:42` | `--radius-badge`, `--radius-tab`, `--radius-button` (with `rounded-button`), `--radius-dialog` | atlas `theme.ts:203-205`, `radius.css:33`; sci `eddiediff-tokens.css:70-76`; value.js `demo/picker/debug/PointerDebugOverlay.vue:328`; fourier `web/src/style.css:621`, `paper/PaperView.vue:733`, `paper/search/PaperSearchDropdown.vue:265`; gaggle 11 files; Home Assistant `frontend/scripts/theme_ha.ts:183`, `tiles/css/rooms.css:79`, `thermostat.css:174`; the invitation `admin/style.css:121` | R | 12.0.0 | no |
| The Card's `corner` | `L3.md:573`; `VEH.md:98` | since 11.4.0 it sets only the padding; renamed (owner question 9) | no site passes `corner="room"` | R | 12.0.0 | no |
| Question 7, the Chip's half | `VEH.md:227`, `:75`; `R12.md:684` | the Chip's `shape="pill"` removed; `rounded`, `icon`, `cell` stay (`cell` until tile-1200) | Home Assistant `frontend/src/tiles/capsule.ts:57` and tests `tests/frontend/unit/r13/library_parts.test.ts:219-220`; speedtest `src/components/survey/SurveyField.vue:92`, `:111`, `:121` | R | 12.0.0 | no |
| W-E.6, the Chip | `PL.md:126`; CEN `:2253`, `:2611`; MIG `:276` | `mode` becomes booleans (`data-selectable`, `data-removable`, `data-action`; `ChipMode` removed); `@remove` fires after the leave transition; per-instance composites | atlas `src/charts/frame/PlateFilterChips.vue:228`, `:231`; sci `PlaceField.vue:581`, `school-grades/year/docks/FilterColumn.vue:395`; speedtest `SurveyField.vue:91`; parkway `src/components/board/PlacesPane.vue:140`, `:155`; Home Assistant's `h()` Chip; value.js's two tests | R, M | 12.0.0; the composites (C) are built on the booleans. The class merge is upkeep-minor's | no |
| W-C.4's radius half | `PL.md:125`; CEN `:2197`; MIG `:392` | `--radius` removed; the Tailwind radius and shadow overrides leave; `controlSizeClass` | fourier `web/src/components/visualization/ContourEditorCanvas.vue:942` | R, M | 12.0.0 | no |

### 3.11 overlay-1200 (12.0.0)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-19, W-E.4 | `PL.md:124`, `:191`; `waves/W-E.4.md` §7 | one overlay contract (z, edge, dismissal, host, outside, block ceilings); overlays portal to the trigger's nearest top-layer or expanded host, not `body`; a site's own Escape shortcut fires only when no layer consumed the key; `sideOffset` defaults go to `--overlay-side-offset`; modal Dialog and Sheet in the top layer after a design read; one cast | every site with an overlay | M, D | 12.0.0; the block ceiling, the content-fit popover and the one cast (D) are the same rewrite of `overlay-plate.css` and the overlay's content, built once | no; the redesign touches `participation.ts`, `DialogContent.vue`, `ModalOverlay.vue`, `Popover.vue`, `SelectContent.vue`, `DropdownMenuContent.vue`, `SheetContent.vue`, so the lane re-applies on its tag |
| DialogContent's `scroll` | MIG `:289`; CEN `:1943` | removed; every Dialog fits the viewport and scrolls its body | fourier `web/src/components/visualization/ExportModal.vue:93`; daraksha `src/portraits/PortraitsGallery.vue:92`; the invitation `admin/parts/ReplyEditor.vue:67`; value.js, keyframes.js and gaggle by the census's multi-line reading | R | 12.0.0 | no |
| `--z-fullscreen`, `useModalShortcutBarrier` | MIG `:384`; CEN `:1984` | removed; an overlay in an expanded ExpandableContainer portals into it | atlas `src/charts/frame/ChartFrame.css:526`; fourier `web/src/components/visualization/FullscreenViewer.vue:24`, `:165` | R | 12.0.0 | no |
| W-0.4, `data-reveal` to `data-glass-reveal` | `PL.md:124`; CEN `:1858`; MIG `:380` | same values, every writer and reader in one commit, the dock's reader included (section 1.3) | gregg `src/style.css:311`; fourier `web/src/components/paper/search/PaperSearchDropdown.vue:191`, `:253`; atlas 9 files of its own; sci `dashboards/school-grades/charts/chart.css:170-182`; slides 20 files of its own deck; parkway `src/components/stage/DepthPlate.vue:132` | R | 12.0.0 | no; one dock line |
| `vReveal` | `PL.md:132`; MIG `:71` | wired to the new attribute or deleted (W-L.6's rule) | slides (CEN `:1908`) | R | 12.0.0 | no |
| `useSpringMount` | `BM-9.md:17`; `L3.md:510`; MIG `:59` | the Dialog's and Sheet's presence move off it (`DialogContent.vue:192`, `SheetContent.vue:179` on 114); removed from `./motion` | keyframes.js `demo/app/dock/menu/KeyboardShortcutsModal.vue:44`; Home Assistant `frontend/src/core/sheet.css:149` | R | 12.0.0 | no |

### 3.12 sheets-1200 (12.0.0, on overlay-1200)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-3, BM-10, with MB-13's content-height detents | `RT.md:556` ("with MB-13's detents"); `TOT.md:715`; `BM-10.md:16-23`; `IN.md:430` (O-440); `audit/inbound-critiques/atlas-mobile-rows-2026-11-28.md:16` | a detented sheet is a native snap scroller with no per-frame script; 1 px rungs; `v-model:detent` at rest on `scrollend`; the scroller takes no pointer; no grip without a coarse pointer; the fault before Safari 27.3 stated. MB-13: a sheet on a phone takes its content's height up to its detents, never a fixed 90 % for one control, and a bottom sheet with neither scroll nor detents never grows past the viewport | atlas `src/filter/ui/FilterPanel.vue`, `src/interaction/EntityDetail.vue`; keyframes.js `demo/components/instrument/pane/ControlsPaneWrapper.vue:254`; gaggle's five detented sheets (`BM-10.md:51`); Home Assistant `frontend/src/tiles/sheet.ts:427`, `frontend/src/core/sheet.css:45` | M | 12.0.0; MB-13 (D) sizes the scroller's own rungs | no |
| LF-16 | `BM-10.md:21` | what each of grip, chrome and all does on the scroller, stated before the build; a value it cannot honour leaves with a row | Home Assistant | M, R | 12.0.0 | no |
| Z-24, W-E.3 with T-39, less the dock's reach | `PL.md:129`; `waves/W-E.3.md` §7 | a resolved detent ladder (`v-model:detent` emits the resolved rung's fraction); the body drags the Sheet below the top rung; a bleed from the anchored edge; W-F.3's detent throw; row 68's flip tweened; a bottom sheet with no detents follows a drag and closes past the threshold (T-39, built on the scroller). The dock's reach (`--dock-reach-block-*`, written by GlassDock) is dock-plate-1200's | atlas (R-191) | M | 12.0.0 | no |
| R-22 | `VEH.md:162`, `:211` | the page above a sheet at a lower detent scrolls by a swipe | atlas's filter, search and place sheets | D | 12.0.0: it is the native scroller's behaviour (BM-10) | no |
| W-F.5, the Sheet's `side` | `PL.md:126`; CEN `:2388`; MIG `:293` | `start` and `end` in place of `left` and `right` | atlas `src/platform/chrome/dock/Dock.vue:355`; value.js `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6`, `ConsoleRail.vue:84`; keyframes.js `ControlsPaneWrapper.vue:253` with `useStageReserve.ts:46`, `:61`; fourier `web/src/components/paper/PaperTocDrawer.vue:138-160`; daraksha `src/palette/PickerDrawer.vue:95`; gaggle 11 sheets; speedtest `src/components/dashboard/ResultDetailSheet.vue:27`; parkway `src/App.vue:239` | R | 12.0.0 | no |
| `bm/study` | `TOT.md:752` | the branch BM-10's check runs on; deleted once BM-10 lands | | K | with BM-10 | no |

### 3.13 material-1200 (12.0.0, on material-minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-13, the low-blur register | `RT.md:566`; `TOT.md:726`, `:750`; `IN.md:235` (O-260); `PL.md:138`; `audit/sp-integ/CLASSIFY.md:190-196` | wash 4 px, quiet 6, resting 8, floating and overlay 0, saturate 1, no blur on the control surface or the slider's fill; owner question 3 | every site; atlas sets its own ladder at `:root` until then | D | 12.0.0: its rungs are W-H.2's ladder, which changes what `--glass-blur-*` means (M); on today's ladder it would be built twice (`PL.md:138`) | no; the dock's rows go with G-6 |
| W-H.1 outside the dock | `PL.md:123`; `waves/W-H.1.md` §7 | ink on the painted composite; state fills read the one fill register, not `--glass-plate-*`; `--on-glass-muted`, `--on-glass-muted-strong` and `--ink-perimeter` change by D3's route; the published field luma, if D3's route has one | atlas 10 files (`src/contract/theme.ts:211`); value.js `demo/styles/utils.css:166` (`--ink-perimeter`) | M | 12.0.0 | no |
| W-H.2 | `waves/W-H.2.md` §7 | one frost detector; `--glass-blur-*` resolved at the reading element; `--glass-veil-ink` (and by route `--glass-veil-base`, `--glass-veil-step`) removed; a `backdrop-filter` inside a plate goes; the radius ladder the owner rules (OW-8, O-87's lower radii, a one-layer modal shadow) | value.js 7 files (`demo/color-session/ink.ts:49`); Home Assistant `frontend/src/styles/tokens.css:27`, `:33`, `:56`; slides `src/decks/parkway-lab/theme.css:39`, `:41`, `:61`; the invitation `admin/style.css:114`, `:168`, `src/styles.css:2587`, `:2631`; gaggle 6 | M, R | 12.0.0 | no; the dock's plate reads `veil.css`, so its look is read here and the dock files are not edited |
| W-H.5, the transmissive well | `waves/W-H.5.md` §7 | `--input-on-glass` removed; the well takes no filter of its own | speedtest `src/components/survey/SurveyStep.vue:46`, `:165`; parkway `src/style.css:108`; gregg `src/style.css:149`; keyframes.js `TimelineCaret.vue:106` | R, M | 12.0.0 | no |
| W-H.6, the edge sample | `waves/W-H.6.md` §7 | a rung's own `backdrop-filter` moves to its converged seat | value.js (its pane cards' local cure) | M | 12.0.0 | no |
| `--control-surface-blur` | MIG `:388`; section 1.3 | removed with every reader | sci `dashboards/eddiediff/styles/eddiediff-controls.css:54` | R | 12.0.0 | no; the dock's dead write is dock-plate-1200's |
| O-338 | `TOT.md:1399`; `IN.md:313` | a page-sized Card's default (live or still) read by its frame cost on the lower register; owner question 4 | daraksha's page cards; gregg's `backdrop-mode="static"` Surfaces (`src/components/ChartTip.vue:807`, `src/components/Figure.vue:1303`) keep the prop on Surface and Card | K | 12.0.0: the reading is taken on Z-13's register | no |

### 3.14 restraint-1200 (12.0.0, on defaults-minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| §2.1, the specular gleam | `W-R.1.md:37`; `IN.md:178`; CEN `:3322-3640`; MIG `:93` | `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and types, `.glass-specular-track`, every `--glass-specular-*` | atlas `src/platform/chrome/dock/components/DockCrest.vue:83`; sci `dashboards/school-grades/styles/grades-controls.css:279`; gaggle `dashboard/src/report/styles/page-seats.css:13`; Home Assistant `frontend/src/core/sheet.css:28`, `frontend/src/styles/tokens.css:58`, `:66`; speedtest `src/design/register.css:21`, `src/features/speedtest/ui/CompleteBadge.vue:14`; gregg `src/style.css:679-680` | R | 12.0.0 | no |
| §2.1, the press indent outside the dock | `W-R.1.md:38`; MIG `:89`; section 1.3 (form a) | `useLiquidPress` leaves `./motion` and every caller outside the dock; `tap-squish`; `interactive-item`'s press; `--scale-press`, `--scale-press-sm`; `--scale-press-dock` stays declared on a literal for dock-plate-1200 | atlas 11 files (`src/charts/frame/PlateDial.vue:102`, `src/platform/chrome/dock/components/DockSearch.vue:225`); value.js `PaletteInspector.vue:186`, `:292`; keyframes.js `EasingField.vue:122-130`; Home Assistant `frontend/src/core/sheet.css:141`, `frontend/src/tiles/chip.ts:7`, `:34`; speedtest 7 files | R | 12.0.0 | no |
| §2.1, the hover lift's scale | `W-R.1.md:39`; MIG `:105` | `--scale-hover` and the capsule's hover lift | speedtest `src/design/index.css:316` | R | 12.0.0 | no |
| §2.2's deleted legs | `W-R.1.md:61-66`; MIG `:113` | the `filter` leg of every enter and exit; `--lq-enter-blur`, `--glass-reveal-blur`, `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-tooltip-blur`, `--top-layer-enter-blur`; `--lq-stretch-*`; the second slide; `.is-cel` | daraksha `src/shell/Gloss.vue:180-181`; Home Assistant `frontend/src/styles/scale.css:9`; slides `src/deck/DeckSettings.vue:159`, `:165`; the invitation `src/parts/tokens.css:92`; fourier `web/src/components/visualization/VisualizationView.vue:1373` | R | 12.0.0 | no |
| The press spring | `RT.md:560`; `IN.md:298` (O-323) | the press preset row deleted; `--spring-press` stays on glass's readers (CEN `:3486`) | | R | 12.0.0 | no |
| §2.3's press as tone | `W-R.1.md:79` | a press writes `data-press` and deepens the hover wash; no scale, no gleam | every site | D | 12.0.0: the press is tone because the scale leaves (§2.1) | no |
| §2.7 with Z-25, W-F.4 | `W-R.1.md:135-138`; `PL.md:130`; `waves/W-F.4.md` | one height engine for Collapsible and Accordion: the region gains a wrapper, so a site's `>` rule no longer reaches the slot's children, and `--reka-*-content-height` is no longer written; the Collapsible's gap; the configurator's section reveal; the Surface's rim class; a size tween that keeps its speed through a turn only if the owner sees it | every Accordion and Collapsible | M | 12.0.0 | no |

### 3.15 tile-1200 (12.0.0, on tile-minor and corners-1200)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| The Card's `selected` and its option arm | W-J.1 §7 | removed: a one-of-N set is a ToggleGroup of tiles | read at every site for `<Card :selected` | R | 12.0.0 | no |
| The Chip's `shape="cell"` | W-J.1 §7 | removed: a ToggleGroup tile | read at every site | R | 12.0.0 | no |
| SegmentedTabs' `semantics="toggle"`, with W-K.6's radiogroup | W-J.1 §7; `PL.md:127` | `role="radiogroup"`, `role="radio"`, `aria-checked` in place of `role="group"` and `aria-pressed` | fourier `EquationModeToggle.vue:62` (a selector on `[aria-pressed]`) | M | 12.0.0 | no |
| The selected carrier | W-J.1 §7 | a ToggleGroup item's selection is the perimeter layer in `--selection-tone`; a site's `[data-state="on"]` background no longer carries it | keyframes.js, value.js | M | 12.0.0 | no |
| Z-26, W-K.11 | `PL.md:131`; `waves/W-K.11.md` §7 | Card's `role` and `tabindex` as the consumer sets them; `selected` no longer adds `tabindex` | every selectable Card | M | 12.0.0 | no |

### 3.16 parts-1200 (12.0.0, on parts-minor, corners-1200 and scroll-1200)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-E.2's rung classes | MIG `:336`; CEN `:2651` | `.glass-wash` and kin set no `position` or corner | read on the candidate (six sites' rung elements) | M | 12.0.0 | no |
| `--slider-touch-target` | MIG `:268` | removed; a slider's coarse hit area is the shared hit slop | read on the candidate | R | 12.0.0 | no |
| W-E.9's `responsive.breakpoint` | MIG `:256` | SegmentedTabs folds to its Select by its own box; `breakpoint` removed | keyframes.js; nineteen strips; fourier `ExportModal.vue:107-112`; Home Assistant's board | R, M | 12.0.0 | no |
| `--control-pill-h` | MIG `:404` | renamed `--control-h-md` | Home Assistant, value.js, keyframes.js, fourier, daraksha (CEN `:2459`) | R | 12.0.0 | no |
| PagerDots' `windowFit` | MIG `:272` | removed; it always windows its dots | read on the candidate | R | 12.0.0 | no |
| R-332's theme half | MIG `:462` | `text-sm` and `text-xs` are Tailwind's again | every site | M | 12.0.0 | no |

### 3.17 tokens-1200 (12.0.0, on corners-1200, material-1200 and upkeep-minor)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-C.4's rest with R-327 | `PL.md:125`; CEN `:2898`; MIG `:412`, `:416` | every token declared once and read, with its lint; `--glass-fill-tinted` declared on the atom and chip only; the dead utility classes (`.popover-content`, `.ios`, `.input-pill`, `.glass-top-layer`, `.gold-shimmer`, `.hover-lift`, `.liquid-stage`, `.motion-calm`, `.preserve-3d`) | keyframes.js writes `ios` on `<html>` (`demo/utils/iosTextEntry.ts:16`) and keeps glass's rule in its own sheet; its cube reads `.preserve-3d` | R, M | 12.0.0; the lint lands with the removals it would fail on | no |
| W-C.5: one dark authority | MIG `:458` | `.dark` alone; the library writes no `color-scheme` on `<html>` | keyframes.js, fourier, slides | M | 12.0.0 | no |
| W-C.5: one colour leaf | MIG `:439` | `resolveCanvasColor` leaves the root for `./color`'s `resolveTokenColor` | | R | 12.0.0 | no |
| W-C.5: one randomness source | MIG `:448` | `stepField` requires its source | | M | 12.0.0 | no |
| W-C.5: browser targets | MIG `:454` | Chrome and Edge 123, Firefox 120, Safari and iOS 17.5 | every site | P | 12.0.0 | no |

### 3.18 a11y-1200 (12.0.0, on the merged library group)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| W-K.2 | `PL.md:126`; CEN `:2366`, `:2576`; MIG `:285` | the Command is a non-modal listbox, always rendered; `open`, `defaultOpen`, `update:open` removed | fourier (CEN `:2366`); sci `dashboards/school-grades/year/docks/SearchField.vue:136`, `dashboards/svf/tool/docks/SearchField.vue:152`, `dashboards/eddiediff/tool/row/PlaceField.vue:503` read | R | 12.0.0 | no |
| W-L.2 with O-57 | `PL.md:127`; MIG `:435` | the type surface, fallthrough attributes typed; `SurfaceDecoration` from `./axes`; `ProgressOrientation` and `ScrollProgressRimOrientation` become `Orientation`; `SegmentedTabsActivation` becomes `TabActivation`; `AuroraHarmony` becomes `ColorHarmony` | atlas `src/editorial/story-card.ts:1`; value.js `demo/scenes/atmosphere/AuroraPane.vue:28`, `:67`, `:105`, `demo/scenes/atmosphere/aurora-harmony-stops.ts:25`, `:41` | R, M | 12.0.0 | no |

### 3.19 aurora-1200 (12.0.0, design first)

| row | source | removes or changes | sites | kind | release | redesign |
| --- | --- | --- | --- | --- | --- | --- |
| Z-23, W-G.4 | `PL.md:128`, `:199`; `TOT.md:729`, `:733`, `:735`; `IN.md:106` (O-130), `:149` (O-174) | the aurora greenfield (six deposition bodies, a gamut-holding field, the register at ten), designed by a Fable seat with the frontend design plugin until two critiques in a row find nothing blocking, shown to the owner, built on the GPU lane; `AuroraMedium`'s values renamed (MIG `:374`) | value.js 18 files (`demo/app/composables/boot/atmosphere-calibration.ts:20`); atlas 8 (`src/contract/types.ts:264`, `src/design/tokens/color.css:582`); daraksha `src/palette/aurora.ts:15`; gaggle `dashboard/src/field.ts:8`; speedtest 13 files; sci `dashboards/sci/context.ts:39`; gregg `src/components/field.ts:56` | R, D | 12.0.0: the new bodies are the renamed media, one design | no |

### 3.20 The dock group (12.0.0, base the redesign's tag)

| row | source | removes or changes | sites | kind | release | redesign | lane |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Question 7, the dock's half | `VEH.md:227`, `:55-56`, `:74`; `R12.md:307`, `:684`; `R13.md:692` | GlassDock's `shape="pill"` removed; `--radius-dock` is every dock's corner on the surface rung; `--radius-dock-card` goes; MIG `:197` rewritten (only `pill` leaves; owner question 10) | sci 16 docks (`dashboards/svf/tool/ToolBody.vue:371`); fourier `web/src/components/layout/AppDock.vue:610` (`f62g`); gaggle `dashboard/src/shell/Dock.vue:127`, `dashboard/src/report/page/PageDock.vue:172`, `dashboard/src/report/page/dock/DockMain.vue:124`; Home Assistant `frontend/src/tiles/shell_dock.ts:289` and three tests; the invitation `src/parts/SiteDock.vue:783`; speedtest `src/components/Dock.vue:259`; parkway `src/components/dock/KeyDock.vue:75`, `ParkDock.vue:128`; gregg `src/components/Figure.vue:1297`, `PageDock.vue:540`, `src/figures/hero/HeroPlate.vue:1217`. `--radius-dock`: atlas 12 files, sci `eddiediff-tokens.css:80-81`, `grades-tokens.css:195-196`, fourier `web/src/components/paper/PaperTocBar.vue:290`, gaggle `dashboard/src/report/styles/page.css:20`, gregg `src/components/PageDock.vue:629` | R | 12.0.0 | after | dock-names |
| RULINGS-6's 12.0.0 row | `R6.md:196`, `:199`; CEN `:1052-1375`; MIG `:164`, `:193`, `:218`, `:222`, `:242` | `collapse` and `fitContent` take new defaults (owner question 11); `./dock`'s internal types; the private custom properties (38 on the census's count); `--dock-expanded-px`, `--dock-collapsed-px`, `--dock-plate-cross-px`; `--dock-plate-collapsed-tier`, `--dock-icon-padding`, `--dock-open-pitches`, `--dock-open-seat`; whole seats on a vertical run closes unless a site asks | `collapse`: daraksha `src/shell/SiteDock.vue:234`; defaults set explicitly at most docks (atlas 12 files, sci 16, value.js 12, keyframes.js 13, fourier 10, gaggle 13); output names: atlas, daraksha (CEN `:1333`) | M, R | 12.0.0: a changed prop default changes what an unset prop means (`R6.md:196`) | after | dock-names |
| `shape.css`, `density.css`'s collapse and the dock's size | `R6.md:195`, `:196`, `:325`; `R13.md:634-700` | `shape.css` keeps only what questions 7 and 10 leave; `density.css` collapses onto LF-1's base; the dock folder read against RULINGS-6's 12.0.0 bound (10,489 lines by `wc -l` of every `.ts`, `.vue` and `.css`, v11.0.2's figure; wi8 today 12,710, 114 14,424) and against the code-line bound question 26 sets for the redesign (RULINGS-13: v11.1.0 4,741, default A; v11.3.1 6,893 under D; the thirteenth tip 6,658) | | R, K | 12.0.0 | after | dock-names, read again at dock-fold |
| `graspHeld` | CEN `:697`; MIG `:230`; `R13.md:888` | no longer exposed; read `isHeld` | keyframes.js `test/demo/app/dock-context-slot-resolution.test.ts:115-125` | R | 12.0.0 | after | dock-names |
| Popover's `keepDockOpen` | CEN `:725`; MIG `:234` | removed; a Popover from a seat holds the dock by itself | sci 5 files; fourier `web/src/components/auth/UserSlugBar.vue:45`, `:377`, `web/src/components/equation/EquationTools.vue:63`, `web/src/components/layout/AppDock.vue:457`; daraksha `src/scripture/TextSeat.vue:12`, `src/shell/ControlsSeat.vue:22`, `src/shell/dockHold.ts:3`; gaggle `dashboard/src/report/page/DockSheets.team.vue:33`, `dashboard/src/report/page/dock/DockLevels.vue:7`; parkway `src/components/dock/KeyDock.vue:76`, `ParkDock.vue:190` | R | 12.0.0 | after | dock-names |
| BM-9, the switcher, with O-211 | `BM-9.md:22`; `PL.md:136`; CEN `:336`; MIG `:168` | DockLayerGroup draws no switcher; `showSwitcher` removed | value.js `demo/shell/dock/Dock.vue:306`; daraksha `src/shell/SiteDock.vue:242` and two repro tests | R | 12.0.0 | after | dock-names |
| BM-9, the CTA seat | `BM-9.md:20`; CEN `:251`; MIG `:67` (its dock half) | `useDockCtaReceive`, `DOCK_CTA_RECEIVE_BANDS`, their types, `cta-seat.css` (wi8 `dock/index.ts:68-69`) | none | R | 12.0.0 | after | dock-names |
| Z-14 with M-23 | `RT.md:567`; `TOT.md:709`, `:450`; `R10.md:439`, `:753`; CEN `:1826` | `[data-reserve]` becomes `data-dock-reserve` | value.js `e2e/smoke/c60s-space-pages.spec.ts:142` | R | 12.0.0 | after | dock-names |
| Z-10's dock half | `PL.md:137`; CEN `:1458`, `:4280`; MIG `:142` | `--dock-ring`, `--dock-ring-color` (and `--dock-ring-width`, `--dock-ring-offset`, owner question 13); a seat's ring is the focus ring | atlas `src/platform/chrome/dock/Dock.css:109`, `:315`; value.js `demo/shell/dock/Dock.vue:480`, `:560`, `:572`, `DockViewSelect.vue:88`; fourier `web/src/components/visualization/AnimationControls.vue:629`, `web/src/style.css:601`; daraksha `src/scripture/HeadDock.vue:205-206`, `src/styles.css:105`, `:128`; gaggle `dashboard/src/report/styles/dock.css:50`; gregg `src/components/PageDock.vue:736` | R | 12.0.0 | after | dock-names |
| Z-27, `disableTransitions` | `PL.md:64` (T-27), `:132`; CEN `:3751`; MIG `:313` | `DarkModeToggle`'s `disableTransitions`, `useGlobalDark().disableTransitions` and `setDisableTransitions()` leave after BM-1's one crossfade, which ships with the redesign | atlas `src/platform/chrome/dock/Dock.vue:72`, `:79`, `:305`, `:315` (24 lines, 7 files); fourier `web/src/components/layout/DarkModeToggle.vue:66`; gaggle `dashboard/scripts/test/report/rw5shell.test.ts:187`; the invitation `admin/App.vue:54` (`:disable-transitions="false"`, on `gallery-paper-1219` and `refine`) | R | 12.0.0 | after | dock-names |
| R-339 | CEN `:686-694`, `:4295` | GlassDock's prop count re-ruled on the redesign's props | atlas (its eight) | K | 12.0.0 | after | dock-names |
| The cut cap's tokens and the run's caps | CEN `:3858`; MIG `:246`; `BM-9.md:29`; `BM.md:205` | **BL rules they go**: RU-13 struck the cut cap (`R6.md:197`), and MIG `:246` removes `--dock-cap-rest`, `--dock-cap-cut`, the `gl-dock-cap-*` keyframes and the `--dock-run` scroll timeline, which wi8 still carries (`run.css:833-852`) | gaggle `dashboard/src/App.vue:175` on `tranche-c` (CEN) | R | 12.0.0 | after | dock-names |
| `DockControl`'s `as` and `asChild` | MIG `:172`; CEN `:4275`; `R6.md:298`; section 1.4 | form A: a link seat is a `DockControl` with `as-child` around the site's own `<a>`; `asChild` declared and documented; the host no longer takes its tag from `as` | atlas `src/charts/frame/PlateReadingDock.vue:104-106`; fourier `web/src/components/layout/AppDock.vue:620-621` (`f62g`); the invitation `src/parts/SiteDock.vue:791-793` | R, M | 12.0.0 | after | dock-names |
| GlassDock's `hoverIntent` | MIG `:201`; CEN `:690`, `:4276`; wi8 `useDockShellProps.ts:142`, `useDockState.ts:637-640` | removed: the `--dock-intent` token (60 ms; `density.css:300`) is the one setting | atlas `src/charts/frame/PlateDock.vue:436` (`:hover-intent="HOVER_INTENT_MS"`) | R | 12.0.0 | after | dock-names |
| The slot inference | `R6.md:127-129`, `:337` (its question 15); `R9.md:217` (choice 39) | a dock with an always-showing seat opens away from it by itself, `anchor`'s default unset; owner question 20 | if yes: keyframes `TransportDock`, daraksha `SiteDock` (Motion page), fourier's three controls docks, Home Assistant's, atlas's phone bar (`R6.md:129`) | M | 12.0.0 if yes; closed at the default | after | dock-names |
| `--dock-search-shrink-start`, `--dock-search-shrink-end` | MIG `:156`; wi8 `density.css:54-55` | removed if they survive the redesign | none read | R | 12.0.0 | after | dock-names |
| Z-12, every DockControl a `.plate` | `RT.md:565`; `TOT.md:725`; BM `:172`; `R10.md:609-611`; `R11.md:639`; CEN `:940`; MIG `:185` | the seats paint through `.plate` at BM-2's ladder; the seat fills' fate (CEN `:4279`); the one rest-fill token (LEDGER L-29) | gaggle (its seat fills); daraksha, value.js, the invitation, speedtest and slides on the candidate; gregg `src/style.css:519-522` | M | 12.0.0 | after | dock-plate |
| Z-12, `--dock-morph-t` | CEN `:853`; MIG `:205` | removed; read `--dock-expand-t` from the first frame after mount | atlas `src/platform/chrome/dock/Dock.css:120`, `composables/useRailPosture.ts:48`; daraksha `src/shell/SiteDock.vue:85`, `:98`, `:100`, `:580`; gaggle 4 files; the invitation `src/styles.css:2937-2938` | R | 12.0.0 | after | dock-plate |
| Z-12, the `beside` slot | CEN `:1045`; `waves/W-I.8.md:36`, `:221` | the seat beside the dock that BM-12 fuses | daraksha | A | 12.0.0: its one use is BM-12's fusion (R-6); shipped before it, the seat's look would change in the major | after | dock-plate |
| G-6 and Z-18's dock half | BM `:75`, `:162`; `PL.md:123`; MIG `:238`, `:388`; W-H.1 §7 | the dock samples nothing (`--dock-surface-blur` at the zero rung, computed `backdrop-filter: none`); GlassDock's `backgroundCanvas` and `backdropMode` removed; `--dock-fg-on-aurora` removed; the dock's rows of the low register (CLASSIFY rows 1, 11, 35, 39, 62); the active seat's lens (L-34); no dock glow (`PL.md:123`) | `backgroundCanvas` and `backdrop-mode`: atlas 12 files (`src/charts/frame/PlateDock.vue:440`), sci 16, value.js `demo/shell/dock/Dock.vue:302`, keyframes.js `demo/app/dock/ChromeDock.vue:259`, `:270`, daraksha `src/scripture/HeadDock.vue:86`, gaggle `dashboard/src/report/page/PageDock.vue:172`, Home Assistant 14 files, the invitation `src/parts/SiteDock.vue:782`, parkway 2, gregg `src/components/PageDock.vue:540`; `--dock-fg-on-aurora`: atlas, daraksha `src/scripture/HeadDock.vue:202`, `src/scripture/PhraseTray.vue:395`, gregg `src/style.css:533` | R, M | 12.0.0 | after | dock-plate |
| W-G.3's luma half, with O-117, C-2's mechanism and O-98's dark rows | `PL.md:123`, `:99` ("The luma half is Z-18"); `waves/W-G.3.md:46-49`, `:81` | the dock reads what D3's converged route gives it: the published field luma W-H.1 builds (route B) or no live channel (route A); the readback, its loop and `FIELD_ALPHA_FLOOR` go; O-98's dark text pairs read on the dock | | M | 12.0.0 | after; stacks on material-1200's W-H.1 | dock-plate |
| `--glass-backdrop-luma` with its knee, registration and observer | section 1.3 (form b); MIG `:388` | removed | Home Assistant `frontend/src/styles/tokens.css:84`, `frontend/src/tiles/css/plate.css:22`; gaggle `dashboard/src/report/styles/dock.css:73`; atlas `src/design/tokens/elevation.css:130` | R | 12.0.0 | after | dock-plate |
| The plate grain | section 1.3 (form b); `W-R.1.md:41`; MIG `:109` | `--glass-grain-opacity`, `--glass-grain-engage-duration`, the dock's grain layer; `paper.css`'s fallback takes the paper grain's own value | value.js `demo/shell/dock/Dock.vue:546`; daraksha `src/scripture/HeadDock.vue:181`, `src/scripture/PhraseTray.vue:380`; slides `src/views/HomeView.vue:126`, `:147` | R | 12.0.0 | after | dock-plate |
| The seats' press | section 1.3 (form a); MIG `:89` | `--scale-press-dock`, DockControl's press, `useLiquidPress.ts` and `useSpringPress` leave; a seat's press is tone | | R | 12.0.0 | after | dock-plate |
| `--control-surface-blur`'s dock write | section 1.3 | the dead write at `adaptive-legibility.css:117` | | K | 12.0.0 | after | dock-plate |
| RU-28 | `R6.md:199`; CEN `:1369` | the mark behind the open seat as a small plate | | D | 12.0.0: drawn on Z-12's `.plate` | after | dock-plate |
| LF-1's dock share | `R6.md:195`; `R10.md:999` | `--dock-scale` multiplies parts-minor's base size, and `density.css` collapses onto it | Home Assistant, speedtest (`R7.md:562`, `:573`) | M | 12.0.0 | after | dock-plate |
| The dock's reach | `waves/W-E.3.md` §7 (from Z-24) | GlassDock writes `--dock-reach-block-start` and `-end`; the Sheet reads them for its reach | atlas's fixed chrome may read them | A | 12.0.0: the redesign admits no addition but a cure or the owner's ask (`R13.md:235`), and the Sheet's resolved ladder that reads them is 12.0.0's | after; stacks on sheets-1200 | dock-plate |
| Z-1 and Z-4, BM-8 inside BM-11 | `RT.md:554`, `:557`; `TOT.md:716`, `:724`; `BM-11.md`; BM `:163`, `:175` (c) | the capsule window; no seat fades; nothing written a frame, so the carrier `useDockBody.ts` goes; the width glides on a transform; the reduced fold as BM-11 gives it | every dock site; Home Assistant's `dock_fold.ts` pins and `reduceFold` | D | 12.0.0: "chrome samples nothing, so the window has no backdrop to clip" (`BM-11.md:15`), which is G-6 | after | dock-fold |
| Z-5, BM-12 | `RT.md:558`; `TOT.md:717`, `:751` (O-289), `:799`; BM `:139`; `BM-12.md:14-28` | the neck's frame count first, then G-6 and G-7; the fusion layer on a dock with a seat beside it; M-26's capsule re-placed or recorded | daraksha's own split (`src/shell/SiteDock.vue`); keyframes.js's /cube | A | 12.0.0: G-6 first (`BM.md` section 11); BM's ratified table books it | after | goo |

### 3.21 The close

| row | source | removes or changes | kind | release | lane |
| --- | --- | --- | --- | --- | --- |
| The library minor's landing | this plan | the minor's candidate, CHANGELOG and letters; W-C.3's gate (the docs name only what the source carries) on its docs | K | minor | land-minor, then its release seat |
| W-D.1, W-D.2's periphery, R-333 | `PL.md:125`; `RTA.md:70`; BJ COLO W1, W3 | colocation and the placement seal; the flatten and its directory-bound test | K | 12.0.0: it moves files every lane edits, so it runs once on the merged tree (ruling 1) | structure |
| W-L.6, the P-6 pass | `TOT.md:706`; `BL/waves/INDEX.md:118`; CEN `:4056-4270` | every published name has a reader or leaves; each removal ruled with its row | R | 12.0.0 | structure |
| W-C.2 | `PL.md:125` | no tranche meta in live artefacts; comments state the present; the tombstone comments; `comment-ratio.test.ts:209`'s latch; the dock folder included | K | 12.0.0's close: it edits comments in every file the other lanes edit | structure |
| W-C.3 with R-329 | `PL.md:125`; `RTA.md:70` | the docs name only what the source carries; DESIGN.md and the precepts define each term in use | K | 12.0.0's close: the docs describe the merged source | structure |
| Z-6, BM-R2 | `RT.md:559`; `BM-R2.md:14-19` | the candidate: the census at every site's newest ref, G-1 to G-7, G-4 a site | K | 12.0.0 | land-1200 |
| `version/12.0.0` | `TOT.md:722` | the tag, with provenance | K | 12.0.0 | the release seat |
| Z-28 | `PL.md:133`; `RTA.md:73` | BL's FINAL.md, every INDEX row terminal, every INBOUND row cited (R-319), DOCKET-Q063 | K | 12.0.0 | land-1200 |
| BM's close | `TOT.md:723`; BM `:20` | BM's FINAL.md and `audit/BM-retro.md` | K | 12.0.0 | land-1200 |

**Count.** 39 rows in the library minor (sections 3.1 to 3.6); 71 in 12.0.0's library group (3.7 to 3.19); 30 in the dock group (3.20: 16 in dock-names, 12 in dock-plate, one each in dock-fold and goo); 9 at the close; 149 in all, beside the rows that left in sections 1.4 and 1.5. Of 12.0.0's 101 rows before the close, 13 are D, A, C or K rows kept in the major, each with its reason in its row.

---

## 4. The lanes

### 4.1 Every lane

Witnesses are red on the base where the base lacks the form and green on the cure, in Chromium and Playwright WebKit, light and dark, 390 and 1440, unless named.

| # | lane (folder under `BL/design/`) | rows | release | base | witnesses | MIGRATION lines it writes | sites it writes to | owner questions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `upkeep-minor` | 3.1 | minor | v11.4.0 (v11.4.1 if published) | the one load gate replacing the ratchet; each site's build against the packed tarball; SSR hydration with no mismatch; no Chrome-only branch (a grep and a WebKit cell); the forced-colours edge; the class merge's cases | R-314's records (MIG `:478` onward); CHANGELOG lines for the rest | every site (the matrix) | none |
| 2 | `material-minor` | 3.2 | minor | v11.4.0 | B29's witnesses (`PL.md:169`): a light plate over paper warm, a Select trigger and an input one field surface, every contrast pair read off painted pixels, the dark rung's floor, a pressed item's tint; W-H.4's count gates and a software-composited run painting solid plates; no warm glow in a dark popover | none (CHANGELOG names each value) | every site | none |
| 3 | `a11y-minor` | 3.3 | minor | v11.4.0 | each route's title; Shift+F10; one announcement per arrival; a find opens closed content; a form's reset and a disabled fieldset reach each field; axe at 0 | none | every site | none |
| 4 | `defaults-minor` | 3.4 | minor | v11.4.0 | W-R.1's §1 captures and measurements; the engagement battery (E-1 to E-12 as `W-R.1.md:155` lists); a held control across a layout move; weights computed on every text role; G4 at 4.5:1, G5 and G6 at OQ-14's thresholds; the radius count a story; a route crossing on one clock, from the side | none | every site | 5, 14 |
| 5 | `parts-minor` | 3.5 | minor | v11.4.0 | pads from corners at 390 and 1440; a 14 px base draws the library at 14 px's geometry; a field in a narrow card stacks by its box; a right-to-left page mirrors every part; a coarse target adds nothing to a scroller's `scrollWidth`; menu rows 32 px fine; type on the glass scale | none | every site | none |
| 6 | `tile-minor` | 3.6 | minor | v11.4.0 | W-J.1 section 5's gates for the tile; the tile's states at 4.5:1 and its edge at 3:1; `--focus-ring-reach` | none | keyframes.js, value.js | 12 |
| 7 | `paths-1200` | 3.7 | 12.0.0 | the minor's tag, or v11.4.0 with upkeep-minor's patch | `verify:package`; each site's build with its new import lines; the load gate on each subpath; a moved source file changes no `dist/` path; Home Assistant's 42 sheets | `:34`, `:45`, `:49`, `:53`, `:332`, `:466`, `:470`, `:474` | all fourteen | 8 |
| 8 | `names-1200` | 3.8 | 12.0.0 | the minor's tag, or v11.4.0 with upkeep-minor's | the census of every name; a typecheck fixture importing each removed name; the focus ring an outline at 3:1; a Button press writes no custom property; TextMark in HandMark's place | `:67` (its `useLiquidReveal` half), `:79`, `:83`, `:97`, `:101` (rewritten), `:117`, `:132`, `:264`, `:309`, `:317`, `:328`, `:350`, `:429` | atlas, sci, value.js, keyframes.js, fourier, daraksha, gaggle, Home Assistant, the invitation, speedtest, gregg | 7 |
| 9 | `scroll-1200` | 3.9 | 12.0.0 | the minor's tag, or v11.4.0 | FadingScroll's ramps with no listener and no write a scroll frame; the bar's attribute once a change, one curve; G-2 and G-5; a strip with no drag path chosen by tap and keys | `:63`, `:75`, `:252`; new rows for `useFadingScroll` and FadingScroll's form, and R-19's names | atlas, sci, value.js, keyframes.js, fourier, gaggle, Home Assistant, speedtest | 6 |
| 10 | `corners-1200` | 3.10 | 12.0.0 | the minor's tag, or v11.4.0 with upkeep-minor's | a three-token theme reaches every corner with no alias declared; a wrapped control reads `--radius-control`; no off-role 12 px rung; the Chip's booleans and remove; the Card's `pad` | `:276`, `:392`, `:396`, `:400`; new rows for R-5's names, the four aliases, the Chip's `pill`, the Card's prop | atlas, sci, value.js, keyframes.js, fourier, gaggle, Home Assistant, the invitation, speedtest, parkway | 2, 9 |
| 11 | `overlay-1200` | 3.11 | 12.0.0 | the minor's tag, or v11.4.0 | every overlay's z, edge and dismissal from one contract; a modal Dialog and Sheet in the top layer above a host's toolbar and inside shadow roots; one cast; `data-glass-reveal` on every writer and reader, the dock's included; 11.1.1's exit cells and BM-6's presence cells kept | `:59`, `:71`, `:289`, `:380`, `:384`; W-E.4 §7's rows | atlas, fourier, daraksha, value.js, keyframes.js, gaggle, the invitation, slides, gregg, sci, parkway, Home Assistant | none |
| 12 | `sheets-1200` | 3.12 | 12.0.0 | overlay-1200's patch over the minor | pass 9's sheet check; the non-modal cell in atlas's FilterPanel's shape; MB-13's one-control sheet at its content's height on a phone and a no-detent sheet held to the viewport; R-22's page scroll; T-39's swipe; G-2 and G-5 | `:293`; W-E.3 §7's rows; BM-10's `v-model:detent` row and its fault before Safari 27.3; any LF-16 value that leaves | atlas, keyframes.js, gaggle, Home Assistant, value.js, fourier, daraksha, speedtest, parkway | none |
| 13 | `material-1200` | 3.13 | 12.0.0 | material-minor's patch over the minor | the frost detector over the demo catalogue; ink at 4.5:1 on the painted composite in every cell; the well with no filter; the edge sample; the two registers side by side for the owner; a page-sized Card's frame rate on the GPU lane; the dock's plate read under the new veil, its files untouched | `:388`'s tokens outside the dock; W-H.1, W-H.2, W-H.5 and W-H.6 §7's rows outside the dock | every site | 3, 4 |
| 14 | `restraint-1200` | 3.14 | 12.0.0 | defaults-minor's patch over the minor | no gleam, press scale, hover scale or enter blur in any part's computed style or animation list (the dock's seats excepted until dock-plate-1200); a press as tone; one height engine (a 20-row Accordion at 4x CPU, a reversal from where it is); G-2, G-3, G-5 | `:89` (less `--scale-press-dock`), `:93`, `:105`, `:113`; a row for §2.7's wrapper and `--reka-*-content-height` | atlas, sci, value.js, keyframes.js, gaggle, Home Assistant, daraksha, slides, the invitation, speedtest, gregg, fourier | 14 |
| 15 | `tile-1200` | 3.15 | 12.0.0 | tile-minor's and corners-1200's patches | a strip without panels read as a radiogroup; a selectable Card's `role` and `tabindex` as the consumer set them; a site's `[data-state="on"]` override carries no selection; a `:selected` Card fails the strictTemplates fixture | W-J.1 §7's and W-K.11 §7's rows | fourier, keyframes.js, value.js, every Card site | none |
| 16 | `parts-1200` | 3.16 | 12.0.0 | parts-minor's, corners-1200's and scroll-1200's patches | a rung class sets no position or corner; a slider's coarse hit area by the shared slop; a strip folding by its own box with no `breakpoint`; `text-sm` paints 14 px | `:256`, `:268`, `:272`, `:336`, `:404`, `:462` | Home Assistant, value.js, keyframes.js, fourier, daraksha, every site for `text-sm` | none |
| 17 | `tokens-1200` | 3.17 | 12.0.0 | corners-1200's, material-1200's and upkeep-minor's patches | the new lint green over `src`; every token declared once and read; an OS flip changes nothing without `.dark`; `resolveTokenColor` for every token form; `stepField` repeatable | `:412`, `:416`, `:439`, `:448`, `:454`, `:458` | keyframes.js, fourier, slides | none |
| 18 | `a11y-1200` | 3.18 | 12.0.0 | release/12.0.0 after lanes 7 to 17 merge | the Command list holds focus inside its host; `vue-tsc` on a strictTemplates fixture over the final props; the four renames | `:285`, `:435` | fourier, sci, atlas, value.js, every site by types | none |
| 19 | `aurora-1200` | 3.19 | 12.0.0 | read-only design over the minor; its build lane after | two critiques in a row with nothing blocking; strips to the owner; then the GPU lane's readings | `:374` | value.js, atlas, daraksha, gaggle, speedtest, sci, gregg | 15 |
| 20 | `dock-names-1200` | 3.20, dock-names rows | 12.0.0 | the redesign's tag, with release/12.0.0's library lanes applied | the census of every dock name; every demo dock at both defaults; a `pill` dock moved to `rounded` draws the surface corner; a link seat by `as-child`, and `as="a"` no longer making an anchor; the theme flip with no `disableTransitions`; the dock folder's lines printed against both bounds | `:142`, `:156` (its tokens, if any survive), `:164`, `:168`, `:172` (form A), `:193`, `:197` (rewritten), `:201`, `:218`, `:222`, `:230`, `:234`, `:242`, `:246`, `:313`, the `[data-reserve]` row, the CTA half of `:67` | all fourteen | 1, 10, 11, 13, 20 |
| 21 | `dock-plate-1200` | 3.20, dock-plate rows | 12.0.0 | dock-names-1200's patch, with material-1200's and sheets-1200's merged | G-6 in both engines; every seat a `.plate` at BM-2's ladder; the dock's luma by D3's route with no readback; no grain, no press scale and no luma token in the dock; `--dock-expand-t` from the first frame; the `beside` seat; the dock's reach read by a Sheet | `:89`'s `--scale-press-dock`, `:109`, `:185`, `:205`, `:238`, `:388`'s dock tokens, W-H.1 §7's dock rows | atlas, sci, value.js, keyframes.js, daraksha, gaggle, Home Assistant, the invitation, parkway, gregg, slides | none |
| 22 | `dock-fold-1200` | 3.20, dock-fold row | 12.0.0 | dock-plate-1200's patch | `BM-11.md` Proof: the six hit points, the fold frame by frame, no script write a frame, the ring never cut, forced colours and Reduce Motion, the shadow-root press; the dock folder against both bounds | none | every dock site | none |
| 23 | `goo-1200` | 3.20, goo row | 12.0.0 | dock-fold-1200's patch | `BM-12.md:45-56`, the neck's frame count first; G-6 and G-7 frame by frame | none | daraksha, keyframes.js | 16 |
| 24 | `land-minor` (`BL/driver/release/land-libminor/`) | 3.21 row 1 | minor | the minor's release branch after lanes 1 to 6 | the minor's battery; the census of nothing removed; W-C.3's docs gate; each site's build against the packed tarball | none (CHANGELOG) | every site's letter | 17 |
| 25 | `structure-1200` | 3.21 rows 2 to 5 | 12.0.0 | release/12.0.0 after lanes 7 to 23 merge | every export resolves; the pack's file list equal but for maps; the suites green on the moved tree; the seal red on a plant; W-C.2's lint over the whole tree; the docs' named symbols exist | the P-6 pass's removals | read at each site | none |
| 26 | `land-1200` (`BL/driver/release/land-1200/`) | 3.21 rows 6 to 9 | 12.0.0 | release/12.0.0 | BM-R2: the census, G-1 to G-7, G-4 a site; FINAL.md for BL and BM | the whole `## 12.0.0` section | every site's letter | 17, 18 |

### 4.2 Order, seats and merge

- **Seats.** The ceiling is five to six seats across every session's runs. At 14:10 on 21 December four are live in glass: 11.4.0's fourth landing part, the 11.4.1 tests lane, this formation and the dock redesign's fourteenth pass. When 11.4.0 publishes, its landing and release seat have closed; the redesign's pass may still hold one and the 11.4.1 lane another. These lanes then have three seats, four once the 11.4.1 lane closes.
- **Wave 1, the day 11.4.0 publishes (three seats):** `material-minor`, `defaults-minor`, `tile-minor`. They carry the minor's largest rows; each waits on nothing. **Waiting:** `a11y-minor` takes the fourth seat when the 11.4.1 lane closes; `parts-minor` and `upkeep-minor` take the next seats that free. `aurora-1200`'s Fable design seat runs no build or browser but still counts against the ceiling; it takes a seat after the six minor lanes have one each.
- **The minor's close:** `land-minor` when lanes 1 to 6 have landed, then the minor's release seat (formed as `glass-11.4.0-final.js` was). A minor row not landed by the cut moves to the next minor.
- **Wave 2, as seats free:** `names-1200`, `paths-1200`, `overlay-1200`, `scroll-1200`, `corners-1200`. Each re-applies on the minor's tag before its gate if the minor has published by then.
- **Wave 3:** `material-1200` (after material-minor), `restraint-1200` (after defaults-minor), `sheets-1200` (after overlay-1200's first round, on its latest patch), `tile-1200` (after tile-minor and corners-1200), `parts-1200` (after parts-minor, corners-1200 and scroll-1200), `tokens-1200` (after corners-1200 and material-1200), the aurora's build lane once its design is shown to the owner.
- **Wave 4:** `a11y-1200` on release/12.0.0 once lanes 7 to 17 have merged, since the type surface describes the final props.
- **12.0.0-rc.1** cuts under `next` once lanes 7 to 18 have landed (land-1200's first run).
- **The dock group, the day the redesign tags,** in order on one branch, one seat (BM `:163`, `:175` (c)): `dock-names-1200`, `dock-plate-1200`, `dock-fold-1200`, `goo-1200`. dock-names may start on the redesign's release candidate if one is cut under `next`, re-applying on the tag before its gate.
- **The close:** `structure-1200` on the merged branch, then `land-1200`'s final run, then the release seat.
- **Merge order.** Onto the minor's release branch: upkeep, material-minor, a11y-minor, defaults-minor, parts-minor, tile-minor. Onto `release/12.0.0` (cut from master after the minor merges): paths, names, scroll, corners, overlay, sheets, material, restraint, tile, parts, tokens, a11y, aurora (if built), the redesign's merge, dock-names, dock-plate, dock-fold, goo, structure. Before its gate each lane re-applies its patch on the latest patch of every lane ahead of it that touches its files (`git apply --check`, then `--3way`), re-runs its witnesses there and records each file time, as the 11.4.0 lanes did.

### 4.3 For the orchestrator: gen_lane.py lines

Each brief is `BL/design/v1200/briefs/<lane>.txt`, written with `{NOW}`. For lanes 1 to 23 and 25:

```
python3 BL/driver/tools/gen_lane.py <NAME> <DIRNAME> <PREFIX> "<SUBJECT>" "<DESCRIPTION>" BL/design/v1200/briefs/<brief>.txt "<HH:MM>"
```

| brief | NAME | DIRNAME | PREFIX | SUBJECT |
| --- | --- | --- | --- | --- |
| `upkeep-minor.txt` | `bl-minor-upkeep` | `upkeep-minor` | `upkeepmin` | glass-ui's next minor: its gates, records and small cures |
| `material-minor.txt` | `bl-minor-material` | `material-minor` | `materialmin` | glass-ui's next minor: the material's values and the toggle tint |
| `a11y-minor.txt` | `bl-minor-a11y` | `a11y-minor` | `a11ymin` | glass-ui's next minor: accessibility that removes nothing |
| `defaults-minor.txt` | `bl-minor-defaults` | `defaults-minor` | `defaultsmin` | glass-ui's next minor: engagement, weight and defaults |
| `parts-minor.txt` | `bl-minor-parts` | `parts-minor` | `partsmin` | glass-ui's next minor: part geometry and direction |
| `tile-minor.txt` | `bl-minor-tile` | `tile-minor` | `tilemin` | glass-ui's next minor: the selectable tile |
| `paths.txt` | `bl-1200-paths` | `paths-1200` | `paths1200` | glass-ui 12.0.0's stylesheet paths and package |
| `names.txt` | `bl-1200-names` | `names-1200` | `names1200` | glass-ui 12.0.0's removed names |
| `scroll.txt` | `bl-1200-scroll` | `scroll-1200` | `scroll1200` | glass-ui 12.0.0's scroll edge, bar and strip |
| `corners.txt` | `bl-1200-corners` | `corners-1200` | `corners1200` | glass-ui 12.0.0's corner names and the Chip |
| `overlay.txt` | `bl-1200-overlay` | `overlay-1200` | `overlay1200` | glass-ui 12.0.0's overlay contract |
| `sheets.txt` | `bl-1200-sheets` | `sheets-1200` | `sheets1200` | glass-ui 12.0.0's sheets on native scroll |
| `material.txt` | `bl-1200-material` | `material-1200` | `material1200` | glass-ui 12.0.0's material and blur register |
| `restraint.txt` | `bl-1200-restraint` | `restraint-1200` | `restraint1200` | glass-ui 12.0.0's restraint removals and height engine |
| `tile.txt` | `bl-1200-tile` | `tile-1200` | `tile1200` | glass-ui 12.0.0's option and selection names |
| `parts.txt` | `bl-1200-parts` | `parts-1200` | `parts1200` | glass-ui 12.0.0's part names |
| `tokens.txt` | `bl-1200-tokens` | `tokens-1200` | `tokens1200` | glass-ui 12.0.0's tokens and package targets |
| `a11y.txt` | `bl-1200-a11y` | `a11y-1200` | `a11y1200` | glass-ui 12.0.0's Command and types |
| `aurora.txt` | `bl-1200-aurora` | `aurora-1200` | `aurora1200` | glass-ui 12.0.0's aurora design |
| `dock-names.txt` | `bl-1200-dock-names` | `dock-names-1200` | `docknames1200` | glass-ui 12.0.0's dock names |
| `dock-plate.txt` | `bl-1200-dock-plate` | `dock-plate-1200` | `dockplate1200` | glass-ui 12.0.0's dock plate |
| `dock-fold.txt` | `bl-1200-dock-fold` | `dock-fold-1200` | `dockfold1200` | glass-ui 12.0.0's dock fold |
| `goo.txt` | `bl-1200-goo` | `goo-1200` | `goo1200` | glass-ui 12.0.0's goo |
| `structure.txt` | `bl-1200-structure` | `structure-1200` | `structure1200` | glass-ui 12.0.0's file moves and close sweep |

The template's law hard-codes v11.3.0 as the base, `node_modules` from the main checkout and each consumer at its `origin/master`; every brief states its base, its `node_modules` and the sites' refs, and says that its lines replace those. `aurora-1200` is a design loop: its seats are Fable with the frontend design plugin (the owner's rule of 2026-12-01 15:47), so its driver is generated and its two `model: 'opus'` lines set to the Fable seat, or it is written from `BM/driver/bm-b22-design.js`. `land-minor` and `land-1200` are generated the way the 11.4.0 landing was (`tools/gen_land1140.py`), from `briefs/land-minor.txt` and `briefs/land.txt`, and each release seat after them the way `glass-11.4.0-final.js` was.

### 4.4 What one run carries

PLACEMENT sized its 12.0.0 lanes in rounds (`PL.md:166-199`): B29 (F-19 and F-20, 479 lines of spec) at 1 to 3; B32 (Z-18 with Z-13, the five W-H waves, 1,071 lines) at 1 to 4; B33 (Z-19) at 1 to 4; B34 (Z-20 with Z-8) at 1 to 4; B35 (W-E.2, W-E.6 to W-E.9, W-F.5, W-K.2) at 1 to 4; B36 (W-K.6 to W-K.10, W-L.2, 1,302 lines) at 1 to 3. Each lane here is one of those or smaller:

| lane | spec lines it carries | PLACEMENT's measure | rounds |
| --- | --- | --- | --- |
| material-minor | F-19 386, F-20 93, W-H.4 162, O-245 one cure: 641 | B29 at 1 to 3 for 479; W-H.4 adds a round | 1 to 4 |
| material-1200 | W-H.1 525, W-H.2 210, W-H.5 76, W-H.6 98: 909, with Z-13's values and O-338's reading | B32 at 1 to 4 carried these and W-H.4 (1,071) | 1 to 4 |
| a11y-minor | W-K.6 to W-K.10: 1,119 | B36 at 1 to 3 carried these and W-L.2 | 1 to 3 |
| a11y-1200 | W-K.2 138, W-L.2 183: 321 | W-L.2 was B36's, W-K.2 B35's | 1 to 3 |
| parts-minor | W-E.7 217, W-E.9's half, W-E.2's half, W-F.5 205, LF-1 | B35 at 1 to 4 carried all of W-E.2 to W-E.9, W-F.5, W-K.2 | 1 to 3 |
| parts-1200 | six renames and removals with their census | B35's remainder | 1 to 3 |
| defaults-minor | W-R.1 §1 and §2.3 to §2.6, W-J.2 177 | no PLACEMENT lane; the §1 pass is a capture round | 1 to 4 |
| restraint-1200 | W-R.1 §2.1, §2.2's deletions, W-F.4 188, the census's section 9 | no PLACEMENT lane | 1 to 4 |
| dock-names-1200 | 16 rows, each a removal with its census and letter lines, and the size reading | B24 ran the whole census in 3 rounds | 1 to 4 |
| dock-plate-1200 | Z-12, G-6, W-G.3's half, four B1 rows, RU-28, LF-1's share, the reach | B32's G-6 witness and B19/B20's seat work | 1 to 4 |

---

## 5. Owner questions, each with its default

The work goes on with each default. Each is put in his words' register; the brackets are for the record.

1. **12.0.0 and the dock redesign.** "The next major removes the dock options no site needs and rebuilds the dock's fold and the theme seat's goo on the redesigned dock, so those parts can only follow the redesign. Everything else in the major starts the day 11.4.0 is out and goes out first as a release candidate. Should 12.0.0 itself wait for the dock's parts, or go out without them, with the dock's removals in the major after?" *Default: 12.0.0 waits; the minor below and the release candidate go first. The redesign waits on its own size question, so answering that one also sets 12.0.0's date.* [section 1.2; `R13.md:230-235`]
2. **The round dock and the round chip** (asked on 15 December). *Default: both removed in 12.0.0; Home Assistant's chips and dock, fourier's dock, gaggle's, sci-report's, speedtest's, parkway's, gregg's and the invitation's are each told the one line to change.* [`VEH.md:227`]
3. **The blur register.** "Lower blur as glass's default (4, 6 and 8 px on the resting steps, none on floating plates and menus), as you asked through atlas in November, or today's steps with atlas keeping its own?" *Default: the lower blur, your November answer; the two are shown side by side before the release.* TOTALITY §6.5 gave today's steps; the owner's own word at O-260 is the later record. [`TOT.md:1398`; `IN.md:235`]
4. **A Card the size of a page.** "Live glass, or a still plate that keeps its warmth and costs nothing while the page moves?" *Default: live unless a site sets the still plate, read again on the lower blur.* [`TOT.md:1399`]
5. **A control you are holding when the page moves under it.** *Default: it moves with the page, and the grow runs on the block axis only.* [`TOT.md:1397`; W-R.1 OQ-1]
6. **The segmented strip's drag.** "Tabs that follow a drag, kept as an option a site turns on, or removed so a tap and the arrow keys choose?" *Default: removed, as the November study ratified.* [CEN `:4273`; `BM-9.md:22`]
7. **MetricStack.** "In June the stack of labelled readings was ruled speedtest's own. Since then gaggle's live view, the invitation's admin pages and gregg's home strip use it. Remove it in 12.0.0 as ruled, or keep it in glass?" *Default: removed as ruled; each of the three sites gets the two small components to copy, with their styles.* [`RTA.md:72`; section 3.8]
8. **The sidebar helpers.** *Default: they leave the package for the demo; fourier copies the two helpers it imports.* [CEN `:3706`]
9. **The Card's `corner` setting**, which since 11.4.0 sets only the padding. *Default: renamed `pad`, same value, `pad="room"`; no site passes it.* [`L3.md:573`]
10. **The card-shaped dock.** *Default: `shape="card"` stays beside `rounded`; fourier's controls dock uses it.* [CEN `:4278`; `VEH.md:57`]
11. **A dock's defaults.** "A dock that names no setting: folds and sizes to the page, as today, or stays open and sizes to its buttons, as most docks already ask?" *Default: the values most docks set at the newest refs; each site that relied on today's is told its one line.* [CEN `:1056`; `R5.md:108-110`]
12. **The tile's four items** (the tint floor, the travelling body, the safaridriver checkbox, a capture of Apple's option cards on a device). *Default: asked with the tile's landing.* [`TOT.md:1400`]
13. **The dock ring's width and offset.** *Default: they leave with the ring; a seat's ring reads the focus ring's width and offset, which glass now declares.* [CEN `:4280`]
14. **W-R.1's questions by capture** (the gradient list, the hover lift's scale, heading and title weight). *Defaults as `W-R.1.md:185-190` gives them, shown on the §1 page first.*
15. **The aurora greenfield.** "If its design hasn't been shown to you when the rest of 12.0.0 is ready, does it move to the following major with the blob?" *Default: yes; its renames then ride that major.*
16. **The goo's neck.** If no form within Safari's limits draws it on five frames or more, the wave is held and the figures come to him (`BM-12.md:16`; BM section 11). *Default: held.*
17. **npm publishing through a Trusted Publisher.** *Default: the token stays.* [`TOT.md:1401`]
18. **BL's older docket.** *Defaults as `TOT.md:1402` states them.*
19. **A minor ahead of the major** (a notice). "About forty of the parts booked for the next major remove or rename nothing: new looks, new parts and fixes. The release rule glass has followed since November, the one that put the new corners in 11.4.0, puts those in a minor, so they go out as a minor after 11.4.0, ahead of the major and without waiting on the dock: the material's values and the toggle tint, the engagement and weight defaults, the selectable tile, the part geometry, the accessibility work that removes nothing, and the gates. The lower blur stays with the major, since it sits on the new frost ladder." *Default: the minor ships first.* [section 1.1; `BM.md:35`; `PL.md:15`]
20. **A dock with a button that always shows** (asked first on 21 November as question 15). "Should such a dock open away from that button by itself? Today, and through the dock redesign, a dock opens around its centre unless a site says which side; keyframes says so for its transport." *Default: no; a dock opens around its centre unless the site sets a side, and nothing changes for the seven docks the rule would move.* [`R6.md:127-129`, `:337`; `R9.md:217`]

Not 12.0.0's, and so not asked here: value.js's adoption list (O-74d) and the in-flow Sheet with `text-wrap: balance` (O-74c) (`TOT.md:1403-1404`).

---

## 6. Rulings this plan makes for the orchestrator to confirm

1. **Colocation moves last** (`structure-1200`), on the merged branch, where PLACEMENT had B34 stack first. The lanes carry patches applied with `git apply --3way`, which cannot follow a file moved under them; moving last puts every rename in one commit on a tree nothing else edits. paths-1200 makes the published sheet layout independent of `src` first, so the move changes no path a site imports. W-C.2 and W-C.3 ride the same seat for the same reason.
2. **F-19 and F-20 ride the library minor** (material-minor), as B29 booked them; material-1200 builds Z-18 on that plate. Round 1's ruling that took them into the major is withdrawn: it was a file-ownership argument, not the release test.
3. **`useSpringMount` rides overlay-1200**, since its last two callers are the Dialog's and the Sheet's presence; sheets-1200 stacks on it.
4. **`disableTransitions` rides dock-names-1200**: its removal waits on BM-1's crossfade (T-27, `PL.md:64`), which ships with the redesign.
5. **The census's MIGRATION draft is rewritten where rulings since 6 December changed it:** `:67` splits into its non-dock and dock halves; `:101` becomes a removal; `:126` is met in 11.4.0 and goes; `:172` is 12.0.0's in form A (section 1.4); `:197` removes only `pill`; `:201` is written; `:392` and `:396` point at the three roles; `:260`, `:297`, `:301`, `:305`, `:340`'s hit area and `:408` become the minor's CHANGELOG lines; the census's two record corrections (CEN `:4293-4295`) hold; the round-3 critic's notes (`critique.md:220-240` in the census folder) bind the lanes that write those rows.
6. **The four parts PLACEMENT said could ride a minor** (`PL.md:228`): W-A.5 (upkeep-minor), W-K.8 and W-K.9 (a11y-minor) ride the minor; W-C.3 rides 12.0.0's close for the reason in ruling 1, and the minor's landing runs its gate.
7. **Each lane is its own census.** B24's readings are of 5 and 6 December; each lane re-reads its rows at every site's newest ref on its own day.
8. **Section 1.3's forms bind the dock group.** dock-plate-1200 finishes the press, the grain, the luma and the dead blur write; a dock lane that finds one of these names already gone on the redesign's tag closes its clause with the commit.

---

## 7. Lines for the dock redesign's orchestrator

These change nothing in the redesign's own rulings; they are what 12.0.0's plan needs from it before its tag.

1. **`DockControl`'s `as`.** atlas (`PlateReadingDock.vue:104-106`), fourier (`f62g` `AppDock.vue:620-621`) and the invitation (`gallery-paper-1219` `SiteDock.vue:791-793`) pass `as="a"`. The redesign's host still honours it through its attributes (`DockControl.vue:116-119`), so those links keep working; keep that path through the redesign, correct the comment at `:63`, and say nothing about `as` in those three letters. 12.0.0 rules the link seat's one form (MIG `:172`, `as-child` around the site's link) and tells them then.
2. **The `#search` slot.** gaggle fills it at `site-r-w6`: `dashboard/src/report/page/dock/DockMain.vue:159`, fed by `dashboard/src/report/page/PageDock.vue:165`, with `DockSearch.vue` and `dashboard/src/report/styles/dock.css:304-323`. The step-10 grep at gaggle's newest ref finds them; the gaggle letter names them and the step (a seat of its own that opens its search). If that letter cannot carry them, keep the slot, and 12.0.0 removes it.
3. **`--dock-search-shrink-start` and `--dock-search-shrink-end`** (`density.css:54-55`) go with the slot (MIG `:156`); if they stay to the tag, 12.0.0 removes them.
4. **`hoverIntent`** stays through the redesign: atlas passes it (`PlateDock.vue:436`). 12.0.0 removes it for the `--dock-intent` token, with atlas's line.
5. **The library minor.** If it publishes before the redesign tags, the next source seat merges it before the tag, as RU-409 merges 11.4.0. It edits no file under `src/components/dock/`.
