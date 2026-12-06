# The 11.2.1 controls lane, round 3: causes, cures, readings

Build seat, round 3, `claude-opus-5-5`. Written from 08:30 EST on 2026-12-06 by this Mac's clock. Round 2's critique is the second half of `critique.md`; each of its four blocking items, and how it was cured, is the first section below. Round 2's own causes and cures stand where this file does not change them.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 08:05 and again at 08:27, after a `git fetch` of origin in the release checkout that moved no branch; v11.2.0 is not tagged. The cure is `trees/cure`, branch `r3`: round 2's branch with three rows amended and two rows added, one commit per row over the base commit `7c73b78` (an archive of 24cb192d1 without `docs/`). `rows/` is `git format-patch` of each commit, and `cure.patch` is `git diff 7c73b78 r3`. `trees/base` is the base alone. `trees/stack` is the base with the dwell fold (`dock-linger` `126421447c89`), the 11.2.1 dock lane (`dock-1112` `03246fb4dfdb`) and this cure, in that order. Each tree is its own git root with `node_modules` a link to the main checkout's.

## Round 2's blocking items, and how each was cured

**1. Row 156: a press cut a site's own `scale` on a Button in one frame.**
- Cause, as the critic found: `useLiquidPress` writes its inline `scale` from 1 down, so at the first frame past `engageThreshold` it replaced the 1.05 a site's `:hover` drew, and `[data-pressing]` had already taken the `scale` leg out of the list.
- Cure, at that writer: a press that begins at rest reads the scale its element is drawn at (`getComputedStyle(el).scale`, both axes) and shrinks from it. The Button passes its host as `el` again, as it did before round 2. `data-pressing` is now set while the inline `scale` is written (`hostStyle.scale`), not while the press value is above 0, so the leg returns in the same frame the inline value goes, and a site's `scale` that changed during the press eases back.
- Why not `transform: scale()`: it would compose with `scale`, but the library writes the longhands so a site's own `transform` (a centring `translate(-50%, -50%)`) is never replaced; a press riding `transform` would move such a Button.
- Menus' row 114 rewrites the lines of `activate()` that hold the weight read, so the rest read goes in above them and leaves them as they were. The two patches apply in either order (below).
- Reading `sitepress` (`.site-scale:hover { scale: 1.05 }`, hovered, pressed 400 ms, let go), steps of the computed scale per frame rounded to 0.01:
  - base: eases down from 1.05 to 1.0233 (Chromium) and 1.0174 (WebKit), with no step over 0.01;
  - round 2's cure: 1.05 to 1.00 in one frame at the press (the critic's reading);
  - this cure: eases down from 1.05 to 1.018 (1.05 × 0.97) and back to 1.05, with no step over 0.01, in Chromium light and dark and WebKit light. Under Reduce Motion neither tree moves (Chromium).
- `button` holds: frames painted off the script's scale 63 (Chromium) and 32 (WebKit) on the base, 0 on the cure; deepest press 0.9695 on both axes. `sitescale` holds (66 or 67 steps, peak 1.0508, both trees).
- Unit witness (`press.test.ts`): a press on an element drawn at `scale: 1.05` starts above 1.04 and settles at 1.0185; red on the base (0.9973 in the first frame). The case that counts style reads now expects two reads as the press begins (its weight and its scale) and still none at rest or per frame.

**2. The dock tap (0008).**
- (a) A release far from its press counted as a tap. Cure: the travel is measured at the release too (`travelled(event)` on the `pointerup`), as well as on each window `pointermove`.
- (b) A swallowed click left the redirect armed. Cure: no listener is added per tap. One capture `click` listener on the handle, attached with the `pointerdown` one, reads the control the last tap left (`tapped`) and clears it; every press clears it first. A tap whose click an ancestor stopped therefore sends nothing on at the next tap.
- Unit witness (`useDragMorph.tap.test.ts`): the critic's two cases are now in the row's own file. Both are red on round 2's cure (`readings/critic-r2/unit-tap-edges-cure.log`) and green here; the redirect case is also red on the base, and the 60 px case passes on the base, which sends nothing on at all.
- (c) One mechanism. dock-1112's critic ruled the same way (dock-1112 `critique.md`, B1): this lane's `useDragMorph` cure is at the root, and that lane's row 11 comes out with its CHANGELOG and SITES lines. With (a) cured, dock-1112's own case "leaves a press that travelled past the slop to the drag" passes on the stack (fold, dock-1112, this cure; `readings/r3/unit-stack.log`, 10 of 10 with this lane's tap and seat tests), where on round 2's stack it failed. On the stack a mouse click on the third tab commits `three` once, in Chromium and WebKit (`chromium-stack.json`, `webkit-stack.json`). 0008 keeps its 8 px slop, so the two slops can no longer disagree once row 11 is out.
- (d) The words. The click line now says a mouse click, and that a finger's tap already selected the tab: `docktouch` (CDP touch, Chromium) reads `three` on both trees for a finger, and for the mouse `one` with opacity 0 on the base, `three` with opacity 1 on the cure. The indicator's vanishing moves to that line too: on the base it drops to 0 after a mouse click or a nudge, not after a drag (`dockswitch`, base minimum opacity: drag 1, tap 0, nudge 0 in Chromium). 153's line no longer names it.

**3. The right press: a Mac's Control-click.**
- Cause: a Control-click is button 0 with `ctrlKey`, so the row's `button > 0` gate let it through. In WebKit the context menu then takes the release, and the slide never ends.
- Cure: the same gate stops a press with `ctrlKey` held on a Mac or an iOS device (`/Mac|iPhone|iPad|iPod/` on `navigator.platform`, read only when Control is down). The check is written in the Slider: the library's `isMac` lives in the keyboard module, which imports `@vueuse/core`, and none of the Slider's own imports does.
- Why not release the grab at `contextmenu`: that ends the slide, but the value has already moved to the pointer by then and would be committed, while a Control-click on a Mac is the secondary click and opens the context menu in both engines (`slctrl`). The dock's hold already ends at `contextmenu` (`useDockHold.ts`). With the gate, no press read here leaves a grab for the menu to strand: a right or middle press and a Control-click never start one.
- Reading `slctrl` (Control held, a press at 85 %, held 300 ms with a move, let go):
  - WebKit: base `grab` with no release and the value at 87; cure held at 40, no grab, nothing logged;
  - Chromium: base 40 to 87, committed; cure held at 40. A context menu opens on both trees in both engines.
  - `slright`, `slroot` and `slmain` read as in round 2 in both engines. Chromium under Reduce Motion reads the same.
- Unit witness (`secondary-press.test.ts`): a Control-click with the platform read as `MacIntel` emits no value and no grab; red on the base (`[85]`).
- Not read: Safari itself; a Control-click on Windows or Linux, where the gate does not apply and the press slides as a main press with a modifier; a touch long-press menu on a slider.

**4. The fling interrupt (O-116), built in 11.2.1.**
- The critic was right that the reason no longer held: round 2's seat already re-measures the base while the fling flies. The cure is the critic's five lines, in `rebase()`: a base that moves after the release and before the commit is the owner's newer choice, so the gesture is marked committed (the fling chooses nothing) and the spring is aimed at the new base. No name is added to `useDragMorph`'s return.
- It is its own row (0010, "238 (interrupt)"), stacked on 0007, whose `rebase()` it changes.
- Reading `tabinterrupt` (a write of `two`, or a click on the second tab, 40 ms into a fling toward the fourth):
  - base, both engines: the fling wins (`four`; after a click the model reads `two`, then `four`), with a 277 to 285 px jump at its commit;
  - cure: model `two`, the pill on the second tab, nothing committed by the fling, in Chromium light and dark (largest step 31.5 to 32.3) and WebKit light (45.1 to 46.6), and on the stack (Chromium 31.3 and 31.7; WebKit 45.1 to 48.1).
  - The largest step is the release frame. `webkit-interrupt.json` keeps every step from the release: +46.6, +30, +17.8, +0.4, then −15.9, −28.3 and smaller, so the pill carries on, slows, turns and returns on the spring.
  - Under Reduce Motion (Chromium) the drag moves nothing on either tree, and the write or the click puts the pill on the second tab, the same on both.
- `tabdrag`, `tabsedge`, `tabslate`, `tabreseat`, `tabcancel`, `taboob`, `tabpress` and `dockswitch` read as in round 2 in both engines, and `tabtouch` in Chromium (`chromium-light-a.json`, `webkit-light-a.json`).
- Unit witness (`useDragMorph.seat.test.ts`): a base moved 40 ms after the release gets no `onSnap` and the surface is seated on it; red without the row (`unit-interrupt-without-row.log`) and on the base.
- Not read: a scroll of the strip along its own axis during a fling also moves the base in client space, and would read as a choice. No consumer's strip scrolls along its axis under a fling in any reading here.
- The scaena letter is corrected (SITES): its last fix lands in 11.2.1, so the vendored build can go once scaena is on 11.2.1.

## How the readings were taken

- `tools/build.sh <tree>` builds the witness page (`tools/w/`) into the tree's `w-dist` with a guarded light vite build.
- `tools/probe.mjs <engine> <out> <trees> <cells> [scheme] [motion]`: one browser per run and a context per cell, closed in `finally`. Round 3 takes in the round-2 critic's cells (`tools/cells-r2.mjs`: `sitepress`, `tabslate`, `tabreseat`, `tabtouch`, `docktouch`, `slctrl`, `tabquick`) and its `tabslate` mount, adds `loadrow` and its mount (row 173), and keeps each frame's step in `tabinterrupt`.
- `tools/unit.sh <tree> <log> <tests>`: guarded light vitest, `--maxWorkers=2`; `OVER=cure` lays the cure's test files over the named tree for the red read.
- `tools/r3/seq.py` ordered the round's rebase; `tools/r3/stackcheck.sh <patch>` applies a patch with each sibling `cure.patch` in both orders into a scratch index.
- Engines: Chromium 149.0.7827.55 (headless shell) and Playwright WebKit 26.5, each under `guarded`, WebKit under `--exclusive webkit`. No run was refused or stopped; the zone warning showed, and it is a warning only.
- Round 3's readings are in `readings/r3/`: `chromium-light-a.json`, `chromium-dark.json`, `chromium-reduce.json`, `webkit-light-a.json` (the four items and the drag cells), `chromium-stack.json`, `webkit-stack.json`, `webkit-interrupt.json`, `chromium-loadrow.json`, `webkit-loadrow.json`, and the unit logs.
- Typecheck (`readings/r3/typecheck-cure.log`): `vue-tsc --noEmit` reads clean on the root config; the tests config reports only FourierField's two `dist/` imports, as on the base.
- Full unit suite on the cure (`readings/r3/unit-full-cure.log`): 2934 passed and the same 39 tests in 12 files fail as on the base and on round 2's cure, each reading `dist/`, `dist-demo/`, `docs/` or a sibling repo that the archives leave out. The cure adds 15 tests over the base (2977 to 2992), all green. The four witness files laid over the base (`unit-witness-over-base.log`): 11 of their 20 cases fail. The 9 that pass are the press file's seven cases that this round does not touch and the tap file's two negative cases (a drag, and a release 60 px away, send no click on), which the base meets by sending nothing on at all.

## Rows built

Figures are base → cure, Chromium / WebKit, unless named. Rows not named here stand as round 2 built them; their readings hold in round 3's runs where they were read again.

**studentsafety 5, DarkModeToggle's handlers.** As round 2: `mergeProps(forwardedAttrs, press.handlers)`, the wrapper's first. The toggle already passes its button to `useLiquidPress` as `el` on the base, so under 156 a press on it starts from the scale it is drawn at, as the Button's does. The library gives it no `scale` of its own, so nothing it draws changes unless a site sets one.

**The Slider's right press.** Under item 3. The gate stops `button > 0`, and a Control-click on a Mac or an iOS device, at the root's capture `pointerdown`.

**156, the Button's press.** Under item 1.

**153, the drag-morph release; 153 (dock tap); 174.** As round 2, with the tap's two edges under item 2.

**238 (interrupt).** Under item 4.

**173, InfiniteScroll's loading row (glass's half).** New in round 3.
- Cause: the loading row was `flex justify-center py-4`, so a block slotted into `#loading` (a site's skeleton rows) was a flex item at its narrowest width, centred, and 16 px down from the list. fourier met this (its LAST-TEN F-02: "in the loader's centring row it shrank to one column") and gave its next-page row `w-full`.
- Cure: the row has no layout of its own. The default ring carries the centring and the spacing (`mx-auto my-4 block`), and a slotted block takes the list's width and the place its page lands.
- Reading `loadrow` (a three-column skeleton grid slotted with no width of its own, in a 416 px list, then the first page landing in the same columns): skeleton width 216 → 416 px; the first card against the first tile (x, y, width) −100 / −17 / +66.7 px → 0 / −1 / 0 (the 1 px is the sentinel), the same in Chromium and WebKit. The default ring sits on the list's centre on both trees. 158 (d)'s end line fades in as before.
- Not claimed: a layout shift of 0 for a first load. A skeleton in the loading slot stays below the rows that land, in the leaving row, and moves down with them while it fades. A first page with no layout shift reserves its rows in the site's own list, as fourier's gallery does. fourier is told what changes for its row (SITES).
- Units: InfiniteScroll's contract, announce and feedback-motion tests pass (27).

## Met on the base, closed with a reading

As round 2: 155 (the toggle item's selection tweens from transparent, 23 frames Chromium, 12 WebKit); the liquid-fill comment (a host's colour tweens the fill over 200 ms Chromium and 216 ms WebKit); 238's press legs (`tabpress`: no move and no commit, and a drag after it commits, on both trees).

## Not built, open

- **196.** `useAnimatedNumber` returns a number and owns no element, and no glass component renders one. Holding the number's width (tabular figures and a box reserved for the final value) needs an element glass ships, a component or a class, which is a new public name. That half is routed (below). The other half, the first frame at the start value (O-334 (e): 11 % in the first frame, then a 540 ms creep), is not read yet; the read decides whether it sits in `useAnimatedNumber` or in keyframes' smoother.
- **157's other legs**: (b) Progress's marks and band; (c) StatusDot; (d) Surface's rungs; (e) DataTable's first frame; (f) InfiniteScroll's appended rows; (g) MusicStaff; (h) EasingPicker's first nudge (`usePicker.ts` is the menus lane's file); (j) the checkbox tick's ink (`control-bit.css`; reduced's row 06 owns the same rule's reduced arm); (k) ExpandableContainer's scrim; (l) the four small ones.
- **158 (e) Metric at xl and (f) PagerDots at a coarse pointer.** Not read.
- **237.** The Slider's `aria-label` on the thumb alone. Not built.
- **G-HF-CAR-1.** WebKit's travel-scale reversals with atlas's wheel need atlas's wheel harness. Not read.
- **The reduced lane's hand-off** (reduced-1121/LANDING.md:32: a `<Transition name="fade">` around an `.interactive-item` or a menu row cuts with motion on, because the element's own `transition` shorthand replaces the fade's list). Round 2 routed it on its reach, which the round-2 critic noted is neither of the brief's two reasons to route, so it stays here for round 4. The cure changes the cascade between the shared Transition classes (`fade`, `tab-fade`, `pane-swap`) and every element that names its own transition, and needs its own reading.

## Routed

- **196's width half** to 11.3.0: glass owns no element for an animated number, so holding its width needs a new component or class, a public name.
- **239's library-wide half** to 11.3.0: a page-level attribute is a public name (round 2's rule: an attribute a component sets on its own root and reads only from its own stylesheet ships in a patch; one on the page that every hover rule and a site's own CSS would key on is a public name).
- **O-121** to Z-20: keyframes 6.0.0 (the peer floor and the installed build) still drops an unchanged target, so the line that settles it stays.
- **O-334 (a)**, the floating frost through a fade: a look in Safari comes before a design. The owner's.
- **R-384** to atlas: no record this seat can read holds its words. The reading and a question are in SITES.
- **The other legs of the taken audit items**, for the next controls round: O-315's ghost cross-fade, double label, hover fill, the keyboard lift's corners and Escape during a pointer carry (which O-315 leaves to a ruling); O-323's `::before` opacity leg under `:active`; and 161's vizzes (O-339).
- **The device reads** to the owner: a Control-click and a right press in Safari; the 239 hybrid read on a touch laptop or an iPad with a trackpad.

## Landing chores

- The bundle ratchet stands at 3233902 (rc.5's rebind, 24cb192d1). The lane adds bytes; the rebind is measured by `npm pack` after the landed tree builds.
- 0008 (the dock tap) stacks on 0007; 0009 (174) on 0007 and 0008; 0010 (the interrupt) on 0007 alone. 0014 (239) stacks on 0002 (the right press). Every other row applies alone.
- dock-1112's row 11 comes out of that lane's `cure.patch`, as its critic ruled; its CHANGELOG line goes with it.

## Trees

Every tree's readings are taken. At 08:33 the removal of `trees/stack` was refused by this session's permission check (a scripted removal, then the same removal by its literal path), so no tree was deleted and DELETED.tsv has no line from this round. On disk: `trees/base` (30M), `trees/cure` (34M, branch `r3`), `trees/stack` (30M), and the round-2 critic's `trees/cr2base` (31M), `trees/cr2cure` (30M) and `trees/cr2stack` (30M), whose readings are in `readings/critic-r2/`. The owner or the next seat can remove all six: the base archive, `rows/` and the sibling lanes' `cure.patch` rebuild them.
