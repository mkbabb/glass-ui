# Verification of ROOT.md and cure.patch (the page scrolling under phone surfaces)

Verifier: claude-opus-5-5, 2026-11-23. I read `ROOT.md`, `cure.patch`, the harness
(`probe.mjs`, `cuts.mjs`, `Page.vue`, `summarize.py`) and every data file under
`harness/data/`, and I read the source on `108fd6051` with `git show`. I re-ran two
things myself, both under the guard (see "What I ran"). I changed no source and staged
nothing.

## Verdict: holds after fixes

The cause is right. The surfaces that leak are the non-modal ones. Nothing holds the page
under them, and WebKit's fitting-box rule (b/243452) makes `contain` useless on a list
that fits. The mechanism of the cure is also right: glass's existing counted root lock,
taken by one predicate in one module. For the surfaces that cover the page (the Select's
sheet, a dock's menu, the filter drawer) it is the smallest cure there is.

Four things have to change before the record or the patch is accepted:

1. The rule as written in the patch is wider than the rule the record argues for.
2. The patch makes the open WebKit dismissal fault into a trap, so it cannot ship ahead of
   that fault.
3. The record's cut list is not empty: its own frames show a scrim cut.
4. Several engine claims go past what was measured.

## Blocking items, each judged twice

### B1. The patch holds the page under surfaces that do not cover it, and the public docs still say they do not

**First judgement.** The record's principle is "a surface that covers the page holds the
page" (ROOT.md:24-28, and the new comment in `sheet-width.ts`). The predicate that ships
is different: `open() && sheet.value && !modal()`, which holds the page for every open
overlay that calls `useSheetWidth` below 30rem, whatever its size.

The record's own boxes at 390 (`plain-chromium.json`, `afterOpen.plate`) show two such
surfaces:

- The DropdownMenu with 4 rows is 128x176 px at x 28 to 156, 7% of the screen.
- The Popover with 2 lines is 7% of the screen.

Glass's own comment says such a menu does not cover the page. The D-6 note
(`DropdownMenuContent.vue:81-85`, unchanged by the patch) reads: "Below 30rem a menu a dock
opened covers the page ... An anchored menu outside a dock ... keeps the floating plate."

Two surfaces the record never names are swept in as well:

- **ContextMenu.** It renders through the same `DropdownMenuContent`
  (`family-context.ts:26`), so it holds the page on a long press.
- **The HoverCard arm of `PopoverContent`.** `panelOpen` reads `hoverRoot` when
  `usesHoverRoot`, and `isModal` is false on that arm by construction
  (`PopoverContent.vue:144`).

Three public docs that consumers read now state the opposite of the new behaviour, and the
patch edits none of them:

- `DropdownMenu.vue:7` and `ContextMenu.vue:7`: `modal` is "Whether opening the menu makes
  outside content inert (and locks page scroll). Default false."
- `Popover.vue:30-31`: "false (default): non-modal. ... the page behind stays operable."

**Second judgement.** Is the wider rule simply the intent, with the docs as the only fault?
Holding the page under an anchored menu on a phone matches what iOS does with its own menus,
and the WebKit wheel lane does show the anchored Popover and DropdownMenu moving the page by
the whole swipe when they fit. So holding them is defensible.

But the record justifies it by coverage, which is false for these surfaces. It does not
name ContextMenu or the hover arm, and it leaves three public prop docs false. Real sites
are reached:

- atlas's chart options Popover (`atlas/src/charts/legend/VizOptions.vue:136-139`): "the
  page stays live behind (a non-modal lens)".
- atlas's pinnable hover-arm `EasterEgg` (`atlas/src/editorial/EasterEgg.vue`).
- atlas's dock settings menu.

Under the clean-break rule the behaviour may change, but the docs and the stated rule must
change in the same commit.

The fix is one of two. Either narrow the predicate to the surfaces that take a sheet form,
or keep it and restate the rule as "below 30rem every open non-modal overlay holds the
page". In the second case, name ContextMenu and the hover arm, and rewrite the three prop
docs. Confirmed.

### B2. The cure turns the open WebKit dismissal fault into a trap; it cannot ship ahead of it

**First judgement.** The record found that in Playwright WebKit 26.5, by tap, a tap outside
a Select, a dock Select, a DropdownMenu or a Popover closes nothing (`cuts-webkit.json`:
`closed=false` on every tap-outside route). So do a tap on any scrim and a second tap on an
open Select's trigger.

The cause checks out in reka 2.10.1 (`DismissableLayer/utils.js:51-54`): for a touch
pointer the outside press waits for a document `click`, and a tap on a target that is not
clickable sends none.

Before the patch, a reader who could not tap a surface away could at least scroll the page.
With the patch, the page is held for as long as the surface is open. On the routes that do
close in WebKit:

- **Popover:** only its trigger or Escape. A phone has no Escape.
- **Select sheet:** only a row or Escape; neither the outside tap nor the trigger tap
  closes it.

So a reader who opens a Select only to look, or opens a Popover, is left with a held page
and one way out. The record states this itself (ROOT.md:370-373) and files it under For
INBOUND, "outside this record's question".

**Second judgement.** Is this only Playwright WebKit? The record cites b/267688 for the same
behaviour on iOS, and the iPhone has not been read. Whatever the iPhone shows, the hazard is
created by this patch: the hold is new and the dismissal fault is old. So it is inside this
record's question, not outside it.

The patch must not ship before one of two things happens:

- The iPhone reading shows that the outside tap closes these surfaces.
- The dismissal cure ships in the same change.

The record's "the 11.1.2 build reads it on the iPhone first ... and cures it in the same
release" should be written as a hard condition on `cure.patch`, not as an INBOUND note.
Confirmed.

### B3. The cut list is not empty: the detented Sheet's scrim cuts in and out

**First judgement.** "So the list of cuts for 11.1.1 is empty" (ROOT.md:356-357). The
record's own frames say otherwise.

At the open of the detented Sheet, the scrim goes from absent to 0.28 effective opacity in
one frame, then tweens up. This happens in both engines:

- Chromium 149 `tap-close` open frames: `(8, none) → (16, 0.28) → (24, 0.288)`.
- WebKit 26.5: first frame at 0.28.

At the close, the plate reaches the foot (top 844, 0% on screen) by about 360 ms. The scrim
then holds at exactly 0.28 for every recorded frame to 696 ms in Chromium and 686 ms in
WebKit, so it can only go from 0.28 to nothing in one frame. The scrim is
`hsl(24 10% 10%)` at 50% (`glass-fx.css:213-214`), so 0.28 is about a 14% dark wash
appearing and leaving at once.

The cause is in code. `scrimDetentOpacity(t) = 0.28 + 0.44 t` (`sheet/motion.ts:54, 68`)
has a floor of 0.28 at t = 0. `SheetContent.vue:228-231` applies it through the open and the
dismissal, where t passes through 0. The cut rule in `cuts.mjs` (`analyse`) never looks at
`f.scrim`, though the sampler records it.

**Second judgement.** Could 0.28 be a reading artefact? `eff()` returns 0 for
`display: none` or `visibility: hidden`, so 0.28 means a painted scrim. The other scrims
show the sampler reads them correctly:

- Plain Sheet, Dialog and Command: they start at 0 and end at 0.02 to 0.05 before going.
- The detented one alone starts and rests at its floor.

Confirmed. This is a real "nothing changes instantly" fault in 11.1.1, missed because the
rule watches the plate only. The cut section must list it, and the cut rule should judge the
scrim as it judges the plate.

**How the close ends, from the code.** Under normal motion `sheetDetents.opacity` is
null: it is set only for the reduced-motion fade (`sheet/detents/use.ts:66-67, 136-165`).
So the scrim is exactly `0.28 + 0.44 t`. It stays mounted while `present` holds, and
`present` turns false once the dismissing spring has settled at 0 (`use.ts:190`).

That is why the recorded close frames sit at 0.28 well after the plate has gone, and it
means the scrim leaves from 0.28 in one frame when the spring settles. Under reduced motion
the fade multiplies the scrim down to 0 with the sheet, so that path does not cut.

The cure is at the root of the law: the scrim should read 0 when dismissed. The floor
belongs to a resting peek rung, not to the travel from and to dismissal.

### B4. Engine claims stated past their evidence

**First judgement.** ROOT.md:19-21: "So on an iPhone a swipe on a short Select sheet, a
short menu or popover, or any part of a filter drawer goes straight to the page." The
readings show these by touch:

- **Filter drawer:** RED by touch only in Chromium (CDP touch, a real gesture scroll).
- **Select, dock Select, Popover, DropdownMenu:** no touch reading shows any of them RED
  in any engine. Chromium 149 holds all four. Their RED comes only from the WebKit wheel
  lane, which is `isMobile: false` with `mouse.wheel`, a mouse input.

The column "WebKit 26.5, touch: page held while open?" in both tables reads the root's
computed `overflow-y` after a tap. It is a state read, not a held swipe. In the cured tree it
is "yes" by construction of the patch.

Smaller overstatements:

- ROOT.md:21-22, "leaks in every engine": two engines were read, and one of them by wheel.
- ROOT.md:190, "on the title or foot": only the foot was swiped, and the finger-down swipe
  there travelled 30 px (from y 806, clamped at 836, in `plain-chromium.json`), so
  `plate v -2/-15` and `-30` understate it.
- ROOT.md:295, "the two cured cells whose root stays hidden": there are four (Popover 2 and
  30 in each WebKit lane).

**Second judgement.** The lanes section (ROOT.md:59-76, 378-393) is candid that the WebKit
lanes are not touch and that nothing here is iOS. The owner's iPhone corroborates the
symptom for the Select's sheet and the drawer.

To test whether a touch RED could be had at all, I looked for the pre-144 Chromium rule.
The feature the record tried, `OverscrollBehaviorRespectedOnAllScrollContainers`, is not in
the Chromium 149 headless binary (`strings`). The nearest name present,
`RespectOverscrollBehaviorForScrollBubbling`, does not bring the old rule back either (my
control run, below). So the record was right to drop that lane.

The fault is the wording, and it matters, because the owner judges the cure on his iPhone
against these claims. The fixes:

- State in The answer that the Select, Popover and DropdownMenu are RED by WebKit wheel and
  the owner's report, not by any touch reading.
- Rename the touch column to what it reads ("root `overflow` while open, after a tap").
- Correct the four small claims above.

Confirmed, as a wording fix.

## The questions asked

**Is the cause shown for each surface by touch, in each engine claimed?**

- **Filter drawer:** yes in Chromium, by touch. In WebKit only by wheel.
- **Select, dock Select, Popover, DropdownMenu:** no. Wheel only, in WebKit (B4).
- **Modal surfaces:** shown holding in both engines, by touch in Chromium.

The causes in code are as the record says, and I checked each one:

- `SelectContent.vue:74-82` sets `bodyLock: false`.
- `DropdownMenu` and `Popover` default to non-modal.
- `ModalOverlay.vue:70` renders only for a modal root.
- reka's iOS `touchmove` cancel lets a target in an overflowing box through
  (`useBodyScrollLock.js:51, 85-91`).

**One rule at the root, or per-surface patches?** One predicate in one module
(`sheet-width.ts`), reached by three new one-line calls (Popover, Sheet, Dialog) and one
added argument (DropdownMenu). There is no per-surface CSS and no listener. It is one rule.

Two notes, neither blocking:

- The page hold now lives in a module named for the sheet form. Popover, Sheet and Dialog
  call `useSheetWidth` only for that side effect and discard the ref it returns.
- A future overlay content component is covered only if it calls it.

The patch applies cleanly to `108fd6051` (`patch --dry-run`), and `src` is unchanged from
there to `4f1fa667e`.

**A list that fits and a long list.** Both hold in the cured tree:

- Lists that fit: the page stays at 0 by touch in Chromium and by wheel in WebKit.
- Long lists: they still scroll themselves (Chromium +205 to +305 by touch, WebKit +220 by
  wheel).

On iOS this rests on Safari honouring the root's `hidden`. That is unread.

**What a site relies on.**

- **A page that should scroll behind a non-modal Popover.** It no longer scrolls below
  30rem. See B1 and B2. At 30rem and up nothing changes.
- **Text selection in a sheet.** The patch writes only the root's inline `overflow`; no
  `user-select` or `touch-action` changes. Unaffected by construction. Not read.
- **A sheet's own drag.** A detented sheet is modal by default, so the patch skips it. A
  non-modal detented sheet would take the root lock, and its drag runs on pointer events
  with `touch-action: none` on grip and header, which the root's overflow does not touch.
  The drag was read only on the plain tree, in Chromium.
- **Focus and reading order.** No DOM, `aria` or `inert` change. A non-modal surface leaves
  the page in the reading order while the page is held. `focus()` and assistive
  scroll-into-view are programmatic scrolls that `overflow: hidden` allows. VoiceOver's
  three-finger page scroll would be held while the surface is open. Not read.
- **Reduced motion.** The hold follows the logical `open`, not the motion, so it is the same
  under reduced motion. Not read.

**Engine claims past their evidence.** See B4. The citations I checked hold:

- The Safari 26.4 note, verbatim under Browser, Resolved Issues, 163660111.
- b/243452: NEW, Scrolling, last changed 2026-11-04. Simon Fraser's 2024 comment proposes
  putting non-scrollable `contain` boxes in the scrolling tree. I did not find the words "a
  fair amount of work" in my read of the bug page.
- reka's outside-press code and iOS lock.

One gap: **b/299084** ("REGRESSION (Safari 26): Overflow hidden on body/html no longer
works", iOS 26, NEW, last changed 2025-11-24). The reporter thought 26.1 fixed it. Simon
Fraser kept it open: "there are still plenty of bugs here". It bears on "what it rests on in
Safari" and should be cited beside b/240859 and b/317941.

**Are the listed cuts real (frames, routes)?** The data matches the record:

- Chromium: 28 cells, 0 plate cuts.
- WebKit: 28 cells (27 driven, the drag skipped), 0 plate cuts.
- The WebKit routes that did not close are exactly the ones the record names.

The list is incomplete in two ways:

- The detented scrim cut (B3).
- Cuts were read on the plain tree only. The cure adds root overflow changes at the open
  and close of the Select, menus, Popover and drawer, and these were not re-read for cuts.
  I expect no plate movement from them (the root stays the scroller, with a stable gutter),
  but it is unread.

## Checked and holding

- The data tables in ROOT.md match `summarize.py` over `harness/data/*.json`, cell for cell.
- The Chromium lane is real touch: the bare page moves about 300 px per CDP swipe.
- The WebKit wheel control (a fitting `contain` box passes -155 / +220) proves the engine
  rule for wheel.
- The vitest failure is the harness page's `@interact-outside.prevent` under `demo/`
  (`logs/vitest-cure.log`), not the patch.
- atlas scrolls on the root (`PlatformShell.vue:164`, `min-height: 100dvh`, and StickyScene
  forbids an overflow ancestor), so the root lock does reach the owner's site. The record's
  drawer cell mounts atlas's drawer faithfully (`Dialog :modal="false"`, `SheetContent
  side="right"`, `@interact-outside.prevent`, a consumer `overflow-y: auto` body).
- The counted lock behaves: the hold follows `open` with `flush: "sync"`, and it releases at
  the close and on scope dispose. A Select inside a modal Dialog takes a second count and
  restores correctly.

## What I ran

All runs went under `~/.claude/guard/guarded` in Playwright Chromium 149.0.7827.55, headless
shell, 390x844, `isMobile`, `hasTouch`, one browser per variant, closed in `finally`.

1. **An engine control on a static page.** A fixed `overflow-y: auto; overscroll-behavior:
   contain` box that fits, over a tall page, swiped by CDP touch in three variants:
   default, `--disable-blink-features=RespectOverscrollBehaviorForScrollBubbling`, and
   `--disable-features=` the same.

   | Variant | Box that fits (v / ^) | Bare page (v) |
   |---|---|---|
   | default | 0 / 0 | -296 |
   | blink feature off | 0 / 0 | -297 |
   | feature off | 0 / 0 | -312 |

   No switch restores the pre-144 rule.
2. **A plain archive tree of `108fd6051`.** Built with `harness/build-tree.sh` (docs
   excluded, `node_modules` linked) and served on 5363 inside one guarded call, to read the
   detented scrim through the whole close. Both attempts failed in my script, not in the
   page:
   - The first looked for the ✕ before the sheet was open.
   - The second skipped the probe's parking scroll, so the trigger tap landed below the
     fold.

   With the heavy queue at 15 and the load at 86, I did not try a third time. B3 stands on
   the record's own frames and the code above, not on this run. The tree was deleted
   afterwards.

No WebKit run, no iPhone, no Safari.

## The second round's last verifiers (2026-11-24, on the fourth fix): not closed, six items blocking

The run ended after its third fix-and-verify pass without two consecutive clean reads. Chromium is Playwright's headless shell 149; WebKit is Playwright's WebKit 26.5, not Safari.

1. **A phone held sideways gets no cure.** The hold and the outside layer key to `useSheetWidth` (under 30rem). A landscape iPhone is 667 to 932 px wide, so both of the owner's reports reproduce at 844 by 390. On atlas's right filter drawer (mounted from 768 px), a swipe on its foot, its list or beside it moves the page about 200 px. The rule should key to the input, a coarse pointer or touch, and not to the width.
2. **A modal Popover, DropdownMenu or ContextMenu still can't be closed by touch in WebKit.** reka's modal popover and menu set `body` to `pointer-events: none`, so a tap beside the plate lands on `html`, which gets no click in WebKit. The cure lays its listening layer only for non-modal surfaces.
3. **The CSS hold fails with the iPhone keyboard up.** WebKit's iOS source (`WKWebViewIOS.mm`, `_updateScrollViewForTransaction:`) turns the page's pan back on whenever a docked input view is shown. The record says the CSS hold holds on Safari 26.4 and later without that exception.
4. **atlas's (d) is answered on a refuted cause.** In atlas's own trace (`bodyAfterWheelUp`) the list sits at 150 px and a 273 px finger-up leaves it there. On the tip `onPointerdown` returns for a list that isn't at its leading edge, so the detents engine never takes that press. `onPointerdown` and `scrollIsAtLeadingEdge` are unchanged from v10.1.2. So (d)'s cause on atlas is still open.
5. **ROOT.md misquotes Apple.** Apple's HIG Popovers page reads: "Never show a cascade or hierarchy of popovers, in which one emerges from another. If you need to show a new popover, close the open one first." Quote it verbatim. It bears on the pop-pop cell: Apple says never, and glass allows it.
6. **The iPhone gate misses half of the owner's complaint.** No step reads the open and close motion on the device, and no step swipes with the keyboard up. Step 6 reads the harness drawer where (d) was measured on atlas's. Steps 6, 9 and 12 use internal names.

**The earlier passes' items this one confirmed fixed:** nested dismissal (a tap on a parent plate closed both surfaces), a non-modal Dialog's layer over its own Select, a horizontal scroller in a detented body losing its pan, a mouse press lifted outside the sheet leaving it armed, and ModalScrim's focus loss.

**For 11.1.1.** `scrim.patch`, the detented scrim law (0 when dismissed, rising to the old law at the first rung), applies alone to the 11.1.1 tip. On the tip the detented Sheet's scrim appears at 0.28 within one frame and vanishes from 0.28 in one frame, in both engines. That breaks the exits patch's own rule that no exit completes in under two frames. Placed into 11.1.1 by the orchestrator (2026-11-24).

**The direction for the next round.** Key the rule to the input rather than the width. Answer (2) with one listening layer for modal and non-modal surfaces alike. State (3) as a limit and read it on the device. Leave (4) open until atlas's trace is explained. Keep `detents.patch` out of 11.1.2 until (4) is rooted.

## Round 3 of the cure: the critic (2026-11-28)

Critic: claude-opus-5-5. I did not write the cure. I read ROOT.md's round-3 section and the
fourth and second rounds' sections, this file's earlier rounds, `cure.patch` (19 files),
`scrim.patch`, `detents.patch`, NOTE-atlas.md, the harness, the record's `data/r5/`, the
atlas lane's ROOT.md, and the scope's phone rows (its top, GL-11 and GL-13, G-2 and G-4, and
the 2026-11-28 section on atlas's phone rows, O-440). I read the consumers read-only: atlas
from its live line (`~/Programming/.u-build/lv-atlas`, `u/lv-atlas` at `da0528f`, since
sci-report's `origin/master` stands at 2026-09-23 and holds none of these files), Home
Assistant from `hassio-config` `master` (its `origin/master` stands at 2026-07-05), and
keyframes.js, value.js, fourier-analysis and daraksha from `origin/master`. I changed no
source and staged nothing. My reads are `harness/critic-r3.mjs` and `harness/batch-c3.sh`,
with data in `harness/data/c3/` and logs in `harness/logs/c3/`.

### Verdict: holds after fixes

The cure of the owner's report holds. Keyed to the input, the hold and the outside layer
reach a phone held sideways. The one listening layer closes a modal Popover, DropdownMenu
and ContextMenu by a tap in Playwright WebKit. I re-read both on my own trees, and each bites
on `release/11.1.1` and holds on the cure. The fine-pointer control at 390 reads the same on
both trees: in Chromium for all four surfaces I tried, in WebKit for three of them.

Four items block, all in the rows folded in beside the cure:

1. G-4's cure gives a detented Sheet with `scroll` a sideways scroll it did not have, and it
   moves a body that a consumer pads.
2. "atlas's DD-3 override becomes redundant" is false for atlas's drawer body, and the note
   tells atlas to drop it.
3. The scope places atlas's MB-07 and MB-11 in this round. The record does not read the strip
   above a non-modal sheet, and its rule says the opposite of MB-07.
4. GL-11's gutter is in this round's brief. The record reads it failing in Chromium and
   leaves it uncured. The atlas lane says it holds, from a reading that cannot show the shift.

### What I ran

Three plain trees under `trees/`, each a `git archive` of `release/11.1.1` at `82d8691c8`
(`src` and `tests` unchanged since `f4a6ccaca`). `docs/`, `tests/docs/` and `tests-visual/`
were left out, and `node_modules` was linked from the main checkout:

- `c3-plain` as it is;
- `c3-cure` with `cure.patch`;
- `c3-comb-ab` with `cure.patch`, then the atlas lane's `cure.patch` (sha256 `b66d6735…357f`,
  the one the record names).

Every run went through the guard; the WebKit ones used `--exclusive webkit` and waited for
the lock, and none was refused. The engines were Playwright's Chromium headless shell
149.0.7827.55 and its WebKit 26.5, one browser per run and a new context per cell.

| What | Result |
|---|---|
| `patch -p1` of `cure.patch` on the archive | clean, no offset, no fuzz |
| cure then atlas lane, and atlas lane then cure | both clean; the two trees are identical less `.orig` files |
| `detents.patch` over the cure (dry run) | applies |
| `scrim.patch` | applies to the plain tree and reverse-applies on the cure, so the cure carries it |
| `vue-tsc --noEmit -p tsconfig.src.json` | clean on the cure and on the combined tree |
| full vitest, two workers | plain 2430 passed, 40 failed; cure 2440 passed, 40 failed; combined 2444 passed, 42 failed |
| added `src` lines in the patch | no ids; the round-3 section of ROOT.md and NOTE-atlas.md pass the register lint |

The vitest failures are the same on every tree, test for test. They come from the archive:
no `docs/`, no `dist/`, no git history. The combined tree's two extra files are `tests/docs`,
which that archive kept. No test fails on the cure that passes on the plain tree.

The citations hold. Apple's HIG Popovers page (`popovers.json`, fetched 2026-11-28) reads
verbatim: "Never show a cascade or hierarchy of popovers, in which one emerges from another.
If you need to show a new popover, close the open one first." WebKit's
`WKWebViewIOS.mm` at `717884ab0`, lines 1189 to 1203, reads as item 3 says: `scrollingEnabled
= hasScrollableOrZoomedMainFrame() || hasDockedInputView || isZoomed ||
scrollingNeededToRevealUI`, which gives the pan its touch types.

### The blocking items, each judged twice

#### 1. G-4's negative margin makes a sideways scroll on a detented Sheet with `scroll`, and moves a padded body

**First judgement.** The cure gives every non-header, non-footer child of a detented region
`padding-inline: 4px` and `margin-inline: -4px` (`sheet/styles.css`, the detented body rule).
The child's box then reaches 4 px past the region on each side, because the region has no
inline padding of its own: the plate carries it.

Under `scroll`, the region is the scroller (`overflow-y: auto`, so `overflow-x` computes to
`auto`), and those 4 px become a sideways range. `critic-r3.mjs g4scroll` reads the record's
own `g4` cell at 390 by touch, with `data-scroll` set on the plate as the prop renders it
(Chromium):

| Reading | plain | cure |
|---|---|---|
| region `overflow-x` | auto | auto |
| region `scrollWidth` / `clientWidth` | 364 / 364 | **368 / 364** |
| region `scrollLeft` after setting 20 | 0 | **4** |
| with a consumer's `padding-inline: 16px` on the body: the edge button's left | 29 | **25** |

G-4's own law is that the region scrolls on the block axis only, and the owner's is that
nothing scrolls sideways. The cure meets that law on the region without `scroll` and breaks
it on the region with `scroll`.

A consumer reaches both cases. keyframes.js's upright-phone controls sheet is `:detents` with
`scroll` (`ControlsPaneWrapper.vue:251-256` on `origin/master`). Its first row,
`.sheet-head-row`, sets `padding-inline: var(--configurator-pad-inline)` from an unlayered
scoped rule (`ControlsPaneWrapper.css:381-387`). That rule beats glass's layered padding,
while glass's `-4px` margin stays. So on the cure the row's Reset and channel Select stand
4 px further out than the pane's inset, and the region gains a 4 px sideways range.

**Second judgement.** Is this only the record's stated limit ("a consumer's own padding on
that element wins and keeps the margin: its content then sits 4 px further out")?

The shift is stated, but no consumer is named. keyframes is one, and the sideways range is
not stated at all.

Could the 4 px be read off the left edge alone, where the range cannot scroll? No. The
range is at the inline end: `scrollLeft` reaches 4 in the reading above.

Confirmed. The fix should not take its reach from a negative margin that crosses the
scroller's edge. Either the body takes the ring's reach as padding with no margin, or the
region holds the reach as its own inline padding and the plate gives up as much. Then add
the `scroll` arm and a consumer-padded body to G-4's witness.

#### 2. "atlas's DD-3 override becomes redundant" is refuted by atlas's own body; the note tells atlas to drop it

**First judgement.** atlas's drawer body (`FilterPanel.vue:663-673` on the live line)
reaches into the sheet's inline-end padding by `--space-family` (12 px at 390) and pads
itself by as much: `margin-inline-end: calc(-1 * var(--space-family))`,
`padding-inline-end: var(--space-family)`, `scrollbar-gutter: stable`. Its comment says why:
"the scroll bar runs in the sheet's own inline-end padding, never over a field".

`critic-r3.mjs g4atlas` puts that CSS on the harness's phone drawer (detents 0.9 and 1)
and reads at 390 by touch. The readings are the same in both engines:

| Reading | plain | cure | cure, with atlas's `overflow: visible` |
|---|---|---|---|
| the region's child, `overflow-x` | auto | hidden | visible |
| the child's `scrollWidth` / `clientWidth` | 376 / 364 | 380 / 372 | 380 / 372 |
| the child's `scrollLeft` after setting 40 | **12** | **8** | 0 |
| the body's inline end past the child's clip | 12 px | **8 px** | not clipped |

On atlas's live line, with no override, the cure improves on the tip: 8 px clipped where the
tip clipped 12, and no user scroll where the tip scrolled 12. But the body's inline-end strip
is where atlas runs its scroll bar, and the cure still clips 8 of its 12 px. An `overflow:
hidden` box can still be scrolled by a script or by a focus move, and here it still has an
8 px range. With the override, nothing is clipped and there is no range.

So the record's line (ROOT.md, G-4: "atlas's DD-3 override (`overflow: visible`) becomes
redundant") and the note's paragraph and ask 3 are wrong for this body. The note says
"Your override that sets that body to `overflow: visible` should no longer be needed", and
ask 3 is "Once you've dropped the `overflow: visible` override ...". atlas has already said
it "drops DD-3's override when G-4 ships" (INBOUND O-434). It would follow the note and lose
its bar's lane.

**Second judgement.** Is the harness shape faithful? The region's child here is
`.ps-pdrawer-sheet`, as `.cp-drawer__sheet` is on atlas. The body's three declarations are
atlas's own, and `--space-family` resolves to `.75rem` as on atlas's phone. atlas's head and
reserve padding are block-axis and do not bear on this. Confirmed.

The fix is item 1's fix, or a note that tells atlas to keep the override. Either way, the
G-4 paragraph in ROOT.md and the note's paragraph and ask 3 must change.

#### 3. MB-07 and MB-11 are placed in this round, and the record neither reads nor answers the strip

**First judgement.** The scope's 2026-11-28 section (O-440) reads: "MB-07 and MB-11 are
11.1.2's first row (the phone-overlay round 3) ... The strip above a sheet: the round reads
whether a non-modal detented sheet's strip dims with the detented scrim law and says so; the
tap there closes the sheet and presses nothing either way." atlas's MB-07 asks: "The strip
of page above a sheet is a dimmed backdrop: a tap there closes the sheet and presses nothing
beneath."

The record says nothing about the strip's dim. In code it does not dim: `ModalOverlay.vue:70`
renders the scrim only for a modal root, so atlas's `modal={false}` drawer has none.

Its rule says the reverse of the scope: "a tap beside an open `modal={false}` Sheet or
Dialog reaches the page". The note says the same to atlas: "A tap beside your drawer still
reaches the page, by design".

**Second judgement.** The build brief names the scope's top, GL-11, GL-13, G-2 and G-4, not
the O-440 section, so the build seat worked to what it was given. But the scope is the gate,
and it puts these two rows in this round. The record's non-modal rule comes from the second
round's verifiers (B1) and Apple's nonmodal sheet. It was settled before atlas asked for the
dimmed strip, and nobody has weighed it against that ask.

Confirmed as blocking until the orchestrator rules. Either the round takes MB-07's strip
(it dims, and the tap is spent on the close), or the scope's line is amended to the
record's rule and the note tells atlas why. In both cases the record must say what the strip
does.

#### 4. GL-11's gutter: in the brief, read failing, left uncured, and the two lanes disagree

**First judgement.** The brief folds in "GL-11's Sheet half (... the page lock keeps the
scrollbar gutter ...)". The record reads the gutter given up in Chromium with a styled root
bar, on both trees: the root's `clientWidth` goes from 1265 to 1280, and a block centred in
the page moves 7.5 px. It does not read a native classic bar, it says "This patch does not
touch the lock", and it lists the shift as limit 8.

The atlas lane, which carries GL-11's Dialog half, reads the opposite: "with a 15 px classic
bar in both engines, the content does not move (x 36 before and while open)". The record
itself notes that a block anchored at the left cannot show the shift.

**Second judgement.** Is the styled bar a case real pages meet? A page that styles its root
bar with `::-webkit-scrollbar` does, and glass ships that family as a fallback in
`.scrollbar-thin`. Whether a native classic bar or `scrollbar-width` keeps the gutter is not
read by either lane.

So GL-11's third part is unread where it matters and failing where it was read. The two
records cannot both stand.

Confirmed. Two things are needed before either lane closes GL-11: a reading of a centred
block under each lock, with a native classic bar and with `scrollbar-width: thin`, and a
cure in the lock if it shifts. If no one can read a classic bar here, the row must be named
as unread in both records and in the scope.

### Checked and holding

**The phone held sideways.** I re-ran the record's `probe.mjs` in Chromium by touch at
844x390 on `select:4`, `drawer:3`, `popover:2` and `dropdown:4`, both trees.

- The tip moves the page under every one. A swipe beside moves it -283 to -339, and the
  drawer's plate and list move it too (-46/+307, -316/+327).
- The cure holds every swipe. The root is `hidden`, and the layer is 1 on the Select, the
  popover and the menu and 0 on the drawer.
- No open or close moved the page.

**The modal Popover, DropdownMenu and ContextMenu in WebKit.** I re-ran `modal.mjs` in
Playwright WebKit at 390x844 and 844x390.

- On the tip, all six cells stay open after the tap beside, which lands on `html`, and after
  the tap on the press target.
- On the cure, every tap lands on the layer and closes the surface, nothing is pressed, and
  `body` keeps reka's `hidden`.

**A fine pointer at 390** (`critic-r3.mjs fine`, a desktop context with a mouse only).

- **Chromium:** `select:4`, `popover:2`, `dropdown:4` and `pdrawer:3` read the same on both
  trees: no layer, the root `visible`, the wheel beside moves the page 220, and Escape closes.
- **WebKit:** `popover:2`, `dropdown:4` and `pdrawer:3` read the same on both trees, as in
  Chromium. On `select:4`, `page.mouse.click` on the trigger does not return within 10 s on
  either tree. That is where the record's WebKit fine lane stopped: it is the Select first in
  its cell list, and it stalls the same way on the tip. With the press split into parts
  (`critic-r3.mjs fineselect`), even `page.mouse.move` onto the trigger does not return
  within 5 s, on both trees. So the stall is the pointer reaching that trigger in this
  engine, not the cure, and the Select's fine-pointer path stays unread in WebKit. It runs
  through the same `useOverlayOutside` as the other three.
- So the WebKit half of "a fine pointer at 390 does not change" is now read for the Popover,
  the menu and the drawer, and it holds.

**A script scroll under the hold** (`critic-r3.mjs reveal`). With the phone drawer open by
touch, `window.scrollBy({ top: 120 })` moves the page 120 under the root's `hidden`, on the
cure, in both engines. atlas's EntityDetail scrolls the tapped mark above its sheet two frames
after it opens (`EntityDetail.vue:205-239`), and that reveal survives the hold.

**The side detented sheet's open at 1440** (`critic-r3.mjs detopen`, five opens per tree
and engine, every frame).

- **Tip:** the scrim goes from 0 to 0.28 in one frame on every Chromium open and on four of
  five WebKit opens.
- **Cure:** the first frame reads 0.014, and the largest one-frame step is 0.161 in Chromium
  and 0.102 in WebKit, with no step from under 0.02 to 0.1 or more.
- **The plate:** its largest one-frame step is under a fifth of its width on both trees.

The record's one Chromium "appears 0.353" (`right-det`, Escape) did not recur in my opens.
The record puts it down to a dropped frame, but that cell's own gap is 10 ms
(`exits-chromium-cure.json`, `scrim.cuts[0].dt`), so the wording should drop that cause or
read the cell again.

**The rest I checked in the code** and found as the record states:

- The input is read once at the open, on a `flush: "sync"` watch, before the lock's watch,
  and a stale `touch` is read again at the next open.
- `SheetContent` renders reka's `DialogContent`, not glass's, so no surface takes the lock
  twice.
- The exit clock's `done` drives the unmount: `present` drops once `exitPosition` is null
  (`useSpringMount.ts:253-257`). Its callers stop it only on a reopen, a new tween or a
  scope dispose.
- The detented arms write no inline `translate`, so the side arm's `--_sheet-past-edge` is
  the only `translate` on them.
- Home Assistant's phone sheet body sets its own unlayered `margin-inline`, padding and
  `overflow` (`tiles/css/sheet.css:73-83`), so G-4 changes nothing there. Its sheets are
  modal and lay no layer.
- glass ships `.fixed` and `.inset-0` in `dist/styles/components.css`.

### Notes (not blocking)

1. **The note leaves out atlas's other two non-modal sheets.** EntityDetail
   (`EntityDetail.vue:401`) and the dictionary sheet (`DataViewerRoute.vue:346`) are
   `modal={false}`, so on touch they now hold the page while they are open. MB-07 asks for
   that, and the reveal scroll survives it (above), but "what changes for you when you
   repin" should name them.
2. **Ask 2 in the note names a dock menu only.** atlas's arbiter stands aside for an open
   list the drawer owns (`ownedListOpen`), but it looks only for `[role='listbox']` and
   `[role='menu']`. A Popover opened from the drawer is `role="dialog"`, so a tap on the
   drawer beside it lands on the popover's layer and closes the drawer as well. Word the ask
   for any glass surface over the drawer.
3. **The layer's position comes from utility classes** (`class: "fixed inset-0"`), while its
   `zIndex` and `pointerEvents` are inline. The record's own first build lost `inset-0` to
   the scanner, so the layer had no inset. glass ships both classes, so a consumer that
   imports its CSS is safe; inline `position` and `inset` would remove the dependency.
4. **G-2's trigger route is not read on any detented sheet.** `exits.mjs` has no `trigger`
   route for `pdrawer`, `det-tall`, `right-det` or `left-det`; the phone drawer's trigger sits
   under the drawer in the harness, while atlas's sits in the bar over its foot. The bound
   rests on every logical close driving the same `t` to 0, which holds in code. The record's
   "the trigger included" holds only for the sheets without detents.
5. **Gate step 14** describes atlas's sideways drawer as "a panel from the right edge, the
   height of the screen". atlas's is 26rem wide and inset by `--space-family` at its top and
   end, with an auto height capped at the screen less two gutters, and rounded
   (`FilterPanel.vue:560-574`). The harness `drawer` cell is glass's default right sheet.
6. **The single-tap switch.** The second round kept it in wide views ("When possible, let
   people close one popover and open another with a single click or tap"). This round lays
   the layer on touch at every width, so on an iPad a tap on another trigger closes the open
   surface and opens nothing. The rule states this with UIKit's `passthroughViews` default.
   The owner should know the HIG sentence it sets aside on a tablet.
7. **A modal menu or popover opened inside a held `modal={false}` sheet** now meets reka's
   body lock under a root that glass has set to `hidden`. That is limit 6's sticky fault,
   reached by a nesting that had no root lock on 11.1.1. No consumer I read nests one.
8. **The hybrid path is unit-tested only.** No browser lane read a touch on a fine primary
   pointer (a touch laptop), the path keyed by `lastPointerType` alone: every lane's context
   matched `(pointer: coarse)`.

### Not run

- No iPhone, no Safari, no iPad, no touch laptop, no Android and no Firefox.
- No finger swipe in WebKit.
- The `g4scroll` read was not run in WebKit. `g4atlas` read the same in both engines, cell
  for cell.
- No native classic scroll bar, in either engine.
- The Select on a fine pointer in WebKit: a mouse never reached its trigger (above).
- No consumer page was run on the cure. The consumer readings above are atlas's,
  keyframes.js's and Home Assistant's own CSS, mounted on the harness.

The combined tree was deleted once read (logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`).
`trees/c3-plain` and `trees/c3-cure` are still there, 15 MB each, and can be rebuilt with a
`git archive` and `patch`. Claude Code's permission check refused their removal, and I did
not try again. They should be deleted, with a line in that log. `trees/` also holds the two
logs of the combined patch's application (`comb-ab.log`, `comb-ba.log`).

## Round 4 of the cure: the critic (2026-11-29)

Critic: claude-opus-5-5. I did not write the cure. I read ROOT.md's fourth-round section in
full, its third round's, and the second round's where they bear on it; this file's earlier
rounds; `cure.patch` (20 files), `cure-round3.patch`, `scrim.patch` and `detents.patch`;
NOTE-atlas.md; the harness and `data/r6/`; the atlas lane's ROOT.md; and the scope's phone
rows (its top, GL-11 and GL-13, G-2 and G-4, the O-440 section and the O-441 section). I read
the consumers read-only: atlas at `u/lv-atlas` (`da0528f`, the live line) and at `u/n30-atlas`
(`3c1496b`, its newest lane, which carries DD-3), since sci-report's `origin/master` stands at
2026-09-23; Home Assistant from `hassio-config` `master` (`c34d68ef4`; its `origin/master`
stands at 2026-07-05); keyframes.js, value.js, fourier-analysis, daraksha and gaggle at
`origin/master`. I changed no source and staged nothing.

This seat ran once before, on 2026-11-28 from 20:57, and was stopped with the other runs at
the guard's zone refusal (21:15). Its trees (`trees/c4-*`) and its one Chromium read
(`data/c4/`, `logs/c4/`) are superseded: I built my own trees and read that lane again in
both engines.

### Verdict: holds after fixes

The cure of the owner's report holds on my trees. By touch in Chromium, at 390x844 and
844x390, every non-modal surface I tried moves the page on `release/11.1.1` and holds it on
the cure. In Playwright WebKit, the modal Popover, DropdownMenu and ContextMenu stay open
after a tap beside them on the tip and close on the layer on the cure, with nothing pressed.
G-4, atlas's drawer body, the strip and the chord cell read as the record's tables, cell for
cell, in both engines. The scrim law and the exit clock's last frame hold on glass's own
sheets.

Three items block:

1. An inset side sheet still leaves a strip at full opacity. atlas's filter drawer from
   768 px fails G-2's 1 % on every route, at 1440 and on a phone held sideways, in both
   engines. Gate step 14 and the note say it does not.
2. The scope's O-441 section puts two of atlas's film rows in this round "with G-2", and
   the record answers neither.
3. The lock's new padding takes the wrong side in a right-to-left page. It doubles the
   shift it was written to remove.

### What I ran

Two plain trees under `trees/`, each a `git archive` of `release/11.1.1` at `82d8691c8`,
less `docs/`, `tests/docs/` and `tests-visual/`, with `node_modules` linked:

- `k4-plain`, as it is;
- `k4-cure`, with `cure.patch` (sha256 `062aad68…1caa`).

`build-tree.sh` built the page into both. Every run went through the guard, and the WebKit
runs used `--exclusive webkit` (one waited about 12 minutes for the lock). None was refused
or stopped. The engines were Playwright's Chromium headless shell 149.0.7827.55 and its
WebKit 26.5, one browser per run and a new context per cell. My reads are
`harness/critic-r4.mjs` (lanes `inset`, `frames` and `rtl`), `harness/batch-c4.sh` and
`harness/batch-c4-probe.sh`, with data in `harness/data/k4/` and logs in `harness/logs/k4/`.

| What | Result |
|---|---|
| `patch -p1` of `cure.patch` on the archive | clean, no offset, no fuzz |
| cure then the atlas lane's patch (`b66d6735…357f`), and the reverse | both clean; the two trees are identical |
| `scrim.patch` | applies to the plain tree and reverse-applies on the cure |
| `detents.patch` over the cure (dry run) | applies |
| `cure-round3.patch` against `cure.patch` | `outside.ts`, `root-scroll-lock.ts` and `sheet/styles.css` differ, and `root-scroll-lock.test.ts` is added, as the record says |
| `k4-cure`'s `src` against the build's `r6-cure` | identical |
| `vue-tsc --noEmit -p tsconfig.src.json` on the cure | clean |
| full vitest, two workers | plain 2430 passed, 40 failed; cure 2443 passed, 40 failed; the same 40 on both trees (the archive has no `docs/`, `dist/` or history, and the harness page's prevent sits under `demo/`) |
| register lint, ROOT.md's fourth-round section and NOTE-atlas.md | clean |
| added `src` lines | no internal ids (one external WebKit bug link) |
| `probe.mjs chromium`, 7 cells at 390x844 and 5 at 844x390, both trees | 11.1.1: a swipe beside each non-modal surface moves the page 67 to 312 px, and the drawer's plate and list move it too; cure: every swipe held, the root `hidden`, the layer laid under the Select, the popover and the menu; Sheet and Dialog hold on both trees; no open or close moves the page |
| `modal.mjs`, WebKit, 390x844 and 844x390 | 11.1.1: all six cells stay open after the tap beside, which lands on `html`; cure: the tap lands on the layer and closes each, and the press target is not pressed |
| `witness-r6.mjs sheet`, both engines | G-4, atlas's drawer body, the strip and the chord cell as the record's tables, cell for cell |

### The blocking items, each judged twice

#### 1. An inset side sheet leaves a strip at full opacity: atlas's drawer at 1440 and sideways

**First judgement.** From 768 px atlas mounts its drawer as a floating card: a right,
non-detented, non-modal SheetContent, 26rem wide, inset by `--space-family` from the top and
the inline end (`FilterPanel.vue:556-574`, the same on `u/lv-atlas` and `u/n30-atlas`). The
rule sets `--sheet-travel: calc(100% + var(--space-family))`, and the file's header says that
makes "its first frame start wholly off screen" (lines 9-11).

Nothing in glass reads `--sheet-travel`. 11.1.1 slides the plate by `p * 100%` of its own
width (`sheet/motion.ts:17-28`), and the cure does not change that. The property comes from
a commit on atlas's glass line only (`360f6d7d2`, GS-04). CLASSIFY row 65 places it: "cured at
the root in 11.1.2 with the sheet's compositor slide". So at p = 1 the plate stands at its
inset from the edge, still on screen.

`critic-r4.mjs inset` puts atlas's 768 px rule (verbatim but for the selector, unlayered)
on the harness's `drawer` cell. It reads every frame for the share of the plate seen
(opacity times its area on screen, over the rest):

| shape and size | Chromium 11.1.1 | Chromium cure | WebKit 11.1.1 | WebKit cure |
|---|---|---|---|---|
| glass's own right sheet, 1440 mouse, last frame (Escape, close, trigger) | 0.16 %, 2.26 %, not read | 0, 0, 0 | 3.06 %, 1.86 %, 1.67 % | 0, 0, 0 |
| glass's own right sheet, 844x390 touch, last frame (Escape, close) | 0.05 %, 0.03 % | 0, 0 | 1.86 %, 2.95 % | 0, 0 |
| atlas's inset sheet, 1440 mouse, last frame (Escape, close, trigger) | 4.92 %, 7.10 %, 5.25 % | **4.81 % on each** | 6.09 %, 6.48 %, 6.57 % | **4.81 % on each** |
| atlas's inset sheet, 844x390 touch, last frame (Escape, close) | 7.15 %, 7.15 % | **4.81 %, 4.81 %** | 7.16 %, 8.38 % | **4.81 %, 4.81 %** |
| atlas's inset sheet, first painted frame of the open, both sizes | 20 px, 4.81 % | **20 px, 4.81 %** | 20 px, 4.81 % | **20 px, 4.81 %** |

The 20 px is the harness's `--space-family` (1.25rem); on atlas it is atlas's own family
space at that width. On the cure the box on the last frame is `[1420, 20, 416, 743]` at 1440:
moved by exactly its own width from rest, at opacity 1. The sheet's frost layer
(`glass-graded-halo`, anchored to the plate) shows the same 20 px.

So the exit clock's cure removes the spring's last step, as the record says, and the inset
is what is left: 20 px of plate and frost at full opacity. It appears on the open's first
painted frame, holds through the close, and goes in one frame on every route, at both sizes,
in both engines. That fails G-2's bound ("for every Sheet side and every route, the trigger
again included, the frame before the unmount shows 1 % or less") on the brief's own witness,
"the side sheet at 1440". It also fails the scope's O-441 line for this sheet: "It opens
whole from past its edge ... its close leaves nothing at full opacity ... Cured at the root
with G-2".

Three statements rest on the uninset cell, and all three are false for this shape:

- the record's "On the cure nothing of any Sheet shows on the frame before it unmounts";
- gate step 14's "no strip of it is left at the edge before it goes", for a drawer "set in
  from the screen's top and right edges";
- the note's "in my readings of 11.1.2 no sheet shows any of itself there".

**Second judgement.** Is this atlas's own to fix, with its `--sheet-travel`? Not on 11.1.x,
since nothing reads it, and the scope says that property joins the API only if a site still
needs it after glass's cure. Is the rule faithful? The declarations are atlas's own, and the
`drawer` cell is the right non-modal, non-detented glass sheet atlas mounts. Is the strip a
sampler artefact? No. The box sits exactly one width from rest, and the frost layer reads the
same box. Confirmed.

The fix: the slide travels the plate's size plus its gap to the edge it leaves by. That gap
can be measured once at rest (for `right`, `innerWidth - rect.right`; the other sides alike)
into a private length that the slide adds. The other way is to adopt `--sheet-travel` as API.
Then add an inset cell (atlas's 768 px rule) to `exits.mjs` at 1440 and at 844x390, open and
close, and correct the three statements. The detented side sheet's first frame wants the same
look: the record's own `detopen` shows it appearing 27 px on screen (my non-modal read shows
0 px on the cure).

#### 2. The scope's O-441 rows for this round are not answered

**First judgement.** The scope's O-441 section (2026-11-28 17:33, before this round's build)
places two rows here:

- "The detented sheet moves by transform at its rung's size. SheetContent binds `--detent-t`
  and `--_detent-size` from script on every frame ..., so one long frame lands as one jump
  ... The open and the close slide the whole box at a fixed size by a transform the
  compositor runs; script drives the box only while a finger holds it. The close no longer
  shrinks the box (760 to 203 px) before it slides. It joins G-2 in the phone-overlay round."
- "The side sheet at 1440 ... Cured at the root with G-2" (item 1).

The record names neither O-441 nor its rows, and `cure.patch` keeps the box driven from
script on every frame.

The record's own readings show the class the first row names. It puts Chromium's side
detented exits, which "fall 0.24 to 0.46 between two painted frames", down to dropped frames
in the software lane (limit 11). My `frames` lane ran `s=xdet&side=right`, modal and not, at
1440 by Escape, three runs each per tree, at a machine load of about 40:

- On the cure the largest fall is 0.24 to 0.45 of the plate between two painted frames 7 to
  58 ms apart. In one run the plate goes from 981 to 527 px on screen across 7 ms.
- On 11.1.1 it is 0.35 to 0.38 (and the `inset` lane read 0.30 across 17 ms).
- WebKit's largest falls are 0.10 to 0.12 on both trees.

A 7 ms or 17 ms gap is not a dropped frame. The box's size is written from script on each
frame, so one long task lands as one jump, which is the row's cause.

**Second judgement.** The build brief names G-2 and not O-441, so the build worked to what it
was given, as with O-440 in round 3. But the scope is the gate, and it says "It joins G-2 in
the phone-overlay round". My frames ran under load and the record's under a load it does not
state. atlas's films, though, read the same class elsewhere: "127 px in 36 ms on /sci in
WebKit, 213 px in the open's first frame on /ecf, 358 and 317 px at 4x CPU". Confirmed as
blocking until the orchestrator rules. Either the round builds the compositor slide (a
larger build than this round's), or the scope moves the row and the record says so with the
ruling. Item 1 stands either way.

#### 3. The lock's padding takes the wrong side in a right-to-left page

**First judgement.** The new `acquireRootScrollLock` pads `padding-inline-end` by the width
the root's box gained. In a right-to-left page the inline end is the left. In both engines
here the root's bar is on the right: `clientLeft` is 0, and the box grows at its right.
`critic-r4.mjs rtl` runs at 1280x800 with a mouse, the root's bar styled (`?rootbar=styled`;
Chromium started without `--hide-scrollbars`), a modal Dialog opened and closed by Escape,
and a 200 px block centred in the page:

| dir | engine | 11.1.1: before, open, after | cure: before, open, after |
|---|---|---|---|
| ltr | chromium | 632.5, 640, 632.5 | 632.5, 632.5 (right pad 15 px), 632.5 |
| rtl | chromium | 632.5, 640, 632.5 | 632.5, **647.5** (left pad 15 px), 632.5 |
| ltr | webkit | 632.5, 640, 632.5 | 632.5, 632.5 (right pad 15 px), 632.5 |
| rtl | webkit | 632.5, 640, 632.5 | 632.5, **647.5** (left pad 15 px), 632.5 |

In a right-to-left page the cure moves centred content 15 px, where 11.1.1 moved it 7.5 px.
The lock's comment ("nothing in the page's flow moves") and the record's gutter cure hold for
left-to-right pages only.

**Second judgement.** No consumer I read sets `dir="rtl"` on its root or styles its root's
bar. daraksha's Arabic sits in right-to-left blocks under a left-to-right root. So nothing
reaches this today. But the patch adds the line, and in this case it is worse than 11.1.1.
Confirmed, and the fix is one line: pad the physical side the bar left. Compare the root
box's `left` and `right` before and after hiding it; an engine that draws the root's bar on
the left in a right-to-left page moves the left edge. Then add the right-to-left cell to the
gutter lane and the unit test.

### Checked and holding

- **The owner's report, by touch.** In Chromium (the probe table above) every non-modal
  surface holds the page on the cure at both sizes, and long lists still scroll. In WebKit
  the modal surfaces close on the layer. Both bite on 11.1.1.
- **G-2 on glass's own sheets.** A non-inset right sheet at 1440 and at 844x390 shows 0 % on
  the last frame on the cure on every route read, in both engines, with 18 to 34 painted exit
  frames; on 11.1.1 it shows up to 3.06 %. The detented right sheet at 1440 (non-modal)
  shows 0 % on the cure and 4.17 % (42 px) on 11.1.1, in both engines, and its first frame
  is 0 px on the cure. The frost layer follows the plate, so the plate's share is all that
  shows.
- **G-4 and atlas's body** (`witness-r6.mjs sheet`, both engines). On the cure the `scroll`
  region is 372/372 with no script reach, and no swipe or wheel moves the region or the body
  sideways. The ring is whole in every arm, and an unpadded body's edge stays at the
  header's x 13. With the override, atlas's body has no clip and no reach on the cure.
- **The strip and the chord.** The strip does not dim on either tree. A tap on the strip's
  button presses it, and the drawer closes under reka's own outside press and stays under
  atlas's prevent. The figure tap keeps the sheet on both trees; a clear layer put under it
  takes the tap.
- **Home Assistant.** On a phone the region's children are glass's DialogHeader and HA's
  `.sheet-body` (`sheet.ts`, the `SheetContent` arm). `.sheet-body`'s unlayered
  `margin-inline`, `padding` and `overflow` (`tiles/css/sheet.css:73-83`) override glass's
  body rule. The region's new padding and margin offset each other, and the region is not a
  scroller there. Unchanged, as the record says. HA's sheets are modal, so they lay no layer
  and its root takes the same lock as on 11.1.1.
- **The gutter, left to right.** With a styled bar the cure keeps the centred block at 632.5
  while open, in both engines, where 11.1.1 moves it to 640 (the record's table).

### Notes (not blocking)

1. **keyframes.js's landscape rail.** On a short landscape layout (`max-width: 1023px` and
   `max-height: 500px`) its controls sheet is a `modal={false}` right sheet that is always
   open (`sheetMounted`, `ControlsPaneWrapper.vue:685-687` on `origin/master`). On a touch
   phone held sideways the cure therefore holds keyframes's root for the page's whole life.
   Its app fills `100dvh`, so there may be nothing to scroll, but neither the record nor I
   read the site. The note to keyframes should say it.
2. **The atlas lane's record still says the gutter held.** Its GL-11 section reads "with a
   15 px classic bar in both engines, the content does not move (x 36 before and while
   open)". This record shows why that reading could not see the shift, but the two texts
   still disagree. The atlas lane's line wants a withdrawn note.
3. **MB-07's line.** The scope still reads "the tap there closes the sheet and presses
   nothing either way". The record's amendment, and its reasons (the chord cell, which I
   read again), wait on the orchestrator. The build should not take the patch against the
   unamended line.
4. **Where DD-3 lives.** atlas's `overflow: visible` on the drawer's column is on
   `u/n30-atlas` (`943293d`) and the s24 lanes, not on `u/lv-atlas` at `da0528f`, the line
   the record cites for the body. The note's "please keep your override" fits atlas's newest
   line, but the record should name the line it read.

### Not run

- No iPhone, no Safari, no iPad, no touch laptop, no Android and no Firefox.
- No finger swipe in WebKit.
- The record's `nested.mjs`, `cuts.mjs` and `exits.mjs` batteries, the WebKit fine-pointer
  lane and the classic-bar launch: I read their data in `data/r6/` and did not run them
  again.
- No consumer page on the cure: atlas's drawer and entity sheet, and keyframes.js's
  controls sheet, are read through the harness's cells shaped like them.
- The GPU lane, so the side detented sheet's falls were not read off the software lane.

My trees are deleted, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
`k4-plain` and `k4-cure` once read, the two patch-order copies (`k4-ab`, `k4-ba`), and this
seat's first attempt's `c4-plain`, `c4-cure`, `c4-ab` and `c4-ba`. The build's `r6-*` and
`p4-*` trees are still under `trees/`.

## Round 5 of the cure: the critic (2026-11-29)

Critic: claude-opus-5-5. I did not write the cure. I read ROOT.md's fifth-round section in
full and its fourth round's where this round changes it; this file's earlier rounds;
`cure.patch` (24 files) and `cure-round4.patch`; NOTE-atlas.md; the scope's O-440 section
(MB-07's line as amended) and its O-441 section; and the harness, `exits.mjs` and
`witness-r7.mjs` above all. I read the consumers read-only:

- atlas on `u/lv-atlas` (`da0528f`, the live line) and `u/n30-atlas` (`fe02e0b`), since
  sci-report's `origin/master` stands at 2026-09-23. FilterPanel.vue and EntityDetail.vue
  are unchanged on `u/n30-atlas` since the record's `41ef60d`.
- keyframes.js, value.js, fourier-analysis, daraksha and gaggle at `origin/master`.
- Home Assistant on `hassio-config` `master` (`46672b8e9`). Its `origin/master`
  (`a820751bb`, 2026-07-05) has no `tiles/sheet.ts`.

I changed no source and staged nothing.

### Verdict: holds after fixes

The three cures hold on my trees, in Chromium and in WebKit (WebKit's lock read from the
record's run), and the first two hold in Chromium on `release/11.1.2` with the patch applied:

- atlas's inset drawer starts and leaves wholly past its edge on every route, at 1440 and
  at 844x390, by mouse and by touch.
- The detented sheet slides whole at its size. In Chromium on the GPU lane it keeps
  sliding through a held thread, and it shows none of itself on its first frame or its last.
- The lock pads the right side in a right-to-left page, and a centred block stays where it
  was.

Each of these bites on `release/11.1.1`. The patch applies as the record says, and the unit
suite fails the plain tree's 40 tests and no others.

Two items block, both in the new slide:

1. A fling that the host refuses slides the sheet out of sight and leaves it there while
   the dialog stays open.
   - keyframes.js's landscape rail, flung from its rest, is gone, with no grip to bring it
     back. On 11.1.1 it keeps a 42 px strip with its grip in reach.
   - Home Assistant's phone sheet, pulled shut while an act is in flight, leaves the page
     clear while an unseen scrim takes every tap.
2. A leg that replaces a running one stands still before it moves: two frames in Chromium,
   one in WebKit. This happens on Escape during the open and on the trigger during the
   close.

### What I ran

Three trees under `trees/`, with `node_modules` linked from the main checkout:

- `k5-plain`: a `git archive` of `release/11.1.1` at `82d8691c8`, less `docs/`,
  `tests/docs/` and `tests-visual/`.
- `k5-cure`: it with `cure.patch` (sha256 `092baa49…c538`).
- `k5-1112`: `release/11.1.2` at `5269259a0`, the same way, with `cure.patch`.

`build-k5.sh` builds the record's page into each. Beside it goes a page of mine
(`critic-r5/`, `?k5=1`) with three host shapes the record's page lacks (item 1 and below).
Every run went through the guard. The WebKit runs used `--exclusive webkit` and waited
about 80 minutes for the lock. The guard refused no run. It ended the WebKit chain at its
60-minute limit (09:46, exit 124), during `witness-r7 frames` on the cure after two of its
four cells. I did not run it again; what it left unread is under Not run. The engines were
Playwright's Chromium headless shell 149.0.7827.55 and its WebKit 26.5, one browser per run
and a new context per cell. Where a lane says GPU, Chromium ran on ANGLE Metal, and every
run recorded that renderer. My own lanes ran Chromium on its software renderer.

My reads are these, with data in `harness/data/k5/` and logs in `harness/logs/k5/`:

- `critic-r5.mjs`, with the lanes `zoom`, `halo`, `reverse`, `grab`, `rail`, `held`,
  `reaim` and `turn`;
- `combine-k5.sh`;
- the chains `batch-k5.sh`, `chain-k5.sh`, `chain-k5c.sh` and `chain-k5w.sh`;
- `summarize-k5.py`, which prints the tables.

| What | Result |
|---|---|
| `patch -p1 -F0` of `cure.patch` on the 11.1.1 archive | clean, no offset |
| the same on the 11.1.2 archive | clean; `patch` left `.orig` backups in DialogContent.vue, SelectContent.vue, SheetContent.vue and sheet/styles.css, the four files 11.1.2 changed |
| beside the lanes' patches, unchanged since the record copied them (repin-ink `80f404b2…`, dock-frames `bcb0cd31…`, repin-leave `976db3cb…`), on 11.1.1 and on 11.1.2, each order (`combine-k5.sh`) | as the record says: repin-ink's and dock-frames' apply either way and give the same tree; repin-leave's fails 7 hunks (Popover.vue 1, PopoverContent.vue 2, SheetContent.vue 3, `detents/use.ts` 1) |
| repin-ink's patch alone on 11.1.2 | one hunk of five fails, in `ConfiguratorLayer.vue` (note 6) |
| the patch against round 4's | four files new, seven changed and PopoverContent.vue the same, as the record says |
| `vue-tsc --noEmit -p tsconfig.src.json` on `k5-cure` | clean |
| full vitest, two workers | `k5-cure`: 2451 passed, 40 failed. `k5-1112`: 2453 passed, 40 failed. The 40 are the record's plain tree's (`logs/r7/vitest-plain.fails`), test for test. |
| added `src` lines | no internal ids; the record's round-5 section and NOTE-atlas.md pass the register lint |

The record's own lanes, read again on my trees:

| lane | engine | 11.1.1 | cure on 11.1.1 | cure on 11.1.2 |
|---|---|---|---|---|
| `exits.mjs` inset cells (4 cells, 3 routes each): first frame; last frame seen at most | chromium | 20 px; 5.25 to 7.27 % | 0 px; 0.00 % | 0 px; 0.00 % |
| | webkit | 20 px; 6.96 to 8.17 % | 0 px; 0.00 % | not run |
| `exits.mjs` right-det-free (3 routes) | chromium | 42 px; 4.17 % | 0 px; 0.00 % | 0 px; 0.00 % |
| | webkit | 42 px; 4.17 % | 0 px; 0.00 % | not run |
| `exits.mjs` det-tall (4 routes): last frame; scrim | chromium | 0.00 %; cuts | 0.00 %; no cut | 0.00 %; no cut |
| | webkit | 0.00 %; cuts, and the scrim route did not close | 0.00 %; no cut | not run |
| `witness-r7 frames` (4 cells, 3 runs): box on the close; first and last frame | chromium GPU | shrinks (1008 to 42, 760 and 591 to 171); side sheets 42 px and 4.17 % | holds its size; 0 px, 0 % | holds its size; 0 px, 0 % |
| | webkit | shrinks (1008 to 42, 760 and 591 to 171); side sheets 42 px and 4.17 % | the two side cells hold 1008; 0 px, 0 %. The guard ended the run before the two bottom cells; the record's run (`data/r7/`) holds all four | not run |
| `witness-r7 stall` (4 cells, open and close): edges in the 200 ms hold; largest move | chromium GPU | 1 or 2; 347 to 636 px in one frame | one per frame (17 to 19); at most 104 px | not run |
| `witness-r7 rtl` (ltr and rtl, sheet and dialog): centre while open; padding | chromium | 640; none | 632.5; right 15 px in either direction | not run |
| | webkit | not run; the record's run reads 640, none | not run; the record's run reads 632.5, right 15 px | not run |

### The blocking items, each judged twice

#### 1. A refused close parks the sheet out of sight while it stays open

**First judgement.** On a release that resolves to 0, the engine asks the host to close
and slides the sheet out at once, whatever the host answers (`detents/use.ts`,
`onPointerup`: `requestClose(); leave(velocity)`). When the slide lands with the dialog still
open, `land` parks the box past its edge under the close's finished animation (`parked`).
The record states the park: "A close that lands while the host keeps the dialog open
(keyframes.js's landscape rail) leaves the box past its edge until the next leg." It does
not state what follows. A host at its resting rung writes no new rung, so no next leg comes.

Two hosts reach it:

- **keyframes.js** (`ControlsPaneWrapper.vue` on `origin/master`, `9ede803f`). On a short
  landscape phone the controls sheet is a non-modal right sheet held open
  (`:open="sheetMounted"`, line 209; `sheetMounted`, 685-687). Its ladder is 0.36, 0.46
  and 0.6 (675-682), and its rung follows the store (`activeSnap`, 816-834). A close the
  sheet asks for sets the store false, and the rung reads the peek again. Its comment
  expects that "the landscape rail parks at its PEEK as before" (829). At the peek the rung
  does not change, so glass gets no write.
- **Home Assistant** (`frontend/src/tiles/sheet.ts` on `master`). Its phone sheet is modal
  and detented. "While `held` (an act in flight) no way out is open ... a phone sheet pulled
  shut while held closes once the act has landed" (lines 38-41; the handler at 472-476).

`critic-r5.mjs rail` and `held` mount those two shapes (`critic-r5/Critic.vue`: the rail at
844x390, the held sheet at 390x844 with a button on the page). Each lane drags the sheet's
header toward its edge with a mouse, lets go, and reads 1.5 s later:

| cell | engine | 11.1.1 | cure on 11.1.1 | cure on 11.1.2 |
|---|---|---|---|---|
| rail: the box, and px on screen | chromium | 802 to 844, **42 px**; the grip at 823 to 855 | 888 to 930, **0 px**; the close's finished slide holds `translateX(43.8px)` | not run |
| | webkit | 802 to 844, **42 px**; a drag on the grip brings it back to 0.6 (338 to 844) | 888 to 930, **0 px**; `translateX(43.7px)` held; nothing on screen to drag | not run |
| held: px on screen; the scrim's opacity; what a click on the page's button lands on | chromium | 0 px; **0.28**; the scrim, and the button does not act | 0 px; **0**; the scrim, and the button does not act | 0 px; 0; the scrim |
| | webkit | 0 px; **0.28**; the scrim, and the button does not act | 0 px; **0**; the scrim, and the button does not act | not run |

The sheet asked its host to close once in every cell, and the host kept it open. 11.1.2
does not change `detents/use.ts`, and its held cell, read in Chromium, reads as the cure on
11.1.1.

On 11.1.1 the rail folds to its 42 px floor at the edge, and its grip stays in reach, so a
drag brings it back. On the cure nothing of it is on screen while the dialog is open. The
store is unchanged, so the only way back is a pick in keyframes.js's dock menu that opens
the panel. The rail then grows from nothing by script (`takeOver`, then `settle`), the path
O-441 removes from the open.

On Home Assistant's shape both trees hide the sheet and keep the page blocked. 11.1.1 keeps
its 0.28 dim. The cure fades the dim to 0 with the slide, so the page looks live while every
tap lands on the scrim.

**Second judgement.** Is this keyframes.js's to fix, by writing a rung when it keeps the
sheet open? It could. But the decision goes wrong in the engine: it carries out a close the
host has not made, and this round's slide makes the result invisible.

Is the fling one a reader makes? `resolveRelease` puts a rung at 0 under every ladder, so a
release whose projected rest is nearer 0 than the first rung closes. From the rail's 304 px
that is a drag of about 150 px toward the edge.

Is 11.1.1's strip itself a fault, G-2's stub? It is G-2's stub for a sheet that unmounts.
Here the sheet stays open, and the strip is the reader's handle on it. Confirmed.

The fix is at the root: the engine closes only when the host does. On a release to 0 it
asks, and keeps the finger's speed for the close the host's answer starts (`flung`, as it
does now). If the dialog is still open once the host's answer has rendered, the engine
settles back to the seated rung. Home Assistant's sheet then stays until its act lands, as
its header says, and keyframes.js's rail returns to its peek. Then:

- add the two cells (a held non-modal side sheet and a held modal bottom sheet) to the
  witnesses, both engines;
- add a gate step: hold the phone sideways on the keyframes.js controls rail, fling it
  toward the right edge, and it comes back to where it rested.

#### 2. A leg that replaces a running one stands still before it moves

**First judgement.** Every leg holds its first sample until the next frame (`travel.ts`,
`playTravel`: `pause()`, then `play()` in a `requestAnimationFrame`), and a played animation
starts its clock on the frame after that. The record gives the reason for an open from past
the edge: in WebKit the clock started before the box was first painted. The same hold runs
when a leg replaces one that is running, where the box is already painted and moving:

- a turn: Escape during the open, or the trigger during the close;
- a re-aim: a rung written during the open.

`critic-r5.mjs reverse` reads the non-modal right detented sheet at 1440 by mouse, its px
on screen on each frame:

| route | engine | 11.1.1: frames around the turn (px) | cure: the same |
|---|---|---|---|
| Escape 160 ms into the open | chromium | 425, 515, 636, 632, 479, 381 | 478, 601, 739, **739, 739**, 662, 553 |
| | webkit | 597, 675, 736, 788, 804, 776, 721 | 584, 656, 723, **723**, 748, 743, 697 |
| the trigger 160 ms into the close | chromium | 733, 583, 275, 253, 386, 459 | 779, 680, **680, 680**, 585, 615, 772 |
| | webkit | 309, 258, 206, 174, 162, 150, 140, 167 | 312, 258, 235, 229, **229**, 210, 224, 273 |

In Chromium, 11.1.1 turns the box on the next frame. The cure moves it 138 px in the frame
before the Escape, then stands two frames before it turns. On the trigger the cure stands two
frames, goes on out 95 px, and then turns. In WebKit, 11.1.1 carries the box's speed through
the turn. The cure stands one frame, then steps on the way it was going (25 px after the
Escape, 19 px after the trigger) before it turns. The unit test "turns a reopen during the
close from where the box stands" checks the first keyframe, not when the slide starts.

The re-aim (`critic-r5.mjs reaim`: atlas's entity sheet, whose host lowers its rung three
frames after the open) stands two frames at 3 px from the edge in Chromium, against 11.1.1's
one. In WebKit both trees stand one frame there. It is hardly seen at 3 px. But a host that
fits its rung later in the open, as Home Assistant's `fit` does on each change to the body's
size, would meet the same stand mid-screen.

**Second judgement.** Are they visible? Two frames at 60 Hz are 33 ms of a box stopped in
flight between steps of 100 px and more. In WebKit the one frame is followed by a step the
old way after the reader has turned the sheet. The owner's law asks every motion to carry
its weight through a turn.

Is it Chromium's software lane, where my `reverse` lane ran? No. WebKit stands too, and the
hold is in the code: one frame for the held first sample and one for the pending play. It
does not depend on raster.

Is the held sample needed for a turn? Its reason is a box's first paint, and a turned box
has been painted. Confirmed.

The fix: hold the first sample only for a leg that starts wholly past its edge. A leg that
replaces a running one plays at once. Then add the turn and the re-aim to the frames lane,
in both engines.

### Checked and holding

- **Item 1, the inset drawer.** The `exits.mjs` rows above. My `turn` lane opens the drawer
  at 390x844, where atlas's rule does not apply and the sheet is flush, then turns the
  viewport to 844x390, where the rule sets it in, and closes it by Escape. On 11.1.1's last
  frame it shows 20 px, 4.83 %, in Chromium and 32 px, 7.76 %, in WebKit. The cure shows
  0 px in both, and 0 px on 11.1.2 in Chromium. Limit 17's turned phone is read here, and the
  gap read at the close is what holds it.
- **Item 2, the slide.** The frames and stall rows above.
  - The frost sampler: my `halo` lane reads the sampler's leading edge against the plate's on
    every frame of both legs, the right detented sheet at 1440 and the tall bottom one at
    390. In Chromium the largest gap is 0 px on the cure, on 11.1.1 and on 11.1.2, so the pin
    and its keyframes keep the sampler on the plate. WebKit's tall bottom sheet reads 3.5 px
    on the cure against 0.1 on 11.1.1 (note 8).
  - A press on the plate mid-open (`grab`, a mouse on the header 150 ms after the open)
    stops the box where it stands, 0 px from the frame before, and holds it under the
    pointer, in Chromium and in WebKit. 11.1.1 jumps 13 px and 23 px there. That is the press
    half of limit 16, read in a browser.
  - A pinch zoom: my `zoom` lane pinches to 2.48x about the foot, so the visual viewport
    shows the lower half (offset 503). Chromium's `innerHeight` stays 844, and both
    detented sheets leave wholly on both trees, 0 px in the visual viewport on the last
    frame (note 1 for iOS).
- **Item 3, the lock.** The rtl rows above. On the cure the right side is padded 15 px in
  either direction, and the centred block stays at 632.5, where 11.1.1 moves it to 640.
- **On 11.1.2.** With 11.1.2's modal layer order, its frost sampler's z-index and its focus
  hand-off, the portal still renders the scrim, the plate and the sampler as siblings in that
  order. The detented scrim does not cut, and the sampler follows the plate. So the slide
  finds its parts there.
- **keyframes.js's fade.** Its upright sheet arrives and leaves by its own Web Animation on
  the plate's opacity. Glass's slide animates `transform` and cancels only its own
  animation, so the two compose. keyframes.js sets no `transform` on its detented plate,
  and neither do atlas and Home Assistant on theirs (Home Assistant's one `translate` is on
  its centred dialog). value.js and daraksha mount no detented sheet (limit 15).
- **The notes the brief named.**
  - The rail held for the page's life: read on the site.
  - The atlas lane's GL-11 gutter line: withdrawn in the record.
  - The atlas lines for each DD-3 claim:
    - `.cp-drawer__body` at 663-669 on `da0528f` and 672-678 on `41ef60d`;
    - `overflow: visible` at 610 on `41ef60d`, from `943293d`, and at 610 on `u/s24-atlas`
      (now `0adfdff`).
- **MB-07.** The scope's line is amended as ruled, and the note names the two ways to a
  dimmed strip.

### Notes (not blocking)

1. **The travel reads `innerWidth` and `innerHeight`** (`travel.ts`, `travelOf`;
   `motion.ts`, `sheetEdgeGap`), while the box is laid out against the layout viewport.
   Chromium reports the layout viewport there under a pinch zoom (read above). WebKit on
   iOS has long reported the visible width as `innerWidth` under a pinch zoom. If it does
   the same for `innerHeight`, a detented sheet closed on a zoomed page stops short of the
   edge by the part that is out of view. Unread. `documentElement.clientWidth` and
   `clientHeight` stay put under zoom, and reading them settles the question.
2. **The path is cut at three seconds** (`MAX_STEPS`). Above a site `--motion-tempo` of
   about 7.2, the `bloom` row first reaches its end later than that, and the last sample
   then jumps to the end. No consumer I read sets a tempo above 1.
3. **The ruling's "script driving the box only while a finger holds it"** is met for the
   open and the close, the two legs the ruling names. These still resize the box from
   script on every frame (`settle`):
   - a release onto another rung;
   - the grip's keys;
   - a host's rung written after the open has landed;
   - the way back from a parked sheet (item 1).

   The record says so ("Script moves the box only under a finger and on a rung change").
4. **A leg that cannot find its plate lands at once, and says nothing** (`slide`, `start`:
   no parts after one more frame). No case here reached it. A warning in development would
   make it loud.
5. **atlas's entity sheet leaves at once, on both trees.** It mounts its SheetContent under
   `v-if="item"`, and its close clears the selection (`EntityDetail.vue:313-323` on
   `u/lv-atlas`), so the sheet unmounts in the frame it closes. The note's "at most 1 % of it
   is still showing" is glass's side of that frame. atlas should hear that this sheet goes in
   one frame until it keeps the item through `leave-finished`.
6. **repin-ink's patch fails one hunk on 11.1.2 on its own** (`ConfiguratorLayer.vue`, a
   file the overflow commit changed). It shares no file with this patch, but the record's
   repin-ink row reads it on 11.1.1 only.
7. **The note's "In my readings of 11.1.2"** rests, in the record, on 11.1.1 with the patch.
   My reads of 11.1.2 with the patch agree, so the sentence stands. The record should name
   the tree each table was read on.
8. **WebKit's frost sampler leaves the plate by 3.5 px on the tall bottom sheet** (`halo`:
   3.5 px on the open and 3.4 px on the close; 11.1.1 reads 0.1 px). My lane kept only the
   largest gap, so I cannot say whether it is a lag in motion or an offset at rest. The
   record gives the sampler the plate's keyframes, which predicts 0 px, as Chromium reads.
   The right sheet at 1440 was not read in WebKit on the cure: its trigger click timed out
   after 30 s (note 9). The frames lane should log the gap on each frame in WebKit before the
   gate.
9. **The cure's WebKit runs were slower in four lanes**, each run straight after 11.1.1's:
   - `halo`: 4.5 min against 12 s;
   - `reaim`: 15 min against 10 s;
   - `exits.mjs`: 17.5 min against 6.3 min;
   - `witness-r7 frames`: two cells in 13 min when the guard ended it, against four cells in
     8.7 min.

   `rail`, `held`, `reverse`, `grab` and `turn` took the same time on both trees. The frames
   lane on the cure has one gap over 40 ms in six runs, so the page did not look starved.
   Other runs held the machine's load at 27 to 35. I did not find the cause. A run of
   `reaim` alone in WebKit on a quiet machine, with each step's time logged, would show
   whether the slide costs the page's main thread.

### Not run

- No iPhone, no Safari, no iPad, no touch laptop, no Android and no Firefox.
- No finger swipe in WebKit. The `rail`, `held` and `grab` lanes drag with a mouse in both
  engines, on the pointer path the engine takes for a finger.
- In WebKit: the `rtl` lane, the frames lane's two bottom cells on the cure, every lane on
  11.1.2, and `zoom`. The guard ended the chain at its limit (above). The record's own WebKit
  runs of `rtl` and of the four frames cells hold, and I read their data (`data/r7/`).
- `rail` on 11.1.2, in either engine.
- The stall lane on 11.1.2, and in WebKit, which has no screencast; the record's video lane.
- The record's `probe.mjs`, `modal.mjs`, `nested.mjs` and `cuts.mjs` batteries. This round
  changes nothing they read outside the sheet's slide and the lock's side.
- No consumer page on the cure. keyframes.js's rail, Home Assistant's held sheet and
  atlas's entity sheet are read through cells shaped like them.

### My trees

I deleted `trees/k5-comb` (167M) once the application check was read, and `trees/k5-plain`,
`trees/k5-cure` and `trees/k5-1112` (15M each) once their readings were taken. Each has a
line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/k5-apply.log` stays with the record.

## Round 6 of the cure: the critic (2026-11-29)

Critic: claude-opus-5-5. I did not write the cure. The brief this seat was handed is the
fifth round's (the fourth round's critic's three items and the orchestrator's two rulings),
while the record has moved on to its sixth round, which keeps the fifth round's cures and
answers the fifth round's critic. So I read the sixth round's patch against both: what the
fifth round's brief asked, and the fifth round's critic's two items.

I read ROOT.md's sixth-round section in full and its fifth round's; this file's earlier
rounds; `cure.patch` (sha256 `468189f6…1a70`, 24 files) against `cure-round5.patch` (three
files differ, `sheet/detents/use.ts`, `sheet/detents/travel.ts` and
`tests/components/sheet/sheet-travel.test.ts`, as the record says); NOTE-atlas.md; the
scope's O-440 section (MB-07's line as amended) and its O-441 section; and the harness
(`witness-r8.mjs`, `hosts-r8/`, `exits.mjs`, `witness-r7.mjs`, `summarize-r8.py`). I read
the consumers read-only:

- atlas on its live line `u/lv-atlas` (`da0528f`) and its newest lane `u/n30-atlas`
  (`fe02e0b`). No `origin/master` of atlas's holds these files: `~/Programming/atlas`, whose
  worktree the live line is, stands at `e46ec71` (2026-07-16), and sci-report at `bbcbd503`
  (2026-09-23).
- keyframes.js at `origin/master` (`9ede803f`; it pins glass 11.1.0).
- Home Assistant on `hassio-config` `master` (`a6981b17b`); its `origin/master`
  (`a820751bb`, 2026-07-05) has no `tiles/sheet.ts`.
- value.js (`ad3a4df63`), fourier-analysis (`8fa4188`), daraksha (`c2d0bb8`) and gaggle
  (`648b2b0`) at `origin/master`. None mounts a detented sheet.

I changed no source and staged nothing.

### Verdict: holds after fixes

What the fifth round's brief asked holds on my trees in both engines, and so do the two
cures this round adds:

- atlas's inset drawer starts and leaves wholly past its edge: on `exits.mjs`, every cell
  and route shows 0 px on the open's first frame and 0.00 % on the last, on the cure and on
  11.1.2 with it, in Chromium and WebKit;
- the detented sheet slides whole at its size and shows none of itself on its first frame or
  its last (the frames lane, Chromium on the GPU lane);
- a sheet whose host refuses a release toward the edge comes back to its rung (keyframes.js's
  rail and Home Assistant's held sheet, the record's `held` lane read again, cell for cell);
- a turn mid-slide moves on the next frame with no stand (the record's `turn` lane, read
  again).

The patch applies alone to `release/11.1.1` and to `release/11.1.2` at `952126cf2`, and beside
the other lanes' current patches as the record says.

Two items block, both in the sixth round's release toward the edge and in what follows it:

1. The engine reads the host's answer one render after it asks. A host that closes a
   moment later is read as one that refuses, so its sheet turns back up against the finger
   and then leaves. keyframes.js's upright sheet does that on every flick (the record
   measured it and left it to the orchestrator). atlas's data viewer and glossary on a phone
   close by going Back, which lands later still on a slow phone.
2. A close that starts while the box grows toward a higher rung stands still for one to
   five frames before it falls, where 11.1.1 carries the growth into the close.

### What I ran

Three plain trees under `trees/`, each with `node_modules` linked from the main checkout:

- `k6-plain`: a `git archive` of `release/11.1.1` at `82d8691c8`, less `docs/`,
  `tests/docs/` and `tests-visual/`;
- `k6-cure`: the same with `cure.patch`;
- `k6-1112`: `release/11.1.2` at `952126cf2`, the same way, with `cure.patch`.

`build-k6.sh` builds into each the record's page (`?ps=1`), the build's hosts page (`?r8=1`)
and a page of mine (`critic-r6/`, `?k6=1`) with two host shapes the record's pages lack.
Every run went through the guard. The WebKit run used `--exclusive webkit` and waited about
50 minutes for the lock; I added the `settle` lane to the end of its chain while it waited
(bash reads a script as it runs it), and ran that lane in Chromium after it. No run was
refused or stopped. The engines were Playwright's Chromium headless shell 149.0.7827.55 and
its WebKit 26.5, one browser per run and a new context per cell. Where a lane says GPU,
Chromium ran on ANGLE Metal, and every cell recorded `ANGLE (Apple, ANGLE Metal Renderer:
Apple M5 Max, Unspecified Version)`. The other Chromium lanes ran on its software renderer.

My reads are these, with data in `harness/data/k6/` and logs in `harness/logs/k6/`:

- `critic-r6.mjs`, lanes `hist`, `histcpu`, `fling`, `settle` and `idle`;
- the record's `witness-r8.mjs` (`held`, `turn`), `exits.mjs` and `witness-r7.mjs frames`;
- `batch-k6.sh`, `chain-k6.sh` and `combine-k6.sh` to run them;
- `summarize-k6.py` for my lanes' tables. The record's `summarize-r8.py`, pointed at
  `data/k6/`, gave the exits and frames tables.

| What | Result |
|---|---|
| `patch -p1 -F0` of `cure.patch` on the 11.1.1 archive | clean, no offset |
| the same on the 11.1.2 archive (`git apply --check -v`) | clean; 15 hunks at an offset: DialogContent.vue 2 (1 line), SelectContent.vue 1 (19), SheetContent.vue 7 (1 to 13), `sheet/styles.css` 5 (3 to 27) |
| beside each lane's current patch, on 11.1.1 and 11.1.2, each order (`combine-k6.sh`, `logs/k6/combine.log`) | dock-frames' applies either way and gives the same tree; repin-leave's fails seven hunks in five files in each order (DialogContent.vue 1, Popover.vue 1, PopoverContent.vue 2, SheetContent.vue 2, `detents/use.ts` 1), the hunks the record names; repin-ink's applies to 11.1.1 either way |
| `vue-tsc --noEmit -p tsconfig.src.json` | clean on `k6-cure` and `k6-1112` |
| `sheet-travel`, `root-scroll-lock` and `sheet-motion` unit files on `k6-cure` | 29 of 29 pass |
| full vitest, two workers | `k6-cure`: 2454 passed, 40 failed of 2512; `k6-1112`: 2456 passed, 40 failed of 2514. The 40 are the record's plain tree's (`logs/r7/vitest-plain.fails`) and the fifth round's critic's 11.1.2 list (`logs/k5/vitest-1112.fails`), test for test |
| the record's mutation logs (`logs/r8/mutant-use.log`, `mutant-travel.log`) | each new test fails on the fifth round's file, as the record says |
| register lint, ROOT.md's sixth-round section and NOTE-atlas.md | clean |

The lanes' patches I applied are the ones on disk at 12:01, copied with their sha256 into
`logs/k6/`: dock-frames' `cure-11.1.2.patch` (`3536bc14…7f26`, 10:49), repin-leave's
`cure.patch` (`10e4eaf9…3fc2`, 12:00) and `cure-release-11.1.2.patch` (`a63c69ce…c710`,
11:50), and repin-ink's (`80f404b2…ba77`). The record names the copies it took at 10:20
(`3d738bf8…`, `9c318fa1…`, `47fb857e…`). Dock-frames' and repin-leave's have changed
since, and the results are the same with the current ones. With dock-frames' patch beside
this one, `exitClock.ts` holds both dock-frames' "one 30 Hz frame" (its lines 9 and 13) and
this patch's "at most one 60 Hz frame per frame" (line 71), as the record says it would.

The record's own lanes, read again on my trees:

| lane | engine | 11.1.1 | cure on 11.1.1 | cure on 11.1.2 |
|---|---|---|---|---|
| `exits.mjs` (18 cells): open's first frame; last frame seen at most; scrim | chromium | the record's `data/r7/` (not run again) | 0 px; 0.00 %; no cut, every cell and route | the same |
| | webkit | the record's `data/r7/` | 0 px; 0.00 %; no cut | the same |
| `witness-r7 frames` (4 cells, 3 runs) | chromium GPU | side sheets 42 px first and last (4.17 %); the box shrinks on the close (1008 to 42, 760 and 591 to 171) | holds its size; 0 px first and last | not run |
| `witness-r8 held`: px 1.5 s after (rest) | chromium | rail-peek 42 (304), held 0 (422) | rail 304, held 422, its scrim 0.5 | the same |
| | webkit | rail-peek 42, held 0 | rail 304, held 422 | the same |
| `witness-r8 held`, kf-upright: frames rising with a tenth shown; gone after | chromium | 0; 549 ms | 19; 624 ms | 21; 629 ms |
| | webkit | 0; 559 ms | 10; 640 ms | 10; 635 ms |
| `witness-r8 turn` (3 cells, 3 runs): frames standing after the turn | chromium GPU | 0 | 0 | 0 |
| | webkit | 0 | 0 | 0 |

### The blocking items, each judged twice

#### 1. A host that closes a moment after its render sees its sheet turn back up first

**First judgement.** On a release that resolves to 0 the engine asks the host to close,
waits one `nextTick`, and if the dialog is still open seats the rung spring at the finger's
speed and settles to the seated rung (`detents/use.ts`, `onPointerup`, lines 427-443 of the
cured file). A close that lands after that tick finds the box on its way back up. `leave()`
then slides it out at the size it has grown to, starting with the spring's upward speed
(`rate = flung ?? spring?.velocity`, with `flung` already cleared), so the box climbs before
it falls.

Two consumers close after their render:

- **keyframes.js's upright phone sheet** (`ControlsPaneWrapper.vue` on `origin/master`,
  212-219, 685-687, 720-812). Asked to close, it keeps the dialog open while it fades the
  plate for 180 ms, then closes a frame later. The record's `kf-upright` cell reads it, and
  I read it again: 19 to 21 frames rising with more than a tenth of the plate shown in
  Chromium, 10 in WebKit, on the cure and on 11.1.2 with it; none on 11.1.1. That is every
  flick of the controls sheet on an upright phone.
- **atlas's data viewer and glossary on a phone** (`DataDialog.vue:134-162` and
  `GlossaryDialog.vue:108-135` on `u/lv-atlas`, the same on `u/n30-atlas`). Each is a modal
  bottom sheet with detents `[1]` whose open state follows the URL. Its close goes Back
  (`useViewParams.ts`, `popParam`: `window.history.back()` when the reader opened it), so
  `open` turns false at the `popstate`, a later task.

`critic-r6.mjs hist` mounts atlas's shape (`critic-r6/Critic.vue`, `c=hist`): the sheet
pushes a history entry, and its close goes Back. The same host answering by a timer gives
the delay by hand. The header is dragged 420 px down in six 16 ms steps at 390x844 and let
go; every frame is read. "Climb" is how far the plate rises above its lowest point after the
release before it goes:

| cell | engine | tree | host's delay ms (runs) | frames rising (runs) | climb px (runs) |
|---|---|---|---|---|---|
| Back, a finger | chromium | plain | 1, 0.9 | 0, 0 | 0, 0 |
| Back, a finger | chromium | cure | 1.2, 5.4 | 0, 1 | 0, 4 |
| a 30 ms answer, a finger | chromium | plain | 31.4, 31.3 | 0, 0 | 0, 0 |
| a 30 ms answer, a finger | chromium | cure | 31.3, 32.2 | 3, 3 | 56, 59 |
| a 50 ms answer, a mouse | chromium | plain | 50.8, 51.2 | 0, 0 | 0, 0 |
| a 50 ms answer, a mouse | chromium | cure | 51.2, 50.6 | 6, 6 | 127, 123 |
| a 50 ms answer, a mouse | chromium | c1112 | 52.5, 50.8 | 4, 6 | 143, 122 |
| Back, a mouse | webkit | plain | 9, 5 | 0, 0 | 0, 0 |
| Back, a mouse | webkit | cure | 4, 4 | 0, 0 | 0, 0 |
| a 30 ms answer, a mouse | webkit | cure | 34, 30 | 2, 1 | 58, 29 |
| a 50 ms answer, a mouse | webkit | plain | 53, 54 | 0, 0 | 0, 0 |
| a 50 ms answer, a mouse | webkit | cure | 53, 51 | 3, 2 | 129, 74 |
| a 50 ms answer, a mouse | webkit | c1112 | 51, 50 | 2, 2 | 88, 58 |

The full table, with answers at 0 and 16 ms, on the next frame, and the non-modal arm, is
`summarize-k6.py hist`. A 16 ms answer climbs 0 to 22 px on the cure and on 11.1.2 with
it; an answer on the next frame does not climb.

On this desktop, Back lands within 1 to 9 ms, which is mostly inside the window the engine
waits through. On a phone it lands later. `histcpu` runs atlas's Back-routed cell with
Chromium's CPU slowed four times (atlas's films' rate), eight runs by a finger and eight by a
mouse:

| tree | input | Back's delay ms (8 runs) | climb px (8 runs) |
|---|---|---|---|
| plain | finger | 35.9, 3.7, 4.3, 3.7, 29.1, 56.6, 13.6, 2.6 | 0, 0, 0, 0, 0, 0, 0, 0 |
| plain | mouse | 15.6, 26, 17, 35.1, 36.7, 21.4, 22.6, 31.2 | 0, 0, 0, 0, 0, 0, 0, 0 |
| cure | finger | 3.9, 37.2, 57.2, 5.4, 5.5, 5.3, 79.5, 5 | 0, 56, 158, 0, 0, 0, 211, 0 |
| cure | mouse | 50.6, 56.3, 26.3, 24.5, 37.1, 11.3, 10.2, 25.2 | 95, 122, 1, 0, 91, 0, 0, 3 |

In six of sixteen runs the plate the reader flicked down climbs 56 to 211 px first. In the
worst, a finger lets go at 424 px moving down, and the frames read `424 424 429 487 508 567
602 635 629 592 510 431`, then out. On 11.1.1, with the same delays, it goes straight down
every time (`424 424 424 424 395 355 341 298 …` for a 56.6 ms Back).

**Second judgement.** Is this the record's limit 19, already stated? In part. Limit 19 says
"a host that answers later than its own render (an await before it closes) has its sheet
settle back first and leave from its rung when it closes". It names no consumer, and the box
does not reach its rung: it turns partway, against the finger, and leaves from there.
keyframes.js's case is in the record, routed to the orchestrator, with keyframes.js's change
as the cure. atlas's case is not, and atlas cannot answer inside the render: Back is
asynchronous in every engine, and every site that closes an overlay through its history
(atlas's two sheets, a router's back) has the same shape.

Is 11.1.1 better here? Yes. It reads no rise at any delay in either engine, since its
release ran the scalar on toward the edge whatever the host said.

Is the cell faithful? The history push and the Back are atlas's own (`popParam`), and the
timer cells only set the delay. atlas's two sheets also unmount their content in the render
that closes them (`v-if="entry"` and `v-if="open"`). So on a phone today they vanish at the
`popstate` from wherever they stand, on 11.1.1 and on the cure alike, and on the cure after
they have started back up. The note names the entity sheet alone as one that goes in a
frame. Confirmed.

The fix: the engine must stop reading a refusal from the host's state after one render.
There are two ways at the root, and the orchestrator chooses.

- The release toward the edge leaves at the finger's speed, as the fifth round's did. If
  the dialog is still open when the slide lands, the sheet comes back from its edge to its
  seated rung instead of parking. A host that closes while the slide runs (Back, a timer,
  keyframes.js's fade) gives one motion out. A host that never closes gives a sheet that goes
  and comes back.
- Or a declared refusal: SheetContent takes the `dismiss` rung DialogContent has. A `locked`
  sheet resists a pull past its first rung and asks nothing, as UIKit's
  `isModalInPresentation` does. Home Assistant passes `locked` while an act is in flight, as
  it already does on its centred dialog, and keyframes.js's rail locks its peek. Every other
  release toward the edge leaves. This adds a prop to SheetContent in a patch release.

Either way, add to the held lane a Back-routed host and a host that answers at 30 and 50 ms,
in both engines and at 4x CPU in Chromium, red on this patch and green on the cure. Restate
limit 19. Tell atlas that its viewer and glossary go in one frame for the reason its entity
sheet does, with the same ask.

#### 2. A close that starts while the box grows toward a higher rung stands still first

**First judgement.** When no slide runs, `leave()` slides the box out at the size it has
(`at = t.value`) from `q = 1`, at the rung spring's speed. If the box is growing, that speed
points toward open. The sampled path is held inside [0, 1] ("the box never rises past its
rest"), so every sample the spring spends above 1 is held at 1, and the box stands at its
size until the spring turns. 11.1.1's scalar close carries the growth on and then turns.

`critic-r6.mjs settle` uses the hosts page's entity-sheet cell with no write of its own: a
non-modal bottom sheet at `[0.5, 1]` resting at 0.5. The grip's ArrowUp, or a flick up on
the header, sends it toward 1, and Escape follows. Frames standing before the first fall,
two runs per cell:

| cell | engine | plain | cure | c1112 | the cure's frames around the Escape (run 1) |
|---|---|---|---|---|---|
| ArrowUp, Escape 60 ms later | chromium, a finger | 0, 0 | **2, 2** | **1, 2** | 484 511 559 612 \| 638 638 638 580 514 |
| ArrowUp, Escape 120 ms later | chromium | 0, 0 | 0, 0 | 0, 0 | |
| a flick up, Escape 40 or 100 ms later | chromium | 0, 0 | 0, 0 | 0, 0 | |
| ArrowUp, Escape 60 ms later | webkit, a mouse | 0, 0 | **1, 1** | **1, 1** | 422 443 485 533 \| 578 578 568 526 |
| ArrowUp, Escape 120 ms later | webkit | 1, 0 | 0, 0 | 0, 0 | |
| a flick up, Escape 40 or 100 ms later | webkit | 0, 0 | 0, 0 | 0, 0 | |

Item 1's late answers meet the same hold, and longer, since the box is then rising fast. In
`hist`, Chromium's frames read `424 409 431 453 479 479 479 479 479 479 476 458 …` for a
30 ms answer (five frames held), and WebKit's read `424 400 428 471 529 529 529 506 …` for a
50 ms one (two). 11.1.1 holds none in either lane.

**Second judgement.** Is it the apex of a turn, which the record's stall rule does not
count? A turn has one frame at its top at most, and 11.1.1 shows exactly that: no hold in
Chromium, and one equal frame in one WebKit run. The cure holds two frames in Chromium in
every run of that cell, and up to five in item 1's case. This is the class the fifth round's
critic's item 2 found and this round cures for a slide replaced by a slide. A rung change
replaced by a close is left. It is narrower than item 1: it needs a close within about
100 ms of a rung change upward (a flick up and a tap on the strip, the grip's key and
Escape, or item 1's late answers). Confirmed.

The fix: a close from a box that the rung spring is growing carries the growth. Seat the
slide at the size the spring's path reaches at its turn, and start the path below rest at
`t / apex`, so the rest of the growth plays as the slide's rise, on the compositor, and the
turn follows. The box shows the same part of itself on the frame the slide starts. Then add
this cell to the turn lane, in both engines.

### Checked and holding

- **A close from rest on a page that has stood still** (`idle`, three runs per tree). At the
  Escape the timeline reads 5 to 19 ms behind the page's clock in Chromium and 3 to 5 ms in
  WebKit, so it is the last frame's time, not a stale one. The close's animation starts
  there with its current time 0. Its first painted frame shows 0 to 23 px of travel in
  Chromium and 4 to 5 px in WebKit, as on 11.1.1. So setting the start time to the
  timeline's time starts no close part-way through its path.
- **The refused close, in both engines** (`held`, above): the rail returns to its peek with
  its grip in reach, and Home Assistant's held sheet to its rung with its scrim at 0.5,
  taking the page's click, as the record says. keyframes.js's `kf-upright-now` cell (a host
  that closes at once) leaves in 68 to 101 ms with no rise.
- **G-2 and the inset drawer** (`exits.mjs`): on the cure and on 11.1.2 with it, in both
  engines, every cell and route shows 0 px on the open's first frame, 0.00 % on the last
  frame and no scrim cut. Chromium's software lane still shows the side detented sheets
  falling 0.35 to 0.43 of the plate between two frames; the frames lane on the GPU lane shows
  none over 0.10.
- **What atlas's other sheets do on a release toward the edge.** The filter drawer
  (`FilterPanel.vue:112-117`, its sync watch at 93-110) and the entity sheet
  (`EntityDetail.vue:313-323`) close inside the request, so the sixth round's rule leaves
  them as the fifth round's did. Home Assistant's sheet closes inside the request unless
  `held` (`tiles/sheet.ts:472-476`). Its write-back of the rung is the rung it holds, which
  `watch(detentModel)` does not emit, so its "moved" flag stays as it was.

### Notes (not blocking)

1. **A hard fling on a refused sheet leaves the screen for a moment.** In `fling` (the rail
   flung 300 px in two steps, the held sheet 380 px), the rung spring carries the box past
   0: `--detent-t` reaches -0.017 to -0.083, and the box shows 0 px for 2 to 5 frames in
   both engines before it comes back. 11.1.1 kept the rail at its 42 px floor. iOS never
   takes a refused sheet off screen. Item 1's first fix makes this moot. With the second,
   hold the return at 0.
2. **The record's offsets on 11.1.2.** SheetContent.vue's hunks move 1 to 13 lines (the
   record says 1 to 7), and `sheet/styles.css`'s 3 to 27 (it says 3 to 20).
3. **The lanes' patch hashes** in "Applying it" are the 10:20 copies. Both dock-frames' and
   repin-leave's patches have changed since (above), and the record's results hold with the
   current ones. Name the copies read.
4. **NOTE-atlas.md's release paragraph** ("if you keep it open, it settles back to its height
   from where the finger let go") is right for a refusing host. Once item 1 is ruled, it
   should say what a Back-routed close gives. Its list of sheets that go in one frame wants
   the viewer and the glossary (item 1).
5. **The hosts page's `kf-upright` setter** never writes keyframes.js's fact back to true,
   where keyframes.js's own does (`emit("setControlsPanelOpen", !closes)`). The settle-back
   writes the rung the model already holds, which emits nothing, so the cell's reading
   stands. A refused release that settled to another rung than the model's would reopen
   keyframes.js's controls, and the cell could not show it.

### Not run

- No iPhone, no Safari, no iPad, no touch laptop, no Android and no Firefox. Back's delay on
  a phone is read only through Chromium's 4x CPU.
- No finger in WebKit; `hist`, `settle` and `fling` used a mouse there.
- `exits.mjs` on 11.1.1 (the record's `data/r7/` holds it; its plain tree's `src` and `tests`
  are this one's), the frames lane in WebKit and on 11.1.2, and the stall, halo and re-aim
  lanes.
- The record's `probe.mjs`, `modal.mjs`, `nested.mjs` and `cuts.mjs` batteries. This round
  changes nothing they read.
- Any tree with repin-leave's patch beside this one: seven hunks fail in each order.
- No consumer page on the cure. atlas's viewer, keyframes.js's sheets and Home Assistant's
  held sheet were read through cells shaped like them.

### My trees

None is deleted. Claude Code's permission check refused each removal I asked for (`rm -rf`
of `trees/k6-comb`, of its `dfcheck` folder, and of `trees/k6-plain`), and I did not try
another way. They should be deleted, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`:

- `trees/k6-comb`, 7.1 GB. Its `dfcheck/` (6.8 GB) is a whole archive of `release/11.1.1`
  with its `docs/`, made by mistake while I found why dock-frames' patch would not apply to an
  archive of `src` and `tests` alone (it also patches `scripts/` and `tests-visual/`). Its
  `r2/` (165 MB) holds the twenty application-check archives, read into
  `logs/k6/combine.log`, and the rest is the first pass's `src`-and-`tests` archives.
- `trees/k6-plain`, `trees/k6-cure` and `trees/k6-1112`, 15 MB each, every reading taken.

`trees/k6-apply.log` stays with the record.

## Round 7: the iPhone gate where `cure.patch` changes it (the build, 2026-11-29)

Written by the seventh round's build seat, not by a critic. The orchestrator ruled that the
detented sheet's compositor slide leaves 11.1.2, so `cure.patch` is the sixth round's cure
without it and `slide.patch`, over it, carries the slide to 11.2.0 (ROOT.md, "The cure's
seventh round"). The gate in that section replaces the sixth round's. Four steps change,
each because a detented sheet on 11.1.2 moves by 11.1.1's motion:

- **Step 8.** The drawer and the sheet that rests at several heights rise into place at the
  height they rest at, and as they close they shrink toward the foot to their header and
  buttons and slide out past the edge with them. The dim behind them fades in from nothing
  and out to nothing. The sixth round's "slide in and out whole, at the height they rest
  at", with its frosted edge travelling with the sheet, is the slide's, and moves to 11.2.0's
  gate with `slide.patch`.
- **Step 14** adds the side sheet that rests at several heights: it grows in from past the
  edge and narrows out past it, with no strip left at the edge before it goes.
- **Step 16.** keyframes.js's rail, let go toward its edge, folds to its narrow strip at the
  edge as it does today, with its grip in reach, where the sixth round's came back to where
  it rested.
- **Step 17.** keyframes.js's upright sheet goes down as it fades and is gone; nothing of it
  rises.

The sixth round's two blocking items were both in the slide, so on `cure.patch` they have
no code to stand on; ROOT.md's seventh round reads the cells this file's round 6 named (the
Back-routed host, the 30 and 50 ms answers, 4x CPU in Chromium, the close while the box
grows) on both patches, against 11.1.1.

## Round 7 of the cure: the critic (2026-11-29)

Critic: claude-opus-5-5. I did not write the cure.

What I read:

- ROOT.md's seventh round in full (lines 12 to 932) and its earlier rounds.
- This file's earlier rounds, the build's round-7 gate section included.
- `cure.patch` (sha256 `7a11849e…b9c0`, 20 files) and `slide.patch` (`dacdf50b…dc3d`), as the
  record names them.
- `cure.patch` against `cure-round6.patch` (`468189f6…`), file by file, with line numbers
  set aside:
  - 11 files' hunks are the same;
  - 6 differ: `ModalScrim.vue` (it drops the sixth round's `data-slot`), `SheetContent.vue`,
    `sheet/motion.ts`, `sheet/styles.css`, `exitClock.ts` and the two sheet test files;
  - 4 are gone: `detents/use.ts`, `detents/travel.ts`, `sheet-travel.test.ts` and
    `tests/setup.ts`.

  This is as the record says.
- NOTE-atlas.md.

I read the consumers read-only:

- atlas on its live line `u/lv-atlas` (`0adfdff`). sci-report's `origin/master` (`bbcbd503`,
  2026-09-23) holds neither `FilterPanel.vue` nor `EntityDetail.vue`.
- keyframes.js at `origin/master` (`67654b86`).
- Home Assistant on `hassio-config`'s `master` (`68f8fdbce`). Its `origin/master`
  (`a820751bb`, 2026-07-05) has no `tiles/sheet.ts`.
- value.js (`b447e4304`), fourier-analysis (`8fa4188`), daraksha (`b32d598`) and gaggle
  (`648b2b0`) at `origin/master`. None of them mounts a detented sheet.

I changed no source and staged nothing.

### Verdict: holds after fixes

These claims hold on my trees in headless Chromium 149.0.7827.55, in its default shell:

- **The page holds by touch.** By a finger, upright (390x844) and sideways (844x390), every
  non-modal surface holds the page: the Select, the dock's Select, the menus, the popovers
  and both drawers. On 11.1.1 a swipe beside each of them moves the page by 270 to 340 px.
  Their lists still scroll.
- **The exits.** Every Sheet's last frame shows 0.00 % of it, against 0.40 to 6.19 % on
  11.1.1. The side detented sheets and the inset sheets start at 0 px, against 42 px and
  20 px. No exit route cuts the scrim; on 11.1.1 the routes of three cells do.
- **The frost sampler.** It follows the side plate's new translate past its edge to within
  0.1 px on every frame.
- **The page's width.** It holds under the lock in both directions.
- **The engine's lanes.** The held, late-host and settle lanes read as they do on 11.1.1,
  whose engine this is.

Where the patch applies:

- alone, to `v11.1.1` (`82d8691c8`) and to `release/11.1.2` at `980ecba68`;
- beside dock-frames' and repin-ink's patches, in either order, with the same tree.

tsc is clean on both.

Two items block:

1. **The scrim's floor follows the live lowest rung while the sheet rises.** Home
   Assistant's phone sheet moves its lowest rung as its body lays out. A body that arrives
   during the rise therefore steps the dim by up to 0.19 in one frame. 11.1.1's dim does
   not depend on the ladder and has no step.
2. **Whether the frost sampler follows that translate in WebKit is unread.** The translate
   is new in this patch. Chromium follows it, but WebKit's anchor positioning is a separate
   implementation. My WebKit runs were refused for low disk.

### What I ran

Trees under `trees/`, each a `git archive` with `node_modules` linked from the main
checkout:

- `q7-plain`: `82d8691c8`, less `docs/`, `tests/docs/` and `tests-visual/`;
- `q7-cure`: the same tree with `cure.patch` applied;
- `q7-mut`: the cure tree again, for the unit suite and the mutants;
- `q7r-plain` and `q7r-cure`: fresh copies for the ladder read;
- scratch trees for the application checks, read and deleted (list at the end).

| What | How | Result |
|---|---|---|
| application | `harness/combine-q7.sh`: `patch -p1 -F0 -N` on archives of `82d8691c8`, `980ecba68` and `c61bad04b`. Each lane's current patch is copied and hashed in `logs/q7/lane-patches.sha` (dock-frames `3536bc14…`, repin-ink `80f404b2…`, repin-leave `5634d59c…` and `f4a287ae…`) | `cure.patch` alone: rc 0 on all three. Beside dock-frames: rc 0 in each order and the same tree. Beside repin-ink: rc 0 on 11.1.1; on 11.1.2 repin-ink's hunks are already in (`-N` ignores them). Beside repin-leave: the same 6 hunks in 4 files fail in each order on every base (`logs/q7/combine.log`) |
| `slide.patch` over the cure | `git apply --check` on 11.1.1 and on `980ecba68`, each with `cure.patch` applied | applies on both; offsets of 1 to 18 lines on 11.1.2 |
| types | `tsc` on the cure, and on 11.1.2 with it | rc 0 on both |
| unit suite | vitest `--maxWorkers=2` on `q7-mut` | 40 failed, 2450 passed. The failures are the archive's own (gates that read `docs/`, a built demo, the tranche files), the same as on 11.1.1. On 11.1.2 with the cure, the sheet, dialog, select, popover and menu tests with the lock, outside and exit-clock files: 191 of 191. On 11.1.1 with the cure and dock-frames' patch, the sheet and motion tests with the dock's frame cap: 140 of 140 |
| the patch's new tests on 11.1.1 | `logs/q7/bite-plain.log` | 6 of 22 fail: the lock's 4, one in `sheet-reach`, and the exit clock's second. The exit clock's first passes on 11.1.1 (note 4) |
| the floor's mutants | `logs/q7/mutant-m1` to `m4` | the law's floor on the way out: 3 of 20 fail. No close floor: 2. Floor never cleared: 3. No reset at the reopen: 0 (note 5) |
| the ladder read | `harness/q7-refit.test.ts`, on `q7r-plain` and `q7r-cure` | item 1 |
| `critic-q7.mjs edge` | 1440 by mouse. A right detented sheet, a right non-modal one and a left one, three runs each, plus two under Reduce Motion. Plate and sampler are read on every frame | sampler and plate at 0 px on the first frame and the last, against 42 px on 11.1.1. Their leading edges are within 0.1 px. No scrim cut, where 11.1.1 drops 0.28 in one frame on every run of the two modal cells. Reduce Motion is the same on both trees |
| `critic-q7.mjs strip` | a right detented rail at [0.36, 0.46, 0.6] at 844x390, closed by its host as it asks. Dragged to within its 42 px strip and let go with no speed. Mouse and finger, modal and not | note 1 |
| `critic-q7.mjs lands` | Home Assistant's held modal sheet, whose act lands 600 ms after the request | note 2 |
| `witness-r8.mjs halo`, `held` | the record's lanes | halo: the largest gap is 0.1 px on both trees. held: cell for cell as ROOT has it (the rail's 42 px handle, the held sheet's 0.28 dim, keyframes.js's upright sheet gone in 545 ms and rising on no frame) |
| `exits.mjs all` | 390x844, every cell and route | as the verdict says |
| `critic-r6.mjs settle`, `hist` | the sixth round's critic's lanes | settle: one frame standing in one run, which 11.1.1 also shows. hist: no rise and no climb for Back or for the 30 and 50 ms answers, by finger, by mouse, or at 4x CPU |
| `witness-r7.mjs rtl` | left-to-right and right-to-left pages, a sheet and a dialog | on 11.1.1 the centre moves from 632.5 to 640 px. On the cure it stays at 632.5, with 15 px on the bar's side in both directions |
| `probe.mjs all` | 390x844 and 844x390, by CDP touch | as the verdict says. Every modal surface is green on both trees |

The browser runs were all in Chromium, under `guarded`, one at a time.

### The blocking items, each judged twice

#### 1. A ladder that moves under a rising sheet steps the dim

**First judgement.** The cured `SheetContent.vue` sets the floor and the dim like this:

- `edgeFloor` is `lowestRung.value` while `edgeFloorAt` is -1, which is from the open until
  the sheet first reaches its lowest rung;
- `scrimAlpha` is `scrimDetentRamp(t, edgeFloor)` times the opacity;
- `scrimDetentRamp(t, floor)` returns `scrimDetentOpacity(t) * min(1, t / floor)`.

The floor and the watch that clears it (`t >= lowestRung - 1e-3`) both read the ladder as it
stands now. So when the host changes the ladder during the rise, the dim moves to a new
value in the same frame:

- if the lowest rung drops below `t`, the watch clears the floor and the dim jumps from the
  ramp to the law;
- if the lowest rung moves anywhere else, the ramp's slope changes under the same `t`.

Home Assistant's phone sheet does this. `tiles/sheet.ts` on `master`:

- opens a modal bottom sheet on `DETENTS`, `[0.55, 1]`, at 0.55;
- on every change to its body's size, sets the ladder to `[its own height, 1]` and the rung
  to its first (`fit`, lines 257 to 271), until the person moves the sheet;
- watches the body's size with a ResizeObserver on the body and each child, plus a
  MutationObserver for children that arrive later ("a sheet's body loaded on demand",
  `watchContent`).

`harness/q7-refit.test.ts` mounts that shape with the engine stood in by refs, as the
record's four floor tests do. It sets `t`, moves the lowest rung, and reads the scrim's
opacity before and after. I ran it on a fresh 11.1.1 archive and on the same archive with
`cure.patch` (`logs/q7/refit-plain.txt`, `logs/q7/refit-cure2.txt`):

| lowest rung, at t | 11.1.1 | `cure.patch` |
|---|---|---|
| 0.55 to 0.3, at 0.3 | 0.412, then 0.412 | 0.225, then 0.412 (+0.187) |
| 0.55 to 0.3, at 0.2 | 0.368, then 0.368 | 0.134, then 0.245 (+0.112) |
| 0.55 to 0.35, at 0.34 | 0.430, then 0.430 | 0.266, then 0.417 (+0.152) |
| 0.35 to 0.45, at 0.3 | 0.412, then 0.412 | 0.353, then 0.275 (-0.078) |

**Second judgement.** Home Assistant's first `fit` comes with the first layout, while `t` is
near 0. At that point the ramp is near 0 under either floor, so the step there is about 0.01
and nobody would see it. The step comes from a later `fit` inside the rise: a body loaded on
demand, or content whose height changes as its state arrives.

I could not read this in a browser. The ladder lane is written (`critic-q7.mjs refit` and
`critic-q7/Critic.vue`'s `c=refit`, lowering the rung 6 and 12 frames into the open), but its
build was refused for low disk. I also have no timing from a phone, so how often Home
Assistant meets the step is unread.

The step is the cure's own, though. 11.1.1's dim is `scrimDetentOpacity(t)`, and it changes
by 0.000 in every row. A step of 0.11 to 0.19 in the modal dim within one frame is a cut,
which the owner's first law rules out. The record's limits do not state it: limit 16 reads
a change of the rung, not of the ladder. It stays blocking.

**Cure.** Keep the dim continuous when the ladder moves. Two ways to do that:

- take the floor from the ladder once, at the open, and ease it to a new lowest rung over a
  short spring when the ladder moves before the sheet reaches it; or
- end the ramp at a floor that does not come from the ladder.

**Witness.** A unit test of this shape that fails on the current patch, and the ladder lane
read in both engines.

#### 2. The frost sampler under the translate past the edge, in WebKit

**First judgement.** On the way in and the way out, the cure moves a side detented plate
past its edge with a CSS `translate` (`--_sheet-past-edge` in `sheet/styles.css`). The frost
sampler is a sibling of the plate, placed by anchor positioning: `position-anchor:
--glass-sheet-edge`, and on the right arm `left: anchor(left)` with `width: 100dvw`.

The record does not read the sampler this round. Its words: "on `cure.patch`
`detents/use.ts` is 11.1.1's file and the plate and sampler move by its script, so the sixth
round's reads of 11.1.1 stand for it". But the translate is neither 11.1.1's nor the
script's. It is the one new thing between the plate and the sampler.

If an engine places the sampler from the plate's untransformed box, the sampler stands 42 px
at the edge on the open's first frame and the close's last. That is the strip G-2 removes,
shown in frost instead of plate, at 32 to 45 % under the mask's first stops. The build's
WebKit exits read the plate (0 px on the first frame, 0.00 % on the last) but not the
sampler.

**Second judgement.** In Chromium the sampler follows:

- `critic-q7.mjs edge` reads plate and sampler at 0 px on the first and last frames, with
  their leading edges within 0.1 px on every frame
  (`data/q7/critic-q7-edge-chromium-cure.json`);
- `witness-r8.mjs halo` reads the same, a largest gap of 0.1 px.

WebKit implements anchor positioning on its own, so Chromium's reading does not stand for
it. Both lanes are in `chain-q7.sh` for WebKit, and that run was refused for low disk
(below). The claim is unread, so it blocks by default.

**Cure.** A WebKit reading that shows the sampler at 0 px along with the plate clears this
item without any code. If WebKit does not follow the translate, the sampler needs the same
translate, or the plate's `data-past-edge` must hide it.

### Checked and holding

- **Application.** As in the table. repin-leave's six rejected hunks over the cure on
  `980ecba68`, read one by one, are the ones the merge notes resolve:
  - `DialogContent.vue`'s import list;
  - `Popover.vue`'s `modal` comment;
  - `PopoverContent.vue`'s import list and its first child;
  - `SheetContent.vue`'s import list and its root.

  The resolution text fits them. Note 3 covers what in the notes has gone stale.
- **The public scrim function** is 11.1.1's, `scrimDetentOpacity(t)` with one argument.
  `scrimDetentRamp` is not exported from `sheet/index.ts`.
- **The engine** is 11.1.1's: `detents/use.ts` is not in the patch. The sixth round's two
  blocking items stood on the slide and have nothing to stand on here: hist reads no rise.
- **The floor.** The code matches the record's description. The opening, closing and
  clearing parts of the rule are each witnessed by a unit mutant (3, 2 and 3 tests fail);
  the reopen reset is not (note 5).
- **atlas.** `FilterPanel` on a phone and `EntityDetail` are non-modal bottom sheets. With
  no scrim, item 1 cannot reach them, and with the bottom edge, neither can the translate.
  `EntityDetail` lowers its first rung for one opening (`firstDetent`), but before the open,
  not during it. NOTE-atlas.md states that the touch hold now applies under both.
- **keyframes.js.** The landscape rail keeps its 42 px handle when it is brought down and
  kept open (held, `rail-peek`, on both trees). The upright sheet goes in 545 ms and rises
  on no frame.
- **The laws.**
  - Nothing changes instantly: the exits, the edge cells, the strip and the late hosts read
    no cut the cure adds, apart from item 1 and note 1.
  - No masking fallback: the floor is one rule in `SheetContent.vue`, with no second path.
  - At the root: the hold is keyed to the input in `outside.ts`, and the lock lives in
    `root-scroll-lock.ts`.
  - No sideways scroll: G-4's room (padding with a matching negative margin, and
    `overflow-x: hidden` on the detented region and body) is in the CSS and the
    `sheet-reach` units. I did not read it in a browser this round.
- **NOTE-atlas.md** and the build's round-7 gate section pass the register lint.

### Notes (not blocking)

1. **Limit 24, now read in Chromium.** The rail let go inside its strip, closed by its host:
   - on the close's first frame it steps from 42 px to 19 px (a 23 px step, by mouse and by
     finger, modal and not);
   - it then slides to 0 over 52 to 55 frames;
   - on the modal arm the dim fades from 0.29 to 0.
   On 11.1.1 the 42 px strip stays to the last frame, then goes in one frame, and on the
   modal arm the 0.28 dim goes with it. For Chromium, the limit can drop "Not read in a
   browser". The 23 px step is the translate past the edge arriving at once. It is smaller
   than 11.1.1's cut, but it is still a step.
2. **A close that starts at `t` = 0 still cuts.** Read on Home Assistant's held sheet whose
   act lands (`critic-q7.mjs lands`): the 0.28 dim goes in one frame, on both trees.
   - The cure's close floor is `min(lowest, t)`, which is 0 there, so the scrim keeps the
     law until the unmount.
   - By the code, keyframes.js's rail closed from its 42 px handle cuts its strip the same
     way. I did not read that case.
   - This was already in 11.1.1, so it does not block. Limit 19 leaves the held sheet "out of
     sight under its 0.28 dim" without saying how it leaves, and it should say. Under
     `slide.patch` the box would stand where the finger let it go and slide out on the
     answer. I did not read that.
3. **The merge notes cite repin-leave's 14:02 patches** (`becc700e…` and `7bb2c062…`). The
   current ones, from 18:48, are `5634d59c…` (`cure.patch`) and `f4a287ae…`
   (`cure-release-11.1.2.patch`).
   - The same six hunks fail.
   - The table row "the same 6, and one of its own: its `detents/use.ts` hunk fails against
     `c61bad04b`" no longer holds. The current release patch applies alone on `c61bad04b`
     and on `980ecba68`.
4. **The exit clock's first test passes on 11.1.1.** "calls done on the frame after the one
   that reached the end" checks the order of the log, and that order is the same when
   `done` shares the last frame. To catch the change it needs a mark at each frame's start.
   The second test does catch it.
5. **The reopen reset has no witness.** With the reset removed (mutant m4), all 20 tests in
   `sheet-motion` pass. A sheet closed from below its lowest rung would then open again with
   the close's floor (say 0.02), and its dim would reach the law at once: B3's cut, on the
   second open. A unit test that opens, closes from below the rung and opens again would be
   its witness.
6. **keyframes.js's `.sheet-head-row` moves 4 px outward** with G-4's room. The record states
   this cost. No outward note goes to keyframes.js.
7. **One slow drag route.** In my one run, `det-tall`'s drag route took 129 frames to unmount
   on the cure: 96 on 11.1.1, and 96 on the cure in the build's run. The engine is 11.1.1's,
   so I read this as the release speed varying from run to run. It was one run.
8. **`slide.patch`, for 11.2.0.** It applies over `cure.patch` on both bases.
   - On the 30 and 50 ms answers, the box stands where the finger let it go for 3 to 7
     frames by finger and 2 to 5 by mouse in Chromium, and 1 to 3 in WebKit. On 11.1.1 it is
     0 to 2 (the build's hist). It waits for the host, and "intent first" says the motion
     should already answer the finger.
   - Limit 25 (a host that never answers) holds as stated.
   - Note 2 is the case it would cure.

### Not run

- **My WebKit chain** was never run: `critic-q7.mjs` edge, strip and lands; `witness-r8.mjs`
  halo and held; `exits.mjs`; settle; rtl; `modal.mjs`.
  - The guard refused the next heavy step at 19:38:06 for low disk: 35 GB free against its
    40 GB line, a flag that clears above 60 GB (`logs/q7/build-q7r-plain.log`).
  - `run-q7.sh` stops on a refusal, so the WebKit chain behind it never started.
  - At 19:43 the disk had 57 GB free, so I did not try again.
  - For WebKit I read the build's own data (`data/k7/*webkit*`) where it covers a claim. It
    does not cover the sampler (item 2).
- **The ladder lane in a browser**, in either engine: refused for the same reason.
- **One stop of my own.** Earlier in the run I queued a build while the unit suite was
  running, and stopped it while it waited for its slot (rc 143, nothing built), so that this
  seat never held two heavy runs. Its work moved into `run-q7.sh`.
- **Other devices.** No iPhone, no Safari, no finger in WebKit, no iPad, Firefox or Android,
  as in the record.

### My trees

Each tree was deleted once read, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`:

| Tree | Size |
|---|---|
| `q7-comb` | 29M |
| `q7-rl` | 9.3M |
| `q7-r6` | 9.2M |
| `q7-pbite` | 12M |
| `q7-1112` | 12M |
| `q7-dock` | 16M |
| `q7-sl` | 9.4M |
| `q7-rej` | 9.8M |
| `q7-plain` | 15M |
| `q7-cure` | 15M |
| `q7-mut` | 12M |
| `q7r-plain` | 12M |
| `q7r-cure` | 12M |

The harness files I added are in `harness/` and the logs are in `harness/logs/q7/`:

- `combine-q7.sh`, `make-q7r.sh`, `build-q7.sh`, `batch-q7.sh`, `chain-q7.sh` and `run-q7.sh`;
- `critic-q7.mjs` with `critic-q7/`;
- `q7-refit.test.ts`;
- `summarize-q7.py` and `summarize-q7c.py`.

## Round 8: the iPhone gate where `cure.patch` changes it (the build, 2026-11-29)

Written by the eighth round's build seat, not by a critic. ROOT.md's eighth round cures the
seventh round's critic's two items. The dim of a modal sheet that rests at several heights
no longer steps when its host changes those heights while it opens. The frost sampler is
read following the side plate's slide past its edge in WebKit, which needs no code. The
seventh round's gate (ROOT.md, "The cure's seventh round") stands, with one step read more
closely:

- **Step 14.** As the side sheet that rests at several heights grows in from past the edge
  and narrows out past it, its frosted edge goes with it: no strip of frost stays at the
  edge before the sheet shows or after it has gone. Playwright's WebKit reads that; Safari
  on the phone is the reading that counts.

No page on the candidate changes a sheet's heights while it opens, so the dim's cure has no
gate step. Once Home Assistant runs 11.1.2 on the owner's phone, a check after the ship:
open a tile whose sheet's body fills in after it opens, and watch the dim behind the sheet
as it settles to its own height. The dim rises with the sheet and does not jump.

The seventh round's critic's notes 1 to 8 are answered in ROOT.md's eighth round, "The
critic's other notes".

## Round 8 of the cure: the critic (2026-12-01)

Critic: claude-opus-5-5. I did not write the cure. This seat started on 2026-11-29 and was
stopped at the owner's pause at 22:40, part way through its WebKit lanes. It resumed on
2026-12-01 at 11:17. The WebKit lanes it had finished before the pause (22:32 to 22:39) are
kept and marked below; the rest were run again or for the first time.

The brief this seat was handed is the seventh round's. The record has moved on to its eighth
round, which keeps the seventh round's two patches and answers the seventh round's critic. So
I read the eighth round's `cure.patch` against both: what the seventh round's brief asks of
(A), and the seventh round's critic's two items and eight notes.

What I read:

- ROOT.md's eighth round (lines 12 to 693) and its seventh (694 to 1614) in full, and this
  file from round 6 on, the build's round-8 gate section included;
- `cure.patch` (sha256 `6bc97806…91e5`, 20 files) and `slide.patch` (`f2b57944…ee09`,
  9 files), the hashes the record names. Against `cure-round7.patch` three files differ, as
  the record says: `SheetContent.vue`, `sheet-motion.test.ts` and `exit-clock.test.ts`;
- NOTE-atlas.md.

I read the consumers read-only:

- atlas. sci-report's `origin/master` (`bbcbd503`, 2026-09-23) holds none of `FilterPanel.vue`,
  `EntityDetail.vue`, `DataDialog.vue` or `GlossaryDialog.vue`, so I read them on the live line
  (`~/Programming/.u-build/lv-atlas`, `u/lv-atlas` at `13f7c6e`, 2026-11-30). That line still
  pins glass 10.1.0.
- Home Assistant. `hassio-config`'s `origin/master` (`a820751bb`, 2026-07-05) has no
  `tiles/sheet.ts`, so I read `master` (`bce3eb5e1`).
- keyframes.js (`67654b86`), value.js (`b447e4304`), fourier-analysis (`8fa4188`), daraksha
  (`b32d598`) and gaggle (`648b2b05`) at `origin/master`. value.js's picker drawer and
  daraksha's two sheets slide and have no detents; fourier-analysis and gaggle mount no Sheet.

I changed no source on any branch and staged nothing.

### Verdict: holds after fixes

These hold on my trees, in Playwright's Chromium headless shell 149.0.7827.55 and its WebKit
26.5:

- **The page holds by touch.** By a finger in Chromium, upright (390x844) and sideways
  (844x390), every non-modal surface holds the page on the cure and on 11.1.2 with it: the
  Select, the dock's Select, the menus, the popovers and both drawers. On 11.1.1 a swipe on or
  beside each of them moves the page by 41 to 310 px. Their lists still scroll. In WebKit,
  opened by a tap, every non-modal surface takes the root lock, and the Select, the dock's
  Select, the menus and the popovers lay their layer; under WebKit's own scrolling (the wheel
  lane) the page holds beside and on each of them, where 11.1.1 moves it by 40 to 220 px, and
  their long lists still scroll. On 11.1.1 a tap beside a popover leaves it open in WebKit; on
  the cure it closes.
- **The exits.** On the cure and on 11.1.2's head with it, every Sheet's last frame shows
  0.00 % of it and the open's first frame none, in both engines, where 11.1.1 shows up to
  8.90 % and 42 px or 20 px. No detented scrim is cut on a close, and one WebKit open in 25
  steps (note 3), where 11.1.1 cuts every one.
- **The refused close.** keyframes.js's rail folds to its 42 px strip with its grip in reach,
  Home Assistant's held sheet runs to 0 under its 0.28 dim, which takes the click, and
  keyframes.js's upright sheet is gone in about 560 ms with no frame rising, as on 11.1.1, on
  both bases and in both engines.
- **The dim while the host moves its ladder during the open** (the seventh round's critic's
  item 1). In both engines, on the cure and on 11.1.2 with it, the dim at the write stands one
  frame with the box and goes on, and rests at the law. My own lane, which lowers the ladder
  twice, lowers and raises it, and closes or reopens while the floor travels, reads no cut and
  no rise after a close.
- **The frost sampler in WebKit** (the seventh round's critic's item 2). The sampler and the
  plate stand at 0 px on the open's first frame and the close's last, with their leading edges
  within 0.1 px on every frame.
- **The lock's sides**, right to left and left to right, in both engines.
- **The ring room** (G-4): a body wider than the sheet does not move sideways and its focus
  ring stays whole, in both engines.
- **The merge notes.** I built the merged tree the notes describe, on 11.1.1 and on 11.1.2's
  head, with repin-leave's current patches. Each typechecks, and the sheet, dialog, popover,
  menu, select, overlay and exit-clock suites pass on each.

Where the patch applies:

- alone, to `v11.1.1` (`82d8691c8`) and to `release/11.1.2` at its head, `697e7b750`, which the
  record did not read (it read `980ecba68`; `697e7b750` adds specular);
- beside dock-frames' and repin-ink's patches, as below.

One item blocks:

1. **The floor is not brought to a ladder the host lowers while the sheet leaves.** Opened
   again before it has gone, a modal sheet rests at its new lowest rung under 55 % of its dim
   (0.225 for the law's 0.412) and keeps that floor for the whole open. Brought to 0 while it
   stays open, its dim then goes to 0 over a page still held, and a side plate slides wholly
   past its edge, out of reach. That is what the seventh round kept the floor from doing.
   11.1.1 rests at the law. The cure is one line, read below in both engines.

### What I ran

Trees under `trees/`, each a `git archive` less `docs/`, `tests/docs/` and `tests-visual/`
(the scratch ones hold only `src` and `tests`), with `node_modules` linked from the main
checkout:

- `c8-plain`: `82d8691c8` as it is;
- `c8-cure`: it with `cure.patch`;
- `c8-1112`: `release/11.1.2` at `697e7b750` with `cure.patch`;
- `c8-fixb`: `c8-cure` with the one line of the cure below, from a fresh archive;
- `c8-p1112`: `697e7b750` as it is, for the half-rate exits (note 2);
- `c8-m11` and `c8-m12`: `82d8691c8` and `697e7b750` with `cure.patch`, then repin-leave's
  patch, merged by `harness/merge-c8.py` as the record's notes say;
- scratch: `c8-comb` (the application checks), `c8-v` (fresh patched archives against the
  trees), `c8-merge` (the same merge by hand, equal to `c8-m11`), `c8-s11` and `c8-s12`
  (`slide.patch`'s application), and `c8-fix` (the first trial, `src` and `tests` only).

I checked today that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file. Every heavy run went through the guard, one at a time; the
WebKit ones held the WebKit lock. No run was refused or stopped by the guard. Free disk read 42 to 48 GB, and the zone 2.0 to 3.5 million elements.

| What | How | Result |
|---|---|---|
| application | `harness/combine-c8.sh`, `patch -p1 -F0 -N` on `src`, `tests`, `scripts` and one `tests-visual` file of `82d8691c8` and `697e7b750`; lanes' patches copied and hashed in `logs/c8/lane-patches.sha` (11:20 today) | `cure.patch` alone: rc 0 on both; on `697e7b750` 13 hunks at an offset in the four files the record names (`logs/c8/apply-1112-verbose.log`). Note 1 for the lanes |
| merge notes | `merge-c8.py` on `c8-m11` and `c8-m12`, `vue-tsc --noEmit -p tsconfig.src.json`, then the sheet, dialog, `_shared`, popover, menu, select and exit-clock suites | tsc rc 0 on both; 234 of 234 tests on 11.1.1, 237 of 237 on 11.1.2 (`logs/c8/tsc-c8-m1*.log`, `vitest-c8-m*.log`, `vitest-c8-merge.log`) |
| `slide.patch` | `patch --dry-run` over `cure.patch` on `697e7b750`, and over `c8-fixb`'s `src` | applies on `697e7b750`; over the cured floor one `SheetContent.vue` hunk fails (the block it removes) |
| the patch's tests on 11.1.1 | `logs/c8/bite-plain.log` (before the pause) | 10 of 25 in `sheet-motion` and `exit-clock` fail, both exit-clock tests among them (the seventh critic's note 4 is answered); the raised-ladder test passes on 11.1.1, as the record says |
| the witness | `harness/c8-leave-lower.test.ts`, copied into each tree's `tests/c8/` | fails both arms on `c8-cure` and `c8-1112`; passes on `c8-plain` and `c8-fixb` (`logs/c8/leave-lower-*.log`) |
| the trial | `c8-fixb`: the witness, the sheet, dialog and exit-clock suites, tsc | 117 of 118, the one failure `dialog-dismiss`'s scan of `demo/` on every built tree; tsc rc 0 |
| `critic-c8.mjs floor` | my lane: a modal detented sheet whose host moves its ladder around the open and the close (`critic-c8/Critic.vue`, `?c8=1&c=floor`), nine cells, two runs, both engines, four trees | the blocking item; the rest under "Checked and holding" |
| the record's lanes | `critic-q7.mjs` edge, refit, strip, lands; `witness-r8.mjs` halo, held; `exits.mjs`; `witness-r7.mjs rtl`; `probe.mjs` | as the verdict says, read out under "Checked and holding" |
| `extra-c8.sh`, `extra2-c8.sh` | `witness-r6.mjs sheet` (the ring room by touch, focus and wheel) in both engines; the detented exits again in WebKit on `c8-cure`, `c8-p1112`, `c8-1112` and `c8-cure` again. I stopped `extra-c8.sh` myself while it waited 10 minutes for the WebKit lock, ran its Chromium step alone, and put its WebKit steps under one hold of the lock (`extra2-c8.sh`, 13:11 to 13:17) | the ring room as G-4 states it, in both engines; the detented exits at full rate on all four trees (note 2), 11.1.2's head without the cure cutting its scrims as 11.1.1 does, and one WebKit open on the cure stepping its scrim (note 3) |

### The blocking item, judged twice

#### 1. A ladder lowered while the sheet leaves leaves the floor above it

**First judgement.** In the cured `SheetContent.vue`:

- the open watcher, on an open that finds the box above 0 (a reopen mid-exit), keeps the floor
  the close set, `min(lowestRung, t)` at the close, and sets `edgeComing`;
- the `lowestRung` watcher acts only while `edgeComing`, so a rung the host lowered while the
  sheet left was passed over then, and it does not fire again at the reopen, since the ladder
  has not changed since;
- the floor clears only once `t >= max(floor, lowestRung) - 1e-3`.

So a sheet that comes to rest at the new, lower rung never reaches its floor. The floor stays
above 0 for the whole open: the dim stays on the ramp, `law(t) * t / floor`, and the plate
keeps `data-past-edge`.

The witness is `harness/c8-leave-lower.test.ts`, built on the record's own fixture for the
floor tests (the engine stood in by refs). A modal sheet on `[0.55, 1]` opens and rests at
0.55. It is closed, the host sets `[0.3, 1]` with the box at 0.45 on its way out, and opens it
again at 0.4. It comes to rest at 0.3, and is then brought to 0 while it stays open, a release
its host refuses:

| tree | at rest at 0.3: dim (the law is 0.412), `data-past-edge` | at 0, still open: dim, `data-past-edge` |
|---|---|---|
| 11.1.1 | the law | 0.28, none (passes) |
| `cure` (bottom and right) | **0.225**, **on** | **0.000**, **on** |
| `c1112` (bottom and right) | **0.225**, **on** | **0.000**, **on** |
| `fix` | the law, none | 0.28, none (passes) |

In a browser, `critic-c8.mjs floor` reads the same open on every frame: the bottom sheet at
390x844 and the right one at 1440x900, the host's write 60 ms into the exit and the reopen
150 ms after the close, two runs each, the end read 1.6 s on:

| cell | engine | plain | cure | c1112 | fix |
|---|---|---|---|---|---|
| bottom (`leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| bottom | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right (`side-leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |

Each cell gives the dim at rest in each run, and `past-edge` where the plate still carries it.
The box rests at its rung on every tree (253 px at the foot, 432 px at the right). WebKit's
plain, cure and c1112 columns are from before the pause; the rest are today's.

On the cure the dim climbs from the exit's 0.08 after the reopen and stops at 0.225, with the
box at rest. Nothing steps: what is wrong is where it rests.

**Second judgement.** Who meets it? It needs a ladder lowered while the sheet leaves and an
open before the sheet has gone, within its 0.75 to 0.8 s exit.

- Home Assistant's phone sheet does fit its ladder while it leaves: its observers stay until
  the unmount (`watchContent`, `fit`). But it never opens the same sheet again. Its `open`
  starts true and `leave()` only sets it false, so a tile tapped again mounts a new sheet with
  a fresh floor.
- atlas's entity sheet does open again mid-exit (a new selection sets `open` while the last one
  leaves) and sets its first rung as it does (`EntityDetail.vue` 286 and 315). But it is a
  non-modal sheet at the foot: it has no dim, and `data-past-edge` moves only a side plate.
- keyframes.js's rail changes its ladder only with the layout, and its lowest rung stays 0.36.

So no consumer I read reaches it today, and the trigger is narrow. It is still the cure's own:
the floor is state this round added, and the record's rule ("the floor clears once the sheet
reaches the higher of the floor and the live lowest rung") has no path for a floor above the
rung the sheet rests at. Where it is reached it is worse than 11.1.1, in the two ways the
seventh round kept the floor from: a page held under a dim faded to nothing, and a side plate
past its edge with its grip out of reach. 11.1.1 rests at the law and keeps 0.28 and the 42 px
strip. The brief asks (A) to be no worse than 11.1.1 where 11.1.1 holds. Confirmed; it
blocks, and its cure is one line.

**Cure.** At a reopen mid-exit, bring the floor to the ladder as it now stands, the way a rung
lowered on the way in is brought: it travels down on the `dock` spring if the live lowest rung
is below it, and stays if not. Name the `lowestRung` watcher's body and call it from the open
watcher's reopen arm:

```ts
        if (isOpen) {
            if (t <= 1e-4) seatFloor(lowestRung.value);
            else lowerFloor(lowestRung.value);
        } else if (edgeFloor.value === 0) seatFloor(Math.min(lowestRung.value, t));
```

with `function lowerFloor(rung: number) { … }` holding the watcher's body unchanged and
`watch(lowestRung, lowerFloor)`. This is `trees/c8-fixb`'s `SheetContent.vue`.

**Witness.** The test above as one more of `sheet-motion.test.ts`'s floor tests, red on the
current patch in both arms and green on 11.1.1 and with the line; and the floor lane's two
`leave-lower-reopen` cells, which on the trial rest at the law with `data-past-edge` off in
both engines, with their largest step between two frames no larger than the cure's other
cells'. Over the cured floor, `slide.patch`'s first `SheetContent.vue` hunk (the floor block
it removes) no longer applies, so it is cut again.

### Checked and holding

- **The floor's other cells** (`critic-c8.mjs floor`, both engines, two runs, on 11.1.1, the
  cure, 11.1.2 with it and the trial). The host lowers the ladder twice in the open, lowers it
  and then raises it with its model at 1 (Home Assistant's `fit` when a body loaded on demand
  outgrows the lower rung), closes 80 or 200 ms after a lowering while the floor still
  travels, reopens mid-exit after such a close, lowers a right sheet at its 8th frame, and
  lowers one under reduced motion. Every one rests at the law with `data-past-edge` off, cuts
  nothing and rises at no frame after a close. 11.1.1 cuts its 0.28 dim at the unmount in both
  close cells. The cure's largest change between two frames is 0.02 to 0.079 in Chromium and
  0.039 to 0.068 in WebKit, against 11.1.1's 0.013 to 0.067, leaving out the side cell's close
  in Chromium's software lane (note 3) and one WebKit run that dropped a frame in which the
  box fell 80 px (0.115). That is the ramp's own pace, which the record states: where the box
  rises fast through the ramp the dim follows it (in the lowered-then-raised cell, 0.231,
  0.265, 0.312, 0.391, 0.454 as the box goes from 213 to 333 px).
- **The dim when the host moves its ladder during the open** (`critic-q7.mjs refit`, the
  seventh round's critic's item 1). In both engines, on the cure and on 11.1.2 with it, the dim
  stands one frame at the write with the box and goes on, and every run rests at the law. Two
  runs of 24 read a larger change some frames after the write: 0.092 in WebKit, where the box
  moved 55 px in that frame, and 0.105 in Chromium, whose lane keeps no frame series. Both are
  on 11.1.2 with the cure, and both read as frames the engine dropped, not as the floor.
- **The frost sampler under the slide past the edge** (`critic-q7.mjs edge`, `witness-r8.mjs
  halo`, the seventh round's critic's item 2). In both engines the plate and the sampler show 0
  px on the open's first frame and the close's last, three runs of each cell, and their
  leading edges are never more than 0.1 px apart. One Chromium run of `left-det` on the cure
  reads a scrim "vanishing" from 0.101 in the frame where the plate fell 409 px: note 3.
- **The refused close** (`witness-r8.mjs held`). On the cure and on 11.1.2 with it, in both
  engines, the rail folds to its 42 px strip with its grip in reach; Home Assistant's held
  sheet runs to 0 under its 0.28 dim, which takes the click and acts on nothing; and
  keyframes.js's upright sheet is gone 545 to 566 ms after the release with no frame rising.
  Each matches 11.1.1 cell for cell.
- **The strip and the late act** (`critic-q7.mjs strip`, `lands`). As limits 24 and 19 state
  them: on the close's first frame the rail steps from 42 px to 19 px in Chromium and 20 px in
  WebKit and slides out; the held sheet's 0.28 dim goes in the frame it unmounts, as on 11.1.1.
- **G-2 and the inset drawer** (`exits.mjs`, every cell and route). On the cure and on 11.1.2
  at `697e7b750` with it, in both engines, the open's first frame shows 0 px and the last
  frame 0.00 % of every sheet, and no detented scrim is cut on a close. 11.1.1 shows 42 px
  and 4.17 % on the side detented sheets, 20 px and up to 7.44 % (Chromium) and 8.90 %
  (WebKit) on the inset ones, and up to 3.32 % on the other sheets, and cuts the tall and
  side detented scrims. In
  WebKit three of 11.1.1's scrim taps leave the sheet open; the cure closes each. The side
  detented sheets' falls of 0.27 to 0.43 of the plate in Chromium are the software lane's
  dropped frames (limit 11). 11.1.2's head without the cure (`c8-p1112`, WebKit, the detented
  cells) reads as 11.1.1: 4.17 % of each side sheet on its last frame, and the tall and side
  scrims cut. So the witness bites on 11.1.2's base too. Of the 25 side detented modal opens
  on the cured trees in WebKit, one stepped its scrim (note 3).
- **The lock's sides** (`witness-r7.mjs rtl`). In both engines, both directions, the centre
  stays at 632.5 px with 15 px on the bar's side; 11.1.1 moves it to 640.
- **The page by touch** (`probe.mjs`). In Chromium by CDP touch at 390x844 and 844x390, on the
  cure and on 11.1.2 with it, every non-modal surface holds the page on, in and beside it,
  with the root hidden while it is open and the layer laid under the Select, the dock's
  Select, the menus and the popovers; the long lists scroll; every modal surface holds, as on
  11.1.1. One cell differs by run, not by tree: sideways, the probe's swipe "beside" the
  detented sheet lands on its header once the sheet is at full height, and whether that drag
  closes it varies from run to run (it closed on 11.1.1 and on 11.1.2 with the cure in this
  run, on the cure in the sixth round's, and on none in the fifth's and seventh's). Where it
  closes, the next swipe moves the page the close has let go, as it should. In WebKit, by a tap
  (`webkit-touch`; Playwright's WebKit has no touch move), every non-modal surface on the cure
  holds the root while it is open, and the Select, the dock's Select, the menu and the popover
  lay their layer; on 11.1.1 none does, and a popover stays open after a tap beside it. Under
  WebKit's own scrolling (`webkit-wheel`, opened by a tap, swept by the wheel), the page holds
  on and beside every non-modal surface on the cure, and the long lists scroll; on 11.1.1 the
  page moves 40 to 220 px.
- **The ring room** (`witness-r6.mjs sheet`, G-4, which the seventh round's critic did not
  read in a browser). The harness's detented sheet holds a body 10 px wider than itself, with
  and without the `scroll` arm, and with and without a consumer's own padding. In Chromium,
  swiped sideways by a finger, tabbed to its edge and turned by the wheel, the body moves
  10 px on 11.1.1 in all four cells and 0 on the cure, and the focus ring at its edge is whole
  on the cure in all four, where 11.1.1 cuts it unless the consumer pads the body. A script
  can still set the cure's body 10 px across, as the record says of any `overflow: hidden`
  box. atlas's drawer body (`g4atlas`) reads as the sixth round's table, cell for cell: the
  child's range 12 px on 11.1.1, 8 on the cure and 0 with atlas's override, and its inline end
  past the clip by 12, 8 and none. The strip and chord cells read as that round's too. In
  WebKit, whose touch only taps, the body tabbed to its edge and turned by the wheel: the
  unpadded body moves 10 px under the wheel on 11.1.1 and 0 on the cure, the padded one has
  no range on either (WebKit counts the padding into its width), and the ring is whole on the
  cure in all four cells, where 11.1.1 cuts it on the unpadded body. `g4atlas`, the strip and
  the chord read as in Chromium and as the sixth round's, cell for cell; WebKit's chord keeps
  the sheet open under the script's layer, as that round read it.
- **The merge notes.** The six hunks fail as the notes say, with repin-leave's current
  patches as with the 18:48 ones. Resolved as written (`harness/merge-c8.py`), the merged tree
  typechecks on both bases and its sheet, dialog, popover, menu, select, overlay and
  exit-clock suites pass: 234 of 234 tests on 11.1.1 and 237 of 237 on 11.1.2. The notes leave
  two things to the reader, and the merged tree takes them as repin-leave has them: the rest of
  `PopoverContent.vue`'s template hunk (the content's ref, its `reference` and `inert`, and the
  three handlers) and the frost sampler inside repin-leave's `display: contents` root, where it
  stays the plate's sibling.
- **The laws.**
  - Nothing changes instantly: no lane reads a cut the cure adds, apart from limit 24's step,
    which the record states, and note 3's two readings: the dim with the plate on a dropped
    frame, and one scrim step at an open, under 11.1.1's step on every open.
  - No masking fallback: the floor is one rule in `SheetContent.vue`; the blocking item is a
    gap in that rule, not a second path.
  - At the root: the hold is keyed to the input in `outside.ts`, and the lock lives in
    `root-scroll-lock.ts`.
  - No sideways scroll: the ring room's body does not move sideways by a finger, the wheel
    or a focus move on the cure (in WebKit, the wheel and the focus move). The 8 px range
    atlas's body keeps without
    its override is the record's own reading, and NOTE-atlas.md asks atlas to keep it.
- **The patch's src comments** carry no internal ids, and the register lint is clean on the
  patch's added src lines, on ROOT.md's eighth round, on this file's round-8 gate section and
  on NOTE-atlas.md.
- **atlas.** FilterPanel and EntityDetail are non-modal sheets at the foot on a phone, so the
  floor's dim and its side slide cannot reach them, and the blocking item cannot either. The
  data viewer and glossary are modal with one rung, `[1]`, so their floor is 1 whatever
  happens. atlas's live line pins glass 10.1.0, and NOTE-atlas.md moves the slide to 11.2.0
  as the brief asks.

### Notes (not blocking)

1. **The lanes' patches have moved since the record's copies** (`logs/c8/lane-patches.sha`,
   copied at 11:20 today). dock-frames' `cure-11.1.2.patch` is now `ed2e5cf3…` (20:59), and it
   has a release variant, `cure-release-11.1.2.patch`, `e1d25aca…` (21:09). repin-leave's are
   `481f0d74…` and `2da5a406…` (21:06). With these:
   - dock-frames' `cure-11.1.2.patch` fails two hunks of its own on `697e7b750`
     (`button/styles.css`, `slider/styles.css`), with or without `cure.patch`; its release
     variant applies there beside `cure.patch` in either order and gives the same tree;
   - repin-ink's is in `697e7b750` already, and on 11.1.1 it applies beside `cure.patch` in
     either order with the same tree;
   - repin-leave's two patches fail the same six hunks in four files, in each order and on
     each base, and the merge notes resolve them (above).

   The record's "Applying it" names `980ecba68` as 11.1.2's head and the 16:08 and 18:48 copies.
   Name `697e7b750` and the copies read.
2. **WebKit's detented exits on 11.1.2's head.** In the 11:30 `exits.mjs` run on `c8-1112`,
   WebKit painted six of its seven detented exits at half rate: 23 or 24 frames over the same
   750 to 800 ms in which `c8-cure` painted 45 to 47, with falls of 0.198 a frame. The extra
   run read the seven cells again from 13:12 to 13:17 under one hold of the lock: `c8-cure`,
   `c8-p1112`, `c8-1112` and `c8-cure` again each paint 44 to 48 frames, with falls of 0.098
   to 0.15. The half rate was the moment, not the tree.
3. **The dim on a dropped frame, and one step at an open.** The ramp takes the dim from the
   law to 0 over the last part of a close, about twice as fast as 11.1.1's law moves. So where
   Chromium's software lane drops frames on a 1008 px side plate at 1440 (limit 11), the dim
   drops with them. One run of `left-det` reads 0.101 to under 0.02 in the frame the plate
   fell 409 px, and my side cell's close reads changes of 0.158 and 0.188 where the plate fell
   222 and 258 px (11.1.1: 0.041 and 0.067). The frames lane on the GPU lane (round 7) reads
   no such fall. And in WebKit, one of the 25 side detented modal opens on the cured trees
   (`right-det`, the close route, the extra run's first `c8-cure` pass, whose route dropped
   two frames) stepped its scrim from under 0.02 to 0.141 on one frame, 7 ms after the last.
   That is the third round's one Chromium step (0.353, cause not known) in the other engine.
   11.1.1 steps 0.28 on every such open and close, and 11.1.2's head does too. Limit 11
   should name the dim with the plate, and this step in both engines.
4. **`slide.patch`, for 11.2.0.** It applies over `cure.patch` on `697e7b750`. Over a
   `cure.patch` with the blocking item cured, its first `SheetContent.vue` hunk fails (1 of 7)
   and it must be cut again. Limit 29 (the dim steps by 0.033 to 0.176 at a rung written
   during the open) is a cut under the owner's first law; 11.2.0 should cure it, as the record
   says, not state it. Once it carries the floor, it carries this round's item too. Round 7's
   critic's note 8 (the box held 3 to 7 frames on a 30 or 50 ms answer) stands.
5. **ROOT.md's merge notes** say nothing in `cure.patch` reads the plate's siblings, and none
   of its added source lines does. On the merged tree the frost sampler sits inside
   repin-leave's `display: contents` root after the plate, so its anchor, which looks back in
   tree order, still finds the plate. I read that in the source, the typecheck and the units,
   not in a browser.

### Not run

- **The iPhone gate.** No iPhone, no Safari, no iPad, no touch laptop, no Android and no
  Firefox. Every engine here is Playwright's: its Chromium headless shell 149.0.7827.55 and
  its WebKit 26.5. In WebKit a touch can only tap, so the swipes there are the wheel's.
- **The late hosts, the settle cell, the turn, re-aim, frames, stall and 4x CPU lanes.** The
  cure's engine is 11.1.1's file and the floor moves only the dim and the side plate's slide
  past its edge, which none of those cells reads apart from the dim; the record's eighth-round
  readings of `hist` and `settle` stand.
- **A merged tree in a browser.** The merge notes are read by the typecheck and the units
  only.
- **The floor lane on the GPU lane**, for note 3.
- **No consumer page.** Home Assistant's fitted sheet, keyframes.js's rail and upright sheet
  and atlas's sheets were read through the cells shaped like them.
- **The full unit suite.** I ran the focused suites above, not the whole suite on any tree.

### My trees

None is deleted. The permission check refused the removals I asked for, `rm -rf` of four
read trees in one command and then of `trees/c8-merge` alone, and I did not try another way.
Every reading here is taken from them, so each can go now, with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. Together they come to about 190 MB:

| Tree | Size | What it held |
|---|---|---|
| `c8-plain` | 15 MB | `82d8691c8`, built |
| `c8-cure` | 15 MB | it with `cure.patch`, built |
| `c8-1112` | 15 MB | `697e7b750` with `cure.patch`, built |
| `c8-fixb` | 15 MB | `c8-cure` with the trial line, built |
| `c8-p1112` | 12 MB | `697e7b750`, built (note 2) |
| `c8-m11`, `c8-m12` | 12 MB each | the merged trees |
| `c8-merge` | 12 MB | the hand merge, equal to `c8-m11` |
| `c8-comb` | 29 MB | the application checks' bases and scratch |
| `c8-v` | 20 MB | fresh patched archives for the tree checks |
| `c8-fix` | 11 MB | the first trial, `src` and `tests` |
| `c8-s11`, `c8-s12` | 9 MB each | `slide.patch`'s application checks |

The harness files I added or changed are in `harness/`, the logs in `harness/logs/c8/` and the
data in `harness/data/c8/`:

- `critic-c8.mjs` with `critic-c8/` (the floor lane and its page), and `c8-leave-lower.test.ts`
  (the witness);
- `build-c8.sh`, `builds-c8.sh`, `batch-c8.sh`, `chain-c8.sh`, `run-c8.sh` and `extra-c8.sh`;
- `combine-c8.sh` and `merge-c8.py`;
- `summarize-c8.py`, which prints every table here from `data/c8/`.
