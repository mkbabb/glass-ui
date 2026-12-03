# Repin-leave, round 8: the build

Model: claude-opus-5-5 (Opus). This round moves the record onto the release heads cut since
round 7 was written, and changes no code. `landing.patch` (sha256 `4e1fb13f…`) and
`cure.patch` (`cb71ba28…`) are round 7's byte for byte: `cure.patch`'s source is 506 lines in
and 143 out, as in round 7 (round 6: 506 and 144), and the landing form's 522 and 188.

The landing form lands on these two heads, read at 23:10 today:
- **`release/11.1.2` at dc0b47007, 11.1.4.** dock-hover's `cure.patch` as da59e2d5d, the
  version at f47c6a164 (21:21), then the bundle-ratchet rebind (21:30). In `src` it changes only
  `dock/composables/useDockState.ts` and the dock's README over 330a187a5 (11.1.3).
- **`release/11.2.0` at d515ec44b, 11.2.0-rc.3.** rc.3's rows, the version at e595e20db
  (21:19), then the rebind (21:24). In the folders this lane touches it changes, over 2ffa97b9e
  (rc.2), one line of `DialogContent.vue`'s class string with the dialog's stylesheet (the
  plate's centring moves there) and `TooltipContent.vue` (its collision padding), and it adds
  `_shared/overlay/origin.ts`, which only `ExpandableContainer` reads.

Neither head is tagged in this checkout yet, and npm's `latest` and `next` are still 11.1.3
and 11.2.0-rc.2. The landing form goes into the next 11.1 patch after 11.1.4 and into 11.2.0.

## What round 8 changes

### B1. The record on 11.1.4 and rc.3

**Where it stood.** Round 7 was written at 22:03 on the heads as they stood before 21:18. Its
landing section and apply table named 330a187a5 and 2ffa97b9e as the heads and listed
11.1.4's two dock rows, `cure.patch` and `press-idle.patch`, as rows still to land. SITES said
the fix goes into the next 11.1 patch after 11.1.3, and gave daraksha's room as measured on
11.1.3: 1,307 B under the Scripture route's cap and 1,619 B under the total.

**The fix,** in the record only:
- this section and the apply table below name dc0b47007 and d515ec44b, with the readings on
  them: the round-7 critic's browser, unit and typecheck reads, and this round's units and
  typecheck on 11.1.4 with the landing form;
- the apply table drops 11.1.4's rows. dock-hover's `cure.patch` is in 11.1.4 (da59e2d5d), and
  `press-idle.patch` is retired (21:24, 210e6741f: the invitation keeps the idle fold, and the
  dock README's press line is corrected in 11.2.0's merge instead). rc.3's rows are in rc.3.
  The table lists the rows still named for 11.2.0 in their place;
- SITES says "after 11.1.4". It gives daraksha's figures on 11.1.4 and on rc.3, each with and
  without the landing form, from daraksha's own `check-budget.mjs`, the Portraits route's
  among them, and keyframes' embed on both (Bytes).

### The should-fix items and the note

- **atlas's cap.** For a detented drawer closed while it is still opening, the 400 ms cap
  can end atlas's wait about one frame before the drawer's last painted frame. The atlas
  section below and SITES say so, with the ceiling the reads support.
- **atlas's data dialog** is a `SheetContent` at every width (below).
- **The B1 cell's 600 ms wait.** Round 7 gave its reason as "in the unit page the spring holds
  the exit only once its entrance has settled". That is wider than what happens: the round-7
  critic's `settle-wait.test.ts` shows the unit page holds a close 30 ms after the open too.
  The wait lets the close start from a settled plate, so the leave runs well past the cell's
  lookup. The cell is unchanged.

## The landing form on the heads

`harness/r8/apply8.sh`: a scratch git index, `git apply --cached`, no fuzz, no tree touched
(`harness/r8/logs/apply8.txt`). Round 7's rows are read in the heads by a reverse check.

| head | the landing form | rows |
|---|---|---|
| `release/11.1.2`, dc0b47007 (11.1.4) | applies | dock-hover's `cure.patch` (`5545b990…`) is in the head (it reverses clean); `press-idle.patch` is retired |
| `release/11.2.0`, d515ec44b (rc.3) | applies | rc.3's rows are in the head: M-8, M-9 over dock-frames, M-11, M-12, M-25, G-RC1-7 and M-13 over M-10 each reverse clean; M-10 over dock-frames (c8740ebb0) does not, since M-13 rewrites its lines. The rows still named for 11.2.0 follow |

The rows still named for 11.2.0, beside the landing form on d515ec44b, in both orders:

| row | with the landing form | shared file |
|---|---|---|
| 11.1.4's merge into 11.2.0 (dock-hover's `merge/MERGE.md`, read, not applied) | | none: the merge resolves `useDockState.ts`, the dock's README and a dock test, and the version files |
| atlas-minor's M-4, `5-M-4.over-phone.patch` (`3b751210…`) | fails on the head alone, before and after the landing form, in `useSpringMount.ts` and its test, as round 7 read on both heads | `dialog/DialogContent.vue` |
| m1-ports' M-11-dialog (`310d8f8d…`) | waits for M-4: it patches M-4's `dialog-attrs.test.ts` | `dialog/DialogContent.vue` |
| atlas-minor's M-5, `4-M-5.patch` (`569916d4…`) | applies alone; the landing form does not apply after it, nor it after the landing form | `sheet/detents/use.ts` |
| M-5's cut over this lane, `4-M-5.over-repin.patch` (`c20f845d…`) | applies after the landing form; not on the head alone | `sheet/detents/use.ts` |

On 11.2.0, then: the landing form, and M-5 after it as its over-repin cut, whose `+` and `-`
lines are `4-M-5.patch`'s (atlas-minor's ROOT). M-4 needs a re-cut on rc.3 whatever the order.
Whichever of M-4 and this lane lands second is re-cut on the other, and the Dialog's `lf` and
`wait` cells are read again on that tree: M-4 rewires the Dialog's mount spring, which the
hold's `present` reads (`contentForceMount`). M-11-dialog lands after M-4. The retired
`press-idle.patch` (`5d5173cf…`) still applies beside the landing form in both orders, with no
shared file (`apply8.txt`).

## Readings on the heads

The round-7 critic read the landing form on both heads (`critic7/logs`, `critique.md` round
7); those figures are the record's for them. Light and dark, normal and reduced motion:

| witness | engine | 11.1.4 with the landing form | rc.3 with the landing form |
|---|---|---|---|
| `wait`, atlas's route wait: Dialog, Sheet, detented Sheet, right-side lazy Sheet at 390; Select, menu, Popover at 1440 | Chromium | 28/28 by the event; 705/705 frames keyed | 28/28; 649/649 |
| | WebKit | | 28/28; 417/417 |
| `kwait`, keyframes' `surfacesLeft` | Chromium | 28/28; 718/718 | 28/28; 656/656 |
| | WebKit | | 28/28; 410/410 |
| `reopen`, `early`, `cut` (`critic7/probe7x.mjs`: a reopen in the leave, a close during the entrance, an unmount in the leave) | Chromium | 12/12; 10/12 (atlas's cap, under The sites); 12/12 | 12/12 each |
| | WebKit | | 12/12 each |
| `lf`, every surface | Chromium | | 100/100 |
| | WebKit | | 100/100 |
| `tap` at 390; `sub` and `ctxsub`; `relay` (`SCROLL_N=3`); `ariahid` | Chromium | | 96/96; 48/48; 32/32; 24/24 |

On 11.1.4 without the landing form, the detented Sheet's second close in `reopen` sends its
event at 742 to 772 ms, the plate painting until 381 to 408 ms.

This round's units on 11.1.4 with the landing form (`harness/r8/bytes8.sh`, two workers;
`harness/r8/logs/units-r8-r114*.log`, `tsc-r8-r114.log`), beside the critic's on rc.3:

| tree | suites | the critics' cells | typecheck |
|---|---|---|---|
| `r8-r114`, 11.1.4 with the landing form (this round) | 56 files, 365 tests, pass | 7/7 | pass |
| `c7-rc3`, rc.3 with the landing form (the round-7 critic) | 61 files, 381 tests, pass, with the command suite rc.3 changed | 7/7 | pass |

The B1 cell is in `held-leave.test.ts`, which the suites run. It fails on 11.1.4 with round
6's form (the critic's `cell-r114-r6.log`) and passes on both heads with the landing form.

## Bytes

`harness/r8/bytes8.sh` (one guarded run): each head archived into `trees/r8-r114` and
`trees/r8-rc3`, its library built (`vite build`) before and after the landing form, the base
build kept as a package in `trees/r8-*-pkg`. Logs in `harness/r8/logs/budget`.

**The library** (each built file gzip -9, `tools/bytes.py`): the landing form adds the same
on both heads as on 11.1.3. On 11.1.4, JS 350,844 to 353,293 (+2,449) and CSS +91; on rc.3,
JS 357,000 to 359,457 (+2,457) and CSS +91. The eager closure of `dock`, `tooltip` and
`motion-core` is 39 modules and the same bytes with and without the landing form: 54,938 B
on 11.1.4 and 55,314 B on rc.3, against 54,667 on 11.1.3. That growth is the heads' own dock
rows; the lane touches no module in it.

**daraksha** (origin/master 2ae018b, `trees/r7-daraksha`, glass seated as a copy), built with
`vite-ssg build` on each and read by its own `scripts/check-budget.mjs`; all four pass. Its caps
are 130 KB (133,120 B) for the Scripture route, 125 KB (128,000 B) for every other route, and
490 KB (501,760 B) in all. Portraits is the route nearest its cap.

| set | cap | 11.1.4 | with the landing form | under the cap | rc.3 | with the landing form | under the cap |
|---|---|---|---|---|---|---|---|
| Scripture (eager) | 133,120 | 132,105 | 132,104 (−1) | 1,016 | 132,368 | 132,378 (+10) | 742 |
| Portraits (eager) | 128,000 | 127,144 | 127,132 (−12) | 868 | 127,406 | 127,402 (−4) | 598 |
| Total JS | 501,760 | 498,819 | 500,418 (+1,599) | 1,342 | 499,639 | 501,311 (+1,672) | 449 |
| `check-budget.mjs` | | pass | pass | | pass | pass | |

Against 11.1.3 (round 7's build: Scripture 131,817, Portraits 126,851, total 498,500), the
heads' own rows add 288 and 551 B to Scripture, 293 and 555 to Portraits, and 319 and 1,139 to
the total. The landing form's share is the same on each base: nothing eager, and 1.6 to 1.7 KB
in all, most of it the popover's lazy chunk.

The round-7 critic's builds of the same commits with the landing form read 132,117 and
500,415 B on 11.1.4, and 132,367 and 501,253 B on rc.3 (Portraits 127,147 and 127,401); the
few bytes between builds are chunk names.

**keyframes' embed** (`kf62g`, 4519dce8, `trees/r7-kf`), built with `vite build --mode
gh-pages-embed` and read as its `embed-weight.spec.mjs` reads it (`harness/r7/probe-embed.mjs`,
one headless Chromium per read):

| glass | the embed's stylesheet | under the 400,000 bound |
|---|---|---|
| 11.1.4 | 386,204 | 13,796 |
| 11.1.4 with the landing form | 386,583 (+379) | 13,417 |
| rc.3 | 386,747 | 13,253 |
| rc.3 with the landing form | 387,126 (+379) | 12,874 |

No font face is inlined on any. The round-7 critic read the same two figures with the
landing form.

## The sites

### value.js's four sites

As round 7 says (below), now on both heads through the reads above. SITES carries daraksha's
and keyframes' figures on 11.1.4 and rc.3. `surfacesLeft` (keyframes' `kf62g`) reads 28/28 on
both heads in Chromium and on rc.3 in WebKit (`kwait`). colour, fourier and daraksha read
neither `data-leave-key` nor `leave-finished` at origin/master.

### atlas, by reading (adoption line `u/o45-atlas`, 9ccb920, glass 11.2.0-rc.1)

Round 7's reading stands (below), with two corrections:
- **The data dialog.** `src/platform/provenance/DataViewerRoute.vue` mounts a `SheetContent`
  at every width: from the bottom on a phone (`isBottom`) and from the right otherwise. The
  route wait finds it as it finds any leaving Sheet; the right-side lazy Sheet is in `wait`.
- **The cap.** `whenSurfacesLeft` takes `LEAVE_WAIT_CAP_MS`, 400 ms, counted from a tick after
  the pick (`site-transition.ts`). For a detented drawer closed during its entrance (`early`),
  on 11.1.4 with the landing form, at normal motion, the cap ended the wait at 409 ms in both
  cells, with the drawer's last painted frame at 414 to 415 ms and its event at 421 to 422:
  about one frame early. On rc.3 it fell at 410 to 415 ms, at or after the last painted frame
  (406 to 411 in Chromium, 399 to 413 in WebKit). Every `leave-finished` in the critic's
  `wait`, `kwait` and `probe7x` runs on both heads with the landing form came by 424 ms after
  the close (`critic7/logs`), so a cap of about 450 ms ends none of those waits before its
  event. In the critic's slower frame-by-frame run (`dump114-*`, frames 58 to 135 ms apart)
  the reduced-motion event came at 595 and 614 ms, the plate's last painted frame at 338 and
  388, so a cap that ends such a wait first ends it after the drawer has stopped painting.

## Not run

- **No overlay cell in a browser this round** (the one browser it launched read the embed).
  The round-7 critic's reads on both heads stand (above), with its own "not run": WebKit on 11.1.4 with the landing form (its overlay code is 11.1.3's,
  which round 7 read in WebKit); WebKit for `tap`, `sub`, `relay` and `ariahid` on rc.3
  (round 7's and the round-6 critic's WebKit reads on 11.1.3 stand); rc.3 without the landing
  form in a browser.
- **rc.3's units** were not run again: the critic's run stands. This round ran 11.1.4's.
- **The sites.** Only daraksha and keyframes' embed were built; atlas is read from source.
- **reka 2.11 in a browser, a screen reader, Safari, a device.** None.
- No run was refused or stopped by the guard.

## Trees and the harness

`harness/r8/` holds `apply8.sh` (the apply checks), `bytes8.sh` (the builds, the bytes and
the units) and `logs/`. To read again: `harness/r8/apply8.sh` with `SCRATCH` set, and
`harness/r8/bytes8.sh` under the guard.

This round's trees, under `trees/`: `r8-r114` (dc0b47007, then the landing form) and `r8-rc3`
(d515ec44b, then the landing form), each with `node_modules` linked to the main checkout, and
`r8-r114-pkg` and `r8-rc3-pkg`, the base builds as packages. About 76 MB in all. The
session's permission check refused `rm -rf` of `r8-r114-pkg` at 23:17, so I did not try the
others or another way: the four are left for the owner, their `node_modules` links unlinked
(two lines in `~/.dev-logs/disk-reclaim/DELETED.tsv`). The round-6 critic's nine trees
(`k6-*`, `c6-*`, about 290 MB) are left too: the check refused `rm -rf` of `k6-base` at about
23:10, as it did for round 7 and the round-7 critic. Round 7's trees (`r7-*`) and the round-7
critic's (`c7-*`) stand as their records say; `r7-daraksha` and `r7-kf` now hold rc.3 with the
landing form as their seated glass. Every reading is in `harness/r8/logs`.

---

## Round 7, as it stood

Round 7's record as it stood at 22:03 on Dec 2, on 330a187a5 and 2ffa97b9e. 11.1.4 (dc0b47007)
and rc.3 (d515ec44b) were cut before it was written; round 8 reads the landing form on them,
and its apply table replaces this one.

Model: claude-opus-5-5 (Opus). The lane lands from one form, `landing.patch` (sha256
`4e1fb13f…`): cut against `release/11.1.2` at 330a187a5 (11.1.3), it applies unchanged to
`release/11.2.0` at 2ffa97b9e (11.2.0-rc.2), for the next 11.1 patch and for 11.2.0. It is
round 6's merged form (`harness/r6/merged-over-phone-scroll.patch`, `28f38197…`) with this
round's change: 17 files, 1,117 lines in and 192 out. `cure.patch` (sha256 `cb71ba28…`)
carries the same change against `v11.1.1`, the base of rounds 1 to 6's red cells: 16 files,
1,101 lines in and 147 out. The trees are git archives without `docs/` in plain directories
under `trees/`, each its own git root, with `node_modules` linked to the main checkout.

| round | in | out | source in | source out | tests in |
|---|---|---|---|---|---|
| 2 | 897 | 146 | 509 | 142 | 388 |
| 3 | 886 | 147 | 515 | 143 | 371 |
| 4 | 909 | 149 | 507 | 145 | 402 |
| 5 | 974 | 147 | 504 | 143 | 470 |
| 6 | 1,069 | 148 | 506 | 144 | 563 |
| 7 | 1,101 | 147 | 506 | 143 | 595 |

`cure.patch`'s source is 506 lines in and 143 out, against round 6's 506 and 144. The key
costs two lines in (its return in `held-leave.ts`, and the Sheet's spread, which sits in a
block the patch re-indents), and the Dialog's spread is no longer removed (one out fewer);
the unmount guard in `held-leave.ts`, folded to one line, gives the two back. The landing
form's source is 522 in and 188 out, against round 6's merged form at 527 and 189: the same
change, and the popover's anchor read from dock-frames' `ownTrigger` in one line where the
getter took six. The tests grow by 32 lines, the unit cell below. 105 of `cure.patch`'s
added lines run past prettier's 88 columns, the longest 115 (round 6: 102 and 115); CI runs
no formatter.

### What round 7 changes

#### B1. The Dialog and the Sheet keep `data-leave-key`

**Where it started.** Round 6 moved the Dialog and the Sheet from `useLeaveFinished` to
`useHeldLeaveFinished` and dropped `...leave.attrs` from both, so their content carried no
`data-leave-key`. atlas's route wait (`whenSurfacesLeft`) and keyframes' `surfacesLeft` find
leaving surfaces by `[data-leave-key][data-state="closed"]`; on round 6 they found no leaving
Dialog or Sheet and resolved at once, while the surface still painted (the round-6 critic's
`wait` cells: 0/16 in each engine).

**The cure.** `useHeldLeaveFinished` returns `{ attrs: { "data-leave-key": useId() } }`, as
`useLeaveFinished` does, and the Dialog and the Sheet spread `...leave.attrs` on their content
again, where 11.1.3 spreads it. Every surface that sends `leave-finished` carries the key
through its leave again. Nothing in glass reads the key back for these two: the hold finds
its content through `element`, as in round 6.

**The witness.**
- `wait`: the round-6 critic's `critic6/probe7w.mjs`, atlas's `whenSurfacesLeft` copied as it
  stands on atlas's adoption line, run a task after an Escape. 28/28 on the landing form in
  Chromium and in WebKit (Readings); round 6's landing form 0/16 in each engine on the
  Dialog and the Sheets (the critic's logs, and this round's Chromium read on `trees/r7-r6`).
- `kwait`: `harness/r7/probe7k.mjs`, the same probe with keyframes' `surfacesLeft` copied
  as it stands on its repin branch (`kf62g`, 4519dce8), with the roles its scene swap passes
  (`[role="listbox"], [role="menu"], [role="dialog"]`). Green when the wait matched the
  surface and resolved after its last painted frame. 28/28 on the landing form in both
  engines; round 6's landing form 12/28 in Chromium, the Dialog and the Sheets 0/16 (nothing
  matched).
- A unit cell in `held-leave.test.ts`, "keys the dialog's (the sheet's) content through its
  leave": glass's Dialog with a `DialogContent`, and with a `SheetContent`, opened, settled
  and closed; the content is the element `[data-leave-key][data-state="closed"]` finds, and
  its `leave-finished` arrives on it. It fails on round 6's landing form (nothing matched;
  `harness/r7/logs/cell-r7-r6.log`) and passes on the landing form and on the cure
  (`cell-r7-land.log`, `cell-r7-cure.log`, and the suites below). The cell waits 600 ms after
  the open: in the unit page the spring holds the exit only once its entrance has settled.

#### B2. The landing form

`landing.patch` is the form that lands, on both release heads. It was cut on
`trees/r7-land`: an archive of 330a187a5, round 6's merged form applied (clean), then this
round's change over it (`harness/r7/delta-r6-r7-landing.patch`). It applies with `git apply`
(no fuzz) to 330a187a5 and to 2ffa97b9e (`harness/r7/logs/apply7.txt`), and
`trees/r7-r120` is 2ffa97b9e with it applied, for the units and the typecheck. Between the
two heads the overlay sources differ only by `readReducedClock`, an export none of this
lane's surfaces calls (the round-6 critic's reading), so the browser reads on 11.1.3 stand
for rc.2.

**The apply order** (scratch git index, no tree touched; `apply7.txt`):

| head | rows | the landing form |
|---|---|---|
| `release/11.1.2`, 330a187a5 | 11.1.4's two dock rows, dock-hover's `cure.patch` (`5545b990…`) and `press-idle.patch` (`5d5173cf…`) | applies before them and after them, and beside each in both orders; no shared file |
| `release/11.2.0`, 2ffa97b9e | rc.3's rows in their landing order: M-8 (`f8a045aa…`), M-9 and M-10 over dock-frames (`306cee2f…`, `3c4c7bb1…`), M-11 (`0d7f6460…`), M-12 (`8e11a13e…`), M-25 (`55ec73ce…`), slider-tint's G-RC1-7 (`3252ce2a…`), then m1-asks' M-13 over M-10 (`3b500563…`) | applies before the stack and after it, and beside each row in both orders |

The one shared file is `dialog/DialogContent.vue`, with M-12: M-12 changes the content's
class string, and the landing form the imports and the hold's call (with the key kept, it no
longer touches the content's bindings), in other hunks; they apply in either order. M-8,
M-12 and M-25 were re-cut at 20:39 today; the reads above are on those cuts.

**Retired.** The two release variants are deleted: `cure-release-11.1.2.patch`
(`5917a549…`, cut on 0f76cef5b) with its harness copy `harness/r6/variant-r6.patch`, and
`harness/r6/variant-r6-697e7b750.patch` (`0fa298bd…`). Neither applies to either head
(11.1.2 shipped the phone's cure in `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`
and `SheetContent.vue`). Both are in git at 5055b0124; each deletion is a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. Round 6's merged form stays in `harness/r6/` as the
landing form's parent.

**atlas-minor's M-4.** `5-M-4.over-phone.patch` (`3b751210…`) shares `DialogContent.vue`
with the landing form and rewires the Dialog's mount spring, which the hold's `present`
reads (`contentForceMount`). It fails on both heads as it stands, in `useSpringMount.ts`
and its test, alone and after the landing form. Whichever of M-4 and this lane lands second
is re-cut on the other, and the Dialog's `lf` and `wait` cells are read again on that tree.

#### B3. SITES.md

Written for the next 11.1 patch and 11.2.0, on the landing base: daraksha's figures from
its own `check-budget.mjs` on 11.1.3 and on the landing form, keyframes' embed weight read
on both, and the `surfacesLeft` line read against `kwait` (Bytes; The sites). An atlas
section joins the four sites.

#### The should-fix items

- **The anchor.** The landing form's popover takes `anchor: () => props.reference ??
  ownTrigger.value`, over dock-frames' `ownTrigger`, which both heads carry: one line where
  the getter took six. It reads the same: a `reference` first, then the hover root's
  trigger, nothing under a `PopoverAnchor`, else the popover root's trigger. `cure.patch`
  keeps the six-line getter, since `v11.1.1` has no `ownTrigger`.
- **atlas** is read on its adoption line `u/o45-atlas` (The sites).

#### What did not change

`leaving-popper.ts`, `outside.ts`, both menu content files, `DropdownMenuSubContent.vue`,
`Popover.vue`, `SelectContent.vue`, the sheet's stylesheet, `reveal.css` and
`detents/use.ts` are round 6's merged form's, byte for byte; `PopoverContent.vue` differs by
the anchor line. SelectContent's hunks stay as round 5 left them. Two gaps round 6 named
stand: a reopen while the plate leaves glides it to its trigger under reduced motion too,
awaiting the owner's answer on the reduced-motion rows; and a re-lay and a carrying scroll
set in the same frame still mix (the round-6 critic's `SCROLL_N=2` cells on the cure, 0/32
in Chromium and 0/24 in WebKit: the plate moves 30 px with its trigger, as on 11.1.1).

### Readings

The harness is `harness/r7/`. The landing tree (`trees/r7-land`) is built with round 6's
pages (`harness/r6/build.sh`: round 2's page at `?rl=1`, round 6's at `?rl=1&c3=1`), from
the final source, at 21:07. `run.sh` is the round-6 critic's `run7.sh` writing to
`harness/r7/logs`; it runs the critic's `probe7w.mjs` (`w7`), this round's `probe7k.mjs`
(`k7`), round 6's `probe6s.mjs`, the round-5 critic's `probe5r.mjs` and `probe5c.mjs`, round
5's `probe5.mjs`, round 4's `probe-c3.mjs` and round 2's `probe.mjs`. Every cell runs light
and dark, normal and reduced motion. One browser per run and a context per cell, each closed
in `finally`; the preview server is a child of the guarded run and stops on exit; one heavy
run per seat (`seat.sh`). Verdicts: `critic6/sum7w.py` (both waits), `harness/r6/sum6.py`,
`harness/r5/sum5.py`, `harness/r4/sum-c3.py` and `harness/r2/sum2.py`.

#### Chromium

| witness | 11.1.3 (the round-6 critic's logs) | round 6's landing form (the critic's logs) | the landing form |
|---|---|---|---|
| `wait`, atlas's route wait: Dialog, Sheet, detented Sheet, right-side lazy Sheet at 390; Select, menu, Popover at 1440 | 28/28 | 12/28: the Dialog and the Sheets 0/16 (nothing matched; resolved at 6 to 62 ms, the surface painting until 168 to 384 ms; the critic's logs and `trees/r7-r6`) | 28/28, by the event; the key on every leaving frame (727/727) |
| `kwait`, keyframes' `surfacesLeft` | | 12/28 (this round's read on `trees/r7-r6`): the Dialog and the Sheets 0/16, nothing matched | 28/28, by the event; 677/677 frames keyed |
| `lf`, every surface | 92/100 (the detented Sheet's 8 red) | 100/100 | 100/100: 34 one frame after the last painted frame, 50 two and 4 three with every frame between painting nothing; motion off 12 |
| `tap` at 390: the Select's sheet form, both menus, the modal Popover; Escape or a tap above; 60, 130, 180 ms | 48/96 | 96/96 | 96/96 |
| `sub`, `ctxsub` | `key` and `mouse` 32/32; `twin` 0/16 (picked twice) | 48/48 | 48/48 (focus on the trigger from the close; `twin` reopens on Export, one pick) |
| `ariahid` | | 24/24 | 24/24 (0 frames) |
| `relay`, `SCROLL_N=3`; fixed bar and page | | 32/32 | 32/32 (0 px; the popovers' own 8) |
| `ctx`, `vbox`, `glide` | | 4/4, 4/4, 20/20 | 4/4, 4/4, 20/20 (steps of 10 to 10.4 px) |
| `sticky`, `sbox`, `scroll`, `move` | | 64/64 | 64/64 (0 px; the popovers' 8) |
| `stale`, `tab`, `steal2`, `sheetsteal` | | 16/16, 20/20, 20/20, 4/4 | 16/16 (trigger), 20/20 (next), 20/20 (field), 4/4 (field) |
| `kbd`, `kbdpick`, `over`, `press` | | 48/48, 24/24, 48/48, 12/12 | 48/48, 24/24, 48/48, 12/12 |
| `halo`: a fade of `--sheet-fade`; of the plate's `opacity` | | 4/4; 0/4 | 4/4; 0/4 (the frost stays at 1; reduced, the arrival dips 0.07 to 0.17), as round 6 named it |
| `dlghide`: a pick in a modal menu, a menu or a ContextMenu that opens a modal Dialog | | 20/20 | 20/20 (the page hidden on every frame; the Select's variant opens no Dialog, as on every tree) |

#### WebKit

Two guarded `--exclusive webkit` runs on `trees/r7-land`, neither refused nor stopped; the
first took the lock at once, the second after a short wait. Each cell is bounded at 30 s. The first (`wk.sh`, 20:51 to 21:05)
ran on the build before the last source edit, which folded `held-leave.ts`'s unmount guard
to one line; its `relay` and `tap` cells reach no code that edit touched, and they stand.
The second (`wk2.sh`, 21:08 to 21:31, waiting on this seat's Chromium run) read both waits
and every surface's `lf` again on the final build; the table gives its figures. The Select
at 1440 opened by a mouse is skipped, as in rounds 1 to 6.

| witness | 11.1.3 (the critic's logs) | round 6's landing form (the critic's logs) | the landing form |
|---|---|---|---|
| `wait` | 28/28 | 12/28: the Dialog and the Sheets 0/16 (nothing matched) | 28/28, by the event; 423/423 frames keyed |
| `kwait` | | | 28/28, by the event; 417/417 frames keyed |
| `lf`, every surface | | 100/100 | 100/100: 47 one frame after the last painted frame, 36 two and 5 three with every frame between painting nothing; motion off 12 |
| `tap` at 390 | 48/96 | 96/96 | 96/96 (the first run) |
| `relay`, `SCROLL_N=3`: menu, Popover, modal Popover; fixed bar and page | | 24/24 | 24/24 (0 px; the popovers' own 7 to 8; the first run) |

The detented Sheet's `leave-finished` at normal motion comes 391 to 404 ms after the close in
WebKit, its last painted frame at 371 to 388 ms, and at 221 to 234 ms reduced (last painted
188 to 199); in Chromium 354 to 414 ms (last painted 344 to 405) and 225 to 344 ms reduced.

`sub`, `ctxsub`, `ariahid` and the rest were not read again in WebKit: the code they reach
(`leaving-popper.ts`, the menu files, `Popover.vue`, `SelectContent.vue`) is round 6's merged
form's byte for byte, which the round-6 critic read in WebKit (`sub` and `ctxsub` 24/24
each, `ariahid` 24/24), and `PopoverContent.vue`'s one changed line is read by `relay` and
`tap` above.

### Units and checks

`harness/r7/units.sh` (two workers; `logs/units-*.log`, `logs/tsc-*.log`): the `_shared`,
dialog, sheet, popover, select, menu, tooltip, toast, route-motion and motion suites, then
`vue-tsc -p tsconfig.src.json`.

| tree | suites | the critics' unit cells | typecheck |
|---|---|---|---|
| `r7-land` (11.1.3 with the landing form) | 56 files, 365 tests, pass | 7/7 | pass |
| `r7-r120` (rc.2 with the landing form) | 56 files, 365 tests, pass | 7/7 | pass |
| `r7-cure` (`v11.1.1` with `cure.patch`) | 51 files, 336 tests, pass | 7/7 | pass |

The critics' cells are the round-4 critic's `relay-scroll.test.ts` and `hidden-focus.test.ts`
and the round-6 critic's `sub-edges.test.ts`, each copied into the tree to run and removed
after. The two new cases are the B1 cell; round 6's landing form fails them
(`cell-r7-r6.log`). The whole unit suite on `r7-land` (`logs/full-r7-land.json`, two
workers) runs 2,632 tests, and the same 28 fail as on 11.1.3 in the round-6 critic's run
(`easing.contract`, `consumer-prose`, `boot-graph`, `ci-sparse-checkout`, `gate-register`
and `dissolve`, most of them reading `docs/`, which the archive leaves out); none fails on
the landing form alone.

A first run of the unit cell, under `--light`, waited for this seat behind the WebKit run,
and the guard stopped it at its 10-minute bound before it started (`KILLED: timeout after
10 min`). The cell was then run as a light run outside the seat, a single file each time.

### Beside the other lanes

On the heads, as under B2. On `v11.1.1`, `cure.patch` against each lane's patch as it stands
(the round-6 critic's `compose6c.sh` list; `apply7.txt`):

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll's cure, round 7 (`7a11849e…`) and Nov 29 20:18 (`6bc97806…`) | no, either order | `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue`, as in rounds 5 and 6 |
| phone-scroll's scrim | both orders | none |
| overflow v12 | both orders | none |
| dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) | both orders | none |
| carousel | both orders | none |
| atlas-rows | no, either order | `SheetContent.vue`, as in rounds 5 and 6 |
| repin-ink | both orders | none |
| dock-hover's `cure.patch` | both orders | none |

Those two conflicts are settled in the landing form, whose base already carries phone-scroll,
dock-frames and atlas-rows: round 5's merge notes (Round 5, below) hold there, `EXIT_EDGE`
kept in `detents/use.ts`. The phone-overlay lane's SelectContent rows are on both heads;
this round adds no SelectContent line.

### The sites

#### value.js's four sites, by their records' cells

No value.js site was built on the landing form but daraksha and keyframes' embed, for their
bytes. Rounds 2 to 6's readings stand, now on the landing form for the cells above; this
round adds:
- **keyframes.** `surfacesLeft` (its repin branch `kf62g`, 4519dce8) is read as `kwait`:
  its scene swap passes `[role="listbox"], [role="menu"], [role="dialog"]`, and its dock
  menu `[role="menu"]`. On the landing form it matches every surface the probe closes and
  resolves by the event, after the last painted frame, in both engines; on round 6's form it
  found no Dialog or Sheet. The detented sheet's event: above. The embed's weight is under
  Bytes.
- **colour, fourier, daraksha.** None of the three reads `data-leave-key` or
  `leave-finished` at origin/master (value.js b447e4304, fourier-analysis 8fa4188, daraksha
  2ae018b; searched). colour's dialog and drawer figures stand on round 2's reka 2.11 build;
  this round's change to `held-leave.ts` adds the key and folds the unmount guard, and moves
  no event.

#### atlas, by reading (adoption line `u/o45-atlas`, 9ccb920, glass 11.2.0-rc.1)

The line is checked out at `~/Programming/.u-build/o45-atlas`, a worktree of
`~/Programming/atlas` (not of sci-report, whose worktree list holds only the `-sci` lines).
It has three readers of `leave-finished`:
- **PlateDial's Select** (`src/charts/frame/PlateDial.vue`) writes a pick on the list's
  `@leave-finished`. The Select's event comes one or two frames after its last painted frame
  (`lf`), as on round 6.
- **The search palette** (`DockSearchPalette.vue`) clears its query on a `leave-finished`
  heard on the document from the content that holds its field. The palette is a
  CommandDialog, glass's `DialogContent`, whose event bubbles from its content one or two
  frames after its last painted frame, 193 to 230 ms after the close in the two engines (`lf`).
- **The route wait** (`site-transition.ts`, `whenSurfacesLeft`, capped at 400 ms) holds a
  page change for every `[data-leave-key][data-state="closed"]` element. With the key back,
  it finds the palette, the filters drawer (`FilterPanel.vue`) and the entity detail
  (`EntityDetail.vue`), Sheets with detents on the phone, and the data dialog (a Sheet on
  the phone, a Dialog otherwise), and waits for their event (`wait`, 28/28 in both engines,
  its function verbatim). At normal motion the detented drawer's event comes 354 to 414 ms
  after the close; the cap, counted from a tick after the pick, can end such a wait a few ms
  before the event and after the last painted frame (the round-6 critic's note). It does no
  harm on these reads, so the cap may stay as a ceiling.

atlas uses no sub-menu and no ContextMenu and gives no popper a box of its own, as before.

### Bytes

The library build (`vite build`) of 11.1.3 (`trees/r7-r113`) and of the landing form, each
built file gzip -9 (`tools/bytes.py`; `harness/r7/logs/budget/lib-bytes.txt`): JS 350,573 to
353,022 B (+2,449; round 6's merged form +2,431 on the critic's build, so 18 B more), CSS
+91. The modules it changes: `held-leave.js` +1,914 (new), `leaving-popper.js` +1,255 (new),
`motion.js` −1,706, `popover.js` +719, `menu.js` +212, `sheet.js` +79, `reveal.css` +61,
`select.js` −31, the sheet's stylesheet +30, `DialogContent.js` +8. The eager closure of
`dock`, `tooltip` and `motion-core` stays 39 modules and 54,667 B on both. The stylesheet
grows by 358 bytes, 63 gzipped.

**daraksha** (origin/master 2ae018b, `trees/r7-daraksha`, its modules linked one by one from
the `daraksha-wt/deploy-cur` worktree, which stands at the same commit; glass seated as a
copy), built with `vite-ssg build` on each through its own `scripts/check-budget.mjs`
(`harness/r2/daraksha/daraksha-budget.sh`, run by `harness/r7/bytes7.sh`):

| set | cap | 11.1.3 | the landing form | under the cap |
|---|---|---|---|---|
| Scripture (eager) | 133,120 | 131,817 | 131,813 (−4) | 1,307 |
| Total JS | 501,760 | 498,500 | 500,141 (+1,641) | 1,619 |
| `check-budget.mjs` | | pass | pass | |

The round-6 critic's build of the same commits read 131,802 and 498,450 on 11.1.3, and
131,823 and 500,201 on round 6's merged form; the few bytes between builds are chunk-name
noise. Script in all grows by 1,641 B, most of it the popover's lazy chunk (+1,301 B), then
the menu's `film` chunk (+134), `sheet` (+92), `DialogContent` (+74) and `shortcuts` (+67).

**keyframes' embed** (`kf62g`, 4519dce8, `trees/r7-kf`, its modules linked one by one from
keyframes' `kf62g` worktree, glass seated as a copy), built with `vite build --mode
gh-pages-embed` and read as `test/e2e/embed-weight.spec.mjs` reads it (`probe-embed.mjs`: the
embed at 390, `#/cube?skin=daraksha`, the die drawn, then the decoded bytes of every
stylesheet fetched; one headless Chromium):

| glass | the embed's stylesheet | under the 400,000 bound |
|---|---|---|
| 11.1.1, as `kf62g` pins it | 380,103 | 19,897 |
| 11.1.3 | 386,204 | 13,796 |
| the landing form | 386,583 (+379) | 13,417 |

No font face is inlined on any. The 401,779 B SITES gave in round 6 was the record's
figure for keyframes' merged head on 11.1.1, before `kf62g`'s 55b207ec, which took about
22 KB of unused utilities out of the site's and the embed's stylesheets.

### Not run

- **The sites themselves.** No value.js site was built on the landing form but daraksha
  and keyframes' embed, for their bytes. Each is read through the harness cells named under
  The sites, atlas by reading and its wait through its function copied into a probe.
- **reka 2.11 in a browser.** colour's dialog and drawer figures stand on round 2's build,
  whose `leave-finished` timing is this round's.
- **The landing form on rc.2 in a browser.** Its overlay sources are 11.1.3's; rc.2 read
  its units and typecheck.
- **WebKit, in part.** WebKit read both waits, `lf`, `tap` and the one-frame `relay` on the
  landing form. The rest of round 6's WebKit suites stand on the round-6 critic's WebKit
  reads of round 6's merged form, whose code for them is the landing form's byte for byte.
- **`cure.patch` in a browser.** It carries the same change on `v11.1.1`; its units, the
  critics' cells and the typecheck pass. Rounds 1 to 6's browser reads on that base stand
  for everything but the key, which the unit cell reads.
- **A screen reader, Safari, a device.** None.
- No run was refused by the guard. One was stopped, as above.

### Trees and the harness

`harness/r7/` holds this round's scripts: `mk-tree.sh` (a glass tree from an archive, each
patch committed), `mk-site.sh` (a consumer's tree with its modules linked one by one),
`b1-edit.py` (B1's edit), `run.sh`, `chain.sh` and `chain2.sh` (Chromium, the units, the
full suite), `wk.sh` and `wk2.sh` (WebKit), `units.sh`, `apply7.sh` (the apply checks),
`bytes7.sh` and `embed111.sh` (the bytes), `probe7k.mjs` (keyframes' wait), `probe-embed.mjs`
(the embed's weight), `size.py` (the patch sizes), `seat.sh`; the change over round 6
(`delta-r6-r7-landing.patch`, `delta-r6-r7-cure.patch`); and every log (`logs/`,
`logs/budget/`). The `wait` cells run on the round-6 critic's `critic6/probe7w.mjs`.

This round's trees, under `trees/`: `r7-land` (330a187a5, round 6's merged form, the
change), `r7-cure` (`v11.1.1`, round 6's cure, the change), `r7-r6` (330a187a5, round 6's
merged form), `r7-r113` (330a187a5), `r7-r120` (2ffa97b9e, the landing form), each with
`node_modules` linked to the main checkout; `r7-daraksha` (daraksha 2ae018b) and `r7-kf`
(keyframes 4519dce8, most of its 200 MB the repository's own `docs/`), their modules linked
as above with glass seated as a copy. About 400 MB in all. The session's permission check
refused the removal of `r7-cure` at 22:00, so I did not try the others or another way; they
are left for the owner to delete, and none is in `DELETED.tsv`. Their readings are all in
`harness/r7/logs`.

The round-6 critic's nine trees (`k6-base`, `k6-cure`, `k6-r113`, `k6-r113c`, `k6-r120c`,
`k6-daraksha`, `c6-base`, `c6-cure`, `c6-rel`; about 290 MB) are left too: the permission
check refused `rm -rf` of `k6-base` at 20:47, and I did not try another way. The older trees
(`c3-*`, `c5-*`, `r6-*`) are not this seat's.

To read again: `harness/r7/mk-tree.sh 330a187a5 r7-land landing.patch`, then
`harness/r6/build.sh` on it and `harness/r7/run.sh` with the specs above.

---

## Round 6, as it stood

Round 6's record as it stood on Dec 1. The release variants it names were deleted in round 7.

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `638b220f…`): 16 files, 1,069 lines in and 148
out (960 and 39 with `git diff -w`).

| round | in | out | source in | source out | tests in |
|---|---|---|---|---|---|
| 2 | 897 | 146 | 509 | 142 | 388 |
| 3 | 886 | 147 | 515 | 143 | 371 |
| 4 | 909 | 149 | 507 | 145 | 402 |
| 5 | 974 | 147 | 504 | 143 | 470 |
| 6 | 1,069 | 148 | 506 | 144 | 563 |

The source is 506 lines in and 144 out: 2 and 1 over round 5's, and 1 and 1 under round
4's 507 and 145. This round's new hunk is in `DropdownMenuSubContent.vue`, 4 lines in and
1 out (the import, the menu root, the binding, a comment). Room was made for the rest:
- `leaving-popper.ts` stays 155 lines, 19 of them comments. The sub-menu reading (`own`,
  4 lines and a comment where `inside` was 1) and the scroll mark (5 lines and the latch's
  first read on one line with it) came in. The content getter (4 lines to 1), the latch's
  read (4 to 1), the frame lag's `next` (2 lines) and a line of the doc comment went out;
- `held-leave.ts`'s doc comment and the menu's comment are a line shorter each.

The tests are 93 lines over round 5's: the sub-menu's plate (a unit case, and glass's
DropdownMenu with a sub-menu whose leave reka's `Presence` holds), the scroll order, and
the re-lay case read one frame sooner. 102 of the patch's added lines run past prettier's
88 columns, the longest 115 (round 5: 92 and 115); CI runs no formatter.

The release variant against `release/11.1.2`'s head is `cure-release-11.1.2.patch` (sha256
`5917a549…`; 1,065 in, 169 out). The head moved during the round:
`~/Programming/.glass-release-1112`'s log reads 0f76cef5b (dock-frames, 12:23 today) over
the pointer-light 697e7b750, over the carousel's 980ecba68. The variant is cut against
0f76cef5b and takes dock-frames' `ownTrigger` as the popover's anchor (Beside the other
lanes). Round 5's patch, variant and record are in git at 7522f955f. Nothing on any branch
was touched.

### What round 6 changes

#### B1. A pick in a sub-menu

**Where it started.** The leaving popper counted focus "in the content" as
`content().contains(el)`. A sub-menu's plate is portaled on its own, so its rows were not in
the menu's plate. For a pick in a sub-menu the close handed nothing to the trigger; at the
unmount glass prevented reka's return while the row still held focus; and focus fell to
`body` when the plates had gone (the critic's `sub` cells, 24/24 in each engine). The
sub-menu's plate was also live through its leave, so an Enter 60 ms after the pick picked
the row again, on v11.1.1 as well.

**The cure.**
- `own(el)` reads the node in the content that holds `el`: `el` itself, or, for a node in a
  sub-menu's plate (`[data-slot="menu-sub-content"]`), the row that opened that plate, which
  reka names in its `aria-labelledby`, read again for a sub-menu opened from a sub-menu.
  The close hands focus to the trigger when it is in the content or in such a plate, and
  the unmount counts focus left there as lost. A reopen puts focus on the row that opened
  the sub-menu (Export), since the sub-menu stays closed.
- `DropdownMenuSubContent.vue` binds `inert` while its menu is closed, read from the menu
  root the family already provides, so a key or a press in the leave reaches none of its
  rows.

A ContextMenu's sub-menu is the same part. With no trigger, focus goes back to where it was
at the open, as round 5's ContextMenu does: the button when the ContextMenu key opened it,
and in WebKit `body` when a right click did, since a click there does not focus a button.

**What it leaves.**
- A sub-menu closed on its own (ArrowLeft, or the pointer leaving it) takes presses through
  its own leave, as on 11.1.1: reka keeps the sub-menu's open state to itself.
- If the menu reopens while its sub-menu still leaves, that plate is live again for the
  rest of its leave, beside the menu's plate rather than under the trigger.
- The selector names the menu's sub-menu plate in a helper the Select and the popover
  share; neither of them has one.

#### The should-fix items

- **A scroll in the frame after a re-lay.** Round 5's latch took each frame's read in a
  frame later unless a scroll came between, so a scroll set one frame after a re-lay
  carried the re-lay for the menu and the Select (the critic's `SCROLL_N=3` cells, 30 px).
  Now the latch keeps the scroll offsets of every box that holds the anchor's element, the
  document's root included, as they stood at the last scroll event it took. A frame's read
  is taken in at once unless those offsets have moved since: a scroll moves its box before
  its event reports, so that read waits for the event, which carries the travel. In either
  order of the frame callbacks a re-lay is taken in at the next frame, and a scroll a frame
  later carries only itself (32/32 in Chromium, 24/24 in WebKit). What is left: a re-lay
  and a carrying scroll set in the same frame still mix; the guard refused the cell that
  would have read it (`SCROLL_N=2`, Readings).
- **The glide under reduced motion.** Not changed, and now said in SITES.md. A reopen while
  the plate leaves glides it to its trigger at either motion, a third of the way each frame:
  about 13 frames for 30 px, some 200 ms at 60 Hz and 100 ms at 120 Hz, since it counts
  frames. Under reduced motion that is travel, which the scope's reduced-motion rows rule
  out. The reduced form is not built: a fade at the trigger's place is the candidate, and
  it waits on the owner's answer to those rows. Until then this is a known gap.

#### The notes

- **A force-mounted popper's loop.** Not changed. The loop ends when the content unmounts,
  so a consumer's `force-mount` on `PopoverContent` or `DropdownMenuContent` keeps it reading
  the anchor's box every frame while the page lives, and a reopen glides from the box held
  since the close. No consumer and no glass part force-mounts either.
- **colour's reka in WebKit.** The Dialog's and the Sheet's `leave-finished` code is round
  2's but for comments (`held-leave.ts`, the Dialog's and the Sheet's calls, the detent
  engine's edge; compared hunk by hunk with the patch at 461ea638f). So round 2's WebKit
  read on colour's reka 2.11 stands for it: the dialog 199 to 214 ms after the close, the
  right-side drawer 270 to 275 ms and 223 to 226 ms reduced, one frame after the last
  painted frame but for two cells at two (`harness/r2/logs/cure211-webkit-lf-*`). SITES.md
  gives colour those, and Chromium's from the same build.

#### What did not change

`held-leave.ts`'s code, the Dialog's and the Sheet's `leave-finished`, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule, both popover files, the modal
Popover's hold and SelectContent are round 5's. SelectContent's hunks stay 14 lines in and
2 out.

### Readings

The harness is `harness/r6/`. `build.sh` is the round-5 critic's (`critic5/build.sh`) with
round 6's page (`harness/r6/app`, at `?rl=1&c3=1`): the critic's page, whose `s=menusub` is
a DropdownMenu with an Export sub-menu as colour's palette card cascades it, plus
`s=ctxsub`, the same sub-menu on a ContextMenu over a button. `probe6s.mjs` is the critic's
`probe5s.mjs` with the ContextMenu's cells: opened by a `contextmenu` event on the focused
button (as the ContextMenu key does), ArrowDown twice to Export, ArrowRight, or by a right
click for `mouse`. A ContextMenu cell is green when focus ends where it was at the open,
with one pick. The relay cells run on the critic's `probe5r.mjs` (`SCROLL_N` sets the
scroll's frame; the re-lay is in the leave's second frame callback), the rest on round 5's
`probe5.mjs`, round 4's `probe-c3.mjs`, round 2's `probe.mjs` and the critic's
`probe5c.mjs`, all through `run.sh`, against this round's builds. Every cell runs light and
dark, normal and reduced motion. One browser per run and a context per cell, each closed in
`finally`; the preview server is a child of the guarded run and stops on exit; one heavy
run per seat (`seat.sh`). Verdicts: `sum6.py`, `harness/r5/sum5.py`, `harness/r4/sum-c3.py`
and `harness/r2/sum2.py`.

The demo builds are of 12:10, after the last source edit; only the tests' line wrapping
changed after them. The units, the typecheck and the critic's two unit cells ran on the
final trees.

#### Chromium

| witness | v11.1.1 | round 5 | round 6 |
|---|---|---|---|
| `sub`, a pick in the Export sub-menu by Enter, a click, or Enter and Enter again 60 ms later; non-modal and modal | `key` and `mouse` 16/16 (focus on the row through the leave, the trigger 206 to 328 ms after the pick); `twin` 0/8 (picked twice) | 0/24 (`body`; the critic's logs) | 24/24 (focus on the trigger from the close, 5 to 10 ms after an Enter; `twin` reopens the menu on Export, one pick) |
| `ctxsub`, the same on a ContextMenu | `key` and `mouse` 16/16; `twin` 0/8 (picked twice) | not read | 24/24 (focus on the button from the close; one pick) |
| `relay`, a 30 px re-lay, then a 120 px page scroll one frame later (`SCROLL_N=3`); the trigger in a fixed bar and in the page; Select, menu, Popover, modal Popover | 0/32 (30 px) | 16/32 (the menu and the Select 30 px; the critic's logs) | 32/32 (0 px; the popovers' own exit 8) |
| `relay`, the scroll two frames later | 0/32 (30 px; the round-4 critic's logs) | 32/32 | 32/32 (0 px; 8) |
| `relay`, the re-lay and the scroll in the same frame (`SCROLL_N=2`) | | | not run: the guard refused the chunk at 13:04 (free disk under 40 GB) |
| `ariahid`: Select at 1440 and at 390, modal menu by Escape and by a pick, modal Popover, non-modal menu | 24/24 green (focus in the plate) | 24/24 | 24/24 (0 frames) |
| `ctx`, `vbox`, `dlgsel` | 0/4, 4/4, 4/4 | 4/4 each | 4/4 each |
| `glide`: Select, both menus, both popovers | 0/20 (30 px) | 20/20 | 20/20 (10 to 10.3 px; ends on its trigger) |
| `sticky`, `sbox`, `scroll`: Select, menu, Popover, modal Popover | 48/48 | 48/48 | 48/48 (0 px; the popovers' 8) |
| `move` | 0/16 (30 px) | 16/16 | 16/16 |
| `stale` | 16/16 (trigger) | 16/16 | 16/16 (trigger) |
| `tab` | 0/20 | 20/20 | 20/20 (next) |
| `steal2` | 8/20 | 20/20 | 20/20 (field) |
| `sheetsteal`, 390 | 0/4 | 4/4 | 4/4 (field) |
| `kbd`, a key at 60, 130, 180 ms | 0/48 | 48/48 | 48/48 |
| `kbdpick`, Enter and Space | 25/25 read, 11 unread (round 2) | 24/24 | 24/24 |
| `tap`: the Select's sheet form, the menus, the modal Popover, after Escape or a tap above, at 60, 130, 180 ms | 48/96 (round 1) | 96/96 | 96/96 |
| `over`, where the leaving menu stood | 0/48 | 48/48 | 48/48 |
| `press`, the page under the leaving modal Popover | 0/12 | 12/12 | 12/12 |
| `halo`: a fade of `--sheet-fade` | 0/4 | 4/4 | 4/4 |
| `halo`: a fade of the plate's `opacity` | 0/4 | 0/4 | 0/4 (the frost stays at 1; reduced, the arrival dips 0.16 to 0.19) |
| lf, every surface, reka 2.10.1 | 76/84 (round 1) | 100/100 | 100/100: 80 one frame after the last painted frame, 8 two; motion off 12 |
| `dlghide`: a modal menu, a non-modal menu and a ContextMenu whose pick opens a modal Dialog | 20/20 | 20/20 | 20/20 (the page hidden on every frame; the Select's variant opens no Dialog on any tree) |

The v11.1.1 and round 5 columns are this round's reads on `trees/r6-base` where a cell is
new, and otherwise the critic's logs (`critic5/logs`) and round 5's record.

#### WebKit

Two guarded `--exclusive webkit` runs (`wk.sh a` and `b`), each taking the seat once it held
the lock; not refused or stopped. Each cell is bounded at 30 s. The Select at 1440 opened by
a mouse is skipped: the probe's click on its trigger times out in WebKit on every tree,
rounds 1 to 6; opened from the keyboard it reads.

| witness | v11.1.1 | round 6 |
|---|---|---|
| `sub`, non-modal and modal | `key` and `mouse` 16/16 (the trigger 221 to 379 ms after the pick); `twin` 0/8 (picked twice) | 24/24 (focus on the trigger from the close, 5 ms after an Enter; `twin` reopens the menu on Export) |
| `ctxsub` | `key` and `mouse` 16/16 (`mouse` ends on `body`, where focus was at the open); `twin` 0/8 | 24/24 (`mouse` hands focus to `body` at the close, where it was at the open) |
| `relay`, `SCROLL_N=3`: menu, Popover, modal Popover; fixed bar and page | 0/6 (29 to 30 px; read in part `b`, below) | 24/24 (0 px; the popovers' 8) |
| `relay`, the scroll two frames later | 0/24 (the round-4 critic's logs) | 24/24 (0 px; 8) |
| `ariahid`: Select at 1440 and at 390, modal menu by Escape and by a pick, modal Popover, non-modal menu | 24/24 green (focus in the plate) | 24/24 (0 frames) |
| `ctx` | 0/4 (Enter picks the row) | 4/4 |
| `stale` | 16/16 (trigger) | 16/16 (trigger) |
| `tabopt`, Option-Tab 60 ms after Escape | 0/20 | 20/20 (next) |
| `kbd`, a key 60 ms after Escape | 0/16 | 16/16 |
| `kbdpick` | 24/24 | 24/24 |

The v11.1.1 column below `sub` and `ctxsub` is round 5's record, but for the one-frame
relay. In part `a`, v11.1.1's one-frame relay timed out waiting for the page to boot on all
24 cells (the cure's, read just before in the same run, booted on every cell); part `b`
read six of them again, and they booted and read 29 to 30 px. I did not find why the
first run's pages did not boot.

Part `a`'s script printed a syntax error after its last cell: I edited `wk.sh` while it
ran, to add part `b`'s retry. Every cell of part `a` had been read and logged by then.

### Units and checks

On `trees/r6-cure`: the `_shared`, dialog, sheet, popover, select, menu, tooltip, toast,
route-motion and motion suites pass, 51 files and 334 tests, and `vue-tsc -p
tsconfig.src.json` passes (`logs/units-r6-cure.log`, `logs/tsc-r6-cure.log`). The
round-4 critic's two unit cells, `relay-scroll.test.ts` and `hidden-focus.test.ts`, pass
on the cure (`logs/units-r6-cure-critic4-cells.log`); they were copied in to run and
removed after. The four new or changed cases in `leaving-popper.test.ts` fail on round 5's
source and pass on this round's: the one-frame re-lay, the scroll order, the sub-menu's
plate, and glass's DropdownMenu with a sub-menu.

### Beside the other lanes

`harness/r6/compose6.sh` is round 5's scratch-index check (no tree is touched): the patch
on `v11.1.1` alone, then beside each lane's patch in both orders, with `git apply` (no
fuzz). Read with the final patch (`harness/r6/logs/compose-v1111.txt`), against each patch
as it stands now: phone-scroll's round 7 (`cure-round7.patch`, Nov 29 16:09, `7a11849e…`)
and its `cure.patch` (Nov 29 20:18, `6bc97806…`), `scrim.patch` (Nov 23), colour-mix (Nov
24), overflow v12 (Nov 28 18:29), dock-frames' `cure-11.1.2.patch` (Dec 1 11:33,
`89d20ea8…`, new since round 5), carousel's `cure.patch` (Nov 29 16:03, `4bd87d2f…`),
atlas-rows' `cure.patch` (Nov 28 16:32) and repin-ink's (Nov 29 03:51).

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure, round 7 and Nov 29 20:18 | no, either order | `dialog/DialogContent.vue`, `popover/Popover.vue`, `popover/PopoverContent.vue`, `sheet/SheetContent.vue`, as in round 5 |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none |
| dock-frames | both orders | none (it touches `PopoverContent.vue` and `reveal.css` in other hunks) |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue`, as in round 5 |
| repin-ink | both orders | none |

This round's hunks are in `leaving-popper.ts`, `held-leave.ts` (both new files), the
menu's two content files and the test, and no lane's patch touches those lines. No lane
touches `DropdownMenuSubContent.vue`. SelectContent's hunks are round 5's.

**The release variant.** I first cut it on 697e7b750, the head at noon: a fresh archive of
the head (`trees/r6-rel`), round 5's variant (`2da5a406…`, which applies to it clean), then
this round's change over round 5 (`harness/r6/delta-r5-r6.patch`), which applies clean too,
since 697e7b750 touches none of the delta's files. That tree typechecks and passes the
suites above with the command suites (56 files, 351 tests). That form is kept as
`harness/r6/variant-r6-697e7b750.patch` (`0fa298bd…`); it applies to 697e7b750, 980ecba68
and c61bad04b.

The head then moved to 0f76cef5b, dock-frames' commit, which touches `PopoverContent.vue`
and `reveal.css` in other hunks and gives the popover `ownTrigger`: its own trigger, read
from the popover's root, or nothing under a `PopoverAnchor` or a `reference`, the same
reading as this patch's anchor getter. `cure-release-11.1.2.patch` is cut on it
(`trees/r6-rel2`): the 697e7b750 form, which applies clean, with the latch's anchor as
`() => props.reference ?? ownTrigger.value`, one line where the getter was six, as round 5
foresaw. It applies with `git apply --check` to a fresh archive of 0f76cef5b and to the
release checkout (checked, not applied; `harness/r6/logs/apply-checks.txt`). It applies by
text to 697e7b750 and 980ecba68 too, but `ownTrigger` exists only from 0f76cef5b, so those
heads take the 697e7b750 form. `trees/r6-rel2` typechecks, and the popover contract and
`leaving-popper.test.ts` pass (23 tests, under `--light`); the guard refused the full
suites there (free disk under 40 GB). Its `leaving-popper.ts`, `held-leave.ts`, both menu
content files, `Popover.vue` and `leaving-popper.test.ts` are the patch's, byte for byte;
`PopoverContent.vue` differs by the anchor line and dock-frames' own lines, and
`reveal.css` by dock-frames' lines only. Round 4's and round 5's resolutions stand:
`haloStyle` keeps atlas-rows' `zIndex` and takes `fadeOf`, atlas-rows' Select block gives
way to the leaving popper, and `detents/use.ts` takes `EXIT_EDGE` after the head's
`INTERACTIVE` block.

**Beside phone-scroll's round 7, merged** (`trees/r6-m7`,
`harness/r6/merged-over-phone-scroll.patch`, `28f38197…`). A fresh archive of 697e7b750,
phone-scroll's round 7 applied with `patch -p1 -F0`, round 5's merged patch (`d8d3ab6c…`,
which applies to it clean), then the same delta, which applies clean. The merged tree
typechecks and passes 59 files, 371 tests. The merged form applies over phone-scroll's
round 7 and over its Nov 29 20:18 patch on fresh archives of 0f76cef5b
(`apply-checks.txt`). It keeps the patch's anchor getter; on 0f76cef5b the variant's one
line can take its place. `EXIT_EDGE` stays in `detents/use.ts`, in the variant and in the
merged form. The delta touches none of the three files that conflict beside phone-scroll
(Popover.vue, PopoverContent.vue, SheetContent.vue), so round 5's merge notes, below, hold
as they were; the merged tree's menu content file differs from the patch's only by
phone-scroll's own lines.

### The sites

#### value.js's four sites, by their records' cells

No site was built on the cure but daraksha, for its bytes. Each record's cell is rebuilt on
the harness pages with the site's shape. This round adds:
- **colour** (reka-ui 2.11.0 on origin/master b447e4304): the palette card's menu
  (`PaletteCardMenu.vue`) at a desk cascades Export as a `DropdownMenuSub`, non-modal, with
  no `close-auto-focus` of its own; its export rows close the menu when picked. That is
  `sub`: a pick by Enter or a click leaves focus on the card's menu button from the close,
  and an Enter in the leave reopens the menu instead of picking again. reka 2.11's sub-menu
  names its opener the same way (`aria-labelledby` on the plate, the trigger's `id`; read
  in its source), so colour's reka reads the same (not in a browser). The dialog's and the
  drawer's `leave-finished` figures are now colour's reka in both engines (The notes).
- **keyframes**: unchanged from round 5. The easing picker's own box (`EasingField.vue`,
  pinned to the screen's top with the trigger as `contextElement`) holds through a scroll
  of the pane (`vbox`, 4/4); its scroll mark reads the trigger's boxes.
- **fourier**: the dock menus re-laid by a section pick, then `<main>` scrolling: `relay`
  with the scroll one or two frames after the re-lay, 0 px.
- **daraksha**: the bytes below; no sub-menu, no ContextMenu.

I searched value.js (b447e4304), keyframes.js (64535530), fourier-analysis (8fa4188),
daraksha (2ae018b) and sci-report (bbcbd503) at origin/master, and atlas's live line at its
head, for `DropdownMenuSub` and `ContextMenu`: the palette card's menu is the one use.

#### atlas, by reading (live line `u/lv-atlas`, 13f7c6e, glass ^10.1.0)

Rounds 2 to 5's readings stand. atlas uses no sub-menu and no ContextMenu, and gives no
popper a box of its own.

### Bytes

The library build (`vite build`) of v11.1.1 and of the cure, each built file gzip -9
(`tools/bytes.py`; `harness/r6/logs/budget/lib-bytes.txt`).

| module | v11.1.1 | round 5 | round 6 |
|---|---|---|---|
| `popover.js` | 2,038 | 2,978 | 2,977 |
| `leaving-popper.js` | | 1,138 | 1,255 |
| `held-leave.js` | | 1,524 | 1,524 |
| `motion.js` | 3,973 | 2,632 | 2,632 |
| `menu.js` | 3,489 | 3,670 | 3,702 |
| `select.js` | 3,507 | 3,619 | 3,619 |
| `sheet.js` | 5,237 | 5,319 | 5,319 |
| `DialogContent.js` | 2,271 | 2,269 | 2,269 |
| all JS | 343,506 | 346,143 (+2,637) | 346,295 (+2,789) |
| `styles/glass/reveal.css` | 995 | 1,054 | 1,054 |
| `components/sheet/styles.css` | 1,794 | 1,818 | 1,818 |

Round 6's JS is 152 B over round 5's: the leaving popper 117 B (the sub-menu reading and
the scroll mark), the menu 32 B (the sub-menu's `inert`). The stylesheet keyframes embeds
grows by 358 bytes, 66 gzipped, as in rounds 2 to 5.

**daraksha** (origin/master b32d598, round 5's), built with `vite-ssg build` on a copy of
the cure's glass package through its own `scripts/check-budget.mjs` (round 2's
`harness/r2/daraksha/` scripts, run by `harness/r6/bytes6.sh`). Its tree's modules are
links to those of the `daraksha-wt/deploy-cur` worktree (at b32d598, read only), one link
per package, with glass seated as a copy in the tree's own `@mkbabb` folder. The v11.1.1
build is round 5's: the same daraksha commit and the same glass base. daraksha's
origin/master moved at 12:22 to 2ae018b, a palette colour (6 files, 8 lines, no dependency
change); not built on it.

| set | cap | v11.1.1 | round 5 | round 6 |
|---|---|---|---|---|
| Scripture (eager) | 133,120 (130 KB) | 129,875 | 129,905 | 129,895 (3,225 under) |
| Total JS | 501,760 (490 KB) | 495,164 | 496,929 | 497,049 (4,711 under) |
| `check-budget.mjs` | | pass | pass | pass |

The eager entry does not grow: the static closure of `dock`, `tooltip` and `motion-core`
is the same 39 modules and 52,663 B gzip, and every module in daraksha's entry chunk renders
to the same size (671,061 B in all; `entry-diff.txt`). Script in all grows by 1,885 B over
v11.1.1, most of it the popover chunk (+1,423 B).

### Not run

- **The sites themselves.** No value.js site was built on the cure; daraksha was built for
  its bytes only. Each is read through the harness cells named under The sites, atlas by
  reading.
- **reka 2.11 in a browser.** Not built this round; its sub-menu's labelling, its
  `useHideOthers` and its menus' close order were read in its source. colour's dialog and
  drawer figures are round 2's build on reka 2.11, whose `leave-finished` code is this
  round's.
- **Refused by the guard** (free disk under 40 GB from 13:01; it clears above 60 GB): the
  same-frame relay (`SCROLL_N=2`) in Chromium, and the full suites on `trees/r6-rel2`. Each
  was stopped there and not tried again.
- **WebKit, in part.** WebKit read `sub`, `ctxsub` and the one-frame relay on both trees,
  and `ariahid`, `ctx`, the two-frame `relay`, `stale`, `tabopt`, `kbd` and `kbdpick` on
  the cure. The Select at 1440 opened by a mouse times out in the probe in WebKit on every
  tree, so its `relay` cells skip there. The rest of round 5's suites stand on round 5's
  WebKit reads: none of this round's changes touches when a surface lets go, the
  stylesheet, the hold or the Select.
- **A screen reader, Safari, a device.** None. The hide is read as attributes, and in
  Chromium as the focused node's accessibility record (`ariahid`).
- **The merged tree and the release variant in a browser.** Their leaving popper and menu
  parts are the patch's, byte for byte; their typechecks pass, and their units as above.
- **No witness** for a sub-menu closed on its own, for a sub-menu of a sub-menu (the unit
  case reads one level; the reading recurses), or for a force-mounted popper.

### Trees and the harness

`harness/r6/` holds this round's page (`app/`), its probe (`probe6s.mjs`) and reader
(`sum6.py`), the scripts (`build.sh`, `builds.sh`, `run.sh`, `ch.sh`, `wk.sh`,
`units.sh`, `compose6.sh`, `apply-checks6.sh`, `bytes6.sh`, `seat.sh`, `serve.sh`), the
round's patch as cut (`cure-r6.patch`, the same as `cure.patch`), its change over round 5
(`delta-r5-r6.patch`), the variant as cut (`variant-r6.patch`, the same as
`cure-release-11.1.2.patch`) and its 697e7b750 form (`variant-r6-697e7b750.patch`), the
merged form (`merged-over-phone-scroll.patch`) and every log (`logs/`, `logs/budget/`).
The relay cells run on the round-5 critic's `critic5/probe5r.mjs` and the `dlghide` cells
on its `probe5c.mjs`, through `run.sh`.

The trees are plain directories under `trees/`, each its own git root: `r6-base`
(v11.1.1), `r6-cure`, `r6-rel` (697e7b750 with the variant's first form), `r6-rel2`
(0f76cef5b with the variant), `r6-m7` (697e7b750, phone-scroll's round 7, the merged form),
each with `node_modules` linked to the main checkout, and `r6-daraksha` (b32d598, its
modules linked as above). I deleted none of them: the session's permission check refused
the removal of `r6-daraksha`, `r6-rel`, `r6-m7` and the two library builds at 13:08, and I
did not try another way. They are left for the owner to delete, about 190 MB with their
builds, and none is in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their readings are all in
`harness/r6/logs`. The round-3 critic's trees (`trees/c3-*`) and the round-5 critic's
(`trees/c5-*`) are not this seat's and were left as they were. To read again: archive
`v11.1.1` without `docs/` into `trees/r6-base` and `trees/r6-cure`, apply `cure.patch` to
the second, and build each with `harness/r6/build.sh`.

---

## Round 5, as it stood

Round 5's record as it stood when its critic read it, unchanged below but for its
headings, one level down. Round 4's record, with round 3's and round 2's, is in git at
b172bf7e3; round 5's patch, variant and record at 7522f955f.

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `481f0d74…`): 15 files, 974 lines in and 147
out (865 and 38 with `git diff -w`).

| round | in | out | source in | source out | tests in |
|---|---|---|---|---|---|
| 2 | 897 | 146 | 509 | 142 | 388 |
| 3 | 886 | 147 | 515 | 143 | 371 |
| 4 | 909 | 149 | 507 | 145 | 402 |
| 5 | 974 | 147 | 504 | 143 | 470 |

The source is 3 lines in and 2 out under round 4's. This round's mechanism takes about 35
lines of code in `leaving-popper.ts` (the frame read, the scroll rule, the glide, the hide's
lift, the return with no trigger); the rest came out of comments across the patch, each
said once and shorter:
- `leaving-popper.ts` is 155 lines (round 4: 126), its comments 19 lines (round 4: 25),
  and the latch's type is one line;
- `held-leave.ts`, the hold's and the panel's notes in `PopoverContent.vue`, the menu's
  and the Select's notes, the detent engine's edge, both stylesheets' notes and the
  sheet's root are shorter;
- in `SheetContent.vue` and `Popover.vue` a comment the patch changed keeps its v11.1.1
  line and adds one, so each takes a line out of both counts.

The tests are 68 lines over round 4's: the latch's re-lay and scroll cases, the glide, the
hide's lift and its return, and the return with no trigger. 92 of the patch's added lines
run past prettier's 88 columns, the longest 115 (round 4: 90 and 114); CI runs no formatter.

The release variant against `release/11.1.2`'s head (697e7b750, the pointer-light commit
over the carousel's 980ecba68) is `cure-release-11.1.2.patch` (sha256 `2da5a406…`; 975 in,
168 out). Round 4's patch, variant and record are in git at b172bf7e3. Nothing on any branch
was touched.

### What round 5 changes

#### B1. A re-lay, then a scroll

**Where it started.** On a scroll the latch moved the held box by the trigger's travel since
the last read, and the last read was the close's, so a re-lay during the leave was carried
at the next scroll anywhere on the page, in one frame (the critic's `relay` cells, 28 to 30
px; fourier's dock, re-laid by a section pick and then left beside `<main>` as `<main>`
scrolls to the section's place).

**The cure.** While the content is mounted, the latch reads the anchor's box once a frame,
so a re-lay is taken in and moves the plate 0 px. On a capture `scroll` whose target holds
the anchor's element, the held box moves by the anchor's travel since the last read taken
in; a scroll of any other box moves nothing, in the same frame as a re-lay too (the critic's
unit cell, and fourier's `<main>`, which does not hold the dock). The sticky, scroll-box,
page and fixed-dock cases keep round 4's rule: across a scroll the travel is the trigger's
own. The loop and the listener end the frame after the content has gone, at a reopen's
end, or at the unmount.

**Found while building it.** The first build took each frame's read in at once. Its
`relay-flow` cells held the two popovers 119 px off their trigger. A popover's close
reaches glass one render after reka's (its `open` is the root's prop), so a frame callback
the page starts at the close runs ahead of the latch's in every frame. The probe scrolls in
that callback: the scroll moves the trigger at once, but its event reports only in the next
frame, and the latch's read in between took the scroll in as a re-lay. So a read is taken
in a frame later, unless a scroll came between. The readings below are that build's.

**What it leaves.** A re-lay and a scroll that carries the trigger, set within one frame of
each other, still mix, as does a re-lay under a scroll that runs every frame (a trigger
carried by a smooth scroll while it re-lays): the box takes the re-lay. No cell and no site
found does that; fourier's pick re-lays a dock that `<main>`'s scroll does not carry.

**A consumer's own box.** The latch reads the anchor's own box, not its element's: a box
the consumer pins (keyframes' easing picker in the short layout, pinned to the screen's
top) moves only as that box moves, and on a scroll that is its own rule (`vbox`).

#### B2. The trigger leaves reka's hide as focus lands on it

**Where it started.** reka's Select and modal menu hide the page beside the content
(`useHideOthers`, `aria-hidden="true"` on every node off the content's line) until the
content unmounts. Round 4's close moved focus to the trigger at once, so for the whole leave
(12 to 29 frames, 175 to 228 ms) the focused node sat under `aria-hidden`.

**The cure.** Where the close moves focus to the trigger (or, with none, to where it was at
the open), it first lifts `aria-hidden` from that node and its ancestors, and only from
those that reka's hide marked (`[aria-hidden="true"][data-aria-hidden]`; the aria-hidden
package marks every node it hides). A reopen while the content is still mounted puts the
same attributes back, so a reopened list hides the page as before; reka's undo at the
unmount finds them clear. Nothing else of the hide moves: a Select inside a modal Dialog
keeps the Dialog's hide of the page, which is on nodes off the trigger's line (`dlgsel`).
reka 2.11's `useHideOthers` is the same code over the same package (read in colour's
worktree), so colour's Select reads the same (not in a browser).

#### B3. colour's figure

SITES.md's colour line gives Chromium's figures for colour's reka 2.11 (rounds 1 and 3) and
WebKit's on the release's reka 2.10.1 (round 4's merged tree): the dialog 209 to 225 ms and
the drawer about 300 ms. This round changes no line of the code those figures read.

#### The should-fix items

- **The reopen after a moved trigger glides.** A reopen while the plate leaves keeps the
  held box and moves it a third of the way to the anchor each frame, a new box each frame
  for floating-ui to place, then lets go within 0.2 px: about 13 frames for 30 px, its
  largest step 10 px (`glide`; v11.1.1 steps 30 px in one frame at the re-lay, round 4 at
  the reopen). It runs under reduced motion too: the plate goes to its trigger either way,
  and the glide spreads that travel over the frames.
- **The ContextMenu's focus.** With no trigger, the leaving popper hands focus to the
  element focused at the open, the one reka's focus scope returns to, at the close and at
  the unmount (`ctx`). The menu's content is now read through a template ref, so the
  context menu's resolves (it has no content id).
- **ROOT's B1 text** is B1 above.

#### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule, the modal Popover's hold and
SelectContent's code are round 4's; only comments changed there. SelectContent's hunks are
14 lines in and 2 out (round 4: 15 and 2).

### Readings

The harness is `harness/r5/`. `build.sh` builds each tree's demo with two pages: round 2's
(`harness/r2/app`, at `?rl=1`) and round 5's (`harness/r5/app`, at `?rl=1&c3=1`: the round-4
critic's page with a ContextMenu over a button, a Select inside a modal Dialog, and a
Popover placed against a box pinned to the screen's top). `probe5.mjs` is the critic's
`probe4.mjs` pointed at that page, with four suites:
- `glide`: open from the focused trigger, Escape; the trigger re-laid 30 px in the leave's
  second frame and the surface reopened from it in the eighth. The plate's largest one-frame
  step while it paints, and where it ends against its trigger (green: reopened, no step over
  12 px, and its offset from the trigger within 2 px of the offset at the open);
- `ctx`: the ContextMenu opened by a `contextmenu` event while its button has focus (as the
  ContextMenu key does), ArrowDown, Escape, Enter 60 ms later; where focus is on every frame
  of the leave, and what was picked;
- `dlgsel`: the Select inside the modal Dialog, opened from its focused trigger, ArrowDown,
  Escape; on every frame, focus against the hide, and the page's field (outside the
  Dialog) under the Dialog's hide;
- `vbox`: the pinned Popover closed, the page scrolled 120 px in the leave's second frame;
  the plate's travel on the screen.

The round-3 critic's suites run on round 4's `probe-c3.mjs`, round 2's on its `probe.mjs`,
all against this round's builds. Every cell runs light and dark, normal and reduced motion.
One browser per run and a context per cell, each closed in `finally`; the preview server is
a child of the guarded run and stops on exit; one heavy run per seat (`seat.sh`). Verdicts:
`sum5.py`, `harness/r4/sum-c3.py` and `harness/r2/sum2.py`.

The v11.1.1 and round 4 columns of `relay` and `ariahid` are the round-4 critic's logs
(`critic4/logs/c4-base-*`, `c4-cure-*`), read with the same page and probe; the new suites'
v11.1.1 and round 4 columns were read this round on `trees/r5-base` and `trees/r5-r4`. The
cure's cells below ran on its build of 21:00, before the menu's template ref moved beside
`:inert` (the same binding, one line lower) and the last comment trims, which the build
strips. The final patch was built again at 22:10 and read in Chromium for `relay`,
`ariahid`, `glide`, `ctx`, `dlgsel`, `vbox`, `stale` and `tab`: 124/124, each cell's values
the same as the 21:00 build's (`logs/final-chromium-*`). The unit suites and the typecheck
ran again on the final trees (22:07), and the critic's two unit cells pass on the final
cure (`logs/units-critic4-cells.log`).

#### Chromium

| witness | v11.1.1 | round 4 | round 5 |
|---|---|---|---|
| `relay`, a 30 px re-lay, then a 120 px page scroll: the trigger in a fixed bar; Select, menu, Popover, modal Popover | 0/16 (30 px) | 0/16 (29 to 30 px) | 16/16 (0 px; the popovers' own exit 8) |
| `relay`: the trigger in the page | 0/16 (30 px) | 0/16 (29 to 30 px) | 16/16 (0 px; 8) |
| `ariahid`, frames of the leave with focus on a trigger under `aria-hidden`: Select at 1440 and at 390, modal menu by Escape and by a pick | 16/16 green (focus in the plate) | 0/16 (22 to 29 frames, 182 to 228 ms) | 16/16 (0 frames; focus on the trigger) |
| `ariahid`: modal Popover, non-modal menu | 8/8 | 8/8 | 8/8 |
| `dlgsel`, a Select inside a modal Dialog | 4/4 (focus in the plate; the field hidden) | 0/4 (focus on the trigger under the hide) | 4/4 (the trigger out of the hide; the field hidden every frame and after; the Dialog open) |
| `ctx`, a ContextMenu, Enter 60 ms after Escape | 0/4 (focus in the plate; Enter picks the row) | 0/4 (24 to 27 frames on `body`) | 4/4 (focus on the button from the close; nothing picked) |
| `glide`, a reopen after a 30 px re-lay: the largest step | 0/20 (30 px, at the re-lay) | 0/20 (30 px, at the reopen) | 20/20 (10 px; ends on its trigger) |
| `vbox`, a box pinned to the screen's top, the page scrolled in the leave | 4/4 (0 px; 8) | 0/4 (120 to 128 px) | 4/4 (0 px; 8) |
| `sticky`, `sbox`, `scroll`: Select, menu, Popover, modal Popover | 48/48 (0 px; 8) | 48/48 | 48/48 (0 px; the popovers' 8) |
| `move`, the trigger re-laid 30 px | 0/16 (30 px) | 16/16 | 16/16 (0 px; 8) |
| `stale`, a press outside, then a pick or Escape | 16/16 (trigger) | 16/16 | 16/16 (trigger) |
| `tab`, Tab 60 ms after Escape | 0/20 | 20/20 | 20/20 (next) |
| `steal2`, a click into the field 100 ms after Escape | 8/20 | 20/20 | 20/20 (field) |
| `sheetsteal`, 390 | 0/4 | 4/4 | 4/4 (field) |
| `kbd`, a key 60 ms after Escape | 0/16 | 16/16 | 16/16 |
| `tapout`, 390: where focus ends | the Select and the modal Popover on the trigger, the non-modal pair on `body`, 16/16 | the same | the same, 16/16 |
| `mdlgk`, a menu item that opens a Dialog | focus in the Dialog, 4/4 | the same | the same, 4/4 |
| `sheetpop`, a Popover inside a Sheet | the popover goes, the sheet stays, nothing pressed, trigger, 4/4 | the same | the same, 4/4 |

In `dlgsel` focus sits in the plate for the close's first frames before it moves to the
trigger, and there the plate reads under an `aria-hidden` ancestor, on v11.1.1, round 4
and round 5 alike; the cell's verdict reads the trigger, and this patch does not touch the
plate's attributes.

Round 2's suites on the cure:

| witness | v11.1.1 | round 4 | round 5 |
|---|---|---|---|
| `kbd`: Select, menus, modal Popover, a key at 60, 130, 180 ms | 0/48 | 48/48 | 48/48 |
| `kbdpick`: Select and menus, Enter and Space | 25/25 read, 11 unread (round 2) | 24/24 | 24/24 |
| `tap`: the Select's sheet form, the menus, the modal Popover, after Escape or a tap above, at 60, 130, 180 ms | 48/96 (round 1) | 96/96 | 96/96 |
| `over`: where the leaving menu stood | 0/48 | 48/48 | 48/48 |
| `press`: the page under the leaving modal Popover | 0/12 | 12/12 | 12/12 |
| `move`: the menu's trigger re-laid 30 px | 0/12 (30 px) | 12/12 | 12/12 (0 px) |
| `focus-pop`: the page held while open, live from the close | 0/4 | 4/4 | 4/4 (10 of 10 Tabs in the plate; the trigger after) |
| `inner-pop`: the Select inside the modal Popover | 4/4 | 4/4 | 4/4 |
| `halo`: a fade of `--sheet-fade` | 0/4 | 4/4 | 4/4 |
| `halo`: a fade of the plate's `opacity` | 0/4 | 0/4 | 0/4 (the frost stays at 1; reduced, the arrival dips 0.28) |
| lf, every surface, reka 2.10.1 | 76/84 (round 1) | 100/100 | 100/100: 78 one frame after the last painted frame, 10 two; motion off 12, at 0 to 2 ms |

The edge cells (read, not judged by `sum2.py`) read as in round 4: a click beside the open
modal Popover lands on the clear layer and presses nothing; the page held while it is open
scrolls again in the leave (400 of 400 px); the plates hold at 0 px when their trigger moves
30 px; the detented Sheet's frost is 84 px taller than its plate. One changes: round 2's
`reopen-menu-phone`, the menu reopened after its trigger moved, now steps at most 10 px a
frame (round 4: 30), the glide.

#### WebKit

One guarded `--exclusive webkit` run (`wk.sh`) took the lock at 21:09, waited for the seat
until the Chromium chunk on it ended at 21:11, and read until 21:29; not refused or
stopped. Each cell is bounded at 30 s. The Select at 1440 opened by a mouse is skipped: the
probe's click on its trigger times out in WebKit on every tree, rounds 1 to 5. Opened from
the keyboard it reads.

| witness | v11.1.1 | round 4 | round 5 |
|---|---|---|---|
| `relay`, the trigger in a fixed bar: menu, Popover, modal Popover | 0/12 (30 px) | 0/12 (29 to 30 px) | 12/12 (0 px; the popovers' 8) |
| `relay`, the trigger in the page | 0/12 (30 px) | 0/12 (28 to 30 px) | 12/12 (0 px; 7 to 8) |
| `ariahid`: Select at 1440 and at 390, modal menu by Escape and by a pick | 16/16 green (focus in the plate) | 0/16 (12 to 15 frames, 175 to 222 ms) | 16/16 (0 frames) |
| `ariahid`: modal Popover, non-modal menu | 8/8 | 8/8 | 8/8 |
| `dlgsel` | 4/4 | 0/4 (focus on the trigger under the hide) | 4/4 |
| `ctx` | 0/4 (Enter picks the row) | 0/4 (12 to 13 frames on `body`) | 4/4 |
| `glide`: Select, both menus, both popovers | 0/20 (30 px) | 0/20 (30 px) | 20/20 (10 to 10.6 px; ends on its trigger) |
| `vbox` | 4/4 (0 px; 8) | 0/4 (120 to 128 px) | 4/4 (0 px; 8) |
| `sticky`, `sbox`, `scroll`: menu, Popover, modal Popover | 36/36 | 36/36 | 36/36 (0 px; the popovers' 7 to 8) |
| `move`: menu, modal menu, Popover | 0/12 (30 px) | 12/12 | 12/12 (0 px; 8) |
| `stale` | 16/16 (trigger) | 16/16 | 16/16 (trigger) |
| `tabopt`, Option-Tab 60 ms after Escape | 0/20 | 20/20 | 20/20 (next) |
| `steal2`: both popovers, both menus | 8/16 | 16/16 | 16/16 (field) |
| `sheetsteal`, 390 | 0/4 | 4/4 | 4/4 (field) |
| `kbd`, a key 60 ms after Escape | 0/16 | 16/16 | 16/16 |
| `kbdpick`, Enter and Space | 24/24 | 24/24 | 24/24 |

The v11.1.1 and round 4 columns of the rows below `vbox` are round 4's record (its own and
the round-3 critic's logs).

### Beside the other lanes

`harness/r5/compose5.sh` is the round-4 critic's scratch-index check (no tree is touched):
the patch on `v11.1.1` alone, then beside each lane's patch in both orders, with `git apply`
(no fuzz). The hunks that part were named with `patch --dry-run -F0` on scratch archives.
Read at 21:06 with the final patch (`harness/r5/logs/compose-v1111.txt`), against each
patch as it stands now (each unchanged at 22:09): phone-scroll's round 7
(`cure-round7.patch`, 16:09, `7a11849e…`) and its `cure.patch` of the moment (20:18,
`6bc97806…`, a later round in progress, with the same files), `scrim.patch` (Nov 23),
colour-mix (Nov 24), overflow v12 (Nov 28 18:29), dock-frames' `cure-11.1.2.patch` (20:59,
`ed2e5cf3…`), carousel's `cure.patch` (16:03, `4bd87d2f…`), atlas-rows' `cure.patch` (Nov
28 16:32) and repin-ink's (03:51).

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure, round 7 and 20:18 | no, either order | `dialog/DialogContent.vue` (the overlay import list); `popover/Popover.vue` (the `modal` prop's doc); `popover/PopoverContent.vue` (the import list; the hold, whose last lines meet the template's first, where phone-scroll lays its layer); `sheet/SheetContent.vue` (the import list; the template, which this patch moves into the sheet's root and in which phone-scroll adds `data-past-edge`) |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none |
| dock-frames | both orders | none |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue` (`haloStyle`; the template's first lines) |
| repin-ink | both orders | none |

The table is round 4's. The menu's template ref first sat on the line after `:is`, where
its hunk's context reached the line phone-scroll's clear layer follows, and
`DropdownMenuContent.vue` parted too; it sits beside this patch's own `:inert` binding now,
and the menu applies beside every lane. SelectContent's hunks are its import line, the two
bindings at the end of `rootAttrs` (the sheet branch's `reference: viewportFoot` moves into
the latch), the leaving popper after `onPointerDownOutside`, and the close-auto-focus line
in the template: 14 lines in and 2 out.

**The release variant.** `cure-release-11.1.2.patch` is the difference between
`release/11.1.2`'s head and `trees/r5-rel`: a fresh archive of the head (697e7b750, read in
`~/Programming/.glass-release-1112`'s log: the pointer-light commit over the carousel's
980ecba68), round 4's variant (`f4a287ae…`, which applies to it clean), then this round's
change over round 4, the template comment in `SheetContent.vue` placed by hand after
atlas-rows' rewrite of the template's first lines. 697e7b750 touches none of this patch's
files. The variant applies with `git apply --check` to a fresh archive of the head, to
980ecba68 and to c61bad04b (scratch index), and to the release checkout (checked, not
applied; `harness/r5/logs/apply-checks.txt`). Its `leaving-popper.ts`, `held-leave.ts`,
the menu, both popover files and the test are the patch's, byte for byte. Round 4's
resolutions stand: `haloStyle` keeps atlas-rows' `zIndex` and takes `fadeOf`, atlas-rows'
Select block gives way to the leaving popper, and `detents/use.ts` takes `EXIT_EDGE` after
the head's `INTERACTIVE` block. `trees/r5-rel` typechecks and passes the suites below with
the command suites (56 files, 348 tests).

**Beside phone-scroll's round 7, merged** (`trees/r5-m7`,
`harness/r5/merged-over-phone-scroll.patch`, `d8d3ab6c…`). A fresh archive of the head,
phone-scroll's round 7 applied with `patch -p1 -F0`, round 4's merged patch (`e70dfa2c…`,
which applies to it clean), then this round's change, three hunks placed by hand (the
menu's ref, the hold's comment, the sheet root's comment). A check worktree of that tree at
phone-scroll's commit took the variant with `git apply --3way`: DialogContent, the menu,
SelectContent, `detents/use.ts`, `styles.css` and `reveal.css` merge by text and equal the
merged tree's, byte for byte; Popover.vue, PopoverContent.vue and SheetContent.vue
conflict, as in round 4, and the same three conflict beside phone-scroll's 20:18 patch. The
merged patch also applies over that patch (`apply-checks.txt`). The merged tree typechecks
and passes 59 files, 368 tests. Round 4's notes hold (the popover's hold comment is now one
paragraph):

- **`detents/use.ts`.** No conflict. This patch's `EXIT_EDGE` and its `onFrame` lines stand:
  without them the detented Sheet lets go when its spring settles, as on v11.1.1.
- **`DialogContent.vue`.** On the release head the import lists merge by text:
  phone-scroll's `useOverlayOutside` stays, `useLeaveFinished` goes, and
  `useHeldLeaveFinished` comes from `../_shared/overlay/held-leave`.
- **`Popover.vue`.** The `modal` doc keeps phone-scroll's touch sentences and takes this
  patch's: "`true`: modal while open — focus held in the plate, outside pointers taken, the
  page behind inert … The hold lifts at the close, so the page is live while it leaves."
- **`PopoverContent.vue`.** The import lists take the union (`useOverlayOutside` and
  `useRootScrollLock`). One clear layer, phone-scroll's, laid while either wants it:
  `v-if="outsideLayer || exitPress.blockOutside.value"` bound to
  `outsideAttrs('var(--z-popover)', dock.portalAttrs.value)`; this patch's inline layer
  goes. phone-scroll's `useOverlayOutside(open, () => isModal.value)` still takes no root
  lock for a modal popover, which holds its own. Two comments take a word: "a modal one
  holds it through reka's own lock" becomes "a modal one holds it itself (below)", and the
  hold's comment names `outsideAttrs` and says the layer is laid with a mouse as on touch.
- **`outside.ts`.** Two of phone-scroll's sentences: "reka's modal menu and popover hold the
  page themselves" becomes "a modal menu holds the page through reka's lock and a modal
  popover holds it itself", and the sentence on a modal menu or popover turning `body`'s
  pointer events off names the menu, with one more: "A modal popover lays the layer with a
  mouse too, while it is open."
- **`SheetContent.vue`.** The import lists and the script merge by text (phone-scroll's
  `edgeGap` in the slide's `translate`, `fadeOf` for its opacity). The template conflicts:
  this patch's root (`data-slot="sheet"`) holds the plate and the halo, and round 7's
  `:data-past-edge` binding goes into the plate's bindings inside it.
- **atlas-rows, by meaning** (in the variant): as above.
- **dock-frames, a note.** dock-frames gives the popover `reference: props.reference ??
  ownTrigger.value`, because a trigger wrapped in a Tooltip registers as the Tooltip's
  anchor. With both, the latch's anchor can be `() => props.reference ?? ownTrigger.value`,
  and the duplicate getter goes.

### The sites

#### value.js's four sites, by their records' cells

No site was built on the cure, but daraksha for its bytes. Each record's cell is rebuilt on
the harness pages with the site's shape; this round adds the cells its sites meet through
B1, B2 and the should-fix items, and reads round 4's again:

- **colour** (reka-ui 2.11.0 on origin/master): the Report dialog and the Version history
  drawer (round 3's reka 2.11 reads in Chromium, round 4's merged tree in WebKit on reka
  2.10.1; the code is unchanged), the colour-space Select's sheet at 390 (`tap`, `kbd`,
  `sheetsteal`, and `ariahid-select-phone` for its trigger against the hide; reka 2.11's
  hide is the same code), and the name gloss in the header's sticky strip (`sticky`).
- **keyframes**: the phone sheet faded by the site (`halo`); the detented sheet's
  leave-finished, which `surfacesLeft.ts` waits on (round 4's merged tree; unchanged code);
  the easing picker in the short layout, placed against a box pinned to the screen's top
  with the trigger as its `contextElement` (`EasingField.vue`'s `sheetTop`), is `vbox`: on
  v11.1.1 and on the cure it holds at the top through a scroll in its leave, and on round 4
  it went 120 px with the trigger. The dock menus' own `reference` latches (the unit test).
- **fourier**: the dock menus (`AppDock.vue`, `PlotToolsDock.vue`, non-modal), whose
  trigger re-laid by a section pick is `move` and, with `<main>` scrolling after it, `relay`
  (the trigger in a fixed bar over a scrolling page; the critic's unit cell for `<main>`, a
  box that does not hold the dock); a press outside and a later pick (`stale`); the paper's
  contents popover and the admin audit log's filters popover in their sticky bars
  (`sticky`, `sbox`); the modal Filters popover (`tap`, `press`, `edge`, `steal2`, `tab`,
  `tabopt` in WebKit); the easing and tier Selects against the hide (`ariahid`).
  `AnimationControls.vue`'s two menus prevent their own `close-auto-focus`, and keep it.
- **daraksha**: the bytes below; its records name no leave cell. Its Scripture page's
  `contextmenu` handler is its own, not glass's ContextMenu; no site found uses that.

#### atlas, by reading (live line `u/lv-atlas`, 0adfdff, glass ^10.1.0)

atlas meets this when it takes 11.1.x. Rounds 2 to 4's readings stand. Its dock Selects and
the plate dial (`PlateDial.vue`) pass their trigger's `$el` as `reference`, so the held box
and the hide's lift act on that trigger. atlas gives no popper a box of its own and uses no
ContextMenu.

### Bytes

The library build (`vite build`) of v11.1.1 and of the cure, each built file gzip -9
(`tools/bytes.py`, by module name with the hash dropped;
`harness/r5/logs/budget/lib-bytes.txt`).

| module | v11.1.1 | round 4 | round 5 |
|---|---|---|---|
| `popover.js` | 2,038 | 3,020 | 2,978 |
| `leaving-popper.js` | | 792 | 1,138 |
| `held-leave.js` | | 1,524 | 1,524 |
| `motion.js` | 3,973 | 2,632 | 2,632 |
| `menu.js` | 3,489 | 3,646 | 3,670 |
| `select.js` | 3,507 | 3,619 | 3,619 |
| `sheet.js` | 5,237 | 5,319 | 5,319 |
| `DialogContent.js` | 2,271 | 2,269 | 2,269 |
| all JS | 343,506 | 345,816 (+2,310) | 346,143 (+2,637) |
| `styles/glass/reveal.css` | 995 | 1,054 | 1,054 |
| `components/sheet/styles.css` | 1,794 | 1,818 | 1,818 |

Round 5's JS is 327 B over round 4's: the leaving popper 346 B (the frame read, the scroll
rule, the glide, the lift, the return with no trigger), the menu 24 B (its template ref);
the popover chunk is 42 B lighter (one content getter). The stylesheet keyframes embeds
grows by 358 bytes, 66 gzipped, as in rounds 2 to 4.

**daraksha** (origin/master b32d598, today's), built with `vite-ssg build` on a copy of each
glass package, through its own `scripts/check-budget.mjs` (round 2's
`harness/r2/daraksha/` scripts, run by `harness/r5/bytes5.sh`; its tree linked the
installed modules of the `daraksha-wt/deploy-cur` worktree, which is at b32d598, read only):

| set | cap | v11.1.1 | round 5 |
|---|---|---|---|
| Scripture (eager) | 133,120 (130 KB) | 129,875 | 129,905 (3,215 under) |
| Total JS | 501,760 (490 KB) | 495,164 | 496,929 (4,831 under) |
| `check-budget.mjs` | | pass | pass |

The eager entry does not grow: the static closure of `dock`, `tooltip` and `motion-core` is
the same 39 modules and 52,663 B gzip, and every module in daraksha's entry chunk renders
to the same size (671,061 B in all; `entry-diff.txt`). The Scripture route's 30 B are the
changed chunk names, a few bytes in each of its chunks. Script in all grows by 1,765 B,
most of it the popover chunk (+1,326 B; 4.2 to 5.5 KB as the budget prints it), where the
leaving popper and the modal hold sit.

### Not run

- **The sites themselves.** No value.js site was built on the cure; daraksha was built for
  its bytes only. Each is read through the harness cells named under The sites, atlas by
  reading.
- **A screen reader.** The hide is read as attributes, and in Chromium as the focused node's
  accessibility record (`ariahid`); no screen reader was run, and WebKit's accessibility
  tree is unread.
- **Safari and iOS.** Playwright's WebKit only; no shipping Safari, no device.
- **reka 2.11 in a browser.** Not built this round; its `useHideOthers`, its focus scope and
  its menus' close order were read in its source.
- **WebKit, in part.** The Select at 1440 opened by a mouse times out in the probe in WebKit
  on every tree (rounds 1 to 5), so its `relay`, `sticky`, `sbox`, `scroll`, `move` and
  `steal2` cells skip there; opened from the keyboard it reads (`ariahid`, `glide`). On the
  cure WebKit did not read round 2's `tap`, `over`, `press`, `edge`, `halo`, `lf` and `kbd`
  at 130 and 180 ms, nor `mdlgk`, `sheetpop`, `tapout` and plain `tab`; rounds 2 to 4's
  WebKit reads stand for them, since none of this round's changes touches when a surface
  lets go, the stylesheet or the hold, and Chromium read them all on this build.
- **WebKit on the final build.** WebKit read the 21:00 build; Chromium read the final
  build's cells again with the same values (Readings).
- **The merged tree in a browser.** Its unit suites and typecheck pass; its detented Sheet's
  leave-finished stands on round 4's reading of the same code.
- **The whole release train.** No tree carries every lane.
- **No witness** for a modal Popover inside a Dialog, for a hover popover in a sticky bar,
  or for the mixes B1 leaves (a re-lay and a carrying scroll within one frame).

### Trees and the harness

`harness/r5/` holds this round's page (`app/`: the round-4 critic's page and three layouts),
its probe (`probe5.mjs`: the critic's `probe4.mjs` with `glide`, `ctx`, `dlgsel` and
`vbox`) and reader (`sum5.py`), the scripts (`build.sh`, `builds.sh`, `run.sh`, `ch.sh`,
`wk.sh`, `units.sh`, `compose5.sh`, `apply-checks.sh`, `bytes5.sh`, `seat.sh`, `serve.sh`),
round 5's change over round 4 (`delta-r4-r5.patch`), round 4's variant as it was read
(`variant-r4.patch`), the merged form (`merged-over-phone-scroll.patch`) and every log
(`logs/`, `logs/budget/`). Round 2's and the round-3 critic's suites run on their own probes
(`harness/r2/probe.mjs`, `harness/r4/probe-c3.mjs`) through `run.sh`. The critic's two unit
cells were copied into the cure tree's `tests/components/_shared/` to run, as the critic
did; they are not in the patch.

The trees were plain directories under `trees/`, each its own git root, `node_modules`
linked: `r5-base` (v11.1.1), `r5-r4` (v11.1.1 with round 4's patch, for the new cells'
round 4 column), `r5-cure`, `r5-rel` (697e7b750 with the variant), `r5-m7` (697e7b750,
phone-scroll's round 7, the merged form), a check worktree of `r5-m7`, and `r5-daraksha`.
Each was deleted once its readings were taken, and each deletion is a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The round-3 critic's trees (`trees/c3-*`) are not
this seat's and were left as they were. To read again: archive `v11.1.1` without `docs/`
into `trees/r5-base` and `trees/r5-cure`, apply `cure.patch` to the second, and build each
with `harness/r5/build.sh`.
