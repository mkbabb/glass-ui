# Critique, round 1 (2026-12-31 11:24 EST)

Row 1 holds. Row 2 does not yet: five things to cure, below. Read on `850158320` with both patches applied in turn, no fuzz and no rejects (`trees/critic`), in Chromium 149's GPU lane. No WebKit run and no unit tests of mine.

## Row 1: nothing blocks

`witness/critic.mjs`, the `sheet` cells: a live sheet with detents, open and then held 90 px along its drag, on four sides with a site's margin, width, logical inset, short box, CSS corner, corner in per cent, page zoom and narrow width. On the patch 32 of 32 keep the frost on the plate's box and corners (`log/critic-chromium.txt`). On the head 26 of the same 32 fail, by 24 to 40 px in the cells I read (`log/critic-sheet-head.txt`). The held sheet with a site's 36 px corner over words: `shots/critic/sheet-bottom-corner-by-css.png`, one shape and no blur beside it.

Not read by me: open and close frames, modal sheets, a phone, WebKit. The builder's open WebKit reading (script sees the frost up to 6 px off in fast frames) is the same on the head, so it does not block.

## Row 2: to cure

1. **On a folded GlassDock the two ends break off the border.** At the end of the page each round end stands nearly 1 px inside the line, with a step where they meet: `shots/critic/ends.png` (DPR 1, 2 and 4; folded, open, folded again) and `shots/critic/gap3.png`. The folded dock was 103.5625 px wide and shows it at every DPR; the open one was 450 px and does not (`log/critic3-chromium.txt`). The numbers given to the line match the box, so a likely cause is the stroke's box painted on whole pixels while the ends are placed at a fraction; I did not prove it. A `fit-content` dock takes its width from its words, so a fraction is usual. The builder's page used a 680 px host alone.
2. **`scroller` still steps when the page is busy, the fault the row is for.** With the page's thread held for 100 ms a frame, five notches of 22 px: `value` moves in 42 filmed frames, about 4 px at most after the first notch; `scroller` moves in 9, 20 px at a time (`log/critic2-chromium.txt`). Its ease is a transition of `--_scroll-progress-rim-at`, and the trace puts 3 of 3 animations on the page's thread. The builder's trace ran `value` alone (`witness/rim.mjs`, `m === "value"`). The design asks for the compositor. It also costs more: six notches take 62.1 ms of style work with `scroller`, 16.6 with `value`, 0.6 on the head (`log/critic-chromium.txt`, `work`). So "pays none of it" (`RIM-HALO.md:67`) is true of script and misleads on cost, and the heading "The line is on the compositor" is false for `scroller`. Move it on the compositor, or leave the prop out of 11.5.0; atlas uses `value`.
3. **A vertical line in the page's flow makes the page longer.** A 400 px vertical host at the foot of a page: 6,776 px of page at 0, 6,736 at 0.1, 6,576 at 0.5, 6,400 at 1; the head stays at 6,400 (`log/critic-chromium.txt`, `host in the page's flow`). The window slides down out of the host, and its `clip-path` hides it but does not take it out of the scroll area. The value then changes the scroll range it is read from. The same should hold in any scrolling parent. The root has to clip, as the design said.
4. **A see-through ink shows a dark blot at each end.** The round end lies over the stroke, so the two alphas add: `shots/critic/see-through-critic.png` against `see-through-critic-head.png`, ink `rgb(28 124 74 / .4)`, 3 px. A site can pass such an ink through `stops` or `--scroll-progress-rim-ink`, and the head drew it even.
5. **Bound to a nested scroller, the value told to assistive tech goes stale when rows are added.** At the end, 60 rows added: the page stands at 0.442, the line at 0.440, and `aria-valuenow` says 1 until the next scroll ends (`log/critic-chromium.txt`, `page grows`, nested and bound). `borderLine.ts` watches the size of the children it found at mount; `useScrollProgress` also watches for new ones. The comment there, "A page that grows or shrinks at rest changes the share with no scroll", promises what it does not do.

## Row 2: what held

- The notch: 5 px at most in a filmed frame after the first with `value`, against 22 on the head, whether the page is free or busy.
- End, Home, and a page that grows, by `value` and by `scroller`, the page and a nested scroller: the line lands on the page's share.
- At rest: no style pass, no layout and no script in one second.
- The dock pressed open: the line keeps to its host in the frames filmed at two places on the page, as the head's does (`shots/critic/morph.png`). In both, the line rings the "A" seat alone for part of the opening; that is the head's fault and not this row's. A per-frame read by script saw the old size for a moment at each change; it reads before the size observer runs, so I do not count it.
- Light and dark, right to left.

Not read: a finger, Reduce Motion and a trackpad (the builder's cells cover them), forced colours, WebKit.

If cures 1, 3 and 4 cannot hold by noon on Friday, row 1 goes alone.

# Critique, round 2 (2026-12-31 14:22 EST)

Row 1 needs one more rule. Row 2 needs three cures, all for faults the head does not have. Read on a clean tree of `release/11.5.0` at `5b473187d` with both patches applied in turn, no fuzz and no rejects (`trees/r2c`), against the same tree without them (`trees/r2h`), in Chromium 149's GPU lane. `tests/components/sheet` and the rim's tests: 163 pass. No WebKit run of mine. Pictures below are in `shots/critic-r2/`, the head at the left and the patch at the right.

## Row 1: to cure

1. **A flush sheet with detents and a site's own corners on all four still draws square blur past two of them.** With `border-radius: 36px` on the sheet, 559 to 579 px of frost lie outside the plate on all four sides and on a phone, in the two corners at the window's edge (`log/c2-chromium.txt`, `detents flush, all corners 36`; `z-corner.png`). The head does the same (773 to 794 px, both pairs of corners). `RIM-HALO.md` says the frost copies a site's corners; here it copies them onto a box 100dvh long, so the copied pair lands past the window. The surplus could be left off when the sheet has corners of its own: `[data-flush]:not([data-corners])`.

What held: 51 of 60 cells pass, against 5 on the head: margin, a 1 px inset, mixed corners, square corners, short sheets, four sides, phone and desk, detents and none. Two of the 9 that fail are left sheets with no detents, at 34 and 35 px against my limit of 30, along the edge of a curve; I do not count them. The other 7 are fault 1.

## Row 2: to cure

2. **When the dock changes size while the line moves, the line's ends leave the dock.** A folded dock whose label changes with the section, as the page jumps: from a long label to a short one, the two ends float up to about 70 px outside the dock, and for most of the move the line itself is not drawn (`y-label-shorter-and-jump.png`); from a short label to a long one, two marks cross the words (`y-label-and-jump.png`). A dock that folds during a jump leaves the same marks beside its first seat (`y-fold-and-jump.png`). On a 680 px host cut to 300 px in a jump the end stands past the host for 17 frames, 313 px at the worst (`log/c2-chromium.txt`, `resized in a jump`; `z-resize.png`). The head keeps to its host in each of these. Cause: `move()` writes its keyframes in px of the box it had, and `measure()` does not aim a running move again (`borderLine.ts`). The stroke's rest place is taken from the new box, so the parts disagree.
3. **At a window zoom of 125 % or 150 % each end is thicker than the line.** On a true device scale, with no emulation: at 1.25 the line is 1 px of ink and its ends 1.9; at 1.5 the dock's are 2 and 2.5, a 1 px line's 1 and 1.5; at 2.5, 3 and 3.5 (`log/c4-chromium.txt`, `y-true.png`). The head's ends are the line's own width. At 1.1, 1.75 and 2.2 the difference is 0.1 to 0.25 px. A Windows screen at 125 % and a browser zoomed to 125 % both give this. The clear pixel of padding is 1 CSS px, 1.25 of the screen's, so a part-pixel edge is a likely cause; I did not prove it.
4. **On a host whose corners are not all one circle the ends come off the border.** `0 0 24px 24px`, a bar hung from the top of a window: a loose mark under the curve at 2 % and at 97 %, and a doubled one at the end (`z-shapes.png`). `28px 8px 28px 8px` and `40px / 20px` do the same (`z-shapes2.png`). The head follows each. `types.ts` says the border edge follows the host's corners. Cause: `measure()` reads `borderTopLeftRadius` alone, and its first number. The least cure is to leave the round ends out where the corners are not one circle, and say so; the line is then the head's, cut square.

## Row 2: what held

- Of round 1's five, the prop `scroller` is gone, and the ends join the border on a 300 px host at DPR 2 (`z-shapes3.png`) and on the folded dock at DPR 1 (`z-dock.png`). The page's length and the see-through ink I took from `log/r2-chromium.txt` and did not run again.
- A finger's stream on a phone's window: at most 0.9 % behind, and it lands 54 ms after the page stops.
- Square hosts, a 56 px circle, a 3 px line, a jump on a dock that keeps its size.
- A wheel's notches while the dock opens or folds: no mark away from the line in the frames filmed.

## For whoever rules, not a block

- The brief's "no script on a scroll frame if the engine has scroll timelines" is not met, and `RIM-HALO.md` says so.
- A host under a `scale` of 0.8 draws the ends a little darker than the line (`z-shapes3.png`).

Not read by me this round: Reduce Motion, WebKit, forced colours, an open or close of a modal sheet frame by frame.

If 2, 3 and 4 cannot hold by noon on Friday, row 1 goes alone, with its own cure.
