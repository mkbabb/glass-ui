# The lens, equal gaps, whole side docks, flat glass: what was built

Build seat, claude-opus-5-6, round 3, 2026-12-31 04:27 EST (`date`). Built from `DESIGN.md` on a copy of the liquid arm, in `trees/arm`. The complete build is in `ready/`. The change over the liquid arm is `arm.patch`; the change for 11.5.0 is in `for-1150/`. The scripts that make the patches apply each to a clean copy. Paths are under `trees/arm/src` unless they say otherwise. Every reading is a script in `tools/` and a log in `gates/`. Which earlier study is used and which is left, with the reason, is the table in `DESIGN.md` section 1.

## Round 3: the critic's two, cured, and two faults found on the way

| Found | Cause | Cure | Read after |
|---|---|---|---|
| On a phone the place the lens left stays bright | A tap leaves `:hover` on its tab and a drag does not take it off; the hover ink had no `@media (hover: hover)` | The rule is under it, in the arm and in 11.5.0. So are two like it: the underline strip's (`segmented.css`), and a dock's places, where a seat under `:hover` was left out of the quiet ink (`controls/seat.css`). A test fails if a tab is coloured on hover outside the query | Touch alone, 390 dark, tap the first and drag to the last: every place but the chosen one has one ink, though the first still matches `:hover`; on the demo's strip, the tabs page and the rail (`again.log`, `scroll-rtl.log`, `last-1150.log`) |
| On a strip that pans the lens stood 0 px past its bar | The strip is its own scroller, and a scroller cuts on every side | While its lens is up, the strip lends its scroll to the port inside it, and the lens stands beside the port (`tabs/composables/stripStage.ts`; `data-lent` in `segmented.css`). At rest the strip is its own scroller again, as a site finds it | A strip held to 200 px: 6.0 above and 6.0 below in every held frame, the row moves 0.00 px at the hand-over and the copy is 0.11 px off at most, in Chromium with a mouse and a finger and in WebKit, both directions (`last-arm.log`, `scroll-rtl.log`, `wk-scroll.log`). The simulator's Safari, a real finger: 6.0 and 6.0, 0.5 px from the finger, the right tab chosen (`sim-scroll.log`). `shots/lens-scrolling-strip.png`, `shots/safari-scrolling-strip-dark.png` |
| After a drag and then a tap elsewhere, the next press lifted the lens from the old place, 264 px away | A lens that is not drawn at rest kept its last box (`lens.ts`, `rest`). It was in the last patch for 11.5.0 and in the dock | The box is dropped at rest | 0.01 px from the pressed place (`1150-again.log`, its last line is the build before) |
| While a row panned under a held lens, the lens ran up to 16 px past the bar's end | The pan is slower than a fast hand | The lens waits 6 px past the edge while the row pans | 6.0 at most (`last-arm.log`) |

A press on a chosen tab that is partly hidden brings the tab into view; in the first frames of that the lens stands past the strip's end by what was hidden, 26 px for a tab 30 px hidden, and then 6.

## The critic's five of round 1, cured in round 2

| It found | Cause | Cure | Read after |
|---|---|---|---|
| The lifted lens is an opaque card, and landing on a dock leaves no mark | The fill hid the row so that no word read twice | The lens is the ink at 7 % (dark 6). Each place under it is masked by the lens's own span along the row (`lens.ts`, `beside`; `lens.css`, `[data-lens-cut]`), so each letter stands once. The tint runs 17, 7, 17 and never reaches the bar's colour | `shots/lens-dock-1440-light.png`: a mark in every slowed frame. No frame without it, both engines (`hand-gaps-4.log`, `handoff-5.log`, `wk-handoff-2.log`) |
| An upright line in Chromium | The outline's far part had three sides, and Chromium cuts each side's corner with a soft edge | Two whole outlines, each cut by the other's window, in one group that is thinned once (`glass-lens__edge`) | Held between places, neighbours differ by 1 of 255 at most in Chromium and 0 in WebKit (`seam.log`, `wk-seam.log`). Over an end place the steps are the bar's own round end, seen through |
| End gaps shrink at some heights | As the critic said: the seats counted as fitting until they had used up the pads | They fit only with both pads whole (`useDockFit.ts`, `readFit`), with a test | 12 px at both ends at all 77 heights from 900 to 440, at 2, 5, 7, 11 and 13 seats, and at 200 % text (`ends-2.log`, `ends.log`) |
| A wide soft shadow under the page card | `--glass-shadow-resting` read `--shadow-lg`; the last LENS.md was wrong to say cards had lost it | Every soft shadow is `0 0 #0000` where it is declared (`tokens/shadow.css`, `dark-arm.css`, `glass-fx.css`) and in the four places that wrote their own. Two that are no dock, tab, menu or hint still glow: `components/progress/Progress.vue:218` and `styles/utilities/metal.css:73`. The hard stamps stay | Every element of nine pages and an open menu, light and dark: no blurred shadow, no one-sided inset, one gradient, both of whose stops are clear (`shade.log`) |
| `INBOUND-LAW.md` was not named, and atlas's page was misquoted | | Followed: no soft shadow on a menu, a hint or a dock; the glass edge is ink 14 %, ivory 16; what lies in the page 12 and 14; the dark dock 0.78, its row 8. Atlas's `SHADING.md` (lines 67 and 240) asks for this lens at 6 px and for a solid fill. The fill here is clear, by the owner's order | the same logs |

**The dark dock was the owner's middle glass at 0.69 and is 0.78** by that law. It is one number, `--dock-strength` in `dock.css`. The law's dimming of what is behind to 70 % is not added: the dock already lays black under its clear part.

## Found in this round, and cured

- **A side dock in a page's own box was cut off by it.** On a phone 714 px tall the Section Rail stood 73 px past its card and lost its last button (`stage-before.log`; seen first in the simulator). It is now no longer than the box that would cut it, and its run scrolls the rest. It holds at eight of nine heights at 402 px wide, in both engines (`stage.log`, `wk-stage.log`). **At 440 it does not:** one place and the fixed buttons need 256 px and the box has 246. In such a dock the lens is taken from the chosen place alone, and a slide from another place scrolls the run, as the design says; at 390 by 844 the rail is one.
- **On a dock whose run scrolls the lens was cut to 4 px inside the bar.** The lens stood in the run, which clips it. It stands beside the run now and follows its scroll: 6.0 px out in every frame, its row 0.11 px off at most while the run scrolls under it (`pan.log`, `wk-pan.log`; a finger in the simulator, `sim-hand-3.log`; `shots/lens-side-scrolls-402.png`).
- The icon of the place the lens had left stayed filled while the lens was away.
- The picture the law was owed, a light list over a light card with no shadow, is `shots/menu-over-card-1150-light.png`, on 11.5.0 with the warm lane's patches. The list's edge is 14 L* darker than the card (`menu-1150.log`) and carries it.

## What was built

1. **The lens** (`composables/motion/morph/lens.ts`, `styles/glass/lens.css`), one for a segmented strip and for a dock's places. Press the chosen place, or press any place and slide 6 px: it lifts 6 px past the bar on every side, shows the words under it 1.15 times larger, follows the hand, trails by up to 19 px at speed, and lands on the nearest place. On by default; `:lens="false"` turns it off. No bend at the rim: Safari draws no filter behind an element, and bending the copy costs two more layers.
2. **Equal gaps.** The mark at rest is the chosen place's own box on both axes.
3. **Side docks** show whole seats only, with a whole pad at each end, inside the window and inside the box that holds them.
4. **Flat glass.** No sheen, lit rim, sunken well, state light, pointer light or glow. An edge is one even line.
5. **The demo** has one switch left, Behind.

## Gates of DESIGN.md

Chromium is the headless shell on the GPU lane. "Held" is each sixtieth of a second.

| Gate | Reading | |
|---|---|---|
| 1 equal gaps | Chromium: worst 0.02 px at 1440 light, 0.00 at 390, 0.02 right to left (`hand-gaps-4.log`, `ends-2.log`, `last.log`). Simulator's Safari 3, 3 and 3 px (`sim-hand-2.log`). WebKit was read last round, 0.02 | holds |
| 2 shape | Held, both engines: 0.01 px off its shape; largest step 0.14; 6.0 px past the bar; 19.0 px longer at most; a strip's lens moves 0.26 px when taken in flight (`shape-4.log`, `shape-5.log`, `wk-shape-4.log`). On a dock the critic read 0.3 | holds; 200 % text is not read |
| 3 the copy | Row off by 0.31 px at most, on the side dock, 0.15 elsewhere. Nothing beneath shows through, since it is masked | holds; a stem's sharpness is not read |
| 4 per frame | No layout in a lift; one frame of 0.2 ms in a strip's settle. Style runs in every frame, 4.1 ms in a strip's whole lift and 9.6 on a dock, the aurora's share in it. In the hand 2.3 ms a frame on a strip and 3.5 on a dock; it was 1.9 and 2.6. The masks add a paint in each frame, 0.25 ms (`trace-3.log`, before the dock's lens moved beside its run) | **misses**: style is not nil, a mask is not `translate`, `scale` or `opacity`, and the masks made it dearer. WebKit's first press is not read |
| 5 ownership | Mouse: tap, wobble, slide, a slide across, keys, on a strip and two docks (`own-3.log`, `own-5.log`); at 390, a finger on a strip | holds as read; a dragged link is not read |
| 6 access | No role, name, id or tab stop in the copy; reduced, nothing scales (`own-3.log`; unit tests) | holds as read; forced colours were not read in a browser |
| 7 side docks | Above; with a ring and a badge, 18 readings, no fault (`side-n-2.log`) | holds but for the 440 px box; between folded and open is not read |
| 8 flat glass | Above | holds. Over heavy black or white text a resting word reads 5.8 to 1 in light and 6.3 in dark at 1, 2 and 3 pixels a point, and the glass between is even to 2.5 L*. With the blur taken off words still read 5.2 and the text behind can be made out (`behind.log`) |
| 9 Safari | Playwright WebKit as above; it draws no blur, so its glass is not judged. Simulator, iOS 26.5, a real finger: a strip in light and dark and a side dock that shows every seat stand 6.0 px out and within 0.3 px of the finger, and choose the right place (`sim-hand-2.log`, `sim-hand-3.log`, `shots/safari-*.png`). On the last build the finger ran 52 px past the end of the side dock's run, the lens stopped on the last place, and that place was chosen. The blur is drawn there | holds as read: gate 2's held frames are Playwright's |
| 10 names, size | One new name, `lens`. The dock folder is 5,137 code lines; the limit is 4,885 (`size-2.log`) | **misses by 252** |

**Pages:** the eleven dock pages and the tabs page open with no error and no sideways scroll at 1440 light and 390 dark (`pages-7.log`), and at 1440 dark and 390 light in round 2 (`pages-5.log`). After those runs one block of `segmented.css` moved up the file; `last-arm.log` and the WebKit and simulator runs are on the build in `ready/`, the pages, gaps, shape and gesture logs of this round (`pages-7`, `gaps-4`, `shape-6`, `own-6`, `pan-2`, `scroll-rtl`, `again`, `1150-again`) on the one before the move.

**Unit tests:** 107 of 3,404 fail here and the same 107 fail on the liquid arm (`unit.log`). One test that asked for the groove's shade now asks for none. The 107 are owed by whoever lands the new dock.

**Frames that ran long:** in WebKit a slide had up to 3 frames over 20 ms, the longest 70, on a Mac at a load near 35. Chromium had none. On a strip that pans WebKit had 7 to 12 of about 300 over 20 ms.

## What LIQUID.md calls a miss

- *Layout in a dock's open and choice:* not worked on. *Size:* worse, by the lens.
- *Words in sea:* not cured; the demo has no colour now, and a site that sets a sea `--seat-tone` still gets it.
- *Its Safari readings:* the lens's are here. The dock's parting and joining in the simulator is still unread.

## For 11.5.0

Over 4da7093f567a068df822d97f45538e19a32fd565, the head at 04:26 on 31 December (`git rev-parse release/11.5.0`): 15 files, 13 lines removed, nothing renamed. **Take one of two patches, by what is on the branch:**

- `for-1150/tabs-lens-1150-over-warm.patch`, after the warm lane's 26 rows (`ls ../../../warm-1230/warm/rows/*.patch`). This is the one to ship. `mkpatch-warm.sh` makes it again and stops if that lane has changed the hover rule.
- `for-1150/tabs-lens-1150.patch`, over the head alone. There the lifted lens is a square-cornered box with a strong line, 11.5.0's own shape; it should not ship by itself.

They differ in one rule, the ink under a pointer, which the warm lane rewrote. The two lines for the release notes are `changelog.patch`, apart, because the warm lane writes in the same place.

- **Read with the warm rows on:** the strip that pans, 6.0 and 6.0, with a mouse and a finger (`last-1150-warm.log`); the simulator's Safari with a real finger, on that strip in light and a whole strip in dark, 6.0 past the bar, within 0.2 px of the finger, the right tab chosen (`sim-1150-scroll.log`, `shots/safari-1150-scrolling-strip-light.png`). Alone: Chromium and WebKit (`last-1150.log`, `wk-1150-scroll.log`, `shape-6.log`, `gaps-4.log`).
- `lens` is on by default. The old drag stays, for `:lens="false"`. Its gaps were equal already.
- **Its side dock** does not put icons outside. It wrongly called itself whole; that is cured, with a test. It still cuts a seat at an end of its run, and its end gap still shrinks in some heights. Both cures need the new dock's run and are not in the patch.
- **Tests:** types pass. Of 3,561 tests 37 fail; 36 of them fail in the archive too, which has no `docs/` and no build, and the other, a fuzz of the aurora's settings, passes by itself (`1150-unit-3.log`). This was the patch over the head alone; no unit run was made with the warm rows on.
- It changes what a drag does on every site's strips. Whether that belongs in a minor is **to rule**.

## Also to know

- Menus and cards in this demo are browner than 11.5.0's. The arm was cut before 11.5.0 made light glass the card's own colour (`styles/tokens/glass.css`); landing on 11.5.0 brings it.
- `vSpecular`, `useSpecularTracking` and `createSpecularWriter` are still exported and paint nothing.
- On a phone the navigation dock folds to one place and a menu, so a finger finds no lens on it; the strips, `capsule` and `rail` have one.
- For a few minutes this round a throwaway repository inside `trees/` had one commit of its own, against the brief. It is deleted; the main repository was not touched.
- A letter that crosses the lens's rim is cut there, larger inside than out. It is not shown twice.
- Left on disk (`du -sh`): `trees/` 60M (the arm, and 11.5.0's tree with its archive, no `docs/` in it), `gates/` 62M, `sim/` 82M, `critic/` 29M, `ready/` 3.5M, `shots/` 11M. The build copies the readings used are deleted; `tools/snap.sh` makes one again.
