# Repin-leave, round 4: the build

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `5634d59c…`): 15 files, 909 lines in and 149
out (800 and 40 with `git diff -w`).

| round | in | out | source in | source out | tests in |
|---|---|---|---|---|---|
| 2 | 897 | 146 | 509 | 142 | 388 |
| 3 | 886 | 147 | 515 | 143 | 371 |
| 4 | 909 | 149 | 507 | 145 | 402 |

The source is 2 lines under round 2's and 8 under round 3's; the patch is 12 lines over
round 2's, all of it tests. Where a rule does a mechanism's job, it does:
- **The kind of close comes from the close.** Round 3 put two document capture listeners
  (`pointerdown`, `keydown`) on every mounted Select, menu and popover, open or not, for the
  life of the page, to note the last input. They go. The one close that keeps focus where
  it lands, a press or a focus outside a menu or popover that leaves the page live, is read
  from the content's `interact-outside`, which each surface already forwards.
- **One return for every popper.** The modal Popover's own `onCloseAutoFocus` and its
  `returnToTrigger` go; the leaving popper's `closeAutoFocus` serves the Select, both menus
  and both popovers, and reka's returns never run (B2).
- **No ancestor walk.** Round 3's latch summed the scroll offsets of every ancestor up to
  the first fixed box. In its place the held box moves by the trigger's own travel on a
  scroll (B1): one capture listener per leaving surface, from the close until the content
  has gone, and no style read.
- The comments are trimmed throughout.

`leaving-popper.ts` is 3 lines longer than round 3's (126); at run time it does less: no
listener while a surface is closed or open, one while it leaves. The tests are 31 lines
over round 3's and 14 over round 2's: the latch's sticky and lifetime cases, the outside
rule, and a consumer's `reference` on the Select and the menu.

The release variant against `release/11.1.2`'s head (c61bad04b, repin-ink in) is
`cure-release-11.1.2.patch` (sha256 `f4a287ae…`; 910 in, 170 out). Round 3's patch and
variant are in git at 815dd1cbe (`cure.patch` becc700e…, `cure-release-11.1.2.patch`
7bb2c062…), and round 3's record as its critic read it, with round 2's below it, at
4c556c748. Nothing on any branch was touched.

## What round 4 changes

### B1. A trigger in a sticky bar holds the plate

**Where it started.** `latch()` added the scroll change of every ancestor of the trigger up
to the first fixed box. A stuck sticky bar does not move when the box it sticks in scrolls,
so the held box moved 120 px and the trigger 0 (the critic's `sticky` and `sbox` cells).

**The cure.** The held box moves by what the trigger does. At the close the latch stores the
anchor's box and the trigger's box beside it; while the plate leaves, a passive capture
`scroll` listener on the window reads the trigger's box and moves the held box by the
trigger's travel since the last read. One rule covers a page scroll, a scroll box, a sticky
bar stuck or not, a fixed dock and nested scrollers; a re-lay with no scroll moves nothing.
The listener is laid at the close and lifted at a reopen, at the unmount, or at the first
scroll after the content has gone. The held box still names the trigger as its
`contextElement`, so floating-ui keeps re-placing on those scrollers.

A re-lay and a later scroll in the same leave carry the plate by the re-lay at that scroll:
the travel since the last read holds both. No cell and no site found reads it (fourier's
contents bar does not re-lay its trigger on a pick); a cheaper split of the two needs the
scroll's own delta per scroller, which the sticky case shows is not the trigger's.

**Found while building it.** The first build laid the listener at the close and lifted it
only at a reopen or the unmount, so every surface once closed read its trigger's box on
every scroll of the page, for as long as it stayed mounted. The listener now also lets go at
the first scroll after the content has gone. The readings below are the second build's;
`logs/first/` keeps the first build's latch and `stale` cells and the part of `tab` it read
before it was stopped (the same verdicts).

### B2. Glass owns every popper's return

**Where it started.** At the unmount, round 3 prevented reka's return only when focus had
moved, and let it run otherwise. reka's DropdownMenuContent returns on a prevented event
before it clears its outside-press flag, so after a press outside closed a non-modal menu
(glass's default), the menu's next close by a mouse pick left focus on `body` (`stale`).

**The cure.** `useLeavingPopper` now owns the return for the Select, both menus and both
popovers, and reka's flags never decide:
- `outside` notes a press or a focus outside that closes a surface which leaves the page
  live: the non-modal menu and the non-modal popover call it from the content's
  `interact-outside`, unless a listener of the consumer's prevented it. The next open clears
  it.
- At the close, focus still in the content goes to the trigger once the close has
  rendered, unless `outside` was noted. That is round 3's keyboard move, now for every close
  that is not a press outside: a pick with the mouse or a tap hands focus to the trigger at
  the close, where v11.1.1 handed it over at the unmount. A close a press outside made
  leaves focus where the press put it, as reka does.
- At the unmount, `closeAutoFocus` always prevents reka's return (a consumer that prevented
  it first keeps its say), and sends focus left in the content or on `body` to the trigger
  unless `outside` was noted; focus the reader moved during the leave stays.

The ContextMenu has no trigger, so the leaving popper leaves its return to reka, as before.
reka 2.11's DropdownMenuContent merges glass's listener ahead of its own handler, as 2.10.1
does, so the order holds on colour's reka too (read in its source, not in a browser).

### B3. The release variant and the merge for phone-scroll's round 7

- **The variant is cut against c61bad04b.** `cure-release-11.1.2.patch` is the difference
  between that head and `trees/r4-rel` (the head with this patch merged by meaning: round
  3's variant, its `EXIT_EDGE` hunk placed after the head's rewritten `INTERACTIVE` block,
  then this round's changes). It applies with `git apply --check` to a fresh archive of the
  head and to `~/Programming/.glass-release-1112`, whose head is now 980ecba68 (the
  carousel landed on c61bad04b), checked, not applied. `trees/r4-rel` typechecks and passes
  the suites below with the command suites (56 files, 345 tests).
- **The merged tree is on round 7.** `trees/r4-m7` is a fresh archive of c61bad04b,
  phone-scroll's `cure.patch` (round 7, 16:09, sha256 `7a11849e…`) applied with `patch -p1
  -F0`, then the variant applied with `git apply --3way`. It typechecks and passes 59 files,
  365 tests, phone-scroll's own suites among them. Its difference from phone-scroll's round
  is `harness/r4/merged-over-phone-scroll.patch`. The notes are under Beside the other
  lanes; the detented Sheet keeps `EXIT_EDGE` and its `onFrame` lines, and its
  leave-finished is read on this tree (Readings).

### The should-fix items

- **The evidence trail.** `harness/r3/` went at the 16:00 reset. This round reads every
  cell it cites again, on its own trees, and keeps the scripts and logs in `harness/r4/`.
  The v11.1.1 and round 3 columns are the round-3 critic's logs (`critic3/logs/`), read
  with the same page and probe.
- **daraksha's caps** (O-445): SITES.md says the release fits the new caps (below, Bytes).
- **Parsimony**: above.
- **A menu given its own `reference`** now latches on it. The menu's anchor is the
  consumer's `reference` when there is one, else the trigger, and the held box binds after
  the attributes. keyframes passes one on its two dock menus. Reading atlas showed the
  Select had the same fault, worse: round 3's Select dropped a consumer's `reference` while
  open too. Both are cured and read in a unit test, not in a browser (Found this round,
  under The sites).
- **Implicit live regions.** The modal Popover's inert walk skips `[aria-live]`,
  `[role="status"]`, `[role="alert"]` and `[role="log"]`, in the one selector; the contract
  test reads a `role="status"` region's child live.

### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule and the modal Popover's hold are
round 3's in code; only their comments are shorter. SelectContent's hunks are round 3's
with the anchor taking the consumer's `reference`: 15 lines in and 2 out.

## Readings

The harness is `harness/r4/`. `build.sh` builds each tree's demo with two pages: round 2's
(`harness/r2/app`, served at `?rl=1`) and the round-3 critic's (`critic3/app`, at
`?rl=1&c3=1`). `probe-c3.mjs` is the critic's `probe3.mjs` pointed at that page, with one
suite added, `tapout` (at 390 with touch: open by a tap, close by a tap on the page beside
the surface at (200, 120); where focus is at the close and at the end). Round 2's suites run
on `harness/r2/probe.mjs`. Every cell runs light and dark, normal and reduced motion. One
browser per run and a context per cell, each closed in `finally`; the preview server is a
child of the guarded run and stops on exit; one heavy run per seat (`seat.sh`). Verdicts:
`sum-c3.py` for the critic's suites and `harness/r2/sum2.py` for round 2's.

The v11.1.1 and round 3 columns are the critic's logs (`critic3/logs/c3-base-*`,
`c3-cure-*`), read on the same page and probe. v11.1.1's `tapout` was read this round on the
critic's v11.1.1 build (`trees/c3-base`, `harness/r4/logs/base-chromium-tapout.jsonl`); for
round 2's suites, v11.1.1 is round 1's and round 2's logs (`harness/logs/base-*`,
`harness/r2/logs/base-*`).

The cure's cells ran on its build of 17:54 (the listener-lifetime fix in, the trims and the
Select's `reference` fix not yet): the trims touch comments, which the build strips,
and no cell gives a Select its own `reference`. The critic's `kbd` and `move` were read a
second time at the end of the chain, because round 2's suites of the same names wrote over
their logs; both runs agree.

### Chromium

| witness | v11.1.1 | round 3 | round 4 |
|---|---|---|---|
| `sticky`, the page scrolls 120 px under a sticky bar in the leave: Select, menu, Popover, modal Popover | 16/16 (0 px; the popovers' own exit 8 px) | 0/16 (120 to 128 px) | 16/16 (0 px; the popovers' 8 px) |
| `sbox`, a scroll box scrolls 120 px under a sticky bar | 16/16 (the same) | 0/16 (120 to 128 px) | 16/16 (the same) |
| `scroll`, the page scrolls 120 px, trigger carried | 16/16 (0 px off the trigger; 8 px) | 16/16 | 16/16 |
| `move`, the trigger re-laid 30 px in the leave | 0/16 (30 px) | 16/16 (0 px) | 16/16 (0 px; the popover's 8 px) |
| `stale`, a press outside closes a non-modal menu or popover, then a pick or Escape closes it | 16/16 (trigger) | 12/16 (the menu's pick ends on `body`) | 16/16 (trigger) |
| `tab`, Tab 60 ms after Escape | 0/20 (trigger; the non-modal menu `body`) | 20/20 (next) | 20/20 (next) |
| `steal2`, a click into the field 100 ms after Escape: modal Popover, Select, modal menu | 0/12 (focus taken back to the trigger) | 12/12 | 12/12 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`, a tap into a field during the Select sheet's leave, 390 | 0/4 | 4/4 | 4/4 |
| `kbd`, a key 60 ms after Escape | 0/16 | 16/16 | 16/16 |
| `tapout`, 390: where focus ends | the Select and the modal Popover on the trigger, the non-modal pair on `body`, 16/16 | round 3's record: the same | the same, 16/16 |
| `sheetpop`, a Popover inside a Sheet, closed by a click beside it and by Escape | the popover goes, the sheet stays, nothing pressed, focus to the trigger, 4/4 | 4/4 | 4/4, the same |
| `mdlgk`, a menu item that opens a Dialog | focus in the Dialog, 4/4 | 4/4 | 4/4, the same |

Round 2's suites on the cure:

| witness | v11.1.1 | round 4 |
|---|---|---|
| `kbd`: Select, menus, modal Popover, a key at 60, 130, 180 ms | 0/48 | 48/48 |
| `kbdpick`: Select and menus, Enter and Space | 25/25 read, 11 unread (round 2) | 24/24 |
| `tap`: the Select's sheet form, the menus, the modal Popover, after Escape or a tap above, at 60, 130, 180 ms | 48/96 (round 1) | 96/96 |
| `over`: where the leaving menu stood | 0/48 | 48/48 |
| `press`: the page under the leaving modal Popover | 0/12 | 12/12 |
| `move`: the menu's trigger re-laid 30 px | 0/12 (30 px) | 12/12 (0 px) |
| `focus-pop`: the page held while open, live from the close | 0/4 | 4/4 (10 of 10 Tabs in the plate; focus on the trigger after) |
| `inner-pop`: the Select inside the modal Popover | 4/4 | 4/4 |
| `halo`: a fade of `--sheet-fade` | 0/4 | 4/4 (no step, no dip) |
| `halo`: a fade of the plate's `opacity` | 0/4 | 0/4 (the frost stays at 1; reduced, the arrival dips 0.24 to 0.28) |
| lf, every surface, reka 2.10.1 | 76/84 (round 1) | 100/100: 81 one frame after the last painted frame, 7 two; motion off 12, at 0 to 2 ms |

On the cure also (the edge cells, read, not judged by `sum2.py`): a click beside the open
modal Popover lands on the clear layer and presses nothing, at 1440 and 390; a non-modal
Popover lets it through, as on v11.1.1. The page held while the modal Popover is open
scrolls again in the leave (400 of 400 px). The Select's, the Popover's and the non-modal
Popover's plates stay at 0 px when their trigger moves 30 px. The reopen after a moved
trigger steps 30 px in its first frames (opacity 0.29 to 0.37), as in rounds 2 and 3. The
frost's box is the plate's for the bottom and right sheets; the detented Sheet's frost is 84
px taller than its plate, as in rounds 2 and 3.

The merged tree (`trees/r4-m7`, release head with phone-scroll's round 7):

| witness | Chromium |
|---|---|
| lf, the detented Sheet (Escape, a tap above, and the lazy twins) | 16/16: 372 to 405 ms at normal motion, one frame after the last painted frame; 258 to 366 ms reduced, two or three |
| lf, Dialog, lazy Dialog, bottom and right Sheets, lazy Sheet, motion off | 28/28: the Dialogs 200 to 215 ms, the bottom Sheets 259 to 272 (208 to 218 reduced), the right Sheet 268 to 271 (252 to 281); motion off 0 to 2 ms |
| `tap select-above`, 60, 130, 180 ms (with the menus and the Popover) | 12/12 |
| `sticky` | 16/16 (0 px; the popovers' 8 px) |
| `stale` | 16/16 (trigger) |
| `tapout` | 16/16, as v11.1.1 |

The critic read the detented Sheet at 377 to 406 ms in Chromium; this tree reads 372 to 405
at normal motion.

### WebKit

One guarded `--exclusive webkit` run (`wk.sh`), queued at 17:43 behind other seats, took
the lock at 18:52 and read for 16 minutes; not refused or stopped. Each cell is bounded at
30 s. The Select at 1440 is skipped (`SKIP`): the probe's click on its trigger times out in
WebKit on every tree, as in rounds 1 to 3. Its sheet form at 390 reads.

| witness | v11.1.1 | round 3 | round 4 |
|---|---|---|---|
| `sticky`: menu, Popover, modal Popover | 12/12 (0 px; the popovers' 8 px) | 0/12 (120 to 128 px) | 12/12 (0 px; the popovers' 8 px) |
| `sbox` | 12/12 (the same) | 0/12 (120 to 128 px) | 12/12 (0 px; the popovers' 7 to 8 px) |
| `scroll`, trigger carried | 12/12 | 12/12 | 12/12 |
| `move`, the trigger re-laid 30 px | 0/12 (30 px) | 12/12 | 12/12 (0 px; the popover's 8 px) |
| `stale` | 16/16 (trigger) | 12/16 (the menu's pick ends on `body`) | 16/16 (trigger) |
| `tabopt`, Option-Tab 60 ms after Escape: every surface | 0/20 (trigger; the non-modal menu `body`) | 20/20 (next) | 20/20 (next) |
| `steal2`: modal Popover, modal menu | 0/8 (trigger) | 8/8 | 8/8 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`, 390 | 0/4 | 4/4 | 4/4 |
| `kbd`, a key 60 ms after Escape | 0/16 | 16/16 | 16/16 |
| `kbdpick`, Enter and Space | 24/24 | 24/24 | 24/24 |
| `focus-pop` | 0/4 | 4/4 (round 3's final build) | 4/4 (10 of 10 Tabs in the plate; the trigger after) |
| `inner-pop` | 4/4 | 4/4 | 4/4 |
| `sheetpop` | the popover goes, the sheet stays, nothing pressed, trigger, 4/4 | the same | the same |
| `tap` after Escape: the Select's sheet form and the modal menu at 130 ms, the modal Popover at 60, 130, 180 ms | 0/8, 4 unread (round 3's set at 130 ms, with a tap above the Popover) | 12/12 (round 3's set) | 20/20 |
| `press` at 130 ms | 0/12 (round 1) | 4/4 | 4/4 |
| `tapout`, 390, a tap beside the surface | closes none of the four (focus stays in the plate), 16/16 read | not read | the Select, the menu and the Popover as v11.1.1; the modal Popover's clear layer takes the tap, closes it, and focus ends on the trigger, 4/4 |

A touch tap on the page above an open surface closes nothing in Playwright's WebKit on a
v11.1.1 tree, with or without this patch (`tapout`; `tap select-above`, `menu-above` and
`mmenu-above` read "the close did not take", 12 cells unread on the cure). The release head
with phone-scroll's round 7 closes on it, so the merged tree is where WebKit reads a tap
above:

| witness, merged tree | WebKit |
|---|---|
| `tap select-above` at 60, 130, 180 ms and `select-esc-130` (round 3's B3) | 16/16 (the list reopens, the value stays) |
| lf, the detented Sheet (Escape, a tap above, the lazy twins) | 16/16: 388 to 409 ms at normal motion, one frame after the last painted frame; 232 to 249 ms reduced, two |
| lf, the Dialogs, bottom and right Sheets, motion off | 28/28: the Dialogs 209 to 225 ms, the bottom Sheets 276 to 286 (227 to 259 reduced), the right Sheet 299 to 300 (242); motion off 0 to 3 ms |

The critic read the detented Sheet at 388 to 401 ms in WebKit; this tree reads 388 to 409.

## Beside the other lanes

`harness/r4/compose.sh` applies the patch to a clean `v11.1.1` tree (`trees/r4-base`) alone,
then beside each lane's patch in both orders, with `git apply` (no fuzz), and names each
hunk that parts (`patch --dry-run -F0`). Read with the final patch at 18:48
(`harness/r4/logs/compose.txt`), against each patch as it stands now: phone-scroll's
`cure.patch` (round 7, 16:09, `7a11849e…`) and `scrim.patch` (Nov 23), colour-mix (Nov 24),
overflow v12 (Nov 28 18:29), dock-frames' `cure-11.1.2.patch` (16:08, `3536bc14…`),
carousel's `cure.patch` (16:03, `4bd87d2f…`), atlas-rows' `cure.patch` (Nov 28 16:32) and
repin-ink's (03:51).

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure (round 7) | no, either order | `dialog/DialogContent.vue` (the overlay import list); `popover/Popover.vue` (the `modal` prop's doc); `popover/PopoverContent.vue` (the import list; the hold, whose last lines meet the template's first, where phone-scroll lays its layer); `sheet/SheetContent.vue` (the import list; the template, which this patch moves into the sheet's root and in which phone-scroll adds `data-past-edge`) |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none (both touch `sheet/styles.css`, in other rules) |
| dock-frames | both orders | none |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue` (`haloStyle`; the template's first lines, where atlas-rows gives the scrim its layer) |
| repin-ink | both orders | none |

`detents/use.ts` no longer parts from phone-scroll: round 7 leaves it alone. The menus and
SelectContent apply beside every lane. SelectContent's hunks are its import line, the two
bindings at the end of `rootAttrs` (the sheet branch's `reference: viewportFoot` moves into
the latch), the leaving popper after `onPointerDownOutside`, and the close-auto-focus line
in the template: 15 lines in and 2 out (round 3's 12, and the anchor's `reference`). Round
3's table named only `haloStyle` beside atlas-rows; the template hunk parts there too, on
the same two patches.

**The release variant.** `cure-release-11.1.2.patch` applies with `git apply --check` to a
fresh archive of `release/11.1.2` at c61bad04b (colour-mix, atlas-rows, overflow and
repin-ink in) and to the release checkout. Its resolutions are round 3's: `haloStyle` keeps
atlas-rows' `zIndex` and takes `fadeOf` for the opacity, atlas-rows' Select block (the
`closing` computed, the next-frame focus move and its `inert:` binding) gives way to the
leaving popper, which does the same on every leaving list and now on every close, and
`watch` leaves that import. `detents/use.ts` takes `EXIT_EDGE` after the head's
`INTERACTIVE` block, which a91a0fcfa and 07b6dbe3f rewrote.

**Beside phone-scroll's round 7, merged** (`trees/r4-m7`,
`harness/r4/merged-over-phone-scroll.patch`). A fresh archive of c61bad04b, phone-scroll's
`cure.patch` applied with `patch -p1 -F0`, then the variant with `git apply --3way`.
DialogContent, both menus' content, SelectContent, `detents/use.ts`, `styles.css` and
`reveal.css` merge by text; Popover.vue, PopoverContent.vue and SheetContent.vue conflict.
The notes, for round 7:

- **`detents/use.ts`.** No conflict. This patch's `EXIT_EDGE` and its `onFrame` lines stand:
  without them the detented Sheet lets go when its spring settles, as on v11.1.1.
- **`DialogContent.vue`.** On the release head the import lists merge by text:
  phone-scroll's `useOverlayOutside` stays, `useLeaveFinished` goes, and
  `useHeldLeaveFinished` comes from `../_shared/overlay/held-leave`. (On v11.1.1 the same
  import list parts.)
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
  hold's first point names `outsideAttrs` and says the layer is laid with a mouse as on
  touch.
- **`outside.ts`.** Two of phone-scroll's sentences: "reka's modal menu and popover hold the
  page themselves" becomes "a modal menu holds the page through reka's lock and a modal
  popover holds it itself", and the sentence on a modal menu or popover turning `body`'s
  pointer events off names the menu, with one more: "A modal popover lays the layer with a
  mouse too, while it is open."
- **`SheetContent.vue`.** The import lists and the script merge by text (phone-scroll's
  `edgeGap` in the slide's `translate`, `fadeOf` for its opacity). The template conflicts:
  this patch's root (`data-slot="sheet"`) holds the plate and the halo, and round 7's
  `:data-past-edge` binding goes into the plate's bindings inside it. Round 7 has no
  `parts`, so round 3's note on the scrim's sibling is moot.
- **atlas-rows, by meaning** (in the variant): as above.
- **dock-frames, a note.** dock-frames gives the popover `reference: props.reference ??
  ownTrigger.value`, because a trigger wrapped in a Tooltip registers as the Tooltip's
  anchor. This patch's latch names the trigger as the anchor from the first render. With
  both, the latch's anchor can be `() => props.reference ?? ownTrigger.value`, and the
  duplicate getter goes.

## The sites

### value.js's four sites, by their records' cells

No site was built on the cure, as in rounds 2 and 3. Each record's cell is rebuilt on the
harness pages with the site's shape, and this round adds the cells its sites meet through
B1 and B2:

- **colour** (reka-ui 2.11.0 on origin/master): the Report dialog and the Version history
  drawer (round 3's reka 2.11 reads; the code is unchanged), the colour-space Select's sheet
  at 390 (`tap select-*`, `kbd-select-*`, and on the merged tree `tap select-above`; in
  WebKit on the merged tree 16/16; a v11.1.1 tree closes nothing on a
  touch tap above in WebKit), a tap into a field during that leave (`sheetsteal`), and the
  name gloss in `ColorPicker.vue`'s header, a hover popover in the header's sticky strip
  (`sticky` reads click popovers; the hover arm's latch is the same code). Its three
  overlays that listen to `close-auto-focus` are Dialogs, which this patch does not touch.
- **keyframes**: the phone sheet faded by the site (`halo-*`); the detented sheet's
  leave-finished, which `surfacesLeft.ts` waits on, on the merged tree. `ChromeDock.vue`'s
  surface menu and `MbabbMenu.vue` pass the trigger's `$el` as the menu's `reference`
  because the Tooltip around the trigger takes its anchor; the menu now latches on that
  `reference` (the unit test). `MbabbMenu.vue` prevents its menu's `close-auto-focus` while
  the share popover or a dialog takes over, and `SharePopover.vue` prevents always and
  places against a `PopoverAnchor`, so it takes no latch; both keep their say.
- **fourier**: the dock menus (`AppDock.vue`, `PlotToolsDock.vue`, non-modal), whose trigger
  moves on a section pick (`move-*`) and which a press outside closes and a later pick
  closes again (`stale`); the page scrolled under them (`scroll`); the leaving menu tapped
  where it stood (`over-*`); the keyboard twins (`kbd-*`). The paper's contents popover
  (`PaperTocBar.vue`, opened from the sticky bar at the phone width; a chosen row or Scroll
  to top scrolls the paper while it leaves) and the admin audit log's filters popover
  (`AdminAuditLog.vue`, in a `sticky` toolbar) are the `sticky` and `sbox` cells. The modal
  Filters popover with the search field beside it is `tap pop-*`, `press`, `focus-pop`,
  `inner-pop` (the tier Select inside it), `steal2` and `tab` (`tabopt` in WebKit).
  `AnimationControls.vue`'s two menus prevent their own `close-auto-focus` for the sign-in
  and strength hand-offs (`mdlgk` is the shape), and keep it.
- **daraksha**: the bytes below; its records name no leave cell.

### atlas, by reading (live line `u/lv-atlas`, 0adfdff, glass ^10.1.0)

atlas's live line is on glass 10.1.0, so it meets this when it takes 11.1.x. Rounds 2 and
3's readings stand (its detented sheets, its plate rules, its non-modal popovers,
`ChartFrame.css`'s wrapper rule). Round 4 adds:

- **Its three dock Selects pass `reference`** (`DockSectionSelect.vue`,
  `DockDashboardSelectLive.vue`, `DockSavedViewsLive.vue`, each its own trigger's `$el`).
  Round 3's Select latched on reka's trigger and bound the latch after the attributes, so a
  consumer's `reference` was dropped, open and leaving; for these three it is the same
  button, so they placed the same, but any other `reference` would have been lost. The
  Select's anchor is now the consumer's `reference`, else the trigger, as the menu's is
  (Found this round, below).
- Their `close-auto-focus` listeners prevent when another surface took focus
  (`onCloseAutoFocus`: `if (!returnFocus) event.preventDefault()`), and keep that say; a
  pick that opens another surface hands focus to the trigger at the close and then to the
  new surface when it takes it, as `mdlgk` reads for a menu.
- The dock is a fixed box, so a page scroll during a dock Select's or menu's leave moves
  neither its trigger nor the held box (B1's rule); one opened from the page moves with its
  trigger.
- `PlateDock.vue`'s two popovers and `LegendTierSeat.vue`'s place against a
  `PopoverAnchor`, so they take no latch, and their `interact-outside` listeners prevent a
  press on their own control, which `outside` then does not note.

### Found this round: the Select dropped a consumer's `reference`

Reading atlas's dock Selects showed it. Round 3's `SelectContent` latched on reka's trigger
(or the viewport's foot in the sheet form) and put the latch last in `rootAttrs`, after
`...attrs`, so a `reference` a consumer passed never reached reka. The anchor is now
`sheet ? viewportFoot : attrs.reference ?? trigger`, one line in the existing hunk; the
sheet form still takes the viewport's foot, as on v11.1.1. A case in
`leaving-popper.test.ts` mounts an open Select and an open menu, each given a `reference`,
and reads reka's `PopperContent` placed against it: it passes on v11.1.1 and on the cure,
and fails for the Select on round 3's line. The browser cells ran before this change; none
gives a Select its own `reference`, so none reads it.

## Bytes

The library build (`vite build`) of v11.1.1 and of the cure, each built file gzip -9
(`tools/bytes.py`, by module name with the hash dropped; `harness/r4/logs/lib-bytes.txt`).

| module | v11.1.1 | round 3 | round 4 |
|---|---|---|---|
| `popover.js` | 2,038 | 2,999 | 3,020 |
| `leaving-popper.js` | | 842 | 792 |
| `held-leave.js` | | 1,454, and `focus-return.js` 179 | 1,524, `focus-return` in it |
| `motion.js` | 3,973 | 2,632 | 2,632 |
| `menu.js` | 3,489 | 3,623 | 3,646 |
| `select.js` | 3,507 | 3,612 | 3,619 |
| `sheet.js` | 5,237 | 5,327 | 5,319 |
| `DialogContent.js` | 2,271 | 2,284 | 2,269 |
| all JS | 343,506 | 345,944 (+2,438) | 345,816 (+2,310) |
| `styles/glass/reveal.css` | 995 | 1,054 | 1,054 |
| `components/sheet/styles.css` | 1,794 | 1,818 | 1,818 |

Round 4's JS is 128 B under round 3's in all. The leaving popper is 50 B lighter; the
popover chunk is 21 B heavier, the menu 23 B and the Select 7 B (6 of them the `reference`
fix, `lib-bytes-before-select-fix.txt`). The popover no longer imports `focus-return`, so
its 179 B now ride in the Dialog's and the Sheet's `held-leave` chunk, which is 109 B under
the two of round 3. The stylesheet keyframes embeds grows by 358 bytes, 66 gzipped, as in
rounds 2 and 3; no rule changed.

**daraksha** (origin/master c2d0bb8, unchanged since round 2) was not built this round. Its
caps were raised (O-445) to 490 KB of script in all (501,760 B) and 130 KB on the Scripture
route (133,120 B). Round 3's build of daraksha read 129,760 B on Scripture and 494,850 B in
all, on a glass about 130 B under round 3's final. This round's glass is 128 B under round
3's final, about the glass that build was made on, so daraksha should read near 494,850 B in
all (6.9 KB under the new cap) and 129,760 B on Scripture (3.4 KB under). daraksha's own
reading of the 11.1.2 cure (493,592 B and 129,773 B) fits as well. The eager entry does not
grow (round 3's reading: the closure of `dock`, `tooltip` and `motion-core` is the same 39
modules and 52,663 B gzip), and this round changes no module in it.

## Not run

- **The sites themselves.** No value.js site was built on the cure. Each is read through the
  harness cells named under The sites, atlas by reading; the release candidate is the read.
- **daraksha's build.** Not rebuilt this round; the figures above are round 3's build and
  this round's library bytes.
- **A screen reader.** The held page is read as attributes; no screen reader was run.
- **Safari and iOS.** Playwright's WebKit only; no shipping Safari, no device.
- **reka 2.11.** The reka 2.11 build was not made this round. `held-leave.ts`, the Dialog
  and the Sheet are round 3's in code, and round 3 read them on reka 2.11 (104/104 in
  Chromium); this round's changes are the leaving popper's focus and box, and reka 2.11's
  DropdownMenuContent orders glass's listener as 2.10.1 does (read in its source).
- **WebKit, in part.** On the cure: `over`, `halo`, `lf`, round 2's `kbd` at 130 and 180 ms
  and its `move`, the edge cells other than `focus-pop` and `inner-pop`, `mdlgk`, plain
  `tab`, and a tap above (WebKit's touch tap closes nothing on a v11.1.1 tree). Rounds 2 and
  3's WebKit reads stand for them: none of this round's changes touches when a surface lets
  go, the stylesheet, or the hold.
- **The merged tree in a browser beyond** leave-finished on the Dialogs and Sheets, `tap
  select-above`, `sticky`, `stale` and `tapout` (Chromium), and `tap select-above` and
  leave-finished (WebKit). Its unit suites pass.
- **The whole release train.** No tree carries every lane; the merged tree is the release
  head with phone-scroll's round 7. dock-frames and carousel are not in it.
- **The whole unit suite.** The overlay, dialog, sheet, popover, select, menu, tooltip,
  toast, route-motion and motion suites pass on the cure (51 files, 328 tests), and with the
  command suites on the release variant (56 files, 345 tests) and the merged tree (59 files,
  365 tests); `vue-tsc -p tsconfig.src.json` passes on all three.
- **No witness** in a browser for a modal Popover inside a Dialog, for the ContextMenu, for
  a hover popover in a sticky bar, or for a re-lay and a scroll in the same leave (B1). The
  reopen step after a moved trigger was read, not cured.

## Trees and the harness

`harness/r4/` holds this round's scripts (`units.sh`, `build.sh`, `serve.sh`, `seat.sh`,
`run.sh`, `ch.sh`, `wk.sh`, `compose.sh`, `bytes.sh`, `tools/trim.py`), the critic's probe
with `tapout` added (`probe-c3.mjs`) and its reader (`sum-c3.py`), and every log (`logs/`;
`logs/first/` the first build's latch cells). `harness/r4/merged-over-phone-scroll.patch` is
the merged tree's difference from the release head with phone-scroll's round 7. The pages
are `harness/r2/app` and `critic3/app`, unchanged.

The trees were plain directories under `trees/`, each its own git root, `node_modules`
linked: `r4-base` (v11.1.1), `r4-cure`, `r4-rel` (c61bad04b with the variant), `r4-m7`
(c61bad04b, phone-scroll's round 7, the variant), and a check worktree of `r4-rel`. Each was
deleted once its readings were taken, and each deletion is a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The critic's trees (`trees/c3-*`) are the critic's
and were left as they were; this round read `c3-base`'s v11.1.1 build for `tapout`. To read
again: archive `v11.1.1` without `docs/` into `trees/r4-base` and `trees/r4-cure`, apply
`cure.patch` to the second, and build it with `harness/r4/build.sh`; `trees/r4-m7` is a
c61bad04b archive with phone-scroll's `cure.patch` (round 7) and then
`merged-over-phone-scroll.patch`.

---

## Round 3, as it stood

Round 3's record as its critic read it, unchanged below. Round 2's record, which followed it
here, is in git at 4c556c748.

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `becc700e…`): 15 files, 886 lines in and 147 out
(777 and 38 with `git diff -w`), against round 2's 897 and 146 (786 and 35).

Size against round 2: the source is 515 lines in and 143 out against 509 and 142, six lines
longer with B1, B2 and the WebKit Tab answer in it. Where a rule could do a mechanism's job
it does: one `inert` walk does the work of round 2's `aria-hidden` walk and most of its
focus hold (the listener, its record of the last focused row and the focus-outside handler
go), and what is left of the hold is one `focusin` listener that answers a focus on reka's
guards (below).
The tests are 371 in against 388.

Round 2's patch is kept as `cure-round2.patch` and its release variant as
`cure-release-11.1.2-round2.patch`, which the critique read; round 1's is `cure-round1.patch`.
The variant against `release/11.1.2` (952126cf2, repin-ink in) is `cure-release-11.1.2.patch`
(sha256 `7bb2c062…`; 887 in, 168 out). Nothing on any branch was touched. Round 2's record is
kept below, under "Round 2 (as it stood)".

### What round 3 changes

#### B1. One owner for the focus return

**Where it started.** The leaving popper hands focus to the trigger at a keyboard close
(round 2's B2). The unmount then handed it back to the trigger a second time, whatever had
focus by then: reka's Select and modal menu from their focus scope, and the modal Popover
from its own `onCloseAutoFocus`, which called `returnToTrigger` with no check. A Tab, or a
click on a field, in the leave's last 150 ms was undone.

**The cure.** `useLeavingPopper` returns `closeAutoFocus`, which each surface calls in its
content's close-auto-focus, after the consumer's own listener:

- when focus is anywhere but the content or `body`, it prevents the return: the reader put
  it there during the leave, and it stays;
- when focus is still in the content or on `body`, it lets the surface's own return run, as
  on v11.1.1: the Select's and the modal menu's to the trigger, the modal Popover's to the
  trigger, and a non-modal menu's or popover's to the trigger unless a press outside closed
  it (reka's `hasInteractedOutside`).

The content is the event's target (the focus scope's element), so the rule needs no lookup,
and the ContextMenu, which shares the menu's template and has no trigger, keeps reka's return
to what was focused before it opened. It is bound in SelectContent and DropdownMenuContent
(one template line each) and in the Popover's handler, before its modal return. A consumer
that prevents the event first keeps its say, as before.

Why the lost case runs the surface's own return rather than always the trigger: a
non-modal menu or popover on v11.1.1 leaves focus where a press on the page left it, and a
trigger in a dock re-expands the dock on focusin (`GlassDock.vue`'s `onFocusIn`), so sending
focus to the trigger after a press on the page would open the dock the reader had just left.

**The close-time move is the keyboard's.** Round 2 moved focus to the trigger at the close
unless a pointer was down then. reka's touch dismissal waits for the tap's click, by which
time the pointer is up, and WebKit does not focus a tapped button, so a tap on the page sent
focus from the plate to the trigger where reka leaves it in the plate (round 2's should-fix).
The leaving popper now notes the last input (`pointerdown` or `keydown`, in capture, the same
two listeners round 2 had for the press) and moves focus at the close only when the last
input was a key. A row picked with the mouse or a tap leaves focus in the plate until the
unmount, as on v11.1.1, and the unmount's return takes it to the trigger.

#### B2. The leaving plate holds its place against the page

`latch()` (in `leaving-popper.ts`) stores the anchor's box at the close and, beside it, the
scroll offsets of each ancestor of the anchor up to the first fixed box; the page's own scroll
is the root element's. The held box returns the stored box shifted by the change in those
offsets, and names the anchor as its `contextElement`, so floating-ui keeps listening to
those scrollers. So:

- a re-lay (a transform or a layout change) changes no offset and moves nothing (the move
  cell stays at 0 px);
- a scroll of the page or of a scroll box carries the box with its trigger (the scroll cell);
- a trigger in a fixed dock holds against the viewport, as the dock does;
- the Select's sheet form holds its viewport edge, which names no element.

#### B3. The WebKit tap above the Select

Read. On the merged tree (`release/11.1.2` with phone-scroll's cure and this patch), in
Playwright's WebKit, the colour-space Select's sheet at 390 closed by a tap above the list
and tapped where its trigger sits 60, 130 and 180 ms later reopens, keeps its value and picks
nothing: 12 of 12 cells, light and dark, normal and reduced motion, and the Escape twin at
130 ms 4 of 4 (`merged3-webkit-tap-select-above+select-esc-130.jsonl`). SITES.md says so.

#### The should-fix items

- **The hidden page keeps a live region whole.** The walk skips a live region as it skips
  the plate, so its element children read while a modal Popover is open.
- **The modal Popover's page goes inert, and most of the focus hold goes.** Round 2 put the
  page under `aria-hidden` and kept focus in the plate with a document `focusin` listener
  that sent a stray focus back. One attribute does most of both: the walk sets `inert`, as a
  modal `<dialog>` makes the page, so the page takes no focus and assistive tech skips it,
  and Tab loops in the plate through reka's loop as before (in WebKit with the guard answer
  in the next item). The walk skips the plate's line to `body`, clear layers, live regions,
  reka's guards and a node inert already. Round 2's listener, its record of the last
  focused row and the focus-outside handler go; reka already counts a surface opened from the
  plate as a later layer and a toast region as a branch, so a focus there dismisses
  nothing. The page goes live in the close itself (a sync watch), before the leaving popper
  hands focus back. The clear layer's attributes are written in the template.
- **A Tab in WebKit stays in the plate** (found this round). reka puts a tabbable empty
  span at each end of `body` while a layer is up. WebKit's Tab skips buttons, so a Tab from
  a button in the plate goes past the plate's other buttons to whatever WebKit can tab to
  outside it. On v11.1.1 that was the page's next field, link or guard, and reka's modal
  trap sent the focus back; the root now renders reka's non-modal arm, which traps nothing,
  and round 2's focus hold sent it back instead. Read in WebKit (`focus-pop`, 4 of 4 cells
  each):
  - the first build made the guards inert with the page, and a Tab went to `body` (0 of 10
    Tabs in the plate);
  - with the guards live, a Tab went to a guard, and reka, which closes a non-modal popover
    on a focus outside it, closed the popover (0 of 10, and the script focus on the page
    then landed);
  - the final build keeps the guards live (they join the clear layer and live regions in
    one selector, `LIVE`) and, while the page is held, sends a focus that lands on a guard
    from the plate back where it came from, before reka reads it. Chromium tabs buttons, so
    reka's loop at the plate's ends keeps every Tab in the plate there, and the answer never
    runs. `focus-pop` reads 4 of 4 in both engines on it (10 of 10 Tabs in the plate).
  The contract test checks the guards stay live and that a focus moved from the plate to a
  guard goes back.
- **A modal Popover opened from a Sheet or a Dialog is modal over it again** (round 1's
  should-fix): the sheet goes inert with the page, a press on its controls falls through to
  the clear layer, which reka counts as inside the sheet and outside the popover, so the
  popover closes and the sheet takes nothing. Not read in a browser.
- **The detented Sheet's figures are read with phone-scroll's current round.** The merged
  tree is now `release/11.1.2` (952126cf2) with phone-scroll's `cure.patch` (10:20, sha256
  `468189f6…`) and this patch merged by the notes under Beside the other lanes
  (`harness/r3/merged3-over-phone-scroll.patch`). Its detented Sheet is read closed by
  Escape, by a tap above (Chromium) and by a fling down from the grip (new,
  `lf-dsheet-drag`).
- **The leave-finished rule.** The brief's rule is "the event fires on the frame after the
  last frame the content paints", within one frame. The record's verdict takes that frame,
  or the second or third after it when every frame between paints nothing (opacity 0.005 or
  less, or no pixel on screen). Those blank frames are the exit clock's own last steps: the
  clock ends the fade, then calls it done one frame later (`exitClock.ts`), and the
  dock-frames lane redraws that clock for 11.1.2. This patch announces when the clock or the
  detent engine lets the content go and adds no frame to it. The counts by frame are under
  Readings.
- **The modal hold in every popover chunk.** Measured under Bytes. Not split behind
  `modal`: a split is a lazy chunk, and a modal popover's first open would then hold the
  page only once the chunk had loaded.
- **Round 1's items the record still declines.** A reopen after a moved trigger steps the
  plate on the reopen's first frames, as round 2 read: no worse than v11.1.1's step during
  the leave, and not tweened. The Popover's latch now has a witness that bites: the scroll
  cell reads 120 px on round 2's cure and 0 on this one (v11.1.1 reads 0, as it does not
  latch).
- **Nit.** The template move no longer re-emits the comment's document id in
  `SheetContent.vue`.

#### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge and the reveal rule are round 2's, line for line.
Their readings in round 2 stand; this round reads the detented Sheet again on the merged
tree, and the surfaces the patch changed.

### Readings

The harness is `harness/r3/`: round 2's page and probe (`probe.mjs`) for round 2's cells,
and the critic's page and probe (`app/C2Page.vue`, `probe-c2.mjs`) for the critic's, built
into each tree. To the critic's `scroll` it adds the modal Popover and a scroll box
(`box=1`), and it adds two suites: `tapout` (at 390 with touch, open by a tap and close by a
tap on the page beside the surface; where focus goes at the close and after) and, for WebKit,
`tabopt` (below). Round 2's probe adds `lf-dsheet-drag`, the detented Sheet closed by a
fling down from the grip. Every cell runs light and dark, normal and reduced motion. One
browser per run and a context per cell, each closed in `finally`; the preview server is a
child of the guarded run and stops on exit; one heavy run per seat (`seat.sh`). Verdicts:
`sum2.py` (round 2's suites) and `sum3.py` (the critic's), `lfclass.py` for the frames
between the last paint and the event.

The v11.1.1 and round 2 columns are the critic's logs (`critic2/logs/`) and round 2's
(`harness/r2/logs/`), read on the same pages; v11.1.1's `tapout`, modal-Popover `scroll`
and scroll-box cells were read this round on `trees/base`.

#### Chromium

| witness | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `tab`, Tab 60 ms after Escape: modal Popover, Select, modal menu | 0/12 (Tab stays in the plate or is refused; focus ends on the trigger at the unmount) | 0/12 (Tab lands on the next control; focus goes back to the trigger 193 to 263 ms after the Escape) | 12/12 (focus ends on the next control) |
| `tab`: non-modal Popover and menu | 0/8 (the popover's Tab stays in the plate and ends on the trigger; the menu's ends on `body`) | 8/8 | 8/8 |
| `steal2`, a click into the field 100 ms after Escape: modal Popover | 4/4 | 0/4 (the field loses focus to the trigger 98 to 138 ms after the click) | 4/4 |
| `steal2`: Select, modal menu | 0/8 (focus taken back to the trigger) | 0/8 | 8/8 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`: a tap into the field during the Select sheet's leave, 390 | 0/4 | 0/4 | 4/4 |
| `tapout`: Select, menu, Popover, modal Popover, 390 | 16/16 | not read | 16/16 (no move at the close; where focus ends is v11.1.1's on every cell) |
| `mdlg`: a menu item that opens a Dialog | 4/4 | 4/4 | 4/4 |
| `scroll`, the page scrolls 120 px in the leave: Select, menu, Popover | 12/12 (0 px; the popover's own exit 8 px) | 0/12 (120 px) | 12/12 (the same) |
| `scroll`: modal Popover | 4/4 (8 px, its own exit) | not read | 4/4 (the same) |
| `scroll`, a scroll box scrolls 120 px: Select, menu | 8/8 (0 px) | not read | 8/8 (0 px) |
| `move`, the menu's trigger re-laid 30 px | round 1: 0/12 (30 px) | 12/12 (0 px) | 12/12 (0 px) |
| `move`: the Select's anchored list at 1440 | 0/4 (30 px) | 4/4 (0 px) | 4/4 (0 px) |
| `kbd`: Select, menus, modal Popover, a key at 60, 130, 180 ms | 0/48 | 48/48 | 48/48 |
| `kbdpick`: Select and menus, Enter and Space | 24/24 | 23/23 (one hung) | 24/24 |
| `focus-pop`: the page held while open, live from the close | 0/4 | 4/4 (`aria-hidden`) | 4/4 (`inert`) |
| `inner-pop`: the Select inside the modal Popover | 4/4 | 4/4 | 4/4 |
| `tap`: the Select's sheet form, the menus, the modal Popover, after Escape or a tap above, at 60, 130, 180 ms | round 1: 48/96 | 96/96 | 96/96 |
| `over`: where the leaving menu stood, after Escape or a tap above, both menus | round 1: 0/16 (130 ms) | 16/16 (130 ms) | 48/48 (60, 130, 180 ms) |
| `press`: the page under the leaving modal Popover | round 1: 0/12 | 12/12 | 12/12 |
| `halo`: a fade of `--sheet-fade` | round 1: 0/4 | 4/4 | 4/4 (no step, no dip) |
| `halo`: a fade of the plate's `opacity` | round 1: 0/4 | 0/4 (dip 0.42 to 0.50) | 0/4 (dip 0.40 to 0.42; the frost stays at 1) |
| lf, every surface, reka 2.10.1 | round 1: 76/84 | 100/100 | 104/104 (81 one frame after, 11 two; motion off 12, at 0 to 2 ms) |
| lf, every surface, reka 2.11.0 | round 1: 36/84 (Dialog and Sheets) | 36/36 (Dialog and Sheets) | 104/104 (77 one frame after, 15 two; motion off 12) |
| lf, detented Sheet, merged tree | about 760 ms (red) | 16/16 | 20/20 (below) |
| `tap select-above`, merged tree, 60, 130, 180 ms (with the menus and the Popover) | | | 48/48 |
| `tapout`, merged tree | | | 16/16 |

On the cure also (the edge cells, read but not judged by `sum2.py`): a click beside the open
modal Popover lands on the clear layer and presses nothing, at 1440 and at 390; a non-modal
Popover lets it through, as on v11.1.1. The page held while the modal Popover is open
scrolls again in the leave (400 of 400 px). The Popover's plate stays at 0 px when its
trigger moves 30 px, modal or not, as on v11.1.1. The reopen after a moved trigger steps 30
px in the reopen's first frames (opacity 0.28 to 0.37), as in round 2. The frost's box is
the plate's for the bottom and right sheets; the detented Sheet's frost is 84 px taller
than its plate, as in round 2.

colour's surfaces, on the reka 2.11 build: the Dialog's leave-finished at 187 to 213 ms
after the close, the right-side drawer's at 259 ms (236 to 244 reduced), the lazy sheet's
251 to 264 ms (201 to 216 reduced); with motion off, 0 to 2 ms.

The detented Sheet on the merged tree: Escape and a tap above, 418 to 422 ms at normal
motion and 286 to 373 ms reduced; a fling from the grip, 243 to 342 ms and 330 to 361 ms.
Ten cells land one frame after the last painted frame, nine two frames and one three; every
frame between is the exit clock's 0 (round 2's reading).

#### WebKit

Three guarded `--exclusive webkit` runs, each cell bounded at 30 s, none refused or stopped
by the guard. `r-webkit.sh` waited about 39 minutes for the lock, held by other seats, and
read for 15. The two later builds' cells (`r-final.sh`, below) waited 51 and 57 minutes and
read for 3 and 4. The last one was first queued with the seat held, so this seat's Chromium
cells and units waited behind it; that wait was stopped after 7 minutes and queued again
with the lock taken first and the seat after, so the seat was free while the lock was not.

WebKit's Tab skips buttons. From the trigger it lands on reka's focus guard at the end of
the page, which leaves with the surface, so the critic's `tab` cell reads the same on all
three trees in WebKit: the modal Popover, the Select and the modal menu end on the trigger
(the guard goes, focus falls to `body` before the unmount's event, and the surface's own
return runs, as on v11.1.1), the non-modal pair on `body`. `tabopt` is the same cell with
Option-Tab, which reaches buttons, as a Safari reader without full keyboard access tabs.

| witness | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `tabopt`, Option-Tab 60 ms after Escape: every surface | 0/20 (as Chromium's `tab`: in the plate or refused, then the trigger; the menu's ends on `body`) | not read | 20/20 (focus ends on the next control) |
| `tab`, plain Tab | ends on the trigger or `body`, 20/20 | the same | the same |
| `steal2`: modal Popover | 4/4 | 0/4 (the field loses focus 65 to 133 ms after the click) | 4/4 |
| `steal2`: modal menu | 0/4 | 0/4 | 4/4 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`, 390 | 0/4 | 0/4 | 4/4 |
| `scroll`, the page: menu, Popover | 8/8 (0 px; the popover's exit 8 px) | 0/8 (120 px) | 8/8 (the same) |
| `scroll`: modal Popover; a scroll box: menu | not read | not read | 8/8 |
| `kbd`: Select, menus, modal Popover | 0/16 at 60 ms | 48/48 at 60, 130, 180 ms | 32/32 at 60 and 180 ms |
| `kbdpick` | 24/24 | 24/24 | 24/24 |
| `focus-pop` | 0/4 (held 12 to 16 frames into the leave) | 4/4 | first build 0/4 (Tab to `body`); guards live 0/4 (reka closed the popover); final 4/4 (10 of 10 Tabs in the plate, shown from the close) |
| `inner-pop` | 4/4 | 4/4 | 4/4 |
| `tap` at 130 ms: the Select's sheet form and the modal Popover after Escape, the Popover after a tap above | 0/8, 4 unread (a tap above v11.1.1's popover closes nothing in WebKit; the critic's read) | 24/24 (Escape, 60 to 180 ms) | 12/12 |
| `press` at 130 ms | round 1: 0/12 | 4/4 | 4/4 |
| `move`, the menu, Escape | round 1: 0/12 | 4/4 (0 px) | 4/4 (0 px) |
| `tap select-above` and the Escape twin, merged tree (B3) | | | 16/16 |
| `tapout`, merged tree | | | 16/16 (no move at the close; the Select and the modal Popover end on the trigger, the non-modal pair on `body`) |
| lf, detented Sheet, merged tree | | 16/16 | 12/12 (below) |

The Select at 1440 in WebKit (`steal2-select`, `scroll-select`, `scroll-box-select`) is
unread on this tree as on every tree before: the probe's click on its trigger times out, as
in rounds 1 and 2 and the critic's read. Its sheet form at 390 reads (`sheetsteal`, `tap`).

The detented Sheet on the merged tree: Escape 415 to 420 ms at normal motion and 237 to 241
ms reduced; a fling from the grip 40 to 52 ms after the press at normal motion (WebKit hands
the probe's whole fling to the page in one frame, so the plate leaves in two) and 273 to 281
ms reduced. Six land one frame after the last painted frame and six two frames after, with
one frame at 0.005 or less between.

The final build (`r-final.sh final2`, logs `final2-*`), the cells the hold touches:

| witness | Chromium | WebKit |
|---|---|---|
| `focus-pop` | 4/4 | 4/4 |
| `inner-pop` | 4/4 | 4/4 |
| `tab` (Chromium) or `tabopt` (WebKit): Popover and modal Popover | 8/8 | 8/8 |
| `tab`, plain Tab, modal Popover (WebKit) | | ends on the trigger, 4/4, as v11.1.1 |
| `steal2`: Popover and modal Popover | 8/8 | 8/8 |
| `tapout`: Popover and modal Popover | 8/8 | |
| `scroll`: Popover and modal Popover | 8/8 | |
| `press` | 12/12 | 4/4 at 130 ms |
| `tap`: the Popover after Escape or a tap above | 24/24 | 8/8 at 130 ms |

The tables above give the first build's readings for these cells where the two agree; they
differ only in WebKit's `focus-pop`.

### Beside the other lanes

`tools/compose.sh` applies the patch to a clean `v11.1.1` tree (`trees/compose`, a worktree
of `trees/base`) alone, then beside each lane's patch in both orders, with `git apply` (no
fuzz); `git apply --reject` names the hunks that part. Read on Nov 29 at 11:57
(`harness/r3/logs/compose.txt`) and again with the final patch at 14:02
(`compose-final.txt`, the same verdicts), against each patch as it stood then, unchanged
between the two reads: phone-scroll's `cure.patch` (10:20, sha256 `468189f6…`) and
`scrim.patch` (Nov 23), colour-mix (Nov 24), overflow v12 (Nov 28 18:29), dock-frames'
`cure-11.1.2.patch` (10:49), carousel's `cure.patch` (11:21), atlas-rows' `cure.patch`
(Nov 28 16:32) and repin-ink's (03:51).

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure | no, either order | `dialog/DialogContent.vue` (the overlay import list); `popover/Popover.vue` (the `modal` prop's doc); `popover/PopoverContent.vue` (the import list; the hold, whose last context lines are the template's first, where phone-scroll lays its layer); `sheet/SheetContent.vue` (the import list; the fade's comment and the slide's `opacity` line); `sheet/detents/use.ts` (`onFrame`) |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none (both touch `sheet/styles.css`, in other rules) |
| dock-frames | both orders | none; see the note below |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue` (`haloStyle`) |
| repin-ink | both orders | none |

The same five files part from phone-scroll as in round 2, at the same places. SelectContent
applies beside phone-scroll and atlas-rows in both orders: this patch's hunks there are its
import line, the two bindings at the end of `rootAttrs` (the sheet branch's `reference:
viewportFoot` moves into the latch), the hook after `onPointerDownOutside`, and the
close-auto-focus line in the template, 12 lines in and 2 out.

**The release variant.** `cure-release-11.1.2.patch` applies with `git apply --check` to a
fresh archive of `release/11.1.2` at 952126cf2 (colour-mix, atlas-rows, overflow and
repin-ink in), and `trees/rel` (that archive with the variant, made again for the final
patch) typechecks
(`tsconfig.src.json`) and passes the overlay, dialog, sheet, popover, select, menu,
tooltip, toast, route-motion and motion suites (49 files, 303 tests). Its resolutions are
round 2's: `haloStyle` keeps atlas-rows' `zIndex` and takes `fadeOf` for the opacity; atlas-
rows' Select block (the `closing` computed, the next-frame focus move and its `inert:`
binding) gives way to the leaving popper, which does the same on every leaving list, and
`watch` leaves that import. Round 3's changes then applied to it cleanly
(`harness/r3/tmp/interdiff-r2-r3.patch`, round 2's variant to round 3's).

**Beside phone-scroll's current cure, merged** (`trees/merged3`,
`harness/r3/merged3-over-phone-scroll.patch`): a fresh archive of `release/11.1.2` at
952126cf2, phone-scroll's `cure.patch` applied with `patch -p1` and no fuzz, then the release
variant applied three-way. DialogContent, DropdownMenuContent, SelectContent, SheetContent
and `styles.css` merged by text; Popover.vue, PopoverContent.vue and `detents/use.ts`
conflicted. The merged tree typechecks and passes the same suites with phone-scroll's own
(53 files, 327 tests). The notes, kept from round 2 and updated for phone-scroll's 10:20
round:

- **`DialogContent.vue`.** The import lists take the union: `useLeaveFinished` goes,
  phone-scroll's `useOverlayOutside` stays, and `useHeldLeaveFinished` comes from
  `../_shared/overlay/held-leave`.
- **`PopoverContent.vue`.** The import lists take the union. Both lay the same clear layer
  (`data-slot="overlay-outside"`, `--z-popover`, `data-dismissable-layer`, a click answer);
  merged there is one, `v-if="outsideLayer || exitPress.blockOutside.value"`, bound to
  phone-scroll's `outsideAttrs('var(--z-popover)', dock.portalAttrs.value)`, and this
  patch's inline attributes go. phone-scroll's `useOverlayOutside(open, () => isModal.value)`
  still takes no root lock for a modal popover, which holds its own. The inert walk skips
  every `[data-slot="overlay-outside"]`, phone-scroll's layer on touch included. Three of
  phone-scroll's comments then need a word: PopoverContent's "a modal one holds it through
  reka's own lock" becomes "a modal one holds it itself (below)"; `outside.ts`'s "reka's
  modal menu and popover hold the page themselves" becomes "a modal menu holds the page
  through reka's lock and a modal popover holds it itself"; and its sentence on a modal menu
  or popover turning `body`'s pointer events off names the menu, with a line that a modal
  popover lays the layer with a mouse too while it is open. The hold's own comment names
  `outsideAttrs`.
- **`Popover.vue`.** The doc is phone-scroll's touch sentences with this patch's sentence on
  the hold and the lift.
- **`detents/use.ts`.** phone-scroll's slide replaces the close this patch edits. Merged,
  phone-scroll's side stands, and this patch's `EXIT_EDGE` and its `onFrame` lines go; the
  detented Sheet's leave-finished rides the slide's `land(0)` through `present`.
- **`SheetContent.vue`.** Merged by text: the import lists take the union, the slide's line
  keeps phone-scroll's `edgeGap` and takes `fadeOf` for its opacity. One line outside the
  text changes: phone-scroll's `parts` finds the scrim as the plate's previous sibling,
  which inside the sheet's root is the root's, so it reads
  `sibling(plate.parentElement?.previousElementSibling ?? null, "modal-scrim")`, and its
  comment says so. The halo stays the plate's next sibling.
- **`DropdownMenuContent.vue`, `SelectContent.vue`.** Merged by text: phone-scroll's layer
  in the template, this patch's `inert`, latch and close-auto-focus line beside it.
- **atlas-rows, by meaning** (in the release variant): as above.
- **dock-frames, a note.** dock-frames gives the popover `reference: props.reference ??
  ownTrigger.value`, because a trigger wrapped in a Tooltip registers as the Tooltip's
  anchor. This patch's latch names the trigger as the anchor from the first render. With
  both, the latch's anchor can be `() => props.reference ?? ownTrigger.value`, and the
  duplicate getter goes.

### The sites

#### value.js's four sites, by their records' cells

No site was built on the cure, as in round 2: colour's own leave tools are not on value.js's
master, and reading colour's Report dialog and drawer on its own build needs a copy of
value.js resolving glass to the cure's package and a probe written for colour's page. The
code those cells read for colour (the Dialog's and the Sheet's leave-finished) is round 2's,
unchanged. Each record's cell is rebuilt on the harness page with the site's shape, as in
round 2, and this round adds the cells the site's own surfaces now meet:

- **colour** (reka-ui 2.11.0 on origin/master): the Report dialog and the Version history
  drawer (`lf-lazydialog-*`, `lf-rsheet-esc`, `lf-lazysheet-*`, on the reka 2.11 build), the
  colour-space Select's sheet at 390 (`tap select-*`, `kbd-select-*`, and in WebKit on the
  merged tree `tap select-above-*`), and a tap into a field during the Select's leave
  (`sheetsteal`). Its three overlays that listen to `close-auto-focus` are Dialogs
  (FlagReportDialog, VersionHistoryDrawer, ImageEyedropper), which this round does not touch.
- **keyframes**: the phone sheet faded by the site (`halo-*`, round 2's); the detented
  sheet's leave-finished, which `surfacesLeft.ts` waits on, from the merged tree only, closed
  by Escape, a tap (Chromium) and a fling. `MbabbMenu.vue` prevents its menu's
  `close-auto-focus` while the share popover or a dialog it opened takes over, and
  `SharePopover.vue` always prevents and places focus itself; both keep their say.
- **fourier**: the dock menu whose trigger moves (`move-*`) and the page scrolled under it
  (`scroll-menu`, `scroll-box-menu`), the leaving menu tapped where it stood (`over-*`), the
  keyboard twins (`kbd-*`), and the modal Filters popover with the search field beside it
  (`tap pop-*`, `press`, `focus-pop`, `inner-pop` for the tier Select inside it, `steal2`
  and `tab`, `tabopt` in WebKit, for the field). `AnimationControls.vue`'s two menus prevent their own
  `close-auto-focus` for the sign-in and strength hand-offs, and keep it.
- **daraksha**: the bytes below; its records name no leave cell.

#### atlas, by reading (live line `.u-build/lv-atlas`, u/lv-atlas da0528f)

atlas's live line is on glass 10.1.0, so it sees this when it takes 11.1.x. Round 2's reading
stands (its detented sheets, its plate rules, its dock Selects and menus, its non-modal
popovers, `ChartFrame.css`'s wrapper rule). Round 3 adds:

- Focus a reader moves during a leave of a dock Select or menu stays; when the leave ends
  with focus in the plate or on `body`, the Select and menu return it as v11.1.1 does.
- Its dock's Selects and menus sit in the dock, a fixed box, so a page scroll during their
  leave moves them with the dock, that is not at all; one opened from the page moves with the
  page.
- Its `close-auto-focus` listeners: `LegendTierSeat.vue`'s popover prevents always (and
  places against a `PopoverAnchor`, so it takes no latch), FilterPanel's sheet prevents
  (`@close-auto-focus.prevent`), and DataDialog and EntityDetail are a Dialog or a Sheet.
  Each keeps its say.

### Bytes

The library build (`vite build`) of v11.1.1 and of each round's cure, each built file gzip -9
(`tools/bytes.py`, by module name with the hash dropped; `harness/r3/logs/budget/`). Round
3's column is the final build (`lib-bytes-final.txt`); the build before the guard answer is
`lib-bytes.txt`.

| module | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `popover.js` | 2,038 | 3,072 | 2,999 |
| `leaving-popper.js` | | 608 | 842 |
| `held-leave.js` + `motion.js` | 3,973 | 1,454 + 2,632 | the same |
| `focus-return.js` | | 179 | 179 |
| `menu.js` | 3,489 | 3,610 | 3,623 |
| `select.js` | 3,507 | 3,603 | 3,612 |
| `sheet.js` | 5,237 | 5,327 | 5,327 |
| `DialogContent.js` | 2,271 | 2,284 | 2,284 |
| all JS | 343,506 | 345,763 (+2,257) | 345,944 (+2,438) |
| `styles/glass/reveal.css` | 995 | 1,054 | 1,054 |
| `components/sheet/styles.css` | 1,794 | 1,818 | 1,818 |

The `inert` walk in place of round 2's walk and focus hold takes 203 B out of the popover
chunk, and the guard answer puts 130 B back; the latch's scroll offsets, the last-input
note and the unmount rule add 234 B to the leaving popper, which the Select, the menus and
the popover share. Round 3 is 181 B over round 2 in all. The stylesheet keyframes embeds
(the 114 files inlined, `styles-bytes.mjs`) grows by 358 bytes, 66 gzipped, as in round 2.

**daraksha** (origin/master c2d0bb8, unchanged since round 2), built with `vite-ssg build` on
a copy of the cure's package, through its own `scripts/check-budget.mjs`
(`harness/r2/daraksha/`). It was built on the build before the guard answer, and its tree was
deleted before that answer was written, so its popover chunk reads about 130 B under what
the final build ships:

| set | cap | v11.1.1 | round 2 | round 3 |
|---|---|---|---|---|
| Scripture (eager) | 129,024 | 129,770 (746 over) | 129,759 | 129,760 (736 over) |
| Total JS | 491,520 | 493,579 (2,059 over) | 494,847 | 494,850 (3,330 over) |
| `check-budget.mjs` | | 2 FAIL | 2 FAIL | 2 FAIL |

- The eager entry does not grow: the static closure of `dock`, `tooltip` and `motion-core`
  is the same 39 modules and 52,663 B gzip, and the rendered bytes of daraksha's entry chunk
  are identical (670,857; `entry-diff.txt`). The Scripture figure moves by chunk-hash noise.
- The lazy growth is +1,271 B against v11.1.1 (round 2 +1,268): the popover chunk +1,025
  (round 2 +971; the leaving popper sits in it), the shared chunk of the scroll lock, the
  exit press and the focus return +239, the menu in the film chunk +83, the sheet +82, the
  dialog −88. With the guard answer, about +1,400 B, and the total about 3,460 B over.

### Not run

- **The sites themselves.** No value.js site was built on the cure, as in round 2. colour's
  own leave tools are not on value.js's master, and reading colour's Report dialog and
  drawer on its own build needs a copy of value.js resolving glass to the cure's package and
  a probe written for colour's page. Each site is read through the harness cells named under
  The sites; atlas by reading. The release candidate is the read.
- **A screen reader.** The held page is read as attributes (`inert` on the page's nodes,
  none on the plate's line, a clear layer, a live region, reka's guards or a list opened
  from the plate); no screen reader was run.
- **Safari and iOS.** Playwright's WebKit only; no shipping Safari, no device.
- **WebKit, in part.** The Select at 1440 (its trigger's click times out in the probe on
  every tree); `kbd` at 130 ms, `over`, `halo`, `lf` and the reka 2.11 build this round
  (round 2's WebKit reads stand for them: `held-leave.ts`, the Dialog, the Sheet and the
  stylesheet rules are unchanged, and the leaving popper's changes touch focus and the box,
  not when a surface lets go); on v11.1.1, `tapout`, the modal Popover's and the scroll box's
  `scroll`; round 2's `tabopt`.
- **The cells the final build did not read again.** The guard answer changes the modal
  Popover's hold and nothing else: which nodes go inert, and a focus that lands on a guard
  while the page is held. Read on the final build: in Chromium `focus-pop`, `inner-pop`,
  `tab`, `steal2`, `tapout` and `scroll` on both popovers, `press`, and `tap` on the
  popover; in WebKit `focus-pop`, `inner-pop`, `tabopt` and `steal2` on both popovers, `tab`
  on the modal one, `tap` on the popover and `press`. Every other cell above ran on the
  first build of this round, the merged tree's on the first build's merge, and the reka
  2.11 build was not rebuilt. The merged tree carries the final patch for its unit suites
  and its patch file.
- **The merged tree in a browser beyond** `tap above`, the detented Sheet and `tapout`. Its
  unit suites pass.
- **The whole release train.** No tree carries every lane; the merged tree is the release
  head (colour-mix, atlas-rows, overflow and repin-ink in) with phone-scroll's cure, so it
  carries both lanes that share hunks with this patch. dock-frames and carousel are not in
  it.
- **The whole unit suite.** The overlay, dialog, sheet, popover, select, menu, tooltip,
  toast, route-motion and motion suites pass on the cure and the release variant (49 files,
  303 tests) and on the merged tree (53 files, 327 tests), on the final patch;
  `vue-tsc -p tsconfig.src.json` passes on all three.
- **No witness** in a browser for a modal Popover inside a Sheet or a Dialog, or for the
  ContextMenu. The reopen step after a moved trigger was read, not cured.

### Trees and the harness

`harness/r3/` holds this round's page additions (`app/C2Page.vue`, the scroll box and the
`c2=1` entry), both probes, the build, run, unit and budget scripts (`build-all.sh`,
`r-chrome.sh`, `r-webkit.sh`, `r-final.sh`, `units3.sh`, `budget.sh`, `seat.sh`), the
verdict readers and every log (`logs/`). `harness/r3/merged3-over-phone-scroll.patch` is the
merged tree's difference from `release/11.1.2` with phone-scroll's cure, and
`harness/r3/tmp/interdiff-r2-r3.patch` is round 2's release variant to round 3's first.
Round 2's record is kept at `harness/r3/ROOT-round2.md` and below. `r-webkit.sh` and
`run.sh` were edited while the first WebKit run was reading, to add `tabopt`; their header
comments were trimmed to the same byte count so bash read on from the right place, and the
run's log shows every suite.

The trees were plain directories under `trees/`, each its own git root, `node_modules`
linked: `base` (v11.1.1, 38M), `cure` (38M), `rel` (27M, made twice), `merged3` (30M),
`daraksha` (49M, its `node_modules` entries linked and a copy of glass seated), the worktree
`compose` (16M, made four times) and a check worktree of `rel` (made three times). Each was
deleted once its readings were taken, and each deletion is a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. To read again: archive `v11.1.1` without `docs/`
into `trees/base` and `trees/cure`, apply `cure.patch` to the second, and build each with
`harness/r3/build-all.sh`; `trees/merged3` is a `release/11.1.2` archive at 952126cf2 with
phone-scroll's `cure.patch` applied, then `merged3-over-phone-scroll.patch`.
