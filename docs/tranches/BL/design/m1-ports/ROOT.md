# The M1 ports: roots, cures and readings

Seat: claude-opus-5-5, BUILD round 1, 2026-11-29 from 20:40. The record for each row is below: its cause, its cure, its readings and what was not run. `SITES.md` says what each site sees, and `LANDING.md` lists the patches, their states and their stacks.

## Base and trees

- **Base.** release/11.2.0 is not cut yet (the freeze is Nov 30 18:00), so the base is release/11.1.2 at `980ecba68`, its head when the round started. Its log was read from `~/Programming/.glass-release-1112` with `git log`; nothing was checked out or built there.
- **Specular.** It landed during the round (`697e7b750`). Every row patch applies on it unchanged (`git apply --check` on a branch carrying `980ecba68..697e7b750`), and it touches none of these rows' files except the dock's controls, which no row edits.
- **Tree.** One `git archive` of `980ecba68` without `docs/`, made its own git root at `trees/base` with `node_modules` linked to the main checkout. Each row was built on its own branch from that base, and each stack was built as a branch carrying the other lane's patch as read: atlas-minor's `cure.patch` `d8b0a0e3`, dock-frames' `cure-11.1.2.patch` `ed2e5cf3`, m1-asks' `M-13.patch` `4c922473` and the round's `M-13.patch.new` `1c76015e`, and ports' 45, 51, 53, 54 and 57. A second worktree at `trees/full` carried the full unit run. Both trees are deleted (`DELETED.tsv`, the last section).
- **Ports' early five.** The brief names `2d263a48c` (Command's term) and `5faa23e80` and `3c24e5b4c` (PagerDots). The first is on release/11.1.2 as `c61bad04b`, so it is in the base. The two PagerDots commits are ports' `54-pager-never-run-destination.patch` and `57-pager-end-dot-whole.patch`, in review for 11.2.0; M-25 applies over both as it stands.

## M-8. StillConstellation

- **Cause.** atlas draws its story grounds and its brand field with a still constellation: `editorial/StoryGround.vue:159` (`:aspect="3" :degree fit="slice"`) and `platform/chrome/background/Atmosphere.vue:216` (link, degree, `fit="meet"`, both inks set at `:285`). It imports `StillConstellation` and the type `StillPoint` from `@mkbabb/glass-ui/constellation`, from atlas's own commits `9235d026c` and `f373de108`. 11.1.2 ships only the live canvas lattice, so a stock glass-ui gives atlas neither name.
- **Cure** (`M-8.patch`, src +216 −2, tests +153).
  - `stillField.ts` (new) holds `StillPoint` and `stillEdges(points, aspect, link, degree = 3)`. It links pairs within `link` of the field's width, nearest first with index tie-breaks, and caps each node at `degree` edges with a counter array. It buckets the edges into three weights (1/6, 1/2, 5/6) by the falloff law.
  - `StillConstellation.vue` (new) draws one `<svg aria-hidden>` with three edge paths and one node path, all non-scaling strokes. Edges ink `var(--constellation-edge, var(--constellation-line))` and nodes `var(--constellation-node)`, the root's live tokens in both schemes. It has no canvas, no frame loop, no listener and no animation.
  - The falloff law is shared, as `9235d026c` shares it: `edgeAlpha(d2, reach2) = 1 − d2/reach2` in `constellationField.ts`, called by the live `buildEdges` and `appendPointerWeb`. It is written over squared distances, so the live lattice computes the same bytes as before.
  - The barrel exports `StillConstellation` and the type `StillPoint`, and the README gains a section.
- **Ported smaller.** `maxNodes` and `sampleEvenly` are dropped: CLASSIFY row 74 keeps them only if the review wants them, and no site passes them (atlas samples its own points to at most 160). `stillEdges` and `edgeAlpha` stay internal, because no site imports them.
- **Readings.**
  - Unit: `tests/components/constellation/still.test.ts`, 9 cases. It is RED on the base, where the import fails, and GREEN on the row.
  - Chromium and WebKit, at 1440 and 390, light and dark. The still field is an SVG of 4 paths that are unchanged over one second, with 0 running animations and 0 canvases. It is RED on the base (no component) and GREEN on the cure.
  - The live lattice beside it, as a guard on the shared law. Chromium 1440 light, on the cure: the canvas changes by 0.35 over one frame, by 4.74 over 3 s running, and by 0.38 over 3 s parked out of view and resumed. So the park keeps the field's clock: it resumes where it stopped instead of jumping 3 s ahead. The base reads the same (0.35, 4.56, 0.38), as it should, since the law is byte-identical.
- **Not run.** The still field over atlas's real points: the page draws a fixed 60-point grid. A pixel comparison against atlas's line.

## M-9. GlassDock `run="plain"`

- **Cause.** atlas's figure docks change form instead of scrolling (`charts/frame/PlateDock.vue:355`, `PlateReadingDock.vue:70`). 11.1.2's run is always a snap scroller with `overflow-x: auto`, so every expanded dock holds a scroll container. The engine can flash a bar on it and snap it, and a swipe that starts on it is the run's, not the page's.
- **Cure** (`M-9.patch`, src +41 −6, tests +65).
  - The prop `run?: "scroll" | "plain"` (default `"scroll"`, type `DockRun` exported) writes `data-run="plain"` on the root.
  - `run.css` gives the plain run `overflow: clip` on both axes, which makes no scroll box. The clip edge is the padding box, the same edge a scroll port clips at, so the ring reserve still holds.
  - It reuses three existing rules rather than adding new ones: the plain run takes the fitting run's `touch-action: pan-x pan-y`, the cap's off switch, and the reduced-motion corner rules' exclusion. So the plate rests at its corner, and both pans pass to the page.
  - Seats wider than the dock are cut at its edge, as atlas's own commit does.
  - The dock lattice test names the new member.
- **Readings.**
  - Unit: `GlassDock.run-plain.test.ts`, 3 cases. On the base 2 are RED and 1 GREEN; the GREEN one is the default's guard. All 3 are GREEN on the row. The dock suites pass (29 files, 245 tests).
  - Chromium and WebKit, at 1440 and 390, light and dark, reading the computed overflow of every element in each expanded dock:
    - On the cure, the plain dock has no element whose `overflow-x` or `overflow-y` is `auto`, `scroll` or `hidden`, and its run reads `clip/clip`. The default dock beside it keeps its scroller (`auto/hidden`).
    - On the base, the plain dock's run is `auto/hidden` at 342 × 52, which is RED.
    - Each dock carries a 1 × 1 `dock-run-status` live region with `hidden/hidden`, the usual clip pattern for a visually hidden region. It is listed apart and scrolls nothing a reader sees.
- **Not run.** The folded posture in the browser: the page has no way to fold an open dock but its idle window, so it is covered by the unit case, which reads the attribute in both postures. A real flick on the plain dock at 390 (does the page move?).

## M-10. GlassDock `hoverIntent`

- **Cause.** atlas's figure docks want a longer intent than every other dock: `PlateDock.vue:354` passes `HOVER_INTENT_MS` 120 from `:93`, so a pointer sweeping across a page of figures opens none. 11.1.2 has one fixed wait, `HOVER_INTENT_MS` (60 ms), read in `useDockState.ts`.
- **Cure** (`M-10.patch`, src +15 −2, tests +92).
  - The prop `hoverIntent?: number` (in ms) is passed to `useDockState` as a ref and read as each hover starts. With no prop it is `HOVER_INTENT_MS`.
  - Focus and a press stay instant.
  - The prop is declared after `collapsedLabel`, and its default is applied in the call rather than in the defaults block, so its lines are not next to M-9's. Each patch applies alone, and the two apply together in either order.
  - The README states only that a pointer stays for the intent before the hover opens the dock. It does not say whether the wait counts from the enter or from the first move, so it holds with m1-asks' M-13 in the same release (m1-asks' landing asks for this).
- **Readings.**
  - Unit: `GlassDock.hover-intent.test.ts`, 5 cases. On the base 3 are RED and 2 GREEN; the GREEN ones are the default boundary and instant focus. All 5 are GREEN on the row.
  - The cases send a pointer move after the enter, so they read the same over M-13, which counts from the first move. The dock and HandMark suites pass on the row, over M-13, over M-13's newer cut, over dock-frames, and with M-9 over dock-frames (30 to 35 files, all green).
  - Chromium and WebKit at 1440, light and dark: the mouse comes onto a collapsed dock in three moves a frame apart, then stays still.
    - On the cure, `hover-intent="300"` opens 311 ms after the arrival and the default opens after 66 ms.
    - On the base both open after about 70 ms, which is RED.
  - 390 is skipped, because a phone has no hover and a tap opens the dock at once.
- **Not run.** The cut over M-13 in a browser: its unit suites pass, and M-13's own lane reads the move-start in the browser.

## M-11. ExpandableContainer `origin`, `@settle`, `data-phase` and the hold hook

- **Cause.** atlas's figure opens to fill the screen from where it sits on the page and returns there (`charts/frame/ChartFrame.vue:566` to `582`, `:origin="expandEl"`, `@settle="onContainerSettle"`), and its spec reads `data-phase` (`VizPlate.st-p2.browser.spec.ts:177`, `:199`).
  - 11.1.2's panel grows in place, opacity 0 and scale 0.78 to 1. It emits nothing when the motion ends, and its root carries only `data-state`.
  - atlas's line (`bd82a5425`) built this as a second motion engine: a spring travel with its own bloom and close response, and an `inset` prop. The brief asks instead that the container share the Dialog's origin module (GL-10, the atlas minor's M-4), so that a Dialog and an ExpandableContainer open from their opener the same way.
  - The speedtest ask (O-351a ask 10) wants the panel to enter on a drawn frame, after content that redraws at its new size has drawn.
- **Cure** (`M-11.patch`, over atlas-minor's `cure.patch`: src +240 −31, tests +178 −1).
  - **The shared module.** `_shared/overlay/origin.ts` (new) holds the rule and the frame both surfaces read:
    - `OriginSource = Element | DOMRectReadOnly | null`;
    - `readOrigin(source)`: an element while connected, a rect as given, and either under a pixel counts as no origin;
    - `originFrame(from, rest, p)`: `translate((ca − cb)·p) scale(1 − p + (wa/wb)·p, 1 − p + (ha/hb)·p)` about the centre.
    - The Dialog now reads it: `dialog/origin.ts` keeps `DialogOrigin` as the shared type, and `DialogContent.vue`'s local reader and frame arithmetic are replaced by the two calls, with the same values.
  - **The container.** It keeps 11.1.2's CSS clocks and adds:
    - `origin`: read before the render that moves the content, which is where the reader saw it. After the render, the panel's resting box is read from offset geometry, which ignores the panel's transform. The panel is laid over the origin with no transition, the frame is resolved, and the stylesheet's `transform` transition on the dock spring carries it home.
    - The close re-reads the element, and keeps the opening's rect if the element has left the page. It writes the origin frame on the exit clock.
    - The panel travels at full opacity: it is the content the reader saw, moved, where the Dialog's new plate fades in.
    - Under reduced motion the origin is set aside and the panel fades in place, as before.
    - `@settle("open" | "closed")` fires once per transition, when the overlay's transitions have finished. An open turned round by a close emits only `"closed"`.
    - `data-phase` reads `collapsed`, `opening`, `open` or `closing`.
    - `moved` (the ask's hook) is called once the content is in the layer. When it returns a promise, the panel holds where its entrance starts, on its origin or unseen, until the promise settles and one frame has been shown. A hook that throws or rejects still lets the panel in. `data-hold` marks the wait.
    - With no prop and no hook, nothing changes.
  - **Over atlas-minor's test.** `dialog-attrs.test.ts` read the union in `dialog/origin.ts`. It now reads `DialogOrigin = OriginSource` there and the union in the shared module.
- **Ported smaller.** atlas's spring travel, its bloom and close response and its `inset` prop are not taken. 11.1.2's exit clock (`data-leaving`) already closes by the same path (CLASSIFY row 74, G-04).
- **Readings.**
  - Unit: `tests/components/expandable-container/origin.test.ts`, 11 cases.
    - On atlas-minor's source, 7 of the first 10 are RED. The 3 GREEN are the in-place, reduced-motion and no-hook guards. The 11th (the throwing hook) was added after that reading.
    - All 11 are GREEN on the row.
    - The container contract and the dialog suites pass (11 files, 77 tests).
  - **Chromium**, per frame, at 1440 and 390, light and dark, with and without Reduce Motion:
    - At 1440 light on the cure, the panel's transition starts at `translate(-504px, -176px) scale(0.222222, 0.2)`, which is the origin's 320 × 180 at (56, 184) laid over the 1440 × 900 layer. Its first frame (t = 2 ms) is at (53, 175) 375 × 215.
    - The close's last frame in the layer (t = 121 ms) is at (56, 183) 326 × 184, on the origin. Opacity is 1.00 throughout.
    - The phases are `opening, open, closing, collapsed`, and the settles are `["open"]` after the open and `["open", "closed"]` after the close.
    - Under Reduce Motion the panel stays at its full box and fades, with the same phases and settles.
    - On atlas-minor's source and on the base, the first frame is (155, 97) 1129 × 706 at scale 0.78 with opacity 0.17. There is no phase and no settle, which is RED.
    - The Dialog from its opener, on any tree with atlas-minor: the plate's first painted frame is (62, 388) 124 × 45 over the 119 × 44 opener at (56, 388), as the container's is over its frame. On the base it opens centred, and under Reduce Motion in place on every tree.
  - **WebKit** reads the same: at 1440 light on the cure the transition starts at the same `translate(-504px, -176px) scale(0.222222, 0.2)`, the first frame (t = 1 ms) is at (56, 184) 323 × 182 and the close's last frame in the layer (t = 124 ms) at (53, 173) 387 × 223, at opacity 1.00, with the same phases and settles; the base's first frame is (158, 99) 1123 × 702 at scale 0.78 and opacity 0.02, with no phase and no settle. The Dialog's first painted frame (t = 19 ms) is (78, 388) 141 × 48 over the opener.
- **Not run.**
  - The `moved` hook in a browser: the page passes none. It is covered in the unit cases, including a hook that never settles and one that throws.
  - atlas's figure with its hold, and its spec at `VizPlate.st-p2.browser.spec.ts`.
  - The open from an element that moves between the open and the close.

## M-12. The Command field, the palette at 18dvh, the empty row, the held height

- **Cause.** atlas's inline finders and its palette (`DockSearchPalette.vue:46`), and sci's filter finders (`SciFilter.vue:149`, `EcfSearchSelect.vue:42`), set a Command beside Selects.
  - In 11.1.2 the inline search row is borderless, with a seam, while the Select trigger beside it is a field. The dialog centres on its own height, so the search field moves as the results shrink under the reader's typing. The empty row is a centred 20 px block, so one wrong letter pushes a drawer down.
  - atlas's commits `64f5f2483`, `2c2a942b0`, `6b65b361b` and `4fbb690c8` changed all four.
- **Cure** (`M-12.patch`, src +91 −11, tests +61).
  - `command/register.ts` (new) is a `"field" | "palette"` injection. `CommandDialog` provides `"palette"`; everywhere else the row is a field.
  - The field composes `control-surface glass-control-edge` (the Select trigger's paper and rim) and takes its `--control-h-md` height, its stadium corner and `flex: none`. The input fills it.
  - A palette that composes a rung (`<Command class="glass-floating">`) holds its field off the plate's edge by the plate's pad.
  - In the dialog, the row is the plate's header, inset by `--overlay-pad`, with the seam.
  - The dialog's centring point moves from the `left-1/2 top-1/2` utilities into `dialog/styles.css`, beside its `translate`, so the palette can seat itself: `.command-dialog__content { top: 18dvh; translate: calc(-50% + var(--rebuff-x, 0px)) 0 }`, which keeps the rebuff shake. The dialog input takes `--control-h-lg`.
  - Inline, the empty row is a muted caption at the field's text inset. The dialog keeps its centred row.
- **The held height.** 11.1.2 already holds the plate's height through the exit, because CommandInput holds reka's writes once the dialog has closed. The witness reads the plate's layout height through 500 ms of the exit: 451 px on every frame on the cure, and 435 px on the base. It is GREEN on both.
  - The rest of atlas's held height (G8, the plate easing its height as the rows change while open) is not built. It rests on a height follower that 11.1.2 does not have and that is held behind a layout-cost reading, so it is routed (LANDING.md).
- **Stacks.** It conflicts with ports' 45 only in `CommandInput.vue`'s template: 45 puts `data-control-target` on the input and a comment above the wrapper. `M-12.over-ports-45.patch` is the same row cut over 45, and the input keeps 45's coarse floor inside the field.
- **Readings.**
  - Unit: `tests/components/command/field-register.test.ts`, 2 cases. Both are RED on the base and GREEN on the row. The command, select and dialog suites pass.
  - Chromium, at 1440 and 390, light and dark, with and without Reduce Motion. On the cure:
    - The plate's top is 162.0 at 1440 (0.18 × 900) and 151.9 at 390 (0.18 × 844), at the open, with no match and while typing.
    - The inline field and the Select trigger beside it are 40 × 360 and 40 × 360 at 1440 (60 and 60 at 390), with the same 16 px corner and the same paper and rim.
    - The inline empty row's text starts at x = 52, beside the input's text at 53, at the caption size (14.4 px at 1440, 12.2 px at 390) in the muted ink.
  - On the base:
    - The plate's top moves 232.5, then 380.2 with no match, then 371.7 while typing.
    - The field is 41 px with no corner against the trigger's 40 px and 16 px.
    - The empty row is centred at x = 118, 16 px and 65 px tall. That is RED.
  - WebKit reads the same numbers: the plate's top 162 and 151.9 at every step on the cure (232.5, 380, 371.5 on the base), the layout height 451 and 473 through the exit on the cure (435 on the base), the field 40 and 60 beside the trigger's 40 and 60, and the empty row's text at x = 52 beside the input's 53.
- **Not run.** atlas's palette and sci's finders on their own pages. The over-45 cut in a browser (its unit suites pass on the ports stack). The field at a dense `--dropdown-input-height`.

## M-25. PagerDots names each dot

- **Cause.** sci's hero rail passes `slideLabel` (`home/hero/HeroStage.vue:115`), but 11.1.2 uses it only for the live announcement: every dot reads "Go to slide n" and shows nothing. atlas's `a44ef3598` names the dots in a Tooltip, but on a phone a tap's hover would leave a name standing, and a name over the end dot ran off the screen (MB-18).
- **Cure** (`M-25.patch`, src +134 −35, tests +133; the template block is re-indented under its wrappers).
  - With `slideLabel`, each dot is a Tooltip trigger, its accessible name is "<name>, n of N", and its tooltip shows the name.
  - It uses reka's own TooltipProvider with `ignoreNonKeyboardFocus`, because glass's provider does not forward it. So a name opens on hover and on a focus the keyboard gave, never from the focus a tap leaves. reka already ignores touch hover.
  - A touch or pen press held 500 ms, within 10 px, opens the name while the finger stays down. The lift that follows selects nothing, and the context menu that press would raise is held off.
  - The glass Tooltip now carries the family's `collisionPadding: 16`, as the menu, the select and the popover do, so a name over an end dot stays 16 px inside the screen.
  - Without `slideLabel` the wrappers render nothing of their own and the rail is as it was.
- **Readings.**
  - Unit: `tests/components/pager-dots/named.test.ts`, 8 cases. On the base 2 are RED and 6 GREEN; the GREEN ones are the unnamed rail's guards and the cases a nameless rail passes trivially. All 8 are GREEN on the row. The PagerDots and tooltip suites pass (5 files, 27 tests).
  - Chromium, at 1440 and 390, light and dark, with and without Reduce Motion. On the cure:
    - A Tab onto the rail shows "Materials".
    - A tap on the second dot selects it and shows no name 900 ms later.
    - At 390, a real CDP touch held 800 ms on the end dot shows "Appendix" at x 301 to 374 of 390, and the lift leaves the second dot selected. At 1440 the hover shows it at x 1340 to 1424 of 1440.
    - On the base no name shows, and the long press selects the end dot, which is RED.
  - WebKit has no touch-down input. Its 390 press is pointer events dispatched on the dot (`pointerType: "touch"`), and its record says so. With that, WebKit reads the same: "Materials" on the Tab, no name after the tap with the second dot selected, "Appendix" at x 301 to 374 of 390 while held and the second dot still selected after the lift (on the base the press selects the end dot), and the hover at 1440 at x 1340 to 1424.
- **Not run.** VoiceOver and TalkBack. A pen. A rail inside a GlassDock (sci's hero) in the browser.

## Witnesses on the base and the cure

The probe is `harness/probe.mjs`, on the page `harness/app/Page.vue`, built from each tree into its own dist by `harness/build.sh` and served by `harness/run.sh`. It runs headless, one browser per run, a new context per variant, each closed in a `finally`, and the server is stopped after each tree.

The trees are:
- `base` (`980ecba68`);
- `am` (the base with atlas-minor's `cure.patch`);
- `all` (atlas-minor and the six rows as first cut, tree commit `8d14bb2`);
- `final` (the six rows as published here, tree commit `95dee50`).

`final` differs from `all` only by M-11's throwing-hook guard and M-25's tooltip padding moving from the dot into TooltipContent.

**Chromium** (`readings/chromium-table.txt`, base | am | all | final):

| Cell | Variants | base | am | all | final |
| --- | --- | --- | --- | --- | --- |
| still | 1440 and 390, light and dark | RED | RED | GREEN | GREEN |
| run | 1440 and 390, light and dark | RED | RED | GREEN | GREEN |
| intent | 1440 light and dark (390 has no hover) | RED | RED | GREEN | GREEN |
| expand | 1440 and 390, light and dark, each with Reduce Motion | RED | RED | GREEN | GREEN |
| palette | 1440 and 390, light and dark, each with Reduce Motion | RED | RED | GREEN | GREEN |
| pager | 1440 and 390, light and dark, each with Reduce Motion | RED | RED | GREEN | GREEN |

All 34 variants in each tree read as the table says.

**WebKit** (Playwright WebKit through `guarded --exclusive webkit`, `readings/webkit-table.txt`, base | am | final): every cell and variant reads as in Chromium, RED on base and am and GREEN on final, the 390 intent cells skipped. The live lattice reads 0.54 over one frame, 6.06 over 3 s running and 0.60 over 3 s parked on the cure (0.59, 6.08, 0.52 on the base). `hover-intent="300"` opens after 314 ms and the default after 80 ms (the base: 69 and 79).

`final` was built at tree commit `95dee50`. The commits after it change only three test comments, so the published patches build the same source: applied in order on the atlas minor they reproduce the tree's `all` branch with an empty diff, and the row suites pass on it (56 files, 403 tests).

## Whole-suite and type readings

- **Full unit suite**, on `all` (`readings/unit-full-all.txt`): 2550 tests pass, 39 fail, 5 are expected fails and 14 are skipped.
  - The 39 failures are in 12 files. All 39 fail the same way on the base (`readings/unit-failing-files-on-base.txt`), and the lists are identical.
  - Each needs something the tree does not have: `dist/`, `dist-demo/`, `docs/`, or a built subpath.
- **Typecheck** on `final`:
  - `vue-tsc -p tsconfig.src.json` passes.
  - `-p tsconfig.test.json` reports 2 errors, both in the fourier-field smoke test's built-subpath import, which the base has too.
  - An earlier `final` typecheck caught M-25 passing `collision-padding` to TooltipContent, whose props don't declare it. It is now TooltipContent's own default.

## Not run (whole round)

- Firefox. The probe drives Chromium and Playwright WebKit only.
- Safari itself (safaridriver is not used).
- atlas's and sci's own pages and specs against these patches.
- The rows on release/11.2.0, which does not exist yet. Round 2 rebases on it.
- The dock lane's GlassDock rows, which have no patch yet: round 3 takes them.
- A dense or `ui-scale` variant of the field.
- `hoverIntent` with a finger, since there is no hover on a phone.

## Trees deleted

Both trees were deleted once their readings were taken. They are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` at 2026-11-29 22:28:

- `trees/full`, 17068K: the full unit run and the typecheck;
- `trees/base`, 44204K: the base, the six rows, their stacks and the four harness dists.

Round 2 rebuilds its tree from release/11.2.0. It can reproduce this round's stacks from the patches here and the other lanes' patches at the hashes named above. The harness (`harness/`) and the readings (`readings/`) stay.
