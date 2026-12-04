# Slider lane (B25): the roots

Rows 149, 152, 148, 208, 150, 151, 219, 204, 169, 172 and 188, then atlas's M-15. Row 210 is the ports lane's (its row 146) and has no patch here. No public API changes, and the `loupe` prop stays.

Round 1: build seat, 2026-12-03 from 07:40 to 12:27. Round 2: build seat (claude-opus-5-5) from 13:22. It was stopped at 14:06 for the zone reboot and resumed at 23:05, reading its own files from the stopped attempt first. Round 2 cures the critic's three blocking items and its owed items:

| item | cure | where |
| --- | --- | --- |
| 149: a press handed in by a page's own touch lock was held, and no event ended the hold | a press made by script passes to reka at once, as a mouse press does; only the browser's own press is held | row 149 below |
| M-15: the later end's target covered the lower end's visible thumb where the ends sit close | each end's target reaches outward only, so neither covers the other's thumb | M-15 below |
| `slider.stream.test.ts` failed 2 or 3 runs of 8 on both cures | 149's root listeners are native, attached at mount, as `useDockHold`'s are | row 149, "The root's listeners" |
| owed: 148's read of `bl/slider/proto`, 149's drifting short slide, the close-ends line, LANDING's base, SITES' smoke fence and chip line | written below, in SITES and in LANDING | |

Round 3: build seat (claude-opus-5-5), 2026-12-04 from 00:13. The folder held no round-3 work. Round 3 cures the critic's two blocking items on 149 and its six owed items:

| item | cure | where |
| --- | --- | --- |
| 149: a second finger that lands while a press is held slid the value with no `grab`, and the resting finger's lift then landed as a tap | a touch that lands while the slider is held, or while a slide is under way, is left to the page: its moves, release and capture loss stop at the root. A press still held when it lands is left to the page with it, so neither finger sets a value. A slide already under way keeps its finger | row 149, "Round 3: a second finger" |
| 149: a thumb drag stood still through the 10 px rule, then took the gap in one frame (9.6 px against the head's 3.2) | the thumb glides that gap on the fast clock, an even share each frame, and a release meanwhile commits where the thumb is | row 149, "Round 3: the slide's start" |
| found while building the first: a second finger's `touchstart` reached the hold once the held press was left to the page, and no release would reach the window to end it | the hold waits while the latest press went to the page | row 149, "Round 3: the hold" |
| owed 1 and 2: M-15's CHANGELOG line sat in rc.3's published section; LANDING did not name 149 as M-15's base | the line leaves the patch for LANDING, to go in the next candidate's section; LANDING's order names 149 and 152 under M-15 | M-15 below, LANDING |
| owed 3: 219's Reduce Motion veil close was not in its readings | read here in Chromium, RED on both heads and GREEN on both cures | row 219 |
| owed 4: stale comments in `slider/styles.css` after 150 and 219 | the header drops "the weight-train" (in 150's cut); the hover rule's reason drops the grasp register (in 219's cut) | rows 150 and 219 |
| owed 5 and 6: 150's design note, LANDING's held-scrubber line, and 219's state | restated from the critic's `engage` reading | rows 150 and 219, LANDING |

Round 4: build seat (claude-opus-5-5), 2026-12-04 from 02:00. The folder held no round-4 work. 152, 148 and 150 landed on release/11.2.0 at 01:59 (`57a912a60`, `bab9d9678`, `1520836d4`), so round 4 re-cuts 149, 219 and M-15 over that head and keeps the five `.1112` cuts on release/11.1.2 at `7d760cd54`, bare and over ports' 11.1.x order. Round 4 cures the critic's blocking item and its owed items:

| item | cure | where |
| --- | --- | --- |
| 149: the held touch or pen press no longer had its default prevented, so a tap sent `mousedown` and `mouseup` (and `click` in WebKit), and in WebKit the tapped slider stayed `:hover` at full fill strength | `onPress` calls `event.preventDefault()` beside its `stopImmediatePropagation()`, in both cuts; a unit case reads a held touch press, a second finger and a pen press come back `defaultPrevented` | row 149, "Round 4: the held press's default" |
| owed 1: ROOT and LANDING did not say when the loupe opens on touch | written: with `loupe` set, on touch the hold, the veil and the lens open when the slide starts, not at the press | row 149, "Round 4: when the loupe opens on touch"; LANDING |
| owed 2: the stale "OR TRANSFORM" line at `slider/styles.css:358` (11.2.0), in 150's landed file | fixed in **219's cut**, on both lines (219 already rewrites the same comment block) | rows 150 and 219 |
| owed 3: LANDING's 11.1.x line over ports' 146 cut, which does not hold | dropped: no order over 146's 11.1.x cut is given | LANDING |
| the critic's note: a touch tap left the slider `:hover` with its fill at full strength in Chromium, on the heads and the cures | the slider's two hover rules sit under `@media (hover: hover)`, as the house's other hover rules do, in **219's cut** | row 219, "Round 4: the hover guard" |
| SITES to value.js: confirm both installs and the smoke fence as the files stand | read at value.js `b447e4304`: both installs and `a11y-select-title.spec.ts:536-542` are there; SITES says which release brings each | SITES |

Round 5: build seat (claude-opus-5-5), 2026-12-04; its first file was written at 04:22. The folder held no round-5 work. release/11.2.0 moved at 03:51 to `b3939cbb8` (five commits from the sheet and phone lanes), so round 5 cuts 149, 219 and M-15 on that head, and 149 and 219 again on release/11.1.2 at `7d760cd54`. Round 5 cures the critic's two blocking items on 149 and its three owed items:

| item | cure | where |
| --- | --- | --- |
| 149: a finger resting on a slider inside an open dock no longer held the dock open; the dock folded under it at the idle window | while a touch or pen press is held, the slider holds its dock with a plain posture token (`keepOpen()`, not the grasp), given back when the press goes to the page, ends as a tap, or hands over to the hand's hold as the slide starts. `data-held`, the veil and the lens still wait for the slide | row 149, "Round 5: a finger on a slider in a dock" |
| 149: the release or cancel that ends a press left to the page stopped at the slider's root, so a site that took the press in the capture phase never heard it end (daraksha's two dock scrubs) | option (a): that `pointerup` or `pointercancel` goes on to the page once the target has let the pointer's capture go. The grab (`onLetGo`), `useDockHold`'s window release and the drag's velocity window (`useDragVelocity`) each end only at their own pointer's release. Moves and the capture loss stay stopped | row 149, "Round 5: the end of a press left to the page" |
| owed 1: SITES' tap line | a tap's press reaches the page as the finger lifts; a capture listener on or above a slider runs for the browser's press and again for the slider's own | SITES |
| owed 2: DESIGN.md's keep-dock-open contract (`DESIGN.md:1286`) | LANDING carries the note: on touch the dock is kept open from the press, and `data-held` comes when the slide starts | LANDING |
| owed 3: LANDING's head and stack list | `b3939cbb8` named; 149's `.1120` re-cut on it (it applies plain there); sheet-rows' and surfaces' patches as they now stand listed, with each check | LANDING, "Shared hunks" below |

Round 6: build seat (claude-opus-5-5), 2026-12-04 from 06:04. The folder held no round-6 work. release/11.2.0 moved at 05:49 to `f9115f69a`, five commits from the Blob, fourier-field and canvas-reveal lanes, none in a file of this lane's cuts. So round 6 cuts 149, 219 and M-15 on that head, and 149 and 219 again on release/11.1.2 at `7d760cd54`. Rounds 4 and 5's cures stay as they are: the held press's default prevented, the dock held under a resting finger by a plain keep-open token, the end of a press left to the page reaching the page, and each release scoped to its own pointer. Round 6 cures the critic's round-5 blocking item, its should-fix item and its owed items:

| item | cure | where |
| --- | --- | --- |
| 149: a tap on a slider inside an element that takes the pointer at the press left the slider grabbed for good in Chromium, on both lines (keyframes.js's two scrubs): no `release`, the thumb left behind the model, and every later touch sent to the page | the critic's candidate, as it stands: where no target holds the pointer once reka has the copy of the press, the tap commits if its value moved and then lets go, in `onIntentEnd`'s tap branch | row 149, "Round 6: a tap inside an element that holds the pointer" |
| 149 (should fix): two fingers resting on a dock slider let the dock fold at its idle window, where the heads keep it open | the posture token stays through a two-finger rest and is given back when the last of the two lifts or is cancelled (8 lines, so round 4's ruling gives way here) | row 149, "Round 6: two fingers resting on a dock slider" |
| owed: LANDING's head line, a ROOT section for the blocking item, `DESIGN.md:1286`'s note | `f9115f69a` named, with its five commits; the section below; LANDING's note says that on touch `data-held` comes when the slide starts | LANDING; row 149 |

## Heads and trees

The heads, git log read at 23:06:
- **11.2.0:** release/11.2.0 at `88bb811f3`, pushed. It holds rc.3, 11.1.4 merged forward (`8a6228b55`), the ports lane's fourteen 11.2.0 rows (`8cf140658` to `8c2edbd54`) and the demo's dependency-scan fix. The 11.2.0 cuts are now made on it directly, with no other lane's patch under them.
- **11.1.2:** release/11.1.2 at `7d760cd54` (11.1.4), bare. A second line has the ports lane's 11.1.x order under it (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a), which ports keeps ready for the next 11.1.x patch.

Each tree is a `git archive` of the head with `docs/` left out, in its own git root, with `node_modules` linked to the main checkout's. The archives' `src`, `tests`, `package.json` and `CHANGELOG.md` are the same objects as the heads'. Nothing was checked out, built or committed in a release checkout or in the main checkout.

| tree | branches | what they hold |
| --- | --- | --- |
| `trees/r2-20` | `base` (`a236fa0`, 88bb811f3); `cure1` (round 1's six); `cure2` (with round 2's fixes); `rows2` (one commit per row: 149 `1b21193`, 152 `df946bf`, 148 `b7cf5ab`, 150 `38c6aca`, 219 `03e61e9`, M-15 `086d181`) | 11.2.0 |
| `trees/r2-12` | `base` (`06a169b`, 7d760cd54); `cure1`; `cure2`; `rows2` (149 `288cdaa`, 152 `d1e97af`, 148 `3f1ee4d`, 150 `266dc24`, 219 `76d2f72`); `ports12` (ports' 11.1.x order); `rows2p` (that and the five, with the over-ports cuts of 152 and 150) | 11.1.x |
| `trees/r2-dist` | `base20`, `c1-20`, `c2-20`, `base12`, `c1-12`, `c2-12` | demo builds with the round-2 page (`tools/r2/app`) |
| `trees/dist` | `r2c20`, `r2c12` (cure2 with round 1's page), `base12` | builds for round 1's core cells |

On 11.1.x `rows2` holds the same tree as `cure2`. On 11.2.0 it differs only in M-15's CHANGELOG line, which was reworded at 23:18 for the outward-only targets after the cells were read (no build reads it). Applied in order on each head, the `.1120` and `.1112` patches give the `rows2` tree. The two over-ports cuts (152 and 150, cut at 12:18 in round 1) apply over ports' order and round 2's 149, and with the other three they give the `rows2p` tree, which the over-ports units read.

Round 1's trees (`b12`, `b20`, `b20p`, `bare12`, `base12`, `dist/cure`, `dist/c12`, `dist/c219`, `dist/cm15`) are superseded. See "Trees" at the end.

**Round 3.** The heads, git log read at 00:13 on 2026-12-04, have not moved: release/11.2.0 at `88bb811f3` and release/11.1.2 at `7d760cd54`. So round 3 works in round 2's trees, whose `base` branches are archives of those heads, and adds branches there:

| tree | branch | commits, one per row |
| --- | --- | --- |
| `trees/r2-20` | `rows3`, from `base` | 149 `c0ef008`, 152 `01bad68`, 148 `046f6f6`, 150 `386bed4`, 219 `40085ff`, M-15 `ebad2b6` |
| `trees/r2-12` | `rows3`, from `base` | 149 `72ae05c`, 152 `98c1d32`, 148 `b211b7c`, 150 `56a58b9`, 219 `2d6e605` |
| `trees/r2-12` | `rows3p`, from `ports12` | 149 `87dc4cb`, 152 (over ports) `ba5b26d`, 148 `b08d4e5`, 150 (over ports) `2d078ca`, 219 `eecd615` |

`tools/r3/rows.sh` builds them from the patches with round 3's in-row edits (`tools/r3/edit.py`), and `tools/r3/cut.sh` writes the changed patches from them. `rows3-pre` and `rows3p-pre` are the first round-3 build, whose glide eased in and out (smoothstep); its unit reading is `record/r3/units-dev-smoothstep.log`. Round 2's patches are kept in `record/r2-patches/`.

Round 3's demo builds are `trees/r3-dist/c3-20` and `c3-12` (`rows3` of each tree), built from the critic's round-2 page (`tools/r3/app`, copied unchanged). The heads and round 2's cures are the critic's builds of that page, linked into `trees/r3-dist` (`b20`, `c20`, `b12`, `c12`, each with its `REF.txt`); the critic's trees hold the same `src` as `base` and `rows2` here.

**Round 4.** The heads, git log read at 02:00 on 2026-12-04:
- **release/11.2.0 at `1520836d4`**, pushed. Over `88bb811f3` it adds the spring arrival clock (`2f2050b53`), the pressed trigger's squish (`64ba4a8df`), and this lane's 152 (`57a912a60`), 148 (`bab9d9678`) and 150 (`1520836d4`). With round 3's 149, 219 and M-15 applied on it, its `src` and `tests` equal round 3's `rows3` tree except in the files of the first two commits, so the three landed commits are the round-3 cuts. Each `.1120` cut of the three reverses clean on the head (`record/r4/landing-check.txt`).
- **release/11.1.2 at `7d760cd54`**, unchanged.

| tree | branch | commits, one per row |
| --- | --- | --- |
| `trees/r4-20` (new: an archive of `1520836d4` without `docs/`, its own git root, `node_modules` linked) | `base` (`11185b9`); `rows3x` (round 3's 149, 219 and M-15 over it: round 3's cure on this head); `rows4` | 149 `8b37d44`, 219 `9bdd371`, M-15 `ab64907` |
| `trees/r2-12` | `rows4`, from `base` | 149 `75d6ee0`, 152, 148, 150 (round 3's files), 219 `7c1c080` |
| `trees/r2-12` | `rows4p`, from `ports12` | 149, 152 (over ports), 148, 150 (over ports), 219 |

`tools/r4/rows.sh` builds them from round 3's patches (kept in `record/r3-patches/`) with round 4's in-row edits (`tools/r4/edit.py`), and `tools/r4/cut.sh` writes the changed patches: 149 and 219 on both lines, and M-15. The `.1112` files of 152, 148 and 150 and the over-ports cuts are round 3's, unchanged; they apply as they are (`record/r4/landing-check.txt`). Ports' twelve 11.1.x patches are byte-equal to the ones `ports12` was built from.

Round 4's demo builds, in `trees/r4-dist` (each from the critic's round-2 page, `tools/r3/app`, with a Vite cache of its own that `tools/r4/build.sh` removes after the build): `h20` (the 11.2.0 head), `c20` (`rows3x`), `f20` (`rows4`), `c12` (`r2-12` `rows3`, round 3's 11.1.x cure) and `f12` (`r2-12` `rows4`). `b12` links to the round-2 critic's build of the 11.1.2 head (`trees/crit2-dist/b12`). Each build was checked for its code: only `f20` and `f12` carry the prevented default beside the stop and the guarded hover rule.

**Round 5.** The heads, git log read at 04:20 and again at 04:59 on 2026-12-04:
- **release/11.2.0 at `b3939cbb8`.** Over `1520836d4` it adds the sheet and phone lanes' five commits: a bottom sheet's leading header (`c454c056f`), the root scroll lock (`a40a378e9`), the caption floor (`11c92fbc3`), a sheet header's controls (`121063eec`) and a wheel on a sheet (`b3939cbb8`). None touches a slider file. The landed sheet commit rewrote the comment two lines below the one 149 edits in `sheet/detents/use.ts`, so round 4's `.1120` cut of 149 took `-3` there; round 5's cut is made on this head and applies plain.
- **release/11.1.2 at `7d760cd54`**, unchanged.

| tree | branch | commits, one per row |
| --- | --- | --- |
| `trees/r5-20` (new: an archive of `b3939cbb8` without `docs/`, its own git root, `node_modules` linked; `tools/r5/mktree.sh`) | `base` (`c7526c8`); `rows4n` (round 4's 149, 219 and M-15 on this head, 149's sheet comment merged by hand: round 4's cure here); `rows5` | 149 `8b25a15`, 219 `d5cd6f7`, M-15 `09bdcd4` |
| `trees/r2-12` | `rows5`, from `base` | 149 `d537891`, 152 `724cc35`, 148 `4ee59ad`, 150 `201e05d` (round 4's files), 219 `1781d87` |
| `trees/r2-12` | `rows5p`, from `ports12` | ports' twelve `98948fa`, 149 `fb78c7a`, 152 (over ports) `5fd70ae`, 148 `aae1770`, 150 (over ports) `483a131`, 219 `418eed7` |
| `trees/r5-20` | `rows5-noletgo`, `rows5-nohold` | the first `rows5` with one of the two scopes taken out each (below, row 149) |

`tools/r5/rows.sh` builds them from round 4's patches (kept in `record/r4-patches/`) with round 5's edits (`tools/r5/edit5.py`, which also adds `tests/components/ui/slider/dock-rest.test.ts` and `tests/composables/dom/useDragVelocity.test.ts` from `tools/r5/`), and `tools/r5/cut.sh` writes the changed patches: 149 and 219 on both lines, and M-15. 219 and M-15 change only in their context and index lines; their code and tests are round 4's. The `.1112` files of 152, 148 and 150, the over-ports cuts and the landed `.1120` files are round 4's, unchanged.

`rows5` was built three times. The first build (04:25) had the posture token and the two scopes the critic named. Its new lines were then shaped to the repo's Prettier settings (print width 88); the demo builds of the first and the reshaped `rows5` are the same once the base path and chunk hashes are set aside (407 assets on 11.2.0, 405 on 11.1.x, none different). Then the drag's velocity window took the same scope (row 149, "Round 5: the end of a press left to the page"), at 05:05; its builds differ from the first in the `Slider` chunk alone, at that scope. The units, the type check, the patches and the landing check are the last build's. The Chromium cells were read on the first build and again on the last; the WebKit cells likewise (below).

**Round 6.** The heads, git log read at 06:04 on 2026-12-04, with `git ls-remote` agreeing:
- **release/11.2.0 at `f9115f69a`.** Over `b3939cbb8` it adds five commits from the Blob, fourier-field and canvas-reveal lanes (`ac59cf4db`, `c0583ccaf`, `6fc76cd5b`, `c6a73a157`, `f9115f69a`). They touch the Blob, its satellites, the field's clock, the canvas reveal and their tests; `git diff --name-only b3939cbb8 f9115f69a` shares no file with the three 11.2.0 cuts. Round 5's three cuts apply plain on it.
- **release/11.1.2 at `7d760cd54`**, unchanged.
- **Read again at 06:24** (the landing check, with `git ls-remote` agreeing): release/11.2.0 had moved to `49cc730ea`, one commit over `f9115f69a` (the scroll ring keeps up with the page: `scroll-progress-rim`'s component, styles and test, and `tests/styles/typed-track-seam.test.ts`). It shares no file with the three cuts. On an archive of `49cc730ea` (in the session's scratch folder, removed after) the three apply plain in LANDING's order. The trees, units and cells stay on `f9115f69a`.

| tree | branch | commits, one per row |
| --- | --- | --- |
| `trees/r6-20` (new: an archive of `f9115f69a` without `docs/`, its own git root, `node_modules` linked; `tools/r6/mktree.sh`) | `base` (`9038960`); `rows5n` (round 5's 149, 219 and M-15 as they are: round 5's cure on this head); `rows6` | 149 `c6c7f31`, 219 `6fd696a`, M-15 `d184f0c` |
| `trees/r2-12` | `rows6`, from `base` | 149 `522fbfe`, 152, 148, 150 (round 5's files, unchanged since round 3), 219 `e860b8e` |
| `trees/r2-12` | `rows6p`, from `ports12` | 149, 152 (over ports), 148, 150 (over ports), 219 |

`tools/r6/rows.sh` builds them from round 5's patches (kept in `record/r5-patches/`) with round 6's edits (`tools/r6/edit6.py`), and `tools/r6/cut.sh` writes the changed patches: 149 and 219 on both lines, and M-15. 219 and M-15 change only in their head, context and index lines; their added and removed lines are round 5's. The two cuts of 149 add and remove the same lines. On 11.1.x, round 5's cure stays as `rows5` in `trees/r2-12`.

The edit's one placement choice: 219's hunk at the hold line has `stopped.clear();` and the end of `onBeforeUnmount` as its context, so round 6's `resting.clear();` goes before `stopped.clear();`, and 219 applies over the new 149 with no change of its own.

Round 6's demo builds, in `trees/r6-dist` (`tools/r6/build.sh`, which removes each export and Vite cache after its build): `h6k`, `c6k` and `x20k` (the round-5 critic's `app5` page, a scrub whose wrapper takes the pointer at the press, as keyframes.js's do, alone and in an open dock) on `r6-20`'s `base`, `rows5n` and `rows6`, and `x12k` on `r2-12`'s `rows6`; `h6d`, `c6d`, `x20d` and `x12d` the same way from the round-4 critic's dock and grab page (`app4`); `x20` and `x12` from its first page (`app`), which its probe and round 3's read. `b12k`, `c12k` and `c12d` link to the round-5 critic's builds of the 11.1.2 head and round 5's 11.1.x cure (`trees/crit5-dist`, whose trees equal `r2-12`'s `base` and `rows5`), and `b12d` to the round-4 critic's build of the 11.1.2 head (`trees/crit4-dist`).

Round 5's demo builds, in `trees/r5-dist` (`tools/r5/build.sh`, which removes each Vite cache after its build): `g20` and `g12` (the first `rows5` of each tree), and `k20` and `k12` (the last), from the round-4 critic's first page (`record/critic-r4/tools/app`, which its probe and round 3's read); `g20d`, `g12d`, `k20d` and `k12d` from its second page (`record/critic-r4/tools/app4`, a dock mounted open with a slider in its slot, and a slider with a site's capture listener as daraksha binds it); `h20n` and `h20nd`, the same two pages on the `b3939cbb8` head. `h20`, `b12`, `f20`, `f12`, `b12d`, `f20d` and `f12d` link to the round-4 critic's builds in `trees/crit4-dist`.

## Unit and type readings (round 6)

The same unit set, `--maxWorkers=2`, under the guard and the seat lock, one phase per run (`tools/r6/units.sh` and `chain-units.sh`; sums in `record/r6/units.log`, 06:13 to 06:24).

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 head (`r6-20` `base`, `f9115f69a`) | 1111 | 30 | the archive's 30 (`record/r6/units-1120-head.fail`), the same list as round 5's head |
| 11.2.0 cure (`r6-20` `rows6`) | 1142 | 30 | the same 30 |
| 11.1.2 cure (`r2-12` `rows6`) | 1070 | 30 | the same 30 |
| over ports (`r2-12` `rows6p`) | 1089 | 30 | the same 30 |

Each cure is round 5's count plus round 6's two cases: the wrapper's tap in `touch-intent.test.ts` and the two-finger rest in `dock-rest.test.ts` (the spy-dock case in `touch-intent` gains its lines, not a case). The head's count is round 5's head's: the five new commits add no case to the set. `slider.stream.test.ts` passes all six cases in 8 of 8 runs on each of the three cures. The slider folder with `tests/composables/dom` and `tests/components/dock` reads 67 of 67 on each (`record/r6/units-*-own.txt`).

The critics' files, copied in unchanged for the run and then removed (the round-2 critic's `second-finger.test.ts`, the round-4 critic's `crit4-dock.test.ts` and `crit4-release.test.ts`, the round-5 critic's `crit5.test.ts`): 11 of 12 pass on each of the three cures. The one failure is `crit5.test.ts` case 4, a touch hold whose release a site stops on its way to the window, which the round-5 critic read failing on round 5's cures and on its own candidate, and ruled not blocking (no site stops a `pointerup` above a slider).

Round 6's `touch-intent.test.ts` and `dock-rest.test.ts`, 27 cases, on round 5's cures and the heads (`record/r6/units-*-r6tests.txt`):

| tree | failed | which |
| --- | --- | --- |
| round 5's cure on 11.2.0 (`r6-20` `rows5n`) | 3 | the wrapper's tap (`release: 0`), the two-finger rest in `dock-rest`, and the spy-dock case (`-posture` at the second finger's lift) |
| round 5's cure on 11.1.x (`r2-12` `rows5`) | 3 | the same 3 |
| both heads | 17 | the `touch-intent` cases, which read the gate (the head holds no press); the wrapper's case fails at its premise there (row 149). `dock-rest` passes, the two-finger rest included |
| round 6's cures | 0 | |

`vue-tsc` on `rows6` of both trees and on `rows6p` (`record/r6/tsc-r6-20*.txt`, `tsc-r6-12*.txt`, `tsc-r6-12p*.txt`): 0 errors on src; on tests, the archive's two `fourier-math` resolution errors, as on every head.

Prettier (the repo's settings, print width 88) over the three files round 6 edits, against round 5's cure on the same head: its diff over `Slider.vue` is 45 lines (51 on round 5's), over `touch-intent.test.ts` 59 (59), and over `dock-rest.test.ts` none. Round 6's own lines add nothing to it.

## Unit and type readings (round 5)

The same unit set, `--maxWorkers=2`, under the guard, one phase per run (`tools/r5/units.sh`; sums in `record/r5/units.log`; the head at 04:32, the last build from 05:06).

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 head (`r5-20` `base`, `b3939cbb8`) | 1111 | 30 | the archive's 30 (`record/r5/units-1120-head.fail`), the same list as round 4's head |
| 11.2.0 cure (`r5-20` `rows5`) | 1140 | 30 | the same 30 |
| 11.1.2 cure (`r2-12` `rows5`) | 1068 | 30 | the same 30 |
| over ports (`r2-12` `rows5p`) | 1087 | 30 | the same 30 |

Each cure is round 4's count plus round 5's 12 slider cases: 6 in `touch-intent.test.ts` (19 cases now) and the 6 of the new `dock-rest.test.ts`. The new `useDragVelocity.test.ts` (2 cases) is outside the set; with `tests/composables/dom` and the two slider files it reads 42 of 42 on each of the three cures (`record/r5/units-*-own.txt`). On 11.2.0 the head's count rose by 9 with the five landed commits, and the round-4 critic read 1128 for round 4's cure there. `slider.stream.test.ts` passes all six cases in 8 of 8 runs on each of the three cures. The round-2 critic's `second-finger.test.ts` and the round-4 critic's `crit4-dock.test.ts` and `crit4-release.test.ts` (copied in unchanged for the run, then removed) pass 8 of 8 on each.

Round 5's three files and the round-4 critic's two files, 34 cases (`record/r5/units-*-r5tests.txt`, the final reading at 05:06):

| tree | failed | which |
| --- | --- | --- |
| round 4's cure on 11.2.0 (`r5-20` `rows4n`) | 11 | the touch and pen rests in `dock-rest`, the touch rest in `crit4-dock`, the swipe's cancel and the wanderer's release in `crit4-release`, round 5's 5 new cases in `touch-intent` (the three release cases and the two dock-hold cases), and the other finger's release in `useDragVelocity` |
| round 4's cure on 11.1.x (`r2-12` `rows4`) | 11 | the same 11 |
| both heads | 17 | `touch-intent` cases, which read the gate (the head holds no press), and the other finger's release in `useDragVelocity`; `dock-rest` and both critic files pass |
| round 5's cures | 0 | |

`vue-tsc` on the last `rows5` of both trees and on `rows5p` (`record/r5/tsc-r5-20*.txt`, `tsc-r5-12*.txt`, `tsc-r5-12p*.txt`): 0 errors on src; on tests, the archive's two `fourier-math` resolution errors, as on every head.

## Unit and type readings (round 4)

The same unit set, `--maxWorkers=2`, under the guard, one phase per run (`tools/r4/units.sh`; sums in `record/r4/units.log`, 02:15 to 02:19).

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 head (`r4-20` `base`, `1520836d4`) | 1102 | 30 | the archive's 30, the same list as round 3's 11.2.0 cure |
| 11.2.0 cure (`r4-20` `rows4`) | 1119 | 30 | the same 30 |
| 11.1.2 cure (`r2-12` `rows4`) | 1056 | 30 | the same 30 as round 3 |
| over ports (`r2-12` `rows4p`) | 1075 | 30 | the same 30 as round 3 |

Each cure is round 3's count plus round 4's two cases. `slider.stream.test.ts` passes all six cases in 8 of 8 runs on each of the three cures, and the round-2 critic's `second-finger.test.ts` passes on each. Round 4's two cases on round 3's cures (`r4-20` `rows3x` and `r2-12` `rows3`): both fail on each line, the default case with `expected false to be true` and the hover case with `expected '' to contain ':hover .slider-range'` (`record/r4/units-*-r4tests-on-r3cure.txt`). The hover case fails on both heads too (`units-*-hover-on-head.txt`).

`vue-tsc` on both `rows4` trees (`record/r4/tsc-r4-*.txt`): 0 errors on src; on tests, the archive's two `fourier-math` resolution errors, as on every head.

## Unit and type readings (round 3)

The same unit set, `--maxWorkers=2`, under the guard; `tools/r3/units.sh` drives it, and `record/r3/units.log` sums it (00:39 to 00:42).

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 cure (`r2-20` `rows3`) | 1117 | 30 | the same 30 as the head |
| 11.1.2 cure (`r2-12` `rows3`) | 1054 | 30 | the same 30 as the head |
| over ports (`r2-12` `rows3p`) | 1073 | 30 | the same 30 as ports' order |

Each is round 2's count plus the 4 new cases. `slider.stream.test.ts` passes all six cases in 8 of 8 runs on each of the three. The critic's `second-finger.test.ts` (`record/critic-r2/tools/`) passes on each of the three; it failed on both round-2 cures. Round 3's `touch-intent.test.ts` on round 2's cures: 4 of 12 fail, the 4 new cases (`record/r3/units-*-r3tests-on-rows2.txt`).

`vue-tsc` on both `rows3` trees (`record/r3/tsc-r3-*.txt`): 0 errors on src; on tests, the archive's two `fourier-math` resolution errors, as on every head.

## Unit and type readings (round 2)

The unit set is `tools/units.sh` (tests/styles, tests/gates, a11y, sheet, the slider files, chip, dock and easing), `--maxWorkers=2`, under the guard. `tools/r2/units.sh` and `tools/r2/units-p.sh` drive it.

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 head (`r2-20` `base`) | 1102 | 30 | the baseline |
| 11.2.0 cure (`r2-20` `rows2`) | 1113 | 30 | the same 30 |
| 11.1.2 head (`r2-12` `base`) | 1040 | 30 | the baseline |
| 11.1.2 cure (`r2-12` `rows2`) | 1050 | 30 | the same 30 |
| 11.1.2 with ports' 11.1.x order (`ports12`) | 1059 | 30 | the baseline |
| that and the five (`rows2p`) | 1069 | 30 | the same 30 |

The 30 are the archive's own, as in round 1: gate-register, ci-sparse-checkout and the G-E10 seam read `docs/`, which the archive leaves out; boot-graph, the lightningcss polyfill, the backdrop prefix pair and dissolve's reduced-motion arm read a built `dist`. Lists: `record/r2/units-*.fail`.

`slider.stream.test.ts`, 8 runs each (`record/r2/units-*-stream-*.txt`):

| tree | runs with all 6 passing |
| --- | --- |
| 11.2.0 head | 8 of 8 |
| 11.2.0, round 1's cure | 6 of 8 (2 runs fail "follows the model again after the release") |
| 11.2.0 cure, round 2 | 8 of 8 |
| 11.1.2 head | 8 of 8 |
| 11.1.2, round 1's cure | 5 of 8 (3 runs fail the same case) |
| 11.1.2 cure, round 2 | 8 of 8 |
| 11.1.2 over ports, round 2 | 8 of 8 |

Round 1 said the cures fail "the same 30" as the heads. That held for the run it read, but not for this file, which failed on round 1's cures in 2 runs of 8 (11.2.0) and 3 of 8 (11.1.2). `units.log` from 14:05 prints "8/8 clean" for round 1's cures: its count matched "5 passed (6)" as well. The raw files above are the reading.

The round-2 cases on round 1's cure (`record/r2/units-*-r2tests-on-cure1.txt`): on 11.2.0, 3 fail (the lock case and both outward-ends cases); on 11.1.2, 1 fails (the lock case). All pass on `rows2` (22 on 11.2.0, 21 on 11.1.2).

`vue-tsc` (`record/r2/tsc-*-rows2*.txt`): 0 errors on src on both `rows2` trees. On tests, the two `@mkbabb/glass-ui/fourier-math` resolution errors the archive gives on every head. Round 1's `slider.range-end-ring.test.ts` TS2347 is gone: ports recut 146's test types at 13:06, and that cut is on 88bb811f3.

## The browser cells

Engines: Chromium 149.0.7827.55 and Playwright WebKit 26.5. Each run launches one headless browser, opens a new context per cell, and closes each context and the browser in a `finally`. The page server stops on exit. Builds are served static.

Round 6 (times by this Mac's clock, 2026-12-04), each run through `tools/r6/run.sh` with the critics' probes unchanged, in one chain (`tools/r6/chain-cells.sh`, `record/r6/cells.log`):
- The ten builds, 06:14:56 to 06:16:23 (row 149's tree table names them).
- `record/r6/c-6kf.json` (Chromium, 06:16 to 06:17): the round-5 critic's probe (`record/critic-r5/tools/probe5.mjs`), `kf` on `h6k`, `c6k`, `x20k`, `b12k`, `c12k` and `x12k`: each head, round 5's cure and round 6's, on each line.
- `record/r6/c-6d.json` (Chromium, 06:17 to 06:19): the same probe's `dock2`, `dockswipe` and `errs` on `h6d`, `c6d`, `x20d`, `b12d`, `c12d` and `x12d`.
- `record/r6/c-6r4d.json` (06:20 to 06:21): the round-4 critic's `dock` and `grab` on `x20d` and `x12d`. `c-6r3.json` (06:22): round 3's cells on `x20` and `x12`. `c-6r4.json` (06:23): round 4's `pdef`, `longpress`, `swipe`, `taphover` and `tap` on the same two.
- WebKit, one run under `guarded --exclusive webkit` and the seat lock (`tools/r6/webkit.sh`): queued at 06:16:23, it waited for the WebKit lock behind other lanes' runs, took it at 06:25:11 and ran to 06:26:34, exit 0. `w-6kf.json` (`wkf` on the same six builds as `kf`), `w-6tap.json` (`wtap` on `x20d` and `x12d`), `w-6r4.json` (`pdef`, `tap` and `taphover` on `x20` and `x12`) and `w-6vjs.json` (`vjs` on the same two).
- Each `.json` has its `.txt` beside it (`tools/r6/sum5.py` for the round-5 critic's cells, `tools/r5/sum.py` for `dock` and `grab`, and the round-4 and round-3 critics' `sum.py` for theirs).

Round 5 (times by this Mac's clock, 2026-12-04), each run through `tools/r5/run.sh` with the critics' probes unchanged:
- `record/r5/c-5d.json` (Chromium, 04:28 to 04:31): the round-4 critic's probe (`record/critic-r4/tools/probe4.mjs`, dock page), `dock` and `grab` on `h20nd`, `f20d`, `g20d`, `b12d`, `f12d` and `g12d`: each head, round 4's cure and round 5's cure, on each line. `c-5d.txt` lists it.
- `record/r5/c-5r3.json` (Chromium, 04:41 to 04:43): the round-3 critic's probe, `twofinger`, `twoslide`, `thirdtap`, `holdtwo`, `catchup`, `glide`, `swipe`, `tap` and `vjs` on `h20n`, `f20`, `g20`, `b12`, `f12` and `g12`. `c-5r3.txt` and `c-5r3-glide.txt` list it.
- `record/r5/c-5r4.json` (Chromium, 04:43 to 04:44): the round-4 critic's probe, `pdef`, `longpress`, `swipe`, `taphover` and `tap` on `h20n`, `g20`, `b12` and `g12`. `c-5r4.txt` lists it.
- `record/r5/w-5.json` and `w-5-vjs.json` (WebKit 26.5): `pdef`, `tap` and `taphover`, then `vjs`, on `h20n`, `g20`, `b12` and `g12`. Queued under `guarded --exclusive webkit` at 04:28:24, stopped while it waited and queued again under the seat lock at 04:28:43 (see LANDING, "Machine and process"); it took the lock at 05:00:47, behind other lanes' WebKit runs, and ran to 05:01:56, exit 0 (`w-5.log`). `w-5.txt` and `w-5-vjs.txt` list it.
- On the last build (05:11 to 05:13, `record/r5/c-5k.log`): `c-5kd.json` (`dock` and `grab` on `k20d` and `k12d`), `c-5kr3.json` (round 3's cells on `k20` and `k12`) and `c-5kr4.json` (round 4's on the same), each beside its `.txt`, with `c-5kr3-glide.txt`. The heads were not read again.
- `record/r5/w-5k.json` and `w-5k-vjs.json` (WebKit): the same four cells on `k20` and `k12`, queued at 05:10:55; it took the lock at 05:15:20 and ran to 05:15:55, exit 0 (`w-5k.log`). `w-5k.txt` and `w-5k-vjs.txt` list it.

Round 4 (times by this Mac's clock, 2026-12-04), each run the critic's round-3 probe (`record/critic-r3/tools/probe.mjs`, unchanged) through `tools/r4/run.sh`:
- `record/r4/c-4.json` (Chromium, 02:08 to 02:13): `tapfocus`, `taphover`, `swipe`, `tap`, `vjs`, `twofinger`, `twoslide`, `catchup`, `holdtwo` and `thirdtap` on `h20`, `c20`, `f20`, `b12` and `f12`. Its `c12` column failed to load (the linked round-3 build was built under another base path); `c12` was rebuilt under its own label and read alone at 02:14 (`record/r4/c-4-c12.json`). `record/r4/c-4.txt` and `c-4-c12.txt` list them line by line.
- `record/r4/w-4.json` (WebKit): `tapfocus`, `taphover`, `tap` and `vjs` on the six builds, queued under `guarded --exclusive webkit` at 02:08 (below, row 149).

Round 3 (times by this Mac's clock, 2026-12-04):
- `record/r3/c-3.json` (Chromium, 00:45 to 00:48): `twofinger`, `twoslide`, `catchup`, `glide`, `engage`, `swipe`, `tap`, `vjs` and `veil` on six builds: both heads (`b20`, `b12`), both round-2 cures (`c20`, `c12`) and both round-3 cures (`c3-20`, `c3-12`). `record/r3/c-3.txt` lists them line by line.
- `record/r3/c-3-twoslide.json` (Chromium, 00:49): `twoslide` again, with every press and release logged by pointer (below).
- `record/r3/w-3.json` (WebKit 26.5): `tap`, `vjs` and `veil` on both round-3 cures, queued under `guarded --exclusive webkit` at 00:45 behind another lane's WebKit run. It took the lock at 00:52 and wrote at 00:53 (exit 0). `record/r3/w-3.txt` lists it. The heads and round 2's cures are the critic's WebKit reading of the same page (`record/critic-r2/w-2.json`).

Round 2:
- `record/r2/c-1.json` (Chromium) and `record/r2/w-1.json` (WebKit), 13:40 to 13:42: the `ends` and `vjs` cells on `base20`, `c1-20`, `c2-20`, `base12`, `c1-12` and `c2-12`. `record/r2/summary-1.txt` lists them line by line.
- `record/r2/c-core.json` (Chromium, 13:57): round 1's swipe, along, tap, width and disabled cells on `r2c20`, `r2c12` and `base12`.
- `record/r2/w-core.json` (WebKit): round 1's tap, width, axis, disabled, mount and ends cells on the same three builds, queued under `guarded --exclusive webkit` at 23:09 behind another session's WebKit batch, which takes the lock one cell at a time. It took the lock at 23:28 and wrote at 23:29 (exit 0). Per build (11.1.2 head; 11.1.2 cure; 11.2.0 cure):
  - tap at 390: 1 update on each; commits 0, 1, 1; the thumb's centre 0.27 px from the press point on each; `focusVisible` true, true, false.
  - axis at 390: min-inline 24 px and width 92; 160 px and 160; 160 px and 160 with min-block 44 px. Vertical: min-block 24 px; auto; auto with min-inline 44 px.
  - width: no added width at 360, 390 or 430 on any build; roots 24 and 28 px (md, lg) on the 11.1.2 builds, 44 px on the 11.2.0 cure.
  - disabled press: 2 carriers during the press on the head (and the hold at 1440); none, no hold and no update on both cures.
  - mount: 0 thumb shifts in all 12 cells on every build, as round 1 read WebKit.
  - ends (round 1's probe: points 14 and 20 px along and 20 px across from each thumb's centre, on [20, 70], [10, 90] and [0, 100]): on the 11.2.0 cure both across points hit every thumb (the target is 44 px tall). Along, only the outward point at 14 px hits, and only on [20, 70], whose targets are 24.8 px (lower) and 27.2 px (upper) wide; on [10, 90] they are 22.4 px and on [0, 100] 20 px, so no along point hits. That is the outward shape as built. The page reads 390/390. The 11.1.2 builds have no target.

Round 1's cells (`record/c-final.json`, `record/w-final.json`, `record/w-c219.json`) stand for rows 152, 148, 150, 219, 204, 208 and 151, whose code round 2 did not change. The critic found the six 11.2.0 cuts apply on `8c2edbd54` with no slider file different from round 1's read tree, and `88bb811f3` adds only the demo's dependency-scan fix, so round 1's heads' readings stand for these heads.

Viewports: 1440 × 900 with a mouse; 390 × 844 (360 and 430 where a cell reads overflow) with touch and a coarse pointer. Chromium's swipes and drags are CDP touch sequences, which the compositor scrolls with. Playwright WebKit has taps only.

## Rows

### 149: a touch press shows its axis before it takes a value

**Cause** (round 1):
- The root declared `touch-action: none`, so a swipe that landed on a slider never panned the page.
- reka's `SliderImpl` captures the pointer and starts a slide at `pointerdown`, so the value jumped to the finger at once.
- A touch pointer is implicitly captured by its target. reka acts on any move whose target holds capture, so it slid on moves it never saw a press for.

**Cure** (`Slider.vue`, `styles.css`):
- The root takes `touch-action: pan-y`, and `pan-x` when vertical.
- A capture-phase listener on the root holds a touch or pen press from the browser. A mouse press, a press made by script and a disabled slider pass through as before. While the press is held, the held pointer's moves and release on the root are stopped, so reka sees none of them.
- Once the finger has moved 10 px further along the track than across it, the press goes to reka as a `pointerdown` with the same pointer:
  - a thumb press goes at the landing point, so the thumb does not jump (round 3: it then glides to the finger, below);
  - a track press goes at the current point, so the thumb is under the finger.
- A move of 10 px across first leaves the press to the page, which pans.
- A release with less than 10 px of travel is a tap. The press goes to reka at the release point. A pointer that is up takes no capture (Chromium ignores `setPointerCapture` during `pointerup`), so reka's own commit never runs, and the component commits the tap's value once itself when the value changed.
- A press that travels 10 px but reaches neither 10 px more along than across nor 10 px across (12 px along and 5 px across, say) is neither a slide nor a tap: its release takes nothing, and the value stays. The rule allows it. It reads as a slide that never started.
- The dock hold waits for the slide (`useDockHold` is enabled only while no press is held; round 3 adds "and the latest press did not go to the page", below).
- `sheet/detents/use.ts` changes a comment only, where it named the slider's old press.

**Round 2, the critic's item 1: a press a page's own lock hands in.** value.js installs its touch lock on `document` in the capture phase (`demo/shared/touch-intent/touchIntent.ts`, `controls.ts` for every horizontal glass slider) and on each channel slider's wrapper (`useSliderTouchIntent.ts`). It stops the browser's press at the capture phase and later dispatches one of its own: at 6 px sideways for a drag, and from inside the `pointerup`'s capture phase for a tap.
- Round 1 held that dispatched press like any touch press. For a tap, the window's release listener had already run, so nothing ended the hold: `onHeldPointer` swallowed the same `pointerup`, and every later press returned at `if (intent || ...)`. The dock hold stayed off.
- The root of it: the gate exists to read the browser's press, and a press made by script has been read already by whatever made it. Round 2 passes a press that is not `isTrusted` to reka at once, as a mouse press. So value.js's lock decides as it does on the head, and no hold can wait on a release that has already passed.
- **Why not the critic's cure as written** (end the hold when the held pointer's release reaches the root's capture listener). Every hold ends by handing reka a press of its own, which `takeHeldPress` dispatches. A page lock that holds every touch press it did not make holds that one too, so the tap never reaches reka. Built that way (`50c6cbb`, the parent of `cure2` in `trees/r2-20`), its own unit case, "ends a press handed in during its own release, and takes the next tap", fails: `update` reads `[]` where `[[25], [75]]` is wanted (`record/r2/units-1120-rootend-variant.txt`). With script presses passed through, the root end has no press left to end: a press from the browser always meets its release at the window first, so round 2 does not add it.
- **The unit case** (`touch-intent.test.ts`, "takes a press a page's own lock hands on in a release, and leaves no hold"): a document lock holds the browser's press and hands one of its own in from inside the release; the tap sets 25, `grab` and `release` run once; the lock is removed, and the next tap is the slider's own, held until its release, and sets 75. It fails on round 1's cure on both lines and passes on round 2's. The test helper marks its events trusted, as the browser's are.

**The root's listeners** (the critic's item 3). Round 1 bound the root's capture listeners in the template (`@pointerdown.capture`, `@pointerup.capture`, ...). Vue stamps an event with the time at the first of its own listeners that sees it, and skips any later Vue listener attached no earlier than that stamp. The capture listener stamped each `pointerup` first, so in a test that released in the millisecond the slider mounted, the bubble listener that chains reka's slide end and `onLetGo` was skipped: no `release`, no commit, and the model not followed. Round 2 attaches the root's listeners with `addEventListener` in `onMounted` and removes them before unmount, as `useDockHold` attaches its own. A native listener stamps nothing, so the template listeners see each event as on the head. A site's test that mounts a slider and releases at once is not exposed either.

**Readings.**

The `vjs` cell (round 2), at 390 by touch, value.js's file copied unchanged into the page and installed on `document` as its `controls.ts` installs it:

| | head | round 1's cure | round 2's cure |
| --- | --- | --- | --- |
| Chromium, lock on: taps at 25 % and 75 % | 23, 77 | 50, 50 | 23, 77 |
| drag from 50 %, 80 px left | 28 | 28, with no `grab` or `release` | 28 |
| commits | [23], [77], [28] | [28] | [23], [77], [28] |
| range [20, 70]: taps at 50 % and 90 % | [20, 50], [20, 93] | [20, 70], [20, 70] | [20, 50], [20, 93] |
| WebKit, lock on: taps at 25 % and 75 % | 23, 77 | 50, 50 | 23, 77 |
| commits | [23], [77] | none (no log) | [23], [77] |
| range taps | [20, 50], [20, 93] | [20, 70], [20, 70] | [20, 50], [20, 93] |
| Chromium, lock off: taps; drag; commits | 23, 77; 28; 3 | 23, 77; 25; 3 | 23, 77; 25; 3 |
| WebKit, lock off: taps; commits | 23, 77; none | 23, 77; [23], [77] | 23, 77; [23], [77] |

- The 11.1.2 builds read the same as the 11.2.0 builds in every line, both engines.
- With the lock on, round 2's cure reads as the head: the lock decides, and its press reaches reka at once.
- With the lock off, the drag from 50 % ends at 25 on both cures, not 28: the track's press goes to reka at the finger's point once the slide starts.
- WebKit's tap on the head sets the value and never commits it (lock off). Both cures commit once.

Round 1's core cells, re-read on round 2's builds in Chromium (`record/r2/c-core.json`):

| witness | 11.1.2 head | 11.1.2 cure | 11.2.0 cure |
| --- | --- | --- | --- |
| vertical swipe on the track, 390 | page 0 px, value 55 → 83 (2 updates) | page 217 px, value kept, 0 updates | page 232 px, value kept, 0 updates |
| vertical swipe from the thumb | page 0 px, 30 → 31 | page 222 px, kept | page 241 px, kept |
| 8 px along | 55 → 58 | 55, no value | 55, no value |
| 60 px along | 76, 1 commit | 76, 1 commit | 76, 1 commit |
| tap | 1 update, 1 commit | 1, 1 | 1, 1 |
| a page of sliders at 360, 390, 430 | no added width | none | none |

Round 1's 11.2.0 head (rc.3, before ports) read as the 11.1.2 head in each line (`record/c-base20.json`). In WebKit (taps only), the head's tap commits nothing, and both cures' taps commit once (`record/r2/w-core.json`).

**Round 3: a second finger** (the critic's blocking item 1).
- **Cause.** `onPress` stopped a second touch's press at the root, but `onHeldPointer` stopped only the held pointer and the one `declined`. A touch's target holds its pointer from the press on, and reka's `pointermove` acts on any pointer its target holds (`SliderImpl.js:53-56`), so it slid on the second finger's moves without having seen its press: no `grab`, no hold, and the hand's contract off. The second finger's release then ended reka's slide and committed. When the resting finger lifted, it had not moved, so its release was read as a tap.
- **The rule.** A second finger makes the touch the page's (a pinch, a two-finger scroll), not a choice of value. A trusted touch or pen press that lands while a press is held, or while a slide is under way (`grabbed`), is left to the page. A press still held when it lands is left to the page with it, so neither finger sets a value and the resting finger's lift is no tap. A slide already under way keeps its own finger: the second finger is left to the page, and the slide ends at its own finger's release. The rule's cost: a finger that lands beside a palm already resting on the slider (and held, since it has not moved) does not slide it either, until the palm lifts and the finger presses again. On both heads the second finger's slide took the value after one `grab` (30 in the critic's cell). The critic named this rule the simpler of the two; the other, keeping the resting press held and only stopping the second finger, leaves the resting finger's lift to land as a tap over whatever the second finger did.
- **Cure** (`Slider.vue`). The one `declined` id becomes a set of pointers left to the page. A pointer joins it when its press shows the page's axis (as before) and when it is either finger of a two-finger touch. The root's capture listener stops each such pointer's `pointermove`, `pointerup` and `pointercancel`, and now `lostpointercapture` too. A second finger's capture loss would otherwise reach the root's `onLetGo` and end the slide under way, emitting `release` while the first finger still holds the slider. A pointer leaves the set at its capture's loss, which follows its release, or at its own next press. A stale id cannot match a later pointer, since every new pointer stream starts with a press, which clears its id.
- **What it does not cover.** A third finger, or a new finger that lands after one of the two has lifted while the other still rests, is read on its own, as the first was. Counting the resting finger would need it to leave the set at its release in every engine; if one did not, every later touch would go to the page. The record has no such reading, so the set is used only to stop events.

**Round 3: the hold** (found while building the second-finger cure). `useDockHold` acquires on the root's native `pointerdown` and `touchstart`, and releases on the window's `pointerup` and `pointercancel`. Round 2 armed it only while no press was held, which covered a lone touch: its `touchstart` comes while its press is held. Once a second finger leaves the held press to the page, nothing is held, so that finger's `touchstart` armed and acquired the hold. Both fingers' releases stop at the root, so neither reaches the window, and the hold would stay on: `data-held`, the dock kept open, and with `loupe` the veil. The hold now also waits while the latest press went to the page. A unit case dispatches the second finger's `touchstart` and reads `data-held` absent. With the arm line as round 2 had it, the same case fails: `data-held` is set (`record/r3/units-1120-holdbite.txt`).

**Round 3: the slide's start** (the critic's blocking item 2).
- **Cause.** A thumb press is handed to reka where it landed, so the grab is the true one, and by then the finger is 10 px or more along. The move that crosses the threshold then reached reka at the finger's point, and the thumb took the whole gap in that frame: 9.6 px on both cures against 3.2 px on both heads, on a 2 px a frame drag in Chromium. On this track one value step is about 3.16 px, so the head's largest step is one value step, and the cure's was three.
- **Cure** (`Slider.vue`, "THE THUMB GLIDES TO THE FINGER"). When a thumb's slide starts, the thumb closes the gap on the fast clock (`--duration-fast`, 200 ms, read from the root once per slide). Until the gap is closed, the root stops the finger's own moves and hands reka one each frame, at the finger's point less the part of the gap still open. The finger's travel closes the gap too, by the time the finger has gone three gaps on, so a quick slide does not leave the thumb behind. The clock steps by `frameStep`, glass's shared frame law (each frame advances by its interval, held to one 30 Hz frame). The finger's own moves pass again from the frame the gap closes.
- **An even share each frame.** The first round-3 build eased the gap in and out (smoothstep). Its peak pace is 1.5 times the even one. On the 2 px drag, with a 10 px gap, each finger move (17 ms) then carried the thumb about 2 + 1.25 px at the peak, enough to cross two value steps at once. An even share is the least the thumb need move past the finger at any point, about 2 + 0.85 px a move here, so it stays inside one value step. The `catchup` and `glide` cells below read the even share's build only.
- **A release while the thumb glides** ends the slide where the thumb is, and commits the value it shows; nothing moves after the lift. On the head the value follows the finger from the press, so a lift within the glide commits less than the head: up to the part of the gap still open. For a quick slide the travel term keeps that small; the cell below reads it.
- **Reduce Motion.** The glide runs the same. The thumb follows a finger that is moving; P6 keeps a gesture working under reduced motion, and a gap taken in one frame is the cut P0 forbids. 200 ms on the page's thread is inside P6's line for a fill's length (167 to 200 ms).
- **Only a thumb press glides.** A track press still sets the value under the finger when its slide starts: 58 px in one frame on both cures against 67 px at the press on both heads. That is reka's track rule, and it predates this lane (the critic's note for the orchestrator).

**Round 3's unit cases** (`touch-intent.test.ts`, 12 cases, 4 new):
- "leaves a second finger to the page, with the press it lands beside": the critic's case (a second finger's moves on a target that holds its pointer), its `touchstart` reading no hold, its release and capture loss, then the first finger's moves and lift; nothing is updated, committed, grabbed or released.
- "keeps a slide under way when a second finger lands on it": the second finger's moves, release and capture loss change nothing; the first finger's later moves set 85 and its lift commits once and releases once.
- "moves the thumb over frames, never the whole gap in one, and ends on the finger": a thumb press at 100, moves to 106 and 112; no value at the slide's start, more than two values over the clock with no step over 2, and the finger's value (57) at the end, committed once at the lift.
- "ends a slide released mid-glide where the thumb is": a lift in the frame the slide starts updates and commits nothing, and releases once.

**Round 3's readings** (Chromium, `record/r3/c-3.txt`; the page is the critic's round-2 page, a single slider at 50 on a 390 × 844 touch screen, where one value step is about 3.2 px). The 11.1.2 builds read as the 11.2.0 builds in every cell below unless a line says otherwise.

`twofinger` (the critic's cell): A rests at 80 %, B lands at 20 % and moves 48 px, both lift, then a lone tap at 30 %.

| build | during B's moves | after both lift | the tap after |
| --- | --- | --- | --- |
| head | 30, held, 1 `grab` | 30, committed twice, 1 `release` | 30 (no change), no commit |
| round 2 | 63, no `grab`, not held | 82, committed twice | 29, one commit |
| round 3 | 50, nothing emitted, not held | 50, nothing emitted, not held | 29, one update, one commit, one `grab` and one `release`, not held |

`twoslide`: A slides from 60 % to 67, B lands at 20 % and moves 48 px, A moves 16 px more, both lift.

| build | during B's moves | at the end |
| --- | --- | --- |
| head | 33 (B's) | 72; committed twice; 1 `grab` |
| round 2 | 33 (B's) | 72; committed twice; 1 `grab` |
| round 3 | 67, unchanged | 72; committed once; 1 `grab`, 1 `release` |

The cell meant to lift B before A's last moves. In Chromium 149, a CDP `touchMove` that leaves B's point out releases nothing, and the pointer log shows B's `pointerup` only with A's at the final `touchEnd`. So B's lift during A's slide is read by the unit case only. The first run's `twoslide` (`c-3.json`) used a `touchEnd` carrying A's point, which lifts both, so its later rows read a new press: it is superseded by `c-3-twoslide.json`.

`catchup` (the critic's cell): a thumb press at its centre, 20 moves of 2 px at 17 ms, a lift 80 ms on.

| build | largest step in one frame | frames that move | at the end |
| --- | --- | --- | --- |
| head | 3.2 px | 13 | 63, one commit |
| round 2 | 9.59 px (frame 21) | 11 | 63, one commit |
| round 3 | 3.2 px | 13 | 63, one commit, the thumb where the head's ends (226.59) |

The track press (the same cell from 30 %) reads 57.61 px in one frame on round 2 and round 3 against 67.2 px on the heads: reka's track rule, above.

`glide` (frames read each animation frame; headless Chromium draws at 120 Hz here, 8.4 ms a frame):

| run | head | round 2 | round 3 |
| --- | --- | --- | --- |
| slow: 20 × 2 px at 17 ms | 3.2 px largest step; 63, one commit | 9.59; 63 | 3.2; 63, one commit |
| the same under Reduce Motion | 3.2; 63 | 9.59; 63 | 3.2; 63, one commit |
| flick: 4 × 12 px at 17 ms, lift 17 ms on | 12.8; 65 | 12.8; 65 | **16**; 65, one commit |
| a short slide: 6 × 2 px, lift 17 ms on | 3.2; 54 | 9.59; 54 | 3.2; **51** (11.1.2: 52), one commit |

No thumb moves after its commit on any build. The 11.1.2 cure's short slide logs one 3.2 px frame after the probe's lift stamp, which is taken before the release is sent; its thumb's travel (6.39 px, two steps) and its value (52) agree.

Two costs of the glide, both read here:
- **A flick's largest step is 16 px against the head's 12.8.** Finger events come at 60 Hz and frames at 120, so each 12 px event lands in one frame. The head takes it in that frame, which is 4 value steps. Round 3 also closes, in the same frame, a third of the gap for each gap of finger travel, so 4 px more, which is 5 steps. Without the travel term the frame would add about 0.5 px (12 px × 8.4 / 200), and the flick would lift with about half the gap open: about 63 against 65. That variant is estimated, not built. It is one line (`reach`). Which is preferable is the critic's read.
- **A short slide lifted within the glide commits less than the head:** 51 or 52 against 54, since the value is the one the thumb shows. A slide that runs 200 ms past its start, or three gaps past it, commits as the head does.

`engage`: round 3 reads as round 2 at rest, under a still finger, held mid-slide and after (ink alpha 0.88, no transform, no carriers; `data-held` mid-slide only). `swipe`: the page scrolls (178 px on 11.2.0, 190 on 11.1.2; round 2 196 and 205) and the value stays 50 with nothing emitted; on the heads the page does not scroll and the value goes to 66 and commits. `tap` and `vjs` read as the heads and round 2, light and dark. `veil`: row 219.

In WebKit (taps only): each tap on both round-3 cures sets 23, then 77, and commits once each, as round 2's cures do; the critic read no commit on the heads' tap. The `vjs` taps, with value.js's lock, read 23, 77 and 39, and the range [20, 50] then [20, 93], light and dark, as the critic read on all four builds.

**Not run:**
- A real touch swipe in WebKit: Playwright WebKit has no touch moves, and safaridriver is not allowed.
- Two touches in WebKit, and B's lift alone during A's slide in a browser (above). Both are read only in happy-dom.
- The glide without its travel term (above).
- iOS Safari on a device.
- value.js's channel-slider install (`useSliderTouchIntent.ts`) in the page. It is the same `attachTouchIntent` on each wrapper, so its press reaches the slider as the delegated one's does.

**Round 4: the held press's default** (the critic's round-3 blocking item).
- **Cause.** reka's `pointerdown` handler calls `preventDefault()` on every press it takes (`SliderImpl.js:49`), and the head's touch press reaches it, so the head's touch press has its default prevented. Round 1's cure stops the browser's press at the root before reka sees it, and later hands reka a copy made by script. reka's `preventDefault()` then lands on the copy, and the browser's own press keeps its default: the compatibility mouse events a touch sends after it (`mousedown`, `mouseup`, and in WebKit a `click` that the head does not get), and in WebKit the `:hover` they bring, which held the fill at full strength after a tap.
- **Cure** (`Slider.vue`, `onPress`). `event.preventDefault()` beside the `stopImmediatePropagation()`, on every held touch or pen press, a second finger's included, as reka prevents every press it sees. The comment above them says why. Nothing in the cure needs the default: `touch-action` decides the page's pan, and reka gives the focus.
- **The unit case** (`touch-intent.test.ts`, "prevents the default of the press it holds, as reka does of a press it takes"): a trusted touch press on the root, a second finger beside it, and a pen press each come back `defaultPrevented`, and nothing is emitted. It fails on round 3's cure on both lines and passes on round 4's.

**Readings** (Chromium, `record/r4/c-4.txt` and `c-4-c12.txt`; the critic's page at 390 by touch). `tapfocus` logs every pointer, mouse and focus event of a tap on the track and one on the thumb:

| build | events after a tap, both taps | focus | ring after the tap |
| --- | --- | --- | --- |
| heads (`h20`, `b12`) | `pointerdown`, `pointerup`, `click`; no `mousedown` or `mouseup` | the thumb | 11.2.0 none; 11.1.2 ringed (row 210's press half is ports' 146, on 11.2.0 only) |
| round 3's cures (`c20`, `c12`) | the same with `mousedown` and `mouseup` on the thumb: **RED** | the thumb | as the heads |
| round 4's cures (`f20`, `f12`) | `click` alone, as the heads: **GREEN** | the thumb | as the heads |

On every cure the event list also shows the copy reka is handed (`pointerdown`, not trusted), after the browser's `pointerup` for a tap.

`taphover` (a phone at 390, and a 1280 touch screen; Chromium reports `(hover: hover)` false in both): after a tap the slider matches `:hover` from 60 ms to 2.16 s on every build. On the heads and round 3's cures its fill sits at 100 % strength the whole time; on round 4's cures it stays at the rest strength, 88 %. That half is row 219's hover guard (below); the prevented default does not change Chromium's `:hover`.

The rest re-read on round 4's cures, both lines, reads as round 3's cures in every cell: `swipe` (the page scrolls 186 px on 11.2.0 and 195 on 11.1.2, the value stays 50, nothing emitted; the heads stay put and go to 66), `tap` (23 then 77, one commit each), `vjs` (taps 23, 77, 39 and the range [20, 50] then [20, 93], light and dark, committed once each, as on the heads), `twofinger`, `twoslide`, `catchup` (3.2 px largest step), `holdtwo` and `thirdtap`.

**Round 4 in WebKit** (`record/r4/w-4.json`, `w-4.txt`; Playwright WebKit 26.5, a phone at 390 by touch, where WebKit reports `(hover: hover)` false; queued at 02:08, took the lock at 02:34, done at 02:35, exit 0):

| build | `tapfocus`: events after a tap on the track and on the thumb | `taphover`: the slider after a tap, at 60, 660 and 2160 ms | `tap` | `vjs`, light and dark |
| --- | --- | --- | --- | --- |
| heads (`h20`, `b12`) | `pointerdown`, `pointerup`; no mouse events, no `click` | not `:hover`, fill 88 % | 23, then 77; no commit | taps 23, 77, 39; range [20, 50] then [20, 93]; each committed once |
| round 3's cures (`c20`, `c12`) | the same with `mousedown`, `mouseup` and `click` on the thumb: **RED** | `:hover`, fill 100 % throughout: **RED** | 23, 77; one commit each | as the heads |
| round 4's cures (`f20`, `f12`) | no mouse events, no `click`, as the heads: **GREEN** | not `:hover`, fill 88 %: **GREEN** | 23, 77; one commit each | as the heads |

Focus goes to the thumb on every build; the ring after the tap is off on the 11.2.0 builds and on on the 11.1.2 builds, as in Chromium. In WebKit the prevented default alone keeps the slider off `:hover` after a tap, since no compatibility mouse events come; 219's hover guard is the half that cures Chromium. Playwright's WebKit has taps only, so `swipe` and the two-finger cells are Chromium's readings.

**Round 4: when the loupe opens on touch** (the critic's owed item 1). With `loupe` set, a touch press is held until it shows its axis, so the hold, the veil and the lens open when the slide starts, 10 px along, not at the press. A finger that rests on the slider shows none of them until it slides. A tap with `loupe` set was not read. A mouse press opens them at the press, as on the heads. The `holdtwo` cell with finger A resting reads it: on both heads the hold, the veil and the lens are there at A's press; on round 3's and round 4's cures, on both lines, none of them is. With A sliding, all three open on every build. This follows from the gate, and the swipe is why: a press that may be the page's scroll cannot open a full-page blur. No site sets `loupe` on a Slider at its origin/master (value.js, keyframes.js, fourier-analysis, daraksha, gaggle, sci-report and Home Assistant searched).

**Round 5: a finger on a slider in a dock** (the critic's round-4 blocking item 1).
- **Cause.** `useDockHold` takes one token, `keepOpen("grasp")`, which does two things in the dock. It is the dock's posture: `keepOpenCount` rises, and `scheduleCollapse` returns while it is above 0, so the idle window waits. It is also the hand's grasp: `graspCount` rises, which sets `data-held` and, with `loupe`, the veil and the lens. Round 1 armed the hold only once no press was held, so a resting touch or pen press took neither. The dock's own idle window does not wait on a touch, since `pointerRests()` reads a hovering pointer only. So an open dock folded under a resting finger at its idle window, and at the lift the press, read as a tap, opened it again. DESIGN.md's contract (`DESIGN.md:1286`) has a press on the slider keep the dock open.
- **Cure** (`Slider.vue`). Only the grasp needs to wait for the slide, since a swipe must not open a full-page blur. The slider takes its dock's context (`useOptionalDockContext`) and a posture token on it: `useHoldToken(() => dock)`, the overlay's idempotent token, whose default kind is the plain `keepOpen()`. `onPress` acquires it once a touch or pen press is held. It is given back:
  - when the press goes to the page: a second finger (`leaveToPage`), or a press that moves across or wanders (`onIntentEnd`'s page path);
  - when the slide starts or a tap ends the press (`takeHeldPress`), after the copy reka is handed has been dispatched. That copy reaches `useDockHold`'s native `pointerdown` on the root, and the hold is armed by then (no press is held), so the grasp is taken before the posture is given back, and the dock is held throughout.
  Outside a dock the token has no target and does nothing. If the slider unmounts with a press held, the token's scope gives it back. A mouse press and a press made by script take the grasp at once, as before. After a tap, the grasp the copy took ends at the tap's release on the window, and the dock's grace window runs as after a mouse click. After a swipe the dock is back on its idle window from the moment the press goes to the page.
- **The unit cases.**
  - `dock-rest.test.ts` (new; the real GlassDock, mounted open, with a Slider in its slot, on fake timers). A touch press resting 7 s, a pen press resting 7 s, a mouse press resting 7 s, and a touch that slides and then rests each leave the dock open. With no press the dock folds within 7 s. A swipe that goes to the page gives the dock back to its idle window, and it folds. The touch and pen rests fail on round 4's cures on both lines, and pass on the heads and on round 5's cures. A first draft also asserted no `data-held` under the resting finger; that line read the gate, not the dock, and failed on the heads, so it was taken out before the readings.
  - `touch-intent.test.ts`, "a held press keeps the slider's dock open, and shows the hand at the slide" (two cases, on a spy dock context that logs each token). A slide logs `+posture` at the press, then `+grasp` and `-posture` as the slide starts, and `-grasp` at the release. A swipe across, a second finger and a tap each give the posture back. Both fail on round 4's cures.
- **Readings** (Chromium, `dock`, `record/r5/c-5d.txt`; the round-4 critic's dock page at 390 by touch, a dock mounted open and a finger on its slider's centre):

| build | resting 7 s: the dock at 3, 6.5 and 7.5 s | `data-held` while resting | sliding 24 px, then resting | no press |
| --- | --- | --- | --- | --- |
| heads (`h20nd`, `b12d`) | open, open, open | set | open throughout, `data-held` set | folded by 6.5 s |
| round 4's cures (`f20d`, `f12d`) | open, **folded, folded** | not set | open throughout, set | folded by 6.5 s |
| round 5's cures (`g20d`, `g12d`; the last build `k20d`, `k12d`) | open, open, open | not set | open throughout, set | folded by 6.5 s |

At the lift the dock is open on every build, and the value stays 50.
- **What it does not cover.** A finger held still on any other control of a dock lets the dock fold at its idle window, on the heads and the cures alike. That is the dock lane's (the round-4 critic's note for the orchestrator).

**Round 5: the end of a press left to the page** (the critic's round-4 blocking item 2; its option (a)).
- **Cause.** Round 3 stopped every event of a pointer left to the page at the root's capture phase, its `pointerup` and `pointercancel` included, so that neither reka, nor the root's `onLetGo`, nor `useDockHold`'s window release would act on a second finger's lift. `onIntentEnd`, on the window's capture phase, puts a press that moves across or wanders into that set before its own end reaches the root. So the browser's cancel after a pan, and the release of a press that wanders, stopped at the root as well. A site that took the press in the capture phase and waits for its end on the window never heard it. daraksha binds `@pointerdown.capture="grab"` on its two dock scrubs (`NameDock.vue:130`, `PortraitsDock.vue:93`) and waits there to give back the write-in's clock and its site dock's hold.
- **Cure** (`Slider.vue`, `useDockHold.ts`, `useDragVelocity.ts`). The release or cancel of a held press, or of a pointer left to the page, goes on to the page.
  - If the target still holds the pointer's capture (a touch's implicit capture), the root releases it first. reka's `onPointerup` acts only where its target holds the capture, and reka has no `pointercancel` handler, so neither ends a slide.
  - A pointer that holds no capture leaves the set at its release. One that holds it leaves the set at the capture's loss, which stays stopped, since the root's `@lostpointercapture` is `onLetGo`.
  - The moves of those pointers stay stopped, as before.
  - Three listeners now meet a second finger's release, so each ends only at its own pointer's release, and a press or a release with no pointer id ends as before:
    - the grab: `onGrab` keeps the pointer that took it, and `onLetGo` returns for any other pointer;
    - `useDockHold`'s window release, which keeps the pointer whose press took the hold (a hold taken from a `touchstart` has no pointer id, and ends at any release);
    - `useDragVelocity`'s window release, which closes the drag's velocity window (the fill's smear under `motion="full"`, the default). The critic did not name this one. Unscoped, a second finger's lift during a slide would zero the smear for the rest of that slide, as it does on the heads.
  - For a single pointer, which is every mouse and every press on the heads' terms, none of the three changes.
- **Why each scope.** Without one, a second finger's lift ends the first finger's slide. `tools/r5/noscope.sh` built the first `rows5` with one scope taken out at a time. Without `onLetGo`'s (`rows5-noletgo`), "keeps a slide under way when a second finger lands on it" fails: `release` is emitted at the second finger's lift. Without `useDockHold`'s (`rows5-nohold`), the same case fails: `data-held` goes off at the second finger's lift while the first finger still slides (`record/r5/units-1120-noletgo.txt`, `units-1120-nohold.txt`). The velocity window's scope has its own file, `tests/composables/dom/useDragVelocity.test.ts`: another pointer's release and cancel leave the window open, and its own close it; a cancel of its own pointer and a release with no id close it. Its first case fails on both heads and on round 4's cures.
- **The unit cases** (`touch-intent.test.ts`, "the end of a press left to the page reaches the page", with a site's `pointerup` and `pointercancel` listeners on the window):
  - a swipe across, ended by the browser's cancel: the site hears `pointercancel`; nothing is emitted;
  - a press that wanders, whose target holds the pointer at its release: the site hears `pointerup`, the capture is let go, and nothing is emitted;
  - a second finger and the press it lands beside, each lifting: the site hears both releases, and nothing is emitted;
  - a tap and a slide: the site hears each release, with one `grab` and one `release` each, as before.
  - "keeps a slide under way when a second finger lands on it" now also reads `data-held` set through the second finger's release and capture loss, and off only at the first finger's lift.
  The first three fail on round 4's cures on both lines. The round-4 critic's `crit4-release.test.ts` reads the same: its swipe and wander cases fail on round 4's cures and pass on round 5's.
- **Readings** (Chromium, `grab`, `record/r5/c-5d.txt` and `c-5kd.txt`; a slider with daraksha's capture listener and window release, at 390 by touch):

| build | vertical swipe: the page, the value, what the site hears | a press that wanders 12 px along and 5 across | a tap; a slide |
| --- | --- | --- | --- |
| heads (`h20nd`, `b12d`) | not scrolled, 61 (committed), `pointerup` | 64 (committed), `pointerup` | `pointerup` each; the site's listener runs once a press |
| round 4's cures (`f20d`, `f12d`) | scrolled 184 and 190 px, 50, **nothing** | 50, **nothing** | `pointerup` each; the listener runs twice a press |
| round 5's cures (`g20d`, `g12d`; `k20d`, `k12d`) | scrolled 185 to 197 px, 50, `pointercancel` | 50, `pointerup` | `pointerup` each; the listener runs twice a press |

On the cures nothing is emitted for the swipe or the wanderer. The site's capture listener runs for the browser's press and again for the copy the slider hands reka (SITES says so).
- **The rest re-read** on round 5's cures, both lines, the first build and the last (`c-5r3.txt`, `c-5kr3.txt`, `c-5r4.txt`, `c-5kr4.txt`). Each reads as round 4's cures in every cell: `twofinger`, `twoslide`, `thirdtap`, `holdtwo` (with A resting, no hold, veil or lens; with A sliding, all three), `catchup` (the thumb's largest step 3.2 px), `glide` (the flick's largest step 16 px; a lift mid-glide commits 51 or 52, by frame timing, as round 3 read), `swipe` (the page scrolls 178 to 204 px with nothing emitted), `tap`, `vjs`, `pdef` (`click` alone after a tap, the trusted press prevented, the copy after the browser's `pointerup`), `longpress` (`click` alone, one commit at 29) and `taphover` (88 % after a tap, light and dark). The 11.1.2 builds' spectrum ring at 60 ms after a tap reads in light on one run and in dark on the next, on the head and the cures alike: the ring's own fade.
- **WebKit** (`record/r5/w-5.txt`, `w-5-vjs.txt`; taps only). On the first build, `pdef`, `tap`, `taphover` and `vjs` read on `g20` and `g12` as the round-4 critic read round 4's cures (`record/critic-r4/w-4c.txt`) in every line but one: the 11.1.2 spectrum ring at 60 ms in dark, which the critic read on the head and the cure, and this run reads on neither. A tap sends no mouse events and no `click`, the trusted press is prevented, the slider is not `:hover` and its fill stays at 88 %, each tap commits once (the heads commit none), and `vjs` reads 23, 77 and 39 and the range [20, 50] then [20, 93], light and dark, as on the heads.
- **WebKit on the last build** (`record/r5/w-5k.txt`, `w-5k-vjs.txt`; queued at 05:10:55, took the lock at 05:15:20, done at 05:15:55, exit 0). `k20` and `k12` read as `g20` and `g12` in every line, and the 11.1.2 spectrum ring at 60 ms in dark is back, as the critic read it. So both WebKit runs together read every line the critic read on round 4's cures.

**Round 6: a tap inside an element that holds the pointer** (the critic's round-5 blocking item).
- **Cause.** keyframes.js wraps each of its two scrubs (`TransportScrub.vue:9`, `PlaybackRibbon.vue:35`, at its origin/master `64535530`) in an element whose `@pointerdown.capture` takes the pointer on itself (`useDragScrub`'s `setPointerCapture` on `e.currentTarget`). The browser targets the pointer's later events at the element that holds it, so a tap's release goes to the wrapper, outside the slider's root.
  - On the heads reka takes the pointer onto the slider at the browser's press, after the wrapper asked for it. The release comes back through the root, and `onLetGo` ends the grab.
  - On round 5's cures the browser's press is held, and a tap's copy reaches reka at the release. Chromium takes no capture once the buttons are up, so reka's `setPointerCapture` does nothing. The copy's `onGrab` set `grabbed`, and the tap branch set and committed the value. The release then went on to the wrapper and the window, never to the root, so nothing ended the grab.
  - With `grabbed` left on, the model watch and `followModel` skip, so the thumb stayed where the tap put it while the playhead ran. Every later touch found `grabbed` set and went to the page, and round 5's `grabbedBy` scope kept a mouse release from clearing it.
- **Cure** (`Slider.vue`, `onIntentEnd`'s tap branch: the critic's candidate, `record/critic-r5/fixk.diff`, taken as it stands). Where no target holds the pointer once reka has the copy, reka ends no slide on that release, and the release may never pass the root. So the tap commits if its value moved, then lets go (`onLetGo(event)`), at the release itself. `valueCommit` comes before `release`, as on the heads. Where a target does hold the pointer, reka ends the slide and commits on the release, and the root's `onLetGo` follows, as before.
  - In Chromium no target holds the pointer at a tap's release (round 1's reading). In Playwright's WebKit round 5's cures commit a tap once, so reka's release did not commit there either. So in both engines read here a tap now ends in this branch. The root's own `onLetGo` then finds no grab and returns. The scope from round 5 holds: `onLetGo` gets the tap's own pointer.
  - The critic's other route, ending the grab at its own pointer's release on the window as `useDockHold` does, was not built: it adds a second end for every grab, where the fault is the tap's alone.
- **What it does not cover.** An engine that gave the copy its capture at the release while the release still went to the wrapper would end the grab at the capture's loss (the root's `lostpointercapture`), but the tap would not commit. Chromium takes no capture once the buttons are up, and Playwright's WebKit reads the critic's `wkf` GREEN on round 5's cures, so neither does that. iOS Safari is unread.
- **The unit case** (`touch-intent.test.ts`, "ends a tap whose release goes to an element above the slider that holds the pointer"). A wrapper takes the pointer in the press's capture phase, a pointer that is up takes no capture, and the release is sent to the wrapper. The tap sets 75, commits once, and grabs and releases once. The thumb then follows the model to 60, and a second tap sets 25 with its own grab and release.
  - It fails on round 5's cures on both lines (`release: 0`, `record/r6/units-1120-rows5n-r6tests.txt`, `units-1112-rows5-r6tests.txt`), and passes on round 6's.
  - On both heads it fails at its premise: reka takes the pointer at the press, so the wrapper no longer holds it. happy-dom does not move a capture the browser's way, so the browser cell below is the witness that reads the heads.
- **Readings** (Chromium, the round-5 critic's `kf` cell, unchanged, `record/r6/c-6kf.txt`; a phone at 390, its page a scrub at 0.2 whose wrapper takes the pointer, with its model on a 100 ms clock, alone and inside an open dock; a tap at 60 %, a tap at 30 %, then a slide from 30 %):

| build | after the first tap | the second tap and the slide | the thumb against the model |
| --- | --- | --- | --- |
| heads (`h6k` on `f9115f69a`, `b12k`) | 1 `grab`, 1 `release`, one commit at 0.61 | 2 and 3 `grab`s and `release`s; the tap commits 0.29 (0.28 in the dock), the slide 0.46 (0.56 or 0.69 in the dock, run to run) | follows throughout |
| round 5's cures (`c6k` on `f9115f69a`, `c12k`) | 1 `grab`, **no `release`**, one commit at 0.61 | **nothing**: still 1 `grab`, 0 `release`s, 1 update | **left at 0.61** while the model runs to 0.92 |
| round 6's cures (`x20k`, `x12k`) | 1 `grab`, 1 `release`, one commit at 0.61 | 2 and 3 `grab`s and `release`s; the tap commits 0.29 (0.28 in the dock), the slide 0.47 (0.56 or 0.69 in the dock, run to run) | follows throughout |

The site's own gesture ends at the window's `pointerup` after each gesture on every build, `data-held` is off after each, the dock stays open, and no build logs an error. Round 6's slide sends 14 updates against the heads' 17, since it starts 10 px along. The two lines read alike. The slide's value in the dock comes out 0.56 or 0.69 from run to run on every build, the heads' included: the model's clock decides whether the press at 0.3 lands on the track or on the thumb. With the clock stopped (the round-6 critic's `kfthumb`), the heads and the cures read the same values.

**Round 6: two fingers resting on a dock slider** (the critic's round-5 should-fix item).
- **Cause.** Round 4's ruling, kept in round 5: a second finger leaves both fingers to the page, and `leaveToPage` gave the posture token back with the press. On the heads the first finger's press takes the hand's hold at once, which keeps the dock open until its release. So two fingers resting on a dock slider, as a palm on a wall tablet's rail does, let the dock fold at its idle window: at 7.5 s in the critic's `dock2`, where both heads stay open.
- **Cure** (`Slider.vue`; 8 lines, so round 4's ruling gives way here).
  - The second finger still leaves both to the page: neither sets a value, nothing is emitted, and `data-held` stays off.
  - The posture token stays. The two fingers are kept in `resting`, and the window's release listeners (`onIntentEnd`, on the capture phase) stay on to hear each finger's `pointerup` or `pointercancel`. When the last of the two ends, the listeners go and the token is given back, so the dock's idle window starts from the lift, as after a mouse press.
  - The window's capture phase hears every release before any element can stop it, whichever element holds the pointer, so a release a wrapper takes reaches it too, and the token cannot outlive the two fingers.
  - A finger that lands while the two rest is read on its own, as round 3 has it. It clears `resting` at its press and the token is then its own, given back when it slides, taps or goes to the page.
- **What it does not cover.** The third finger above: once it ends, the dock is back on its idle window even if the other two still rest. A window that loses focus with two fingers down and sends no release keeps the token until the next press, which takes it over, or until the slider unmounts.
- **The unit cases.**
  - `dock-rest.test.ts`, "two fingers resting 7 s on a slider in an open dock keep it open until both lift": the real GlassDock is open at 7 s under the two, and folded 7 s after both lift. It fails on round 5's cures on both lines, and passes on both heads and on round 6's cures.
  - `touch-intent.test.ts`'s spy-dock case now reads `+posture` held through the second finger's lift, and `-posture` at the first finger's. It fails on round 5's cures.
- **Readings** (Chromium, the round-5 critic's `dock2`, `dockswipe` and `errs` cells, unchanged; `record/r6/c-6d.txt`; its dock page at 390, a dock mounted open with a slider in its slot). In `dock2` finger A rests at 60 % and finger B lands at 30 % 60 ms later; both rest 7.5 s, then lift.

| build | the dock at 3, 6.5 and 7.5 s | `data-held` | 300 ms after the lift | the slider |
| --- | --- | --- | --- | --- |
| heads (`h6d` on `f9115f69a`, `b12d`) | open, open, open | set | open | 1 `grab`, 1 `release`, 28 committed twice |
| round 5's cures (`c6d` on `f9115f69a`, `c12d`) | open, open, **folded** | off | **folded** | nothing emitted; 50 |
| round 6's cures (`x20d`, `x12d`) | open, open, open | off | open | nothing emitted; 50 |

- `dockswipe` (a vertical swipe from the slider, then 7 s at rest): the dock has folded by 7 s on every build. The cures scroll the page 186 to 191 px; the heads do not scroll.
- `errs` (the grab page, with a site's capture listener and window release): round 6's cures read as round 5's in every gesture. The swipe scrolls 180 to 181 px and the site hears `pointercancel`; the wanderer's `pointerup` reaches it with nothing emitted; a tap and a slide each give one `grab` and one `release`; two fingers lifting emit nothing; a second finger during a slide leaves one `grab`, one `release` and one commit at 42. No build logs an error.

**Round 6: the rest re-read** on round 6's cures, both lines (Chromium: `record/r6/c-6r4d.txt`, `c-6r3.txt`, `c-6r4.txt`; WebKit: `w-6r4.txt`, `w-6vjs.txt`). Each file reads line for line as round 5's last build (`record/r5/c-5kd.txt`, `c-5kr3.txt`, `c-5kr4.txt`, `w-5k.txt`, `w-5k-vjs.txt`), apart from two things that vary from run to run: the swipes' scroll (167 to 192 px here, 178 to 204 there), and where `click` falls in one `pdef` line's event list, before or after the prevented press. So, on both lines:
- `dock` (one finger resting 7 s in the dock): open at 3, 6.5 and 7.5 s; a slide then a rest, held throughout; no press, folded by 6.5 s. `grab`: a swipe scrolls and the site hears `pointercancel`; a wanderer's `pointerup` reaches it; a tap sets 61 and a slide 48, each with one `grab` and one `release`.
- `twofinger`, `twoslide`, `thirdtap` (the lone tap after it sets 61), `holdtwo`, `catchup` (the thumb's largest step 3.2 px), `glide` (the flick's 16 px; a lift mid-glide commits 52), `swipe`, `tap` (23, then 77) and `vjs`.
- `pdef` (`click` alone after a tap, the trusted press prevented; the ring after the tap off on 11.2.0 and on on 11.1.2), `longpress` (one commit at 29) and `taphover` (88 % after a tap, light and dark).

**Round 6 in WebKit** (Playwright WebKit 26.5, taps only; `record/r6/w-6kf.txt`, `w-6tap.txt`, `w-6r4.txt`, `w-6vjs.txt`):
- The round-5 critic's `wkf` reads GREEN on every build: both heads, round 5's cures and round 6's, alone and in the dock. Each tap sends one `grab` and one `release`, and the thumb follows the model after it. The cures commit each tap once (0.61, then 0.29 or 0.28); the heads commit none, as round 1 read WebKit. As the critic found, the stuck grab is Chromium's.
- Its `wtap` on round 6's cures reads as it read round 5's: on the grab page two taps commit 23 and 77, with two `grab`s, two `release`s and the site's two `pointerup`s, its capture listener running twice a tap; on the dock page two taps commit 22 and 78, and the dock stays open with `data-held` off before and after.
- `pdef`, `tap`, `taphover` and `vjs` on round 6's cures read as on round 5's last build, line for line, the 11.1.2 spectrum ring at 60 ms in dark included.

### 152: the coarse floor on the short axis only, and a selected Chip keeps its size

Unchanged in round 2.

**Cause:**
- The root carried `data-control-target`. Under a coarse pointer, the shared floor (`utilities/responsive.css`) sets both `min-block-size` and `min-inline-size`.
- The slider's own coarse block also floored both axes, at 24 px. That minimum replaced a site's `min-w-*`.
- A slider with `min-w-40` in a row was 92 px wide at 390 (min-inline 24 px) instead of 160 px.
- A selected interactive Chip scaled up by 1 + 0.12 × flood × 0.618 (1.074). A full-width chip in a padless 300 px scroller was 322 px wide, scrolled 311/300 and panned 11 px.

**Cure:**
- `data-control-target` is dropped from the root.
- The coarse floor sets `min-block-size` on a horizontal slider and `min-inline-size` on a vertical one.
- The Chip's selected `scale` and its reduced-motion arm are removed. The selection reads by fill, border and flood. The chip's colour transitions are on its base rule and stay.

**Readings, both engines, both heads** (round 1):

| | head | cure |
| --- | --- | --- |
| axis at 390, horizontal | min-inline 24 px, width 92 | min-inline 160 px (the site's), width 160, min-block 24 px (44 px with M-15) |
| axis at 390, vertical | min-block 24 px | min-block auto, min-inline 24 px (44 px on 11.2.0, with M-15) |
| selected Chip, 300 px scroller | 311/300, pans 11, scale 1.074 | 300/300, pans 0, no scale |

Round 2's width and axis cells (Chromium and WebKit) read the 11.2.0 cure's roots at 44 px and the 11.1.2 cure's at 24 and 28 px (md and lg), with no added width at 360, 390 and 430.

**Tests:**
- `slider.contract.test.ts`: the root has no `data-control-target`.
- `coarse-target.test.ts`: the short-axis arm.
- On the lines with 52a, `no-overshoot-past-panel.test.ts` counts one less loud line (the chip's pop).

### 148: the thumb in place on its first frame

**Cause.** reka places a thumb at `calc(p% + thumbInBoundsOffset)` with `translateX(-50%)`. The offset comes from `useSize`, which measures after the first paint. In Chromium, at 0 and 100 % the thumb painted half a thumb out on its first frame and then moved (`thumbShifts` 1 at v = 0 and v = 100, at 1440 and 390, shown or hidden at mount). WebKit reads clean on both heads: its shift lands before the first paint.

**Cure:**
- Each thumb gets `--slider-p` (its fraction, from the same `fractionOf` the fill uses) and `--reka-slider-thumb-transform: none`.
- The sheet places it from the root's own box at `p × (100 % − H)` on the side the direction, inversion and orientation name.
- No measurement is involved, so the first frame is the resting one.

**`bl/slider/proto`, read first** (owed in round 1). The branch's tip (`fe30f9882`) places the thumb from one rectangle too: the root is a size container (`container-type: inline-size`, and `size` when vertical), `--slider-travel` is `100cqi − H`, and the thumb rides `translate: p × travel` from a start pinned by `left: 0 !important`. Its rule was not taken, for two reasons:
- Size containment changes how a slider sizes when its box comes from its content. A horizontal root's inline size no longer counts its content, and a vertical root with `container-type: size` sizes as empty in both axes, so a vertical slider with no set height has none. That is a layout change for sites, not a cure.
- On the branch the thumb, the fill and the lane move together on `translate`, with the step travel's transition (its 11.2.0 transform mechanism). The thumb's rule alone, without the container, has no length to move by.

The lane's rule reads the same one rectangle through the thumb's own percentage offset, which resolves against the root (the thumb's containing block), and changes nothing about sizing.

**Readings** (round 1):
- Chromium: 0 shifts on both cures in all 12 cells; on both heads, 8 of 12 show 1 shift.
- WebKit: 0 on all builds, and again on round 2's builds (`record/r2/w-core.json`).
- Row 151's geometry cell also reads the thumb inside the track at 0 and 100.
- The critic's `place` cell: every thumb at rest sits where the head puts it (scrubber and spectrum; horizontal, inverted, RTL, inverted RTL, vertical and vertical inverted; values 0, 30 and 100; 1440 and 390; both engines), the largest along-axis difference 0.00 px.

**Not run.** No unit test: happy-dom lays nothing out. The witness is the browser cell.

### 208: the thumb's centre on the press point

**Reads clean on both heads. No patch.**
- A track tap at 390 puts the thumb's centre 0.27 px from the press point in both engines (and on round 2's builds in Chromium).
- A mouse press at 0.1, 0.35, 0.7 and 0.92 of the track (sm, md and lg) holds and rests within half a value step:
  - at most 2.65 px at 1440, where a step is about 13 px;
  - 1.38 px at 390.
- The "7 to 8 px off" was cured on both lines before this lane: "THE GRAB IS TAKEN AT THE PRESS" in `Slider.vue`.

### 210: the ports lane's

No patch here (the orchestrator's 07:34 ruling).

Ports' 146 carries the press half, and it is on 88bb811f3:
- **11.2.0 cure (with 146):** a tap leaves no ring, `focusVisible` false in both engines (round 2's tap cell in Chromium as well).
- **11.1.2 (ports' 11.1.x order has no 146):** a tap leaves the ring, true in both engines (round 2's 11.1.2 cure in Chromium as well).

**The forced-colours half (CSP15) has no owner.** Ports routes it to "row 210's lane", and the orchestrator routes row 210 to ports. It is flagged in LANDING for the orchestrator.

### 150: the held fill keeps its shape

Unchanged in round 2. Round 3 changes one comment line in its three cuts: the stylesheet's header no longer names "the weight-train", which this row removes (the critic's owed item 4). Its rules and tests are round 2's.

**Landed on release/11.2.0** as `1520836d4` (its `.1120` cut). Its `.1112` and over-ports cuts are round 3's files, unchanged. The stale line the critic found after it ("STATE LEGS ON `.slider-range` RIDE TINT, INSET SHADOW OR TRANSFORM", `slider/styles.css:358` on the 11.2.0 cure; no leg rides a transform after this row) is fixed in **219's cut** on both lines, since 219 rewrites the same comment block and this row's 11.2.0 file is landed.

**Cause.** The held fill was scaled. The scale was `(1.02 + 0.16 s, 0.94 − 0.06 s)` about its start, where s is the drag smear. The release overshot on the punch curve, and a vertical arm did the same on the other axis. So the fill's far end ran past the thumb and out from under the finger:
- held: up to 42.9 px in Chromium and 31.8 to 38.4 px in WebKit;
- in the release overshoot: 8.3 px.

Under reduced motion it still squashed 0.97 on the cross axis (0.6 px).

**Cure.**
- The fill takes no transform. Removed:
  - the held scale;
  - the release's `transform` leg;
  - the reduced-motion squash;
  - the vertical arm;
  - `--slider-range-origin`.
- On 11.2.0 the held rule keeps rc.3's tint leg (`--liquid-fill-paint`). On 11.1.2 it has no held rule, and the reduced-motion list drops its two dead selectors.
- The velocity bridge's comment now names its reader in the slider, the loupe's `--flex-vel`. `useDragVelocity` still writes `--atom-drag-v`, which nothing in `src` reads now. The composable is public, so it stays, and its header comment still describes the old deform.
- This is the same deletion as `bl/slider/proto` (`87b3d259c`) and `design/slider/`'s prototype.
- `--slider-range-origin` was never documented as a knob. value.js's smoke fence asserts the published stylesheet still declares it (`e2e/smoke/a11y-select-title.spec.ts:536-542`), so that test goes red when value.js updates. SITES asks value.js to drop the assertion.

**Readings** (round 1):
- The far end is within 0.02 px of the thumb's far edge on every held frame. In Chromium that is 80 to 82 frames per run, in WebKit 46 to 50.
- That holds at release, with motion and reduced, on both cures. The height is off by 0.

**Design note, for the orchestrator** (restated in round 3 from the critic's `engage` reading, `record/critic-r2/c-2.json`). `DESIGN.md:109` says "Sliders squish", which no longer holds after this row. Round 2 wrote that the press then shows in the tint, the hold and the loupe. For a default scrubber held by touch that is not so, on either line:
- on 11.2.0 the tint moves only when the value leaves its bound;
- the loupe opens only with `loupe` set;
- the hold sets `data-held`, which paints only the cursor.

At rest, under a still finger and held mid-slide, both cures read the same fill (ink alpha 0.88, no transform, the 14 px blur) and the same thumb; only `data-held` changes, once the slide starts. On both heads the press sheds the ink to 0.528 and squashes the fill 1.02 × 0.94 at once, which is the fault this row and 219 remove. So after both, a held scrubber on touch shows the hand only by its value moving. The owner's breath-of-life and liquid-weight laws read on that. The slider's weight under the hand is `design/slider/`'s expanded view (grows on use, 11.4.0). Until then it is the orchestrator's choice: land both as the brief orders, or keep a press sign that does not move the fill's end (an ink step on its own clock, say) in one of them. LANDING says the same.

### 151: the geometry cure

**Reads clean on both heads. No patch.**
- The geometry cell reads one height for the track, fill and thumb at 12, 20 and 28 px.
- The thumb is centred on the track's line, and every radius is H/2.
- The fill's cap centre is 0.25 px behind the thumb's centre (the tuck).
- The thumb is inside the track at v = 0, 50 and 100 for sm, md and lg, at 1440 in Chromium.
- W-B.18's geometry landed in 11.0.2.

### 219: no grasp carriers on the fill, and a disabled press takes no hold

Round 6 re-cuts it over round 6's 149, on both lines and on `f9115f69a`; only its head, context and index lines change, and its added and removed lines are round 5's. Round 6's posture token through a two-finger rest needs no `disabled` gate either: a disabled slider's press is passed through before any press is held, so no finger of it ever rests.

Round 5 re-cuts it over round 5's 149, on both lines; only its context and index lines change. Its hold line is round 3's: the hold is enabled when the slider is not disabled, no press is held, and the latest press did not go to the page. The posture token round 5 adds to 149 is not gated on `disabled`, and needs no gate: a disabled slider's press is passed through in `onPress` before any press is held, so it takes no token. On 11.1.x 219 applies over 149 and 150 (its `styles.css` hunk sits on 150's lines), not over 149 alone (`record/r5/landing-check.txt`).

Round 4 adds two things to its cuts, on both lines: the hover guard and the state-leg comment ("Round 4: the hover guard", at the end of this row). Its other rules and tests are round 3's. Unchanged in round 2. Round 3 changes two things in its cuts, neither a rule:
- its hold line takes round 3's 149 under it: the hold is enabled when the slider is not disabled, no press is held, and the latest press did not go to the page;
- the hover rule's comment in `slider/styles.css` no longer gives the grasp register's ink shed and "the grasp optic" as its reason, since neither is on the slider after this row (the critic's owed item 4). It now says what holds: a mouse that holds the slider is over it, so its held fill keeps the hover strength, and a touch's held fill stays at the rest strength.

**Cause:**
- The fill was the grasp register's second host. On a hold it mounted two filter carriers, which frosted the fill and shed 40 % of its ink through `--glass-veil-rung`. A third grasp optic sat under the finger beside the veil and the loupe.
- `useDockHold` was not gated on `disabled`. A press on a disabled slider set `data-held`, mounted the carriers and (with 150 not yet landed) squashed the fill.
- In Chromium, on both heads, a disabled press read `carriers 2` and a transform `matrix(1.04, 0, 0, 0.95)`. No value moved.

**Cure:**
- The hold is enabled only when the slider is not disabled.
- The carriers, `grasping`, `graspable` and the fill's `data-held` are gone.
- The veil and lens open with the hold and close when their own fades end. Where motion is reduced, no fade runs and they close at once. Opening is scrubber-only, as before.
- `liquid-fill.css` drops `--glass-veil-rest`, `--glass-veil-rung` and the grasp inputs. Its mix is the strength alone, which is byte-equal at rest, where the rung was 1.
- The release rule drops the rung's 0.21 s leg.
- `grasp.css` comments name the dock as the one consumer.
- `glass-subtlety.test.ts` drops the slider's exception arm.
- `Slider.loupe.test.ts` adds the close.
- New file `disabled-press.test.ts` (mouse and touch). It fails on the head and passes on the cure.

**The veil under Reduce Motion** (the critic's reading, which round 2's record lacked; its owed item 3). With `loupe` set, at 1440 with a mouse, a drag and release:
- with motion, the veil and the lens are gone by 500 ms on both heads and both cures;
- under Reduce Motion both heads keep the veil and the lens mounted, and the root's `data-focus-veil` set, 1.5 s after the release, since the carrier's `transitionend` never comes on a zero clock. Both cures close them at once.

The critic read it in Chromium and WebKit on all four builds (`record/critic-r2/c-2.json`, `w-2.json`). Round 3 re-reads it in Chromium on six builds (`veil` in `record/r3/c-3.json`):

| build | with motion, 500 ms after the release | under Reduce Motion, 30, 500 and 1500 ms after |
| --- | --- | --- |
| 11.2.0 and 11.1.2 heads | veil, lens and `data-focus-veil` gone | all three still there at each reading: **RED** |
| round 2's cures | gone | gone by 30 ms: **GREEN** |
| round 3's cures | gone | gone by 30 ms: **GREEN** |

WebKit reads round 3's cures the same (`record/r3/w-3.json`), as the critic read the heads and round 2's cures there.

**Readings:** both engines, both cures (round 1): a disabled press reads `held` false, no transform, 0 carriers, 0 updates. Round 2's disabled cell reads the same on both cures at 390 and 1440, in Chromium and WebKit. In Chromium the 11.1.2 head reads `held` true, `matrix(1.04162, 0, 0, 0.947247, 0, 0)` and 2 carriers; in WebKit it reads 2 carriers.

**For the orchestrator.** After 150 and 219, a held scrubber on touch shows the hand only by its value moving, on both lines (row 150's design note).

**Round 4: the hover guard** (the critic's note for the orchestrator, routed here: "cure it in 219's cut if the root is one rule").
- **Cause.** The slider's hover rules were not under `(hover: hover)`. A tap leaves the page's last pointer over the slider, and `:hover` keeps matching until the next tap lands elsewhere, so the fill held its approach strength (100 % against the rest's 88 %) after every tap in Chromium, on the heads and the cures alike, and in WebKit on round 3's cures. The spectrum's thumb ring (`:hover .slider-thumb`, a 4 px tint ring) is the same rule shape on the other variant.
- **Cure** (`slider/styles.css`, in 219's cut on both lines). Both rules sit under `@media (hover: hover)`, as the house's other hover rules do (`btn.css`, `control-bit.css`, the menu row). Nothing else reads `:hover` in the slider's stylesheet. The approach comment now says why, and its state-leg line drops "OR TRANSFORM" (row 150 above).
- **The unit case** (`tests/components/ui/slider/hover.test.ts`, new): every `:hover` in the slider's stylesheet, comments aside, sits inside a `(hover: hover)` block, and the block holds both rules. It fails on both heads and on round 3's cures, and passes on round 4's.
- **Readings** (Chromium, `taphover`, row 149 above): after a tap the fill stays at 88 % on round 4's cures, both lines, at 60, 660 and 2160 ms; 100 % on the heads and round 3's cures. `:hover` itself still matches in Chromium after the tap; nothing paints from it now.
- **What it does not cover.** A screen that reports `(hover: hover)`, because its main pointer is a mouse or trackpad, keeps the hover strength after a finger's tap there. Chromium's touch contexts here report `hover: none`, so no cell reads such a device. Curing it would take the last pointer's type into the rule (a root attribute set from the press), a larger change than this row; LANDING names it for 11.2.1.

### 204: the loupe whole when opted in

**Reads clean on both heads and both cures, in both engines. No patch.**
- The lens is 120 × 52 at 256, 47, with opacity 1 and scale 1.
- The clone and the fill are laid out across it, light and dark.
- The shots are `record/*-loupe-*.png`.
- After 219 the lens closes on its own fade (the loupe unit test).

### 169: no full-page blur or per-frame paint during a drag, at 4x on the GPU lane

**Not run.** There is no GPU lane in this seat, and default headless Chromium is SwiftShader. The structure on both cures:
- The focus veil (the full-page blur) mounts only with `loupe` set, default false.
- After 219 the fill's carriers, a second `backdrop-filter` under the hand, are gone.
- The frame budget with `loupe` on is the GPU lane's reading.

### 172: the focus veil's transitions on tokens

**Reads clean on both heads. No patch.**
- `focus-veil.css` transitions `opacity` on `--duration-fast` out, and on `--duration-normal` in after `--duration-instant`.
- The literal `0.21s` on the slider's release rule (the rung's clock) goes with 219.

### 188: the empty track at 3:1 on a light warm ground

**Routed to design, with readings** (`record/track-ink.txt`).
- The head's empty track reads 1.01:1 on the light warm ground: (247, 242, 233) on (249, 241, 227).
- Foreground ink mixed into the track input reads:

| ink | ratio |
| --- | --- |
| 30 % | 1.92:1 |
| 45 % | 2.85:1 |
| 50 % | 3.27:1 |

- 3:1 needs about 47 %. That track is a mid brown-grey (138, 133, 125), darker than the light gold fill beside it, so the empty side would outweigh the value.
- The fix is a choice of the fill and the track together: O-339a's fill, F-12 in 11.4.0. It is design's call, not a token bump here, and it leaves both 11.1.x and 11.2.0.

### M-15 (atlas): the 44 px slider target

A new 11.2.0 default, built last over 149 and 152. Not for 11.1.x. Round 6 re-cuts it on `f9115f69a` over round 6's 149; only its head, context and index lines change. Round 5 re-cuts it on `b3939cbb8` over round 5's 149; only its context and index lines change. It applies there beside the caption floor (`11c92fbc3`) in `sizing.css`, over 149 with or without 219.

**Cure:**
- `--slider-touch-target` is 2.75rem (44 px; was 1.5rem).
- On a coarse pointer, the box is 44 px on its short axis only (152's floor).
- Each end of a range gets a target of its own: the thumb's `::after`, as tall as the box. It paints nothing. A press on it is the thumb's, so it grabs that end.
- **Round 2: each end's target reaches outward only.** The lower end's reaches toward the start, by `p·(floor − H)` past its thumb's outer edge; the upper end's toward the end, by `(1 − p)·(floor − H)`. At md that is up to 24 px. The run between the two thumbs stays the track's, where reka gives a press to the nearer end and sets that end at the press point. So neither end's target covers the other's thumb, at any gap. At either end of the travel the target ends at the box's own end, so no slider is wider than its page.
- **Round 1's shape and its fault** (the critic's item 2). Round 1 gave each end a target 44 px along, led by `p·(floor − H)`. The later thumb's target is on top, and it reached `H/2 + p·(floor − H)` back, 22 to 34 px at md, so where the ends sat closer than that it covered the lower end's visible thumb. A press on the lower thumb itself took the upper end.
- **What the outward shape gives up.** An end's own target is 44 px along only at the end of its travel; elsewhere it is its thumb plus its outward reach (24.8 px for a lower end at 20 %, at md). A press just inside an end, between the thumbs, is the track's: it takes that end when that end is the nearer one, and sets it at the press point rather than grabbing it where it sits. The critic's other shape, splitting the overlap at the midpoint between the thumbs, needs the run's length in CSS. Only a size container (148's note above) or a measurement gives that.
- `coarse-target.test.ts` holds the 44 px floor and the ends arm, now with "neither end's target covers the other's thumb: each reaches outward only". Its sortable arm keeps its own 24 px fine floor.
- Round 3: the patch carries source and tests only. Its CHANGELOG line was in rc.3's section, which was tagged and published (the critic's owed item 1); the line is in LANDING, for the section the next candidate opens.
- Round 3: M-15 lands after 149 and 152, though its patch applies over 152 alone (the critic's owed item 2). A 44 px box with `touch-action: none` would widen the strip that refuses a vertical scroll over each slider from 24 to 44 px; 149's `pan-y` is what lets that scroll through.

**Readings** (round 2, `ends` cell, 390, light and dark, both engines; drags in Chromium):

| range (gap between thumb centres) | witness | head | round 1's cure | round 2's cure |
| --- | --- | --- | --- | --- |
| [45, 50] (16 px) | hit at the lower thumb's centre | lower | **upper** | lower |
| | touch drag from the lower centre, 60 px left | [26, 50] | **[31, 45]** | [26, 50] |
| [40, 55] (48 px) | hit at the midpoint | track | **upper's target** | track |
| [35, 60] (80 px) | hit at the lower centre; midpoint | lower; track | lower; track | lower; track |
| [95, 100] (near the top) | hit at the lower centre | lower | **upper** | lower |
| | drag from the lower centre, 60 px left | [76, 100] | **[81, 95]** | [76, 100] |
| [0, 5] (near the start) | hit at the lower centre | lower | lower | lower |

- On round 2's cure, a point 12 px outward from either thumb's centre (2 px past its edge) hits that thumb at every gap where the box reaches that far, and the hit at each upper centre is the upper thumb.
- Every root on the 11.2.0 cures is 44 px tall at 390, against 24 on the heads. The page reads 390/390 in light and dark in both engines.
- The 11.1.2 cures carry no M-15, and their `ends` cells read as the heads.
- Round 1's readings that still hold: a Filters body of sliders at 360, 390 and 430 adds no width, with every root 44 px tall; at 1440 nothing changes (20 px, no target); single-value sliders get the 44 px box and no `::after`.

**Not run:**
- A real finger.
- Touch drags in WebKit (Playwright's WebKit has none). Its cells are hit tests.

## Shared hunks

**Round 6** (`record/r6/landing-check.txt`, read at 06:24 against the other lanes' patches as they stood then). On `f9115f69a` the checks read as round 5's on `b3939cbb8`. None of the five new commits shares a file with the cuts, so no hunk meets anything new.
- Sheet-rows' `cure.patch` and `rows/mb-08.patch` (12-04 04:24), and their `rows/mb-08.over-r203.patch` after surfaces' `r203.patch`, still meet 149 on the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second takes `git apply -3`, clean, in both orders. Their `rows/r203.over-mb-08.patch` applies plain after `mb-08.patch`, before or after the three. Round 6 did not change 149's hunk there.
- Surfaces' `r167`, `r203` and `lf2` (12-04 04:06), and their whole order (85, 67, 65, 71, 68, 203, 167, 218, 86), apply beside the three cuts in both orders. `lf2` and phone-register's `cure.patch` apply beside the five 11.1.x cuts in both orders.
- Dock-rail's `cure.patch` (12-04 06:17, sha256 `2722cc0b`; new to this check, since it edits the dock) applies beside the three cuts in both orders and touches none of their files. It does edit `GlassDock.vue`, which `dock-rest.test.ts` mounts, so `tools/r6/dockrail.sh` built it over `rows6` (`trees/r6-20` `rows6-dr`) and ran the slider folder, `tests/composables/dom` and `tests/components/dock` there: 67 of 67 pass, as on `rows6` alone (`record/r6/units-1120-rows6-dockrail.txt`). The guard queued that run from 06:29:41 behind other sessions' heavy runs and admitted it at 06:46:09; it ended at 06:46:18.
- 219 over 149 alone does not apply on 11.1.x (its `styles.css` hunk sits on 150's lines), as before; in LANDING's order it applies.

**Round 5** (`record/r5/landing-check.txt`, read at 05:10 against the other lanes' patches as they stood then). On `b3939cbb8` 152, 148 and 150 are landed, and so are phone-register's rows (`a40a378e9`, `11c92fbc3`) and sheet-rows' header and wheel rows (`121063eec`, `b3939cbb8`); `rows/g-hs-3.patch` and `rows/g-hf-scroll-1.patch` have left sheet-rows' folder, landed. 149's `.1120` cut is made on this head, so it applies plain.
- Sheet-rows' `cure.patch` and `rows/mb-08.patch` (the same bytes), and their `rows/mb-08.over-r203.patch` after surfaces' `r203.patch`, still meet 149 on the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second takes `git apply -3`, clean, in both orders; the merged comment carries both changes and leaves no conflict in the index. Their `rows/r203.over-mb-08.patch` applies plain after `mb-08.patch` either way.
- Surfaces' eleven, re-cut at 04:06 for `b3939cbb8`: `r167`, `r203` and `lf2` apply beside the three cuts in both orders, and so does their whole order (85, 67, 65, 71, 68, 203, 167, 218, 86). `lf2` applies beside the five 11.1.x cuts as well.
- Phone-register's `cure.patch` applies beside the five 11.1.x cuts in both orders. On 11.2.0 it is landed and no longer applies, with or without this lane's cuts.
- The `-3` uses the head's own blob as 149's preimage, so it needs nothing outside the release history.

**Round 4.** On release/11.2.0 152, 148 and 150 are landed over ports' rows, so 149, 219 and M-15 now meet them as the head, and 146 and 52a are under them. 219's two new hunks (the approach rule and the spectrum's hover ring) touch no line another lane's pending patch touches. Against the other lanes' patches as they stand (none changed since 00:39), `record/r4/landing-check.txt` reads as round 3: sheet-rows' `cure.patch` and `rows/mb-08.patch` meet 149 on the comment above `INTERACTIVE` in `sheet/detents/use.ts`, and whichever lands second takes `git apply -3`, clean, in both orders, on both lines. 149's preimage there is the head's own blob, so the `-3` needs nothing outside the release history. Surfaces' r167 and r203 (bare and over sheet-rows) and phone-register's `cure.patch` apply beside the cuts in both orders.

**With ports** (11.2.0: on 88bb811f3; 11.1.x: its order, still unlanded):
- **52a** (11.1.x and 11.2.0):
  - `glass-chip.css` (the chip's pop, which 152 removes);
  - `slider/styles.css`'s release rule (52a moves its `transform` leg onto the panel clock; 150 removes the leg, and 219 then removes the rung leg in the same rule);
  - `no-overshoot-past-panel.test.ts`'s count (152 and 150).
- **146** (11.2.0):
  - `Slider.vue`, beside `onPointerDown` and the `data-range` hook (219's hold line sits two lines above its press-ring block; round 2's 149 binds no root listener in the template);
  - `styles.css`, the range ring beside 150's rules.
- M-15's `::after` keys on 146's `data-range`.

**With rc.3's slider tint** (`--liquid-fill-paint`): 150's held rule and 219's release rule keep its leg on 11.2.0, and `liquid-fill.css` keeps its transition. 11.1.2 has no tint, so its cuts carry none.

**With other lanes' pending patches** (`record/r3/landing-check.txt`, round 3, against those patches as they stood at 00:39): sheet-rows' `cure.patch` and `rows/mb-08.patch` (both rewritten at 00:23) and 149 edit the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second takes `git apply -3`, clean, in both orders. Sheet-rows' `cure.patch`, then surfaces' r167 and r203 over-sheet-rows cuts, then the six: clean apart from that `-3`, in both orders. Surfaces' bare r167 and r203 and phone-register's `cure.patch` apply beside the six in both orders with no conflict. Round 3 did not change 149's hunk there.

## Trees

Round 1 could not remove two superseded builds (`trees/dist/c219`, `trees/dist/cm15`): the permission check refused, and per the brief it was not retried. Round 2's deletions are listed in "Machine and process" in LANDING.md, each with its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

Round 2's "NOT deleted" trees (round 1's `b12`, `b20`, `b20p`, `bare12`, `base12`, the builds under `trees/dist`, and `trees/r2-dist`) were not tried again in round 3. Round 3's two demo builds (`trees/r3-dist/c3-20` and `c3-12`, 3.2 MB each) were to go once the cells were read: the permission check refused `rm -rf` at 00:53, so each has a "NOT deleted" line in `~/.dev-logs/disk-reclaim/DELETED.tsv` and is left for the owner. `trees/r3-dist`'s other four entries are links to the critic's builds in `trees/crit2-dist`. The build exports (`trees/r3-bld-*`) were removed by `tools/r3/build.sh` within each run. `trees/r2-20` and `trees/r2-12` stay as the lane's trees, with `rows3`, `rows3p` and the first round-3 build as `rows3-pre` and `rows3p-pre`.

Round 6: the ten demo builds in `trees/r6-dist` (`h6k`, `c6k`, `x20k`, `x12k`, `h6d`, `c6d`, `x20d`, `x12d`, `x20`, `x12`, 3.2 MB each) were removed at 06:27 once both engines' cells were read. So were round 4's five builds in `trees/r4-dist` (`c12`, `c20`, `f12`, `f20`, `h20`, 3.2 MB each) and two superseded trees: `trees/r5-20` (29 MB; round 5's tree on `b3939cbb8`, whose cure `r6-20`'s `rows5n` holds on the new head) and `trees/r4-20` (28 MB; round 4's on `1520836d4`). Each has its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`; no removal was refused. `tools/r6/build.sh` rebuilds any build from its branch. `trees/r6-dist` and `trees/r4-dist` keep only their links to the critics' builds. `trees/r6-20` (`base`, `rows5n`, `rows6`, and `rows6-dr`, the dock lane's patch over `rows6`) and `trees/r2-12` (with `rows6` and `rows6p`) stay as the lane's trees for its critic, each left clean on `rows6`. The build exports and their Vite caches went within each build.

The register lint (`driver/register-lint.pattern`) over ROOT.md, LANDING.md, SITES.md, `tools/r6/`, `record/r6/` and the five re-cut patches finds one line: a line M-15's patch removes from the head's `coarse-target.test.ts`, as in rounds 4 and 5. The lines the patches add carry no internal ids, and no comment round 6 adds to `src` names one.

Round 5: the ten demo builds in `trees/r5-dist` (`g20`, `g12`, `g20d`, `g12d`, `k20`, `k12`, `k20d`, `k12d`, `h20n`, `h20nd`, 3.2 MB each) were removed at 05:18 once both WebKit runs were read, and the two comparison builds (`g20x`, `g12x`) at 04:53; each has its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `tools/r5/build.sh` rebuilds any of them from its branch. `trees/r5-dist` keeps only its links to the round-4 critic's builds in `trees/crit4-dist`. `trees/r5-20` (`base`, `rows4n`, `rows5`, `rows5-noletgo`, `rows5-nohold`) and `trees/r2-12` (with `rows5` and `rows5p`) stay as the lane's trees for its critic, each left clean on `rows5`; the build exports and their Vite caches went within each build.

The register lint (`driver/register-lint.pattern`) over ROOT.md, LANDING.md, SITES.md, `tools/r5/`, `record/r5/` and the five re-cut patches finds one line: a line M-15's patch removes from the head's `coarse-target.test.ts`, as in round 4. The lines the patches add carry no internal ids, and the two cuts of 149 add and remove the same lines.

Round 4 tried once to remove the lane's own superseded trees, whose readings are all taken: round 1's `b12`, `b20`, `b20p`, `bare12`, `base12` and `dist`, round 2's `r2-dist`, round 3's `r3-dist`, and `r2-20` (rounds 2 and 3's 11.2.0 tree on `88bb811f3`, superseded by `r4-20`). Claude Code's safety check refused the removal at 02:22, first as a script and then by literal paths, and it was not tried again. Each has a "NOT deleted" line in `~/.dev-logs/disk-reclaim/DELETED.tsv` and is left for the owner. The round-2 critic's trees (`crit2-20`, `crit2-12`, `crit2-dist`) are not this seat's; `r4-dist/b12` reads `crit2-dist/b12` through a link. Round 4's builds are in "Machine and process" in LANDING.md. `trees/r4-20` and `trees/r2-12` stay as the lane's trees for its critic, with `rows4` and `rows4p`; the build exports and their Vite caches were removed by `tools/r4/build.sh` within each run.
