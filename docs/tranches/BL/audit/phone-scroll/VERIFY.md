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
