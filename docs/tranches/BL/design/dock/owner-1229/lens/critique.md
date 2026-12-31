# Critique of the lens build

## Round 1, 2026-12-30 23:21 EST

Critic seat, claude-opus-5-6; it built none of this. Read: `ready/`, in Chromium's headless shell on the GPU lane, with a mouse at 1440 and touch at 390, light and dark. Scripts, logs and frames are in `critic/`. The lift and the landing were photographed at a twentieth of their speed. No WebKit or simulator run was made here; the build seat's logs for those were read.

**Verdict: holds after fixes.** The lens lifts, reads larger, follows and lands, and the crescent is gone. Five things block.

### Blocking

1. **The lens is an opaque card, not clear glass, and on a dock it is the dock's own colour.** The order says "a clear glass lens"; `INBOUND-LOOK.md` asked again at 16:25. Its fill is `background-color: var(--card)` (`trees/arm/src/styles/glass/lens.css`, `[data-lifted] .glass-lens__far`), read as `rgb(253, 245, 236)` with no alpha (`critic/act.log`), over a dock whose glass reads `srgb(253,245,235)` on a flat ground (`gates/flat.log`). So on a dock only the hairline and the larger word tell it, and past the bar it hides the page. In dark it is darker than its bar (`critic/f/dock-1440-dark.png`). On the strip it goes from brown to cream to brown. As it lands on a dock the hairline fades first, so the chosen place has no visible mark for several of the slowed frames, then a grey one fades in (`critic/f/dock-1440-light.png`, rows 5 and 6). `tools/handoff.mjs` counts the lens as present there and so passes. Cure: a translucent fill through which the ground shows, with the row beneath cut out under the lens so no word reads twice, and a landing whose fill goes to the mark without passing through the bar's colour.
2. **The upright line through the lens is still there in Chromium.** One column, 7 of 255 darker than its neighbours, above and below the word, on the held strip in light (`python3 -I critic/m.py critic/f/strip-1440-light-05-held.png`: x = 173; enlarged in `critic/f/seam.png`). `LENS.md` lists it as cured, "0 of 255 now", and cites WebKit's log alone; the build seat's own `gates/seam.log` reads 3 of 255 in Chromium on the same strip.
3. **A side dock's end gaps shrink at some window heights.** The demo's own dock, nothing edited, only the window resized: 12 px at 706, 9 at 700, 6 at 694, while the side gap is 12. With seven seats at 500 px of height, a case this round was told to read, 5 px (`critic/ends.log`; `critic/f/s7.png`). Cause: `useDockFit.ts`, `readFit`, `fits = span > 0 && span <= port`, where `port` is `run.clientHeight` and holds the pad at both ends; the seats count as fitting until they have used up the pads. The window of whole seats does take the pads off. Gate 7 read no height in that band, and its script compares the two ends with each other, never with the pad.
4. **A wide soft shadow is on the demo's dock pages, and `LENS.md` says it went.** The page card behind the dock casts `0 4px 20px` at 12 % on nav, rail, capsule and chrome (`critic/act.log`; plain to see round "People" in `critic/f/dock-1440-light-page.png`), by `--glass-shadow-resting: var(--shadow-lg)` (`styles/tokens/glass-fx.css:134`). `LENS.md:70` says cards lose the large shadow. `gates/flat.log` found nothing because `tools/flat.mjs` reads docks, strips, menus, hints and buttons, not cards.
5. **`LENS.md` leaves out a ruling it was sent, and misstates another.** `INBOUND-LAW.md` (19:31) settles no soft shadow on anything, a menu and a dock included, and a glass edge of ink 14 %, ivory 16 %. The build keeps `0 2px 8px` under menus and hints and 16 % in light (`dock.css:57`, `color-radius.css:153`), and the file never names the law. It says atlas's `SHADING.md` asks for a clear lens at 22 % and 3 px and leaves that "to rule"; that page's third pass (20:39) says the opposite at its lines 67 and 240: glass's lens, 6 px, solid. That is atlas's agreement with the build, not the owner's order, so point 1 stands.

### What held

- **Lift and size:** at its tallest the dock's lens is 68 px over a 56 px bar (`critic/act.log`). The word is plainly larger in every held frame.
- **Following and landing:** the right place was chosen in all four drags, with no page error (`critic/look.log`). A press in flight on a dock, which `LENS.md` lists as not read, was read: the lens moves 0.3 px in that frame. Its fill goes to solid in one frame, a change of 0 to 1 of 255 there.
- **The strip's gaps** look even at the first and the last place in my frames. The figures are the build seat's (`gates/gaps*.log`) and were not read again.
- **No icon leaves a side dock** at 5, 7 or 12 seats at 500 px, 12 at 844, or 7 at 150 % text; no seat is cut at rest (`critic/side.log`, `critic/f/side.png`). The `rail` page's dock runs past a 500 px window with the page it sits in, and scrolls with it.
- **Nothing on a dock, strip or seat** has a gradient or an inset shadow on four pages (`critic/act.log`).
- **The 11.5.0 patch** applies to a clean `git archive` of 4da7093f5 and gives `trees/v1150/src` exactly. The strip and dock tests it touches pass (`critic/unit-patched.log`); the side dock's test fails without its cure, as claimed (`critic/unit-without.log`). It carries the same lens file, so points 1 and 2 go with it.

### Notes

- On a phone the demo's navigation dock folds to one place and a menu, so its lens cannot be tried there; the strips, `capsule` and `rail` can.
- A word crossing the lens's edge is cut and shows partly twice ("R|eports", "T|ext"). A magnifier does that; under a clear lens it will need the row beneath cut to the same outline.
- The size miss (5,111 of 4,885), the style pass in every frame of a lift, and the count of 107 failing tests are stated as they are in the logs.
- Not read here: tap, pan, keys and Reduce Motion beyond the build seat's `own*.log`, WebKit, right to left, forced colours.

## Round 2, 2026-12-31 03:00 EST

Critic seat, claude-opus-5-6; it built none of this. Read: `trees/arm/demo-dist` (its `index.html` has the md5 of `ready/`'s) and `trees/v1150/demo-dist`, in Chromium's headless shell. The gesture and picture runs were on the GPU lane; `ends`, `side` and `act` were run without it and are used for positions and computed styles only. Scripts, logs and frames are in `critic/r2/`. No WebKit or simulator run was made here.

**Verdict: holds after fixes.** All five of round 1 are cured. Two things block, both small.

### Blocking

1. **On a phone the place the lens left stays bright.** On the demo's own strip at 390 in dark, with touch alone: tap Page, then drag the lens from Page to Picture. Page keeps the ink `oklab(0.889 ...)` while Text stands at 0.7 of its ink, so two of the three words read as lit (`critic/r2/last.log`; `critic/r2/f/strip-390-dark.png`, from the fourth row on). Cause: `trees/arm/src/components/tabs/styles/segmented.css:444` colours `.segmented-tab:not([data-active]):hover` with no `@media (hover: hover)`; the rule at 325 has it. The browser says it has no hover (`hover media false`) and the tab still matches `:hover`, because a tap leaves it there and a drag does not take it away. The rule is older than the lens, but a tap used to move the hover with the choice, and a drag does not. The patch for 11.5.0 carries it at its line 475. Cure: put the rule under `@media (hover: hover)` in both.
2. **On a strip that scrolls the lens does not stand out of its bar, and `LENS.md` says it does.** "It lifts 6 px past the bar on every side" has no exception. The tabs page's strip held to 200 px so that it scrolls: 0 px above and 0 below, where the whole strip reads 6 and 6 (`critic/r2/last.log`, `critic/r2/f/scrolls-200px.png`). The word is still 1.15 times as large. `LENS.md` counts the same cut as a fault on a dock and cures it there. No strip of the pages read scrolls at 390, so the demo does not show it; a site with many tabs on a phone will. Cure: stand it outside the scroller as the dock's does, or write the exception in `LENS.md` and `DESIGN.md` as a miss.

### Round 1's five

1. **Clear lens: cured.** The fill is the ink at 0.07, and the page and the bar's end show through it (`critic/r2/act.log`; `dock-1440-light.png`, `dock-1440-dark.png`, `strip-390-dark.png` in `critic/r2/f`). A mark is there in every slowed frame of a landing. No word stands twice.
2. **The line: not seen** in any held frame here. The figure of 1 of 255 is the build seat's.
3. **End gaps: cured.** 12 px at the head and at the side at every open reading from 760 to 688 with eleven seats, and from 520 to 480 with seven (`critic/r2/ends.log`). Below 688 and 480 the dock had folded, so those lines say nothing.
4. **Shadows: cured.** No gradient and no shadow on nav, rail, capsule or chrome (`critic/r2/act.log`).
5. **The law** is named and followed.

### What held

- **Four equal gaps:** 4 px above, below and at the end, at the first, a middle and the last place, left to right and right to left, on both pill strips of the tabs page (`critic/r2/hand-arm.log`).
- **Following:** the lens's centre is within 3 px of the hand after the first six moves. Pulled 400 px past the end it stops 6 px out and lands on the last place.
- **Left whole:** six fast clicks, the arrows, Home and End, a right button, a finger up across the strip (the page scrolls, nothing is chosen), a finger along a scrolling strip (the row pans). No page error, no text selected, no mask left behind.
- **Side docks:** no seat is cut and none leaves the round ends at 5, 7 and 12 seats at 500 px, 12 at 844, 7 at 150 % text, or on the rail page at 500 (`critic/r2/side.log`, `critic/r2/f/side.png`). At 390 the rail's lens stands 6 px out on both sides under a finger (`critic/r2/f/rail-390.png`).
- **The 11.5.0 patch** applies to a clean `git archive` of 4da7093f5 with its changelog patch and gives `trees/v1150`'s `src` and `tests` exactly: 12 files, 4 lines removed. The tabs and dock tests pass there, 490. Its lens passes the same gestures (`critic/r2/pan.log`). It was not applied here over the warm lane's patches.

### Notes

- Alone on 11.5.0 the lifted lens is a square-cornered box with a strong line (`critic/r2/f/1150-finger-0.png`). `LENS.md` says it keeps those corners. It should not ship without the warm lane's patches.
- On a phone the navigation dock folds to one place and a menu (`critic/r2/f/phone-open.png`), so a finger finds no lens on it. `LENS.md` does not say so.
- "Every soft shadow is `0 0 #0000` where it is declared" is wider than what was done: `components/progress/Progress.vue:218` still plays an inner glow when a bar completes, and `styles/utilities/metal.css:73` still casts a halo. Neither is a dock, tab, menu or hint.
- Escape does not put a held lens back; letting go still chooses. No text asks for it.
- Misses that `LENS.md` states and that stand: style in every frame, 247 lines over the size limit, the rail at 440 px, and what was not read.

## Round 3, 2026-12-31 05:09 EST

Critic seat, claude-opus-5-6; it built none of this. Read: `ready/` (the same files as `trees/arm/demo-dist`, by `diff -rq`), and 11.5.0 with the warm lane's 26 rows and the lens patch, built here from a fresh `git archive`. Chromium's headless shell on the GPU lane, a mouse at 1440 and touch at 390, light and dark. Scripts, logs and frames are in `critic/r3/`. No WebKit or simulator run was made here; the build seat's logs and two of its Safari pictures were read.

**Verdict: clean.** Both of round 2's points are cured, in the demo and in the patch for 11.5.0. Nothing blocks.

### Round 2's two

1. **The place left behind: cured.** On the strip at 390 in dark, tapped and then dragged by touch, Page and Text stand in one quiet ink and Picture alone is bright (`critic/r3/f/strip-390-dark.png`, from the fourth row on; `mix-strip-390-dark.png` for 11.5.0).
2. **The strip that pans: cured.** Held to 200 px, the lens stands 6 px out above and below, in both builds, and nothing cuts it (`critic/r3/pans-arm.log`, `pans-mix.log`; `critic/r3/f/pans-390-light.png`, `mix-pans-1440-light.png`). Safari's picture shows the same (`shots/safari-scrolling-strip-dark.png`).

### What was tried on the strip that pans

In both builds, with a finger and a mouse: a pan from another tab, a press while the row glides, a tap 70 ms after letting go, eight quick taps, End while the lens is up, a strip that grows while it is up, a slide up the page, a throw past the end, the arrows, and leaving the page while it is up. After each, the strip has its own scroll back, no mask is left, and there is no page error. Three lines of the logs show a tab nobody dragged to (End, the strip that grows, and the glide in `pans-mix.log`): there the script's finger was over a tab that had moved under it.

### What `LENS.md` lists as not read, read here (`critic/r3/unread.log`, `critic/r3/f/u.png`)

- **200 % text, the strip:** gaps of 8, 8 and 8 px at rest, 6 px out when lifted, the right tab chosen. The demo's dock has no place showing at that size, so its lens was not read.
- **Forced colours:** the lens is the system's highlight with white words and a full line; strip and dock both follow and land.
- **Reduce Motion:** no lift, no larger word, the mark at its rest size under the hand, the right place chosen.
- **A dragged link** is still not read: the demo's places are buttons.

### The patches

- `tabs-lens-1150.patch` and `changelog.patch` apply to a fresh archive of 4da7093f5 and give `trees/v1150`'s `src` and `tests` exactly. `tabs-lens-1150-over-warm.patch` applies after the 26 rows as they stood at 04:28. `arm.patch` turns the liquid arm's `src`, `tests` and `demo` into this one's.
- **The unit run `LENS.md` says is missing, with the warm rows on:** types pass, the demo builds, and of 3,821 tests 47 fail. 35 of them fail in the plain archive too; the other 12 stop because the copy has no `docs/` or no built `dist/` (`critic/r3/unit-mix.json`, `critic/r3/job.log`).

### Notes

- `gates/1150-base-unit-3.json` holds 804 tests, not the 3,561 of the run it is set beside: it is a run of part of the suite. The conclusion drawn from it holds for the tests in it.
- `gates/again.log` ends in an error at 390 on the navigation dock, which is folded there, and says "no lens" for the rail. The rail's was the script pressing where the first place had been before the run scrolled: pressed on the place itself, the lens lifts, before and after a drag (`critic/r3/rail.log`).
- The side docks, the end gaps and the shadows were read in round 2 and not again. The round's changes touch the lens, the strip and the ink of a dock's places.
- Misses that `LENS.md` states and that stand: style in every frame, 252 lines over the size limit, the rail at 440 px, and the dock's parting in Safari unread. Whether the lens belongs in a minor is for the owner's ruling.
