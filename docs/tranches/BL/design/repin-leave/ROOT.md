# Repin-leave, round 6: the build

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

## What round 6 changes

### B1. A pick in a sub-menu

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

### The should-fix items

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

### The notes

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

### What did not change

`held-leave.ts`'s code, the Dialog's and the Sheet's `leave-finished`, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule, both popover files, the modal
Popover's hold and SelectContent are round 5's. SelectContent's hunks stay 14 lines in and
2 out.

## Readings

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

### Chromium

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

### WebKit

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

## Units and checks

On `trees/r6-cure`: the `_shared`, dialog, sheet, popover, select, menu, tooltip, toast,
route-motion and motion suites pass, 51 files and 334 tests, and `vue-tsc -p
tsconfig.src.json` passes (`logs/units-r6-cure.log`, `logs/tsc-r6-cure.log`). The
round-4 critic's two unit cells, `relay-scroll.test.ts` and `hidden-focus.test.ts`, pass
on the cure (`logs/units-r6-cure-critic4-cells.log`); they were copied in to run and
removed after. The four new or changed cases in `leaving-popper.test.ts` fail on round 5's
source and pass on this round's: the one-frame re-lay, the scroll order, the sub-menu's
plate, and glass's DropdownMenu with a sub-menu.

## Beside the other lanes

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

## The sites

### value.js's four sites, by their records' cells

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

### atlas, by reading (live line `u/lv-atlas`, 13f7c6e, glass ^10.1.0)

Rounds 2 to 5's readings stand. atlas uses no sub-menu and no ContextMenu, and gives no
popper a box of its own.

## Bytes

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

## Not run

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

## Trees and the harness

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
