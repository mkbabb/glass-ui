# Repin-leave, round 5: the build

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

## What round 5 changes

### B1. A re-lay, then a scroll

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

### B2. The trigger leaves reka's hide as focus lands on it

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

### B3. colour's figure

SITES.md's colour line gives Chromium's figures for colour's reka 2.11 (rounds 1 and 3) and
WebKit's on the release's reka 2.10.1 (round 4's merged tree): the dialog 209 to 225 ms and
the drawer about 300 ms. This round changes no line of the code those figures read.

### The should-fix items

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

### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule, the modal Popover's hold and
SelectContent's code are round 4's; only comments changed there. SelectContent's hunks are
14 lines in and 2 out (round 4: 15 and 2).

## Readings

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

### Chromium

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

### WebKit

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

## Beside the other lanes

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

## The sites

### value.js's four sites, by their records' cells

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

### atlas, by reading (live line `u/lv-atlas`, 0adfdff, glass ^10.1.0)

atlas meets this when it takes 11.1.x. Rounds 2 to 4's readings stand. Its dock Selects and
the plate dial (`PlateDial.vue`) pass their trigger's `$el` as `reference`, so the held box
and the hide's lift act on that trigger. atlas gives no popper a box of its own and uses no
ContextMenu.

## Bytes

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

## Not run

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

## Trees and the harness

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

---

## Round 4, as it stood

Round 4's record as it stood when its critic read it, unchanged below but for its
headings, one level down. Round 3's record, with round 2's below it, is in git at
b172bf7e3.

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

### What round 4 changes

#### B1. A trigger in a sticky bar holds the plate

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

#### B2. Glass owns every popper's return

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

#### B3. The release variant and the merge for phone-scroll's round 7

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

#### The should-fix items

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

#### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge, the reveal rule and the modal Popover's hold are
round 3's in code; only their comments are shorter. SelectContent's hunks are round 3's
with the anchor taking the consumer's `reference`: 15 lines in and 2 out.

### Readings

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

#### Chromium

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

#### WebKit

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

### Beside the other lanes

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

### The sites

#### value.js's four sites, by their records' cells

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

#### atlas, by reading (live line `u/lv-atlas`, 0adfdff, glass ^10.1.0)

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

#### Found this round: the Select dropped a consumer's `reference`

Reading atlas's dock Selects showed it. Round 3's `SelectContent` latched on reka's trigger
(or the viewport's foot in the sheet form) and put the latch last in `rootAttrs`, after
`...attrs`, so a `reference` a consumer passed never reached reka. The anchor is now
`sheet ? viewportFoot : attrs.reference ?? trigger`, one line in the existing hunk; the
sheet form still takes the viewport's foot, as on v11.1.1. A case in
`leaving-popper.test.ts` mounts an open Select and an open menu, each given a `reference`,
and reads reka's `PopperContent` placed against it: it passes on v11.1.1 and on the cure,
and fails for the Select on round 3's line. The browser cells ran before this change; none
gives a Select its own `reference`, so none reads it.

### Bytes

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

### Not run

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

### Trees and the harness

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
