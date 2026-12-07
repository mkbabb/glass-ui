# glass-ui 11.2.1: the landing

Build seat, round 1, `claude-opus-5-5`. Written from 01:04 EST on 2026-12-07 by this Mac's clock.

## The branch

- `release/11.2.1`, in the worktree `/Users/mkbabb/Programming/.glass-release-1121` (sparse
  checkout and `node_modules` link as `.glass-release-1120`), from `v11.2.0` (`8c931641b`).
- 71 commits: 68 rows, one commit a row; the boot-graph ceiling (`5eb0852b5`); the version and
  CHANGELOG (`0d247e5ba`); the ratchet rebind (`6eff5bca9`, the head). The worktree is clean.
- Nothing is pushed, tagged or published.

How it was put together:
- A scratch tree, `trees/stack`: `git archive v11.2.0` without `docs/`, its own git root (base
  `e7df165`), `node_modules` linked to the main checkout.
- `~/.dev-logs/glass-1121/land/assemble.py` applies each row's patch with `git apply`, in the
  order below, makes the row's correction where one is named, and commits it with its message
  (`messages.txt`).
- The commits went to the release branch by `git format-patch --binary` and `git -C <worktree>
  am` (`series-patches/`). The scratch tree's head (`468f14c`) and the release head hold the
  same tree outside `docs/`.
- Every row applied as cut over the rows before it, with no three-way merge (`dry.log`: 68 of
  68). No row needed a re-cut.

The order:
- the dwell fold first;
- then menus, in its LANDING's order: 192, then 108, then 106 on both;
- then sheets (wheel, armed press, scrim), reduced (01 to 06, then 08 to 13, in their numbers'
  order), surfaces (in its LANDING's order, 83 before 82), demo (165, F2, the Button's mark
  slot, 254) and controls (0001 to 0022; 0008 to 0010 on 0007).

## The commits

The witness column names what reads the row on the head; "Browser witnesses on the head"
below gives the readings. "Units" means the row's own unit cases, inside the full suite on the
head (355 files, 3,126 passed and 5 expected fails of 3,131).

| # | commit | row | lane | witness | state |
| --- | --- | --- | --- | --- | --- |
| 1 | `5481c4655` fix(dock): a dock waits by how long you used it before it folds | the dwell fold, with N27 and N28 | dock-linger | fold cells (18, below); `GlassDock.linger.test.ts` with N27's two cases | as the cure in Chromium and WebKit, but `rateesc` (the wait's phase; below) |
| 2 | `9a1d2452c` fix(easing): a seeded EasingPicker curve that matches a catalogue curve keeps its name | 104 | menus | units | passes in the head's suite |
| 3 | `0878fd3e0` fix(tooltip): focus handed back to a tooltip's trigger after a pointer close does not open it | 118 | menus | units | passes in the head's suite |
| 4 | `041479d6a` fix(command): CommandDialog passes its attributes to the palette inside it | 119 | menus | units | passes in the head's suite |
| 5 | `51db62afe` fix(command): the Command list contains its own scroll | 175 | menus | `g8` (the inline list contains its scroll); units | as the cure in Chromium and WebKit |
| 6 | `72cc6605c` fix(data-table): the sort button carries its label in the header cell's alignment | 186 | menus | `table186` | as the cure in Chromium and WebKit |
| 7 | `f2b9c69d1` fix(menu): a menu row marked as the current page rests on half the highlight's fill | 102 (G7) | menus | `g7` | as the cure in Chromium and WebKit |
| 8 | `13e57058d` fix(menu): pressing the current page's menu row closes the menu without a select | 206 | menus | units | passes in the head's suite |
| 9 | `615b4000a` fix(menu): the highlighted row shows under forced colours | 110 | menus | `fc` | as the cure in Chromium and WebKit |
| 10 | `befcf8821` fix(overlay): a tooltip stands above a popover, a dialog and a toast; a double click keeps a deliberate Dialog open | 247 (O-154, O-106) | menus | units | passes in the head's suite |
| 11 | `2a1d456cc` fix(menu): a menu's glyphs share one column | 105 (O-393) | menus | `g7` (the glyph column) | as the cure in Chromium and WebKit |
| 12 | `98b02eda9` fix(command): a Command that opens with a value chosen shows that row | 103 (G8) | menus | `g8` (the dialog opens on its chosen row) | as the cure in Chromium and WebKit |
| 13 | `8ee59647e` fix(select): below 30rem a Select's sheet opens clear of its trigger | 192, with 109 | menus | `scroll192`, `off192`, `reach192` | as the cure in Chromium and WebKit |
| 14 | `915d3283f` fix(select): below 30rem a Select's sheet names the field it sets | 108 | menus | units; `end106` reads the name row | as the cure in Chromium and WebKit |
| 15 | `fdc0aabf0` fix(motion): an element morph runs on its spring's own settle time | 113 | menus | `reveal113` | as the cure in Chromium and WebKit |
| 16 | `43a0d9db3` fix(button): a press holds until its own pointer comes up | 114 (O-284) | menus | `press114` (Chromium), `p114` (WebKit) | as the cure in Chromium and WebKit |
| 17 | `0f79205a3` fix(select): below 30rem a Select's sheet opens without the scroll buttons; cn() keeps its results | 106 (O-425), with the test fix | menus | `end106`, `fade106`; `sheet-plate.test.ts` | as the cure in Chromium and WebKit |
| 18 | `aad0c2510` fix(sheet): a modal sheet listens to no wheel events | sheet-wheel | sheets | `wheel` | as the cure in Chromium and WebKit |
| 19 | `e2baba22f` fix(sheet): a context menu or a native drag ends the press it interrupts | armed-ctx | sheets | `armed` | as the cure in Chromium and WebKit |
| 20 | `790fc38a1` fix(dialog): a Dialog or a sheet with motion off takes its scrim with it | off-scrim | sheets | `off`, `offopen` | as the cure in Chromium and WebKit |
| 21 | `d926ab052` fix(motion): under reduced motion a Dialog or a Sheet fades over 150 ms | 01 (Q-7, L5) | reduced | `dialog`, `sheet`, `dsheet` | as the cure in Chromium and WebKit |
| 22 | `8d7821157` fix(motion): under reduced motion a tooltip, popover or menu fades over 150 ms | 02 | reduced | `tooltip`, `accordion` | as the cure in Chromium and WebKit |
| 23 | `e10c52540` fix(motion): under reduced motion an entrance or exit that names no fade fades | 03 | reduced | `fadeless` | as the cure in Chromium and WebKit |
| 24 | `3a0552c03` fix(aurora): under reduced motion an Aurora fades in | 04 (P0) | reduced | `aurora`, `c-ground` | as the cure in Chromium and WebKit |
| 25 | `d9177671a` fix(glass): a control's state light fades out when the control is disabled, and fades under reduced motion | 05 | reduced | `specular` | as the cure in Chromium and WebKit |
| 26 | `a0c68ae77` fix(motion): under reduced motion a control's fill, rim, label and focus ring fade | 06 | reduced | `pair`, `toggle`, `toggle-still`, `menurow`, `c-ctl`, `c-vsi`, `cb`, `field`, `tab`, `trig` | as the cure in Chromium and WebKit |
| 27 | `d4201d739` fix(view-transition): every view transition the route grammar does not type runs on one clock | 08 (row 171), without 07 under it | reduced | `vt-rerank`, `vt-zoom`, `c-vtd`, `c2-kf`, `c2-named`, `c2-route`, `vt-cb`, `route-bare` with motion on | as the cure with motion on; with Reduce Motion as 11.2.0, row 07 not landed |
| 28 | `5f04715f7` fix(dock): under reduced motion a dock never writes its own style | 09 (GM-12) | reduced | `dock-vs`, `dock-vf`, `dock-ps`; units | as the cure in Chromium and WebKit |
| 29 | `95362037b` fix(menu): a dock menu's submenu at phone width wears the menu's firm plate | 10 | reduced | `submenu` | as the cure in Chromium and WebKit |
| 30 | `7fc097dc7` fix(expandable-container): under reduced motion it fades in at home on its way back | 11 (atlas 250) | reduced | `expand` | as the cure in Chromium and WebKit |
| 31 | `c43067d1c` fix(dock): under reduced motion a ring on the dock's plate fades with the dock | 12 | reduced | `dock-ps`; units | as the cure in Chromium and WebKit |
| 32 | `a3f83a85e` fix(motion): under reduced motion a deck's turn, a staff's busy breath and a liquid entrance fade | 13 (O-332 (1)) | reduced | `deck`, `deck-clocks`, `staff`, `le` | as the cure in Chromium and WebKit |
| 33 | `ba4e40e9c` fix(overlay): an open Dialog or Sheet renders on a server | ssr | surfaces | units (the server render) | passes in the head's suite |
| 34 | `851f2a9f1` fix(overlay): a non-modal Dialog or Sheet leaves focus where the person put it | nonmodal-focus | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 35 | `f4aff3db6` fix(card): a CardHeader reads scroll only while it shrinks, and only its host's | 83 | surfaces | the lane's specs; units | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 36 | `f6099e29f` fix(card): a condensing CardHeader glides its title from where it stood | 82 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 37 | `98bb01c68` fix(card): card-scroll-host keeps the scroll where the person left it | O-100 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 38 | `a2e15c6c9` fix(configurator): a detached Configurator fits a column narrower than its floor plus its margins | O-213 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 39 | `4b76135b2` fix(toast): a bottom Toaster position sits at the bottom on a phone | 80 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 40 | `8486b07ea` fix(type): a heading that wears truncate stays on one line | 227 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 41 | `fbea73152` fix(glass): a glass surface at level 0 samples no backdrop | 181, its comment narrowed | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 42 | `39a44cd86` fix(card): a Card no longer lifts when something inside it takes keyboard focus | 185 | surfaces | the lane's specs | as the lane's reference in Chromium and WebKit, at 390 and 1440 |
| 43 | `fd2e0efdc` fix(demo): the site serves its icon set, and a root path that names no file answers 404 | 165 | demo | the served check (icons, 404s, `check-served`); units | as the cure (Chromium); units pass |
| 44 | `fe5df23f5` fix(scroll-chrome): a scroll chrome paints no shadow at rest | F2 | demo | units | passes in the head's suite |
| 45 | `b99bccda3` fix(button): a loading Button grows and shrinks over its mark | O-390 (i), with R2-1's sentences | demo | `mark.mjs`'s six cells, light and dark; units | as the cure in Chromium and WebKit; units pass |
| 46 | `11415b1be` test(boot-graph): the missing-build hint says npm test does not build the demo | 254 | demo | the boot-graph unit | passes in the head's suite |
| 47 | `ed3c5c78e` fix(dark-mode-toggle): a wrapper's own pointer, key and blur handlers run beside the toggle's press | 0001 (studentsafety 5) | controls | units | passes in the head's suite |
| 48 | `eca43a2ab` fix(slider): a Slider takes a value from the main button only | 0002 (the Slider's right press) | controls | `slright`, `slctrl`, `slroot`; units | as the cure in Chromium and WebKit |
| 49 | `6fee84ae4` docs(dom): useDragVelocity's header names what reads its two variables | 0003 (a comment) | controls | none needed | a comment only |
| 50 | `d56c18929` fix(chip): a static Chip passes a role that claims no control | 0004 (240) | controls | units | passes in the head's suite |
| 51 | `066eb4dbe` fix(button): a Button's press is one uniform shrink, written by script alone | 0005 (156) | controls | `button`, `sitescale`, `sitepress`, `pctpress`; units | as the cure in Chromium and WebKit |
| 52 | `57d9a2ed1` fix(timeline): a Timeline mark's hover swell and fill ease in and out | 0006 (197) | controls | `tlhover` | as the cure in Chromium and WebKit |
| 53 | `b8fc9f58a` fix(tabs): a dragged SegmentedTabs pill follows the hand and rests where it lands | 0007 (153) | controls | `tabdrag`, `tabtouch`, `tabreseat`; units | as the cure in Chromium and WebKit |
| 54 | `9a8b3f1d6` fix(dock): a mouse click on a layer switcher's tab selects that tab | 0008 (153, the dock switcher) | controls | `dockswitch`, `docktouch`; units | as the cure in Chromium and WebKit |
| 55 | `750f331e7` fix(tabs): a cancelled drag returns the pill to its start, and a dragged pill stays in its strip | 0009 (174) | controls | `tabcancel`, `taboob`, `tabsedge`, `tabslate` | as the cure in Chromium and WebKit |
| 56 | `9514d2909` fix(tabs): a choice made while a flung pill still flies wins over the fling | 0010 (238, O-116), with the three lines | controls | `tabinterrupt`, `tabreflow`; `useDragMorph.reflow.test.ts` | as the cure in Chromium and WebKit |
| 57 | `5dc0a0a45` fix(dock): a drag or a double press that starts on the dock or a tabs strip selects no text | 0011 (161) | controls | `sel` | as the cure in Chromium and WebKit |
| 58 | `1b3e3f76c` fix(sortable-list): a drop lands each row in its new slot | 0012 (154) | controls | `sortdrop`, `crossdrop` | as the cure in Chromium and WebKit |
| 59 | `a38b48f10` fix(input): Input's enterkeyhint type holds under every Vue 3.5 release the peer range allows | 0013 (238, `enterkeyhint`) | controls | the typecheck | the typecheck is clean |
| 60 | `9cf673dec` fix(slider): a finger's tap leaves no hover paint on a Slider | 0014 (239, the Slider's part) | controls | `hybrid` (Chromium) | as the cure in Chromium and WebKit |
| 61 | `549eaa8bf` fix(button): a primary or secondary Button with a host fill answers a hover in light | 0015 (the primary hover) | controls | `phover` | as the cure in Chromium and WebKit |
| 62 | `4d8b1a71d` fix(sortable-list): a bare SortableHandle shows a grip | 0016 (158 (c)) | controls | units | passes in the head's suite |
| 63 | `d63481d36` docs(sidebar): the hierarchy type names no removed demo path | 0017 (158 (g), a comment) | controls | none needed | a comment only |
| 64 | `11b152dd8` fix(timeline): the detail pane fades out under the next, and InfiniteScroll's end line fades in | 0018 (158 (d)) | controls | `panes` | as the cure in Chromium and WebKit |
| 65 | `dfd50d1c3` fix(timeline): a Timeline whose progress falls drains its fill with the front | 0019 (157 (a)) | controls | `tlfall` | as the cure in Chromium and WebKit |
| 66 | `effce595d` fix(pager-dots): the window slide carries each dot on from where it is drawn | 0020 (157 (i)) | controls | `pagerhops` | as the cure in Chromium and WebKit |
| 67 | `a91f25b2f` fix(handmark): a HandMark under an ancestor's scale draws as long as its words | 0021 (159) | controls | `handmark` | as the cure in Chromium and WebKit |
| 68 | `c71de0ae4` fix(infinite-scroll): a block in the loading slot takes the list's width and the place its page lands | 0022 (173) | controls | `loadsmall`, `loadrow` | as the cure in Chromium and WebKit |
| 69 | `5eb0852b5` test(boot-graph): the byte ceiling follows the 11.2.1 demo build, 492 -> 494 KiB | the boot-graph ceiling | N12 | the boot-graph unit on a fresh demo build | passes in the head's suite |
| 70 | `0d247e5ba` chore(release): 11.2.1 — version and CHANGELOG entry | 11.2.1 version and CHANGELOG | release | `verify:package` | `verify:package` CLEAN |
| 71 | `6eff5bca9` chore(build): bundle-ratchet rebind 3233910 -> 3254548 (+20638 B: the dock's dwell fold, the menu, Select and Command fixes, the sheet fixes, the reduced-motion fades, the card and surface fixes, the loading Button's mark slot and press, and the control fixes; measured by npm pack after the committed-tree build at 0d247e5ba) | the ratchet rebind | release | `verify:package` (pack equals the ratchet) | `verify:package` CLEAN |

## The corrections

Each sits in its row's own commit.
- **The dwell fold (`5481c4655`).**
  - N27: the round-8 critic's two cases (Escape on a dock whose only persistent region is
    `persistent-end`, and on one with a capsule beside it) are added to
    `GlassDock.linger.test.ts`. Both pass.
  - N28: the dock README's sentence on a mouse-opened overlay's returned focus now reads
    "unless a key moved focus in it, or typed in a field of it, first"; the paragraph is
    rewrapped at the file's 88 columns. The CHANGELOG line says the same. SITES carries it into
    the dock rule and fourier's About path.
  - N29: SITES (atlas's rail).
- **Menus.**
  - 190 is not landed: no row, no CHANGELOG line, no site note.
  - 106 (`0f79205a3`): `sheet-plate.test.ts`'s first `settleOpen()` is `settle()` and its
    second is `openPlate("select-content")`, so the case opens the plate it reads.
  - S1 and S2 (the version commit): 106's CHANGELOG line says the open stays within a frame of
    11.2.0's now that the sheet scrolls; 192's says the unseated sheet now reaches 16 px from
    the top, where it stopped at 32 px.
- **Sheets.** The three rows of `cure-without-d15.patch`: wheel, armed press, scrim. The swipe
  hand-over is not landed.
- **Reduced motion.** Rows 01 to 06 and 08 to 13. Row 07 waits for the owner. Row 08 applied as
  cut over 06 with no 07 under it.
- **Surfaces.** Rows 1 to 10 of its order; 225 is not landed. Row 181 (`fbea73152`): the comment
  in `ladder-undershadow.css` and the one in `surface-axis.css` say a piece inside an opaque
  plate samples nothing only where its blur is composed from the five tokens alone (a rung, the
  search bar, the capsule track), as the critic's narrowing asks.
- **Demo.** The four rows. The Button's mark slot (`b99bccda3`): R2-1's two sentences are in
  `DotRing.vue`'s header and in `_shared/feedback/README.md` ("A host may hide the ring under
  its `<Transition>` instead of removing it, as Button does. Showing it again is the fission.").
  N12 is its own commit (below).
- **Controls.** The 22 rows. 0010 (`9514d2909`) carries the round-3 critic's three lines: the
  press records the start's target (`startValue = nearestValue(dragOrigin.value)`), and
  `rebase()` takes a move of the base for the owner's choice only when
  `nearestValue(base) !== startValue`. Its comment says a reflow moves the base and every
  target together. The critic's witness is `tests/composables/motion/useDragMorph.reflow.test.ts`
  (it passes).

## N12: the demo's eager graph

- Measured on a fresh `dist-demo` of the committed tree: 57 modulepreloads and one entry,
  505,220 B. 11.2.0 measures 58 and one, 502,959 B. The gate's ceiling was 492 KiB (503,808 B).
- Built after each lane's rows in turn (`lane-eager.txt`): the dwell fold +1,318 B (its keyboard
  rule in `useDockState`, which both shell docks mount at boot; this alone passes the ceiling),
  menus +846, sheets +286, reduced +120, surfaces -526 (one chunk fewer), demo +18, controls
  +199.
- Each is fix code in the eagerly mounted docks, menus and Select, not a new eager module. The
  gate's routed cuts (the dock menu's async boundary, the menu parts table) each change
  behaviour and need their own paint, so they are not made here.
- `5eb0852b5` rebinds the ceiling to 494 KiB (505,856 B, 636 B over the graph) and says why.
  The count ceiling is unchanged. The boot-graph unit passes on the head.

## The ratchet

`6eff5bca9` rebinds `.bundle-ratchet` from 3,233,910 to 3,254,548 (+20,638 B): `npm pack`'s
`unpackedSize` after the committed-tree build at `0d247e5ba`. The largest file growths are
`dock.js` +1,994, `button/styles.css` +1,607, `overlay-plate.css` +682 and `a11y-overrides.css`
+632. `verify:package` on the head is CLEAN.

## The version

`0d247e5ba`: `package.json` and the lockfile at 11.2.1, and one CHANGELOG section, 11.2.1,
naming each row by what a site sees (Dock; Menus, Select and Command; Dialog, sheets and
overlays; Reduced motion; View transitions; Cards and surfaces; Controls), after a list of the
defaults that change. It says the package exports no new name (the roster reads 292 of 292).

## The head's reads

All under `~/.claude/guard/guarded`, on the release worktree at `6eff5bca9`'s tree; logs in
`~/.dev-logs/glass-1121/land/head/`.
- `npm run typecheck` (source and tests): clean.
- `npm run build`: built; `npm run build:demo`: built.
- `vitest run --maxWorkers=2`: 355 files, 3,126 passed and 5 expected fails of 3,131.
- `npm run test:browser`: 3 files, 42 of 42.
- `npm run verify:package`: CLEAN; claims 197, roster 292 of 292; the pack equals the ratchet.

## Browser witnesses on the head

Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, headless, one
browser per run and a fresh context per cell, each context and browser closed in a `finally`.
The Chromium runs each went through `guarded`; the WebKit runs went through one `guarded
--exclusive webkit` run (`tools/witness.sh webkit`), queued from 01:14 behind other sessions' WebKit
runs. It took the lock at 01:48 and ended at 02:05 with no refusal and no stop. A second
`guarded --exclusive webkit` run (`tools/webkit-again.sh`), queued at 02:10, took the lock at
02:26:36 and ended at 02:27, rc 0, for two reads named below.

The pages are the lanes' own, built over the head's tree (`tools/witness.sh build`); the probes are
the lanes' own, copied under `tools/<lane>/` with their tree folder pointed at `trees/`. Each head
reading is set against the lane's own last base and cure readings (`tools/fold-table.py`,
`json-compare.py`, `reduced-compare.py`, `sheets-compare.py`, `surfaces-compare.py`,
`mark-compare.py`), with the tolerances each script's header states. The readings are in
`readings/<lane>/`, the chain's log in `readings/witness.log`.

Every row reads as its lane's cure or reference in both engines, and none is held out. Two
readings first differed, and each traced to something other than a row's fault: the reduced
page's `scrim` (its page build; fixed in the page, below) and the fold's `rateesc` (the dwell's
phase against a shorter fade; read at three more times, below). The witnesses changed nothing
on the branch.

- **The dwell fold** (`readings/fold/table.txt`). Chromium, dark with Reduce Motion and light
  with motion: all 18 cells read as the lane's round-8 cure within a few ms (sweep 410 against
  407 and 409, d4800 2,422 and 2,424, escape 6 to 9, menuesc 705 against 698, menutype 1,032
  against 1,030); `rest`, `menuarrowesc`, `field`, `k1-ArrowRight` and `kbreturn` stay open as
  on the cure. WebKit, dark with Reduce Motion (18 cells) and light with motion (9): 17 and 9 read
  as the cure within a few ms. The one that does not is `rateesc` (below).
  - `rateesc` (a Select in the dock, opened by a click; the pointer leaves the dock while it is
    open; Escape 500 ms later) folds 212 ms after the Escape on the head, with focus handed to the
    folded face, where the cure folded at 922 ms with focus on the trigger first. Chromium dark
    with Reduce Motion reads the same on the head (197 ms); with motion on, 889 (`rate/`).
  - Built before and after reduced row 02 (`8d7821157` on the branch, `8767a02` in the scratch
    tree), the page changes there. The row shortens a closing menu's or Select's fade under
    Reduce Motion from 200 to 150 ms.
  - Its cause is the wait's phase, not row 02 (`tools/fold-rate-diag.mjs`, `rate/diag-*.json`).
    The wait starts when the pointer leaves; while the Select is mounted, a wait that lapses
    starts again, and once it is gone the next lapse folds the dock (`useDockState.ts`,
    `portalOpen` in `scheduleCollapse`). Here the wait lapses about 190 ms after the Escape. The
    Select's fade ends at 224 ms on the page before row 02, so the wait starts again and the dock
    folds about 900 ms on; it ends at 174 ms on the page after it, so the dock folds at the
    lapse. With the Escape 420 ms after the leave instead of 500, the page before row 02 folds at
    274 ms and the page after it at 270; at 300 ms, 395 and 390; at 600, 792 and 777. Both fold
    by the running wait, as the dock's README says for the focus a mouse-opened Select hands back
    on Escape. Nothing is changed for it. The cell's fixed 500 ms falls between the two fades'
    ends, so the dwell fold's lane may want to read it at more than one time. The second WebKit
    run reads the same (`rate/diag-phase-webkit.json`): with the Escape 420 ms after the leave
    the two pages fold at 288 and 285 ms; at 500, at 912 and 207.
- **Menus** (`readings/menus/compare-chromium.txt`). Chromium: the twelve cells read as the cure.
  `reveal113` reads its interrupt a few ms later in the flight than the cure did (its `mid` leaves:
  the plate at -42.6 px where the cure read -49.5), and still moves where the base holds still;
  `press114` holds 0.97 on both triggers where the cure read 1.03 and 0.91 (controls 0005's
  press, landed after it). WebKit (`compare-webkit.txt`): every cell reads as the cure but two. `p114`
  holds 0.97 on its press where the cure squashed to 1.03 and 0.92 (0005's uniform press again),
  and `reveal113` moves a few px more mid-flight (66 against 56).
- **Controls** (`readings/controls/compare-chromium.txt`). Chromium, light (30 cells), dark (10)
  and Reduce Motion (9): every cell reads as the cure but three. `slctrl` in light holds at 40
  where round 2's cure read 87; round 3's cure holds at 40 in dark and with Reduce Motion, and so
  does the head. `sitepress` in light takes no step over 0.01 where round 2's cure took one
  (-0.05). `tabreflow` in dark commits `four`, as the critic's fix (`cr3fix`, landed in 0010)
  reads in light, where round 3's cure without it read `one`. `loadrow` (light) and `loadsmall`
  (dark) have no reference in those schemes.
  WebKit (`compare-webkit.txt`), light (30), dark (10) and Reduce Motion (9): every cell reads as
  the cure but `tabdrag`'s fling, which moves 31 px on its release frame where round 2's cure read
  0 (the lane's own round-1 WebKit runs read 0 once and 31 once); `tabinterrupt`'s largest step,
  44 and 43 px where the cure read 40 and 45; and `tabreflow` in dark, which commits `four` as in
  Chromium. `tabtouch`, `docktouch`, `hybrid` and `loadrow` (light), and
  `pctpress` and `loadsmall` (dark and Reduce Motion), have no WebKit reference.
- **Reduced motion** (`readings/reduced/compare-chromium.txt`). Chromium, 41 cells, light and dark,
  with Reduce Motion and without: every cell reads as the cure but for row 07's cells under
  Reduce Motion (`c2-route`, `route-bare`, `vt-cb`, `vt-rerank`, `vt-zoom`, and the `c3-strip`
  and `c4-fhdr` steps that cross-fade), which read as the base, a bare swap, since row 07 is not
  landed; and five timing leaves. Three in `dsheet`, `sheet` and `expand` read as neither tree
  (a step of 0.20 or 0.25 where the cure took 0.13 or 0.19, a last sample at 0.047 where the
  cure's was 0.007). Two are `dialog`'s open fade with Reduce Motion, 217 and 208 ms on the head,
  which the script counts as the base's (232, 224) over the cure's (217, 157): the cure's own two
  schemes differ by 60 ms there, and its frames in these reads come 25 to 67 ms apart, so I read
  them as the cure. With motion on,
  `c2-named`, `c2-route`, `route-bare` and `c2-kf` read as the cure: 300 ms on an unclocked
  group, 220 ms on a bare `route`, the root group at 0 under `lateral`.
  - The `scrim` cell first read still (opacity 1 to 1) on the head, in all four runs, where the
    base and the cure fade. The cause is the witness page, not the library: the sheets row
    `c660cf474` takes `sheet-animate` off `ModalOverlay`, glass's only component that named it,
    and the page's CSS scans `demo/` and `src/components` only, so the page's own scrim lost the
    utility's rules. A site that puts `sheet-animate` on its own element has its own Tailwind find
    it in its own sources, and no site's live branch names it (atlas, daraksha, fourier, gaggle,
  keyframes, value.js, scaena, Home Assistant, the wedding site and slides, by `git grep`). The head's page now names it
    (`@source inline("sheet-animate")` in `scan.css`, written by `tools/witness.sh`), and
    `tools/class-check.py` finds the head's page styling each class the cure's page styles, in as
    many rules. Read again (`scrim-chromium.json`), the cell reads as the cure in all four runs
    (150 ms in and 142 out with Reduce Motion, 550 in and 192 out with motion).
  - WebKit (`compare-webkit.txt`; the page already names `sheet-animate`): every cell reads as the
    cure, `scrim` with it, but row 07's cells under Reduce Motion, which read as the base, as in
    Chromium. `c2-route` light with motion on did not load (the page's `goto` timed out at 15 s);
    dark with motion on reads as the cure. Read again in the second WebKit run
    (`c2route-webkit.json`), light with motion on reads as the cure: 320 ms, the root group at 0.
- **Sheets** (`readings/sheets/compare-chromium.txt`). Chromium: `off`, `offopen`, `armed` and
  `wheel`, 16 cells, all as the cure. WebKit: the same 16, all as the cure.
- **Surfaces** (`readings/surfaces/compare-chromium-*.txt`). Chromium at 390 and 1440: 129 of 150
  pass, and the 21 that fail are the reference's 21. Row 225 is not landed, so round 3's `r3`
  and the round-3 critic's `c3` (which read row 225's files only) are set against their base
  runs, where they fail the same way. `c1`'s five narrow-studio cells and `c2`'s two
  opaque-plate cells fail on the lane's cure too. WebKit at 390: 128 of 150 pass, and the 22 that
  fail are the reference's 22 (WebKit adds `c1`'s selectable-Card lift cell, which the lane's cure
  fails there too). At 1440 the head fails 22 where the reference fails 23: `r2`'s two-line
  title on a small card passes on the head.
- **Demo.** The served check (`readings/demo/served.txt`): the three icon files answer with their
  types, a missing file and a deep link answer with the page, `/favicon.ico` is a 404, and
  `check-served` passes, as on the lane's cure. The press mark (`readings/demo/compare-chromium.txt`):
  in Chromium 11 of 12 cells read as the lane's cure; `dark/press-in-leave` steps 2.12 px a frame
  where the cure read 1.83, as the head's light cell (2.14) does, against the base's 24.
  In WebKit all 12 read as the lane's cure.

## What the lanes in flight rebase over

Checked over the head's tree (`trees/stack`, equal to `6eff5bca9` outside `docs/`) with
`git apply --check`, and in a scratch index for sequences and orders (no work tree written).
- **capsule-fission** (built over rc.5). Its `cure.patch` does not apply over the head (10
  errors), nor do its rows in order (row 01 first). Its `cure-over-1121.patch`, cut over this
  landing's scratch head at `468f14c`, applies over the release head as it stands. What it
  rebases over:
  - the dwell fold (`5481c4655`): `GlassDock.vue`, `useDockState.ts`, the dock README and
    `GlassDock.capsule.test.ts`;
  - reduced rows 09 (`5f04715f7`) and 12 (`c43067d1c`): `dockMorphMeasure.ts`,
    `dockMorphMeasure.capsule-fade.test.ts` and the README;
  - the version commit (`0d247e5ba`): its CHANGELOG hunk edits the capsule line inside 11.2.0's
    published section (at line 567). Landing over 11.2.1 it wants its own line in the section
    of the release it lands in, with 11.2.0's entry left as published.
- **dock-1112** (stacked on the fold; its row 11 withdrawn, since controls' 0008 cures it). Its
  `cure.patch` (rows 01 to 10, 12, 13) applies over the head, and so do its rows in order. What
  it rebases over: the fold (`GlassDock.vue`, `useDockState.ts`, `GlassDock.linger.test.ts`,
  N27's cases included); reduced 09 and 12 (`dockMorphMeasure.ts`); reduced 06 (`a0c68ae77`:
  `controls/tab-button.css`, `run.css`); controls 0020 (`effce595d`: `PagerDots.vue`).
- **rings-1121.** Its `cure.patch` applies over the head, and so do its twelve rows in order. It
  shares 18 files with the head. The most-touched: `button/styles.css` (controls 0005, 0015,
  demo's mark slot), `SelectContent.vue` (menus 192, 108, 106) and `overlay-plate.css` (menus 192, 108, 105),
  `Timeline.vue` (controls 0006, 0018, 0019), `a11y-overrides.css`, `control-bit.css`,
  `control-surfaces.css`, `base.css` and `_shared/field/control.css` (reduced 03 and 06),
  `segmented.css` (reduced 06, controls 0011), `sortable-list/styles.css` (controls 0012, 0016),
  `card/styles.css` (surfaces 185), `command/styles.css` (menus 175), `data-table/styles.css`
  (menus 186), `slider/styles.css` (controls 0014), `PagerDots.vue` (controls 0020),
  `disclosure.css` (reduced 02) and `Button.test.ts` (demo's mark slot).
- **Together.** capsule-fission's `cure-over-1121.patch` and dock-1112's `cure.patch` do not
  apply together, in either order: both change `GlassDock.vue`, `dockMorphMeasure.ts`,
  `useDockState.ts` and `styles/capsule.css`. rings applies before, between and after either.
  Whichever of the two dock lanes lands second re-cuts over the first.

## Not run

- Safari, Firefox and real devices. Nothing here ran in the shipping Safari, in Firefox, or on
  an iPhone, iPad or Android device. Playwright's WebKit is an engine build, not Safari.
- The GPU lane. Chromium ran as its headless shell on the software rasterizer, so nothing here
  measures frame rate or compositor time.
- Real touch. The touch cells ran with Playwright's emulated touch where the lanes' probes ask
  for it; no hand touched a screen.
- The rows not landed, and their cells: reduced row 07 (its cells read as 11.2.0), the sheets
  swipe hand-over (its `d15` cells were not run), surfaces row 225 (its cells read as the base),
  and menus row 190.
- The menus lane's open-time cells (`o425`). 106's CHANGELOG line, that the open stays within a
  frame of 11.2.0's, rests on the lane's readings.
- The sites. No site was built against 11.2.1; what SITES says of each rests on the lanes'
  readings of the site's live branch, checked here only for the view-transition sentences
  (fourier's header and stage, atlas's crest as the reduced lane read it, keyframes' types).
- The demo's deploy and the live site. Nothing was pushed, tagged, published or deployed.

## The orchestrator's ruling at round 1's close (2026-12-07 03:10)

Round 1 holds after two record fixes. Nothing blocks.
- **S1:** the CHANGELOG's reduced-motion lead said nothing cuts. On release/11.2.1 it now names what still does: glass's view transitions (row 07 is held), a CardHeader's title and a Switch's thumb. It is its own commit, ac9de04cd, on top of the ratchet commit. The CHANGELOG is not packed, so the ratchet stands.
- **S2:** row 82's CardHeader title still cuts under Reduce Motion, and so does the Switch's thumb. Both go to the next reduced-motion round, with row 07.
- **Note 1:** on a fresh tree, typecheck passes only after the build (two TS2307 from fourier-math's self-reference through dist/, as on 11.2.0). "Clean" above means after the build.
- **Note 2, for the owner:** the off-scrim row turns a fade into a cut for an explicit `motion="off"` Dialog or Sheet. Reduce Motion resolves to reduced, never to off, and no consumer passes `motion="off"`. This is the owner's open question on the motion-off scrim, cut or fade, and it lands as built until he answers.
- **Note 3,** the stale `sheet-animate` comments and the dead squircle rule in animations.css, goes to a later cleanup.
- **Next:** the capsule fission, the dock lane and rings land on this branch as each closes. Then the release seat runs the battery, tags v11.2.1 and publishes.
