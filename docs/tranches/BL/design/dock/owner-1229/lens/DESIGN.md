# The lens: the chosen mark lifts under a hand, magnifies and follows; equal gaps; whole side docks; flat glass

2026-12-30 14:25 EST (`date`). Design seat, claude-fable-5-2 by its own system identity. No browser was launched and nothing was drawn: a figure is arithmetic (`node design/figures.mjs`, its output `design/figures.log`, cited `fig:`), a reading of the owner's picture, or a line of the tree behind port 5617. `arm:` is `../liquid/trees/arm/src/`, `L:` `../liquid/DESIGN.md`, `LQ:` `../liquid/LIQUID.md`, `R:` `../RULING.md`, `S:` `../STUDY.md`, `A:` and `T:` atlas's `owner-1230/APPLE.md` and `TO-GLASS-1230.md`, `BM:` `docs/tranches/BM/study/DESIGN.md`, `IN:` its `INBOUND.md`, `BB:` `docs/tranches/BB/audit/liquid-glass-audit-digest.md`, `WL:` `docs/tranches/BB/waves/BB.W-LENSING.md`, `MC:` `docs/precepts/motion-canon.md`. What `R:` and `L:` settled stands where this page is silent.

**Amended 2026-12-31** by the build seat after the critic's first round and `INBOUND-LAW.md`: the lifted fill, the line, the landing (section 2), the end pads and the box that cuts (section 3), and the shadow (section 4). Each changed place says "round 2". Round 3, the same day: a strip that pans (section 2).

## The idea

The chosen mark and the lens are one object. At rest it is a flat soft fill, the same distance from its bar on all four sides. Under a press it lifts: it grows 6 px past the bar on every side, its tint clears, one even hairline comes up round it, and the words and icons under it stand 1.15 times larger. It follows the hand one to one, longer while it is fast; let go, it flies to the nearest place and lands whole. It is on for every segmented strip and every dock's row of places. Nothing is shaded: glass is one flat fill that shows what is behind it, one even line where an edge is needed, no painted light.

## 1. The earlier work, answered

| Earlier work | Used | Left, and why |
|---|---|---|
| `R:` (the owner, 29 and 30 Dec); `T:` (atlas, 30 Dec) | Capsule, one mark, one edge, the soft mark; the strip's mark "as a lens on top" (`R:61`); the first frame read alone, one spring, one owner a gesture (`R:76-78`); vertical docks, tabs, shading, 2 January (`T:8`, `:17-18`, `:36`) | "by choice of the site" (`R:69`): on by default now (the owner, 13:44) |
| `L:`, `LQ:` | The player on the dock's spring; stretch as speed times 24 ms, to 19 px (`L:54`); the second row within 0.48 px (`LQ:28`); a throw judged 0.12 s ahead (`LQ:47`) | The three glass steps and the colour (13:44). A lens kept inside the bar (`L:82`). The lit edge and the sheen (`arm:components/dock/styles/dock.css:12`, `:29-30`), struck at 13:46 |
| `A:` (iOS 27 as rules) | An inner corner is the outer less the gap (`A:17`); 44 px (`A:100`); a spring that can be interrupted (`A:26`); edges over shadows (`A:43`); no glass on glass (`A:224`); bent light is Chromium's alone (`A:227`) | "a lighter line along the top inside", a soft shadow to 12 % (`A:219-220`): struck at 13:46 |
| `S:` parts B and C | Apple's chosen capsule sits 6 px inside its bar all round (`S:156`); `translate`, `scale`, `opacity` on every Safari's compositor, `clip-path` on none (`S:188-192`); a capsule scaled on one axis bends (`S:188`) | "energizing with light", the glow under a finger (`S:173`, `:177`): shading |
| `BM:` section 13.1 | L1 follows and settles; L4 one sign at full strength; L15, L16 commit, a cancel returns; a place only passed is never chosen (`BM:23`); L8 no glow; nothing refracts (`BM:26`); 6 px of slack (`BM:300`) | Reversed at 13:44: L2, L3 no lift; L9 no growing glyph; L12 no magnifying by a copy (`BM:598-608`). L5 no stretch (`BM:601`): it lengthens and never thins |
| BM `INBOUND.md`, `OPEN.md`; `pass-9/goo`, `pass-10/goo`, `pass-10/access` (`find` shows no lens folder) | Where a lens is in the way (`IN:31`, `:57`, `:80`): the off switch; it fires nothing it passed (`IN:58`, `OPEN.md:30`); focus, ARIA and order hold (`IN:49`); cost on intent (`IN:66`); legs as frames (`pass-10/access/frames.json`); a grown part takes no pointer (`BM:497`) | The SVG filter (`pass-10/goo/goo.next.css`): the neck is a path now (`L:25`). O-1, O-2 (`OPEN.md:13-14`): not this page's |
| `BB:`; `WL:` (its folder is not on disk) | The drag: capture, speed over a short window, release to the nearest, the click after it swallowed, `touch-action`, keys as the other way in (`BB:124-134`, `:180-184`); the rear lags (`BB:177`); a lens carries no colour (`WL:129`) | Refraction by `feDisplacementMap` in `backdrop-filter: url()` (`BB:10-12`, `WL:8`): Chromium only. Edge glint, pointer light, press swell, squish by scale (`BB:17`, `:29`, `:128`): shading, bent ends |
| `MC:` | Nothing cuts (P0); two fifths a frame, five frames (`MC:106-108`); a body with a speed turns on the player (`MC:95-98`); P5's properties (`MC:188-200`); reduced, a gesture works and a mark fades across (`MC:272`, `:283`) | "its edge moves 4 px or less" (`MC:64`) binds a hover; a held lens moves 9 to 14 px, by the owner's order |

## 2. The lens

```
  at rest                          lifted, 200 ms after a press     in the hand, moving right
                                  ╭──────────╮                              ╭───────────────────╮
 ╭───────────────────────────╮    │          ├─────────────────╮    ╭───────┤                   ├──╮
 │╭───────╮                  │    │          │                 │    │       │                   │  │
 ││ Words │  Icons and words │    │  Words   │ cons and words  │    │ Wor   │ s    Icons an     │ds│
 │╰───────╯                  │    │          │                 │    │       │                   │  │
 ╰───────────────────────────╯    │          ├─────────────────╯    ╰───────┤                   ├──╯
                                  ╰──────────╯                              ╰───────────────────╯
  the same gap g on all four       6 px past the bar on every       the front edge under the hand; the rear
  sides; no edge of its own        side; the row inside at 1.15     trails by speed × 24 ms, 19 px at most
```

| `fig:` | Strip, mouse | Strip, touch | Dock |
|---|---|---|---|
| Bar, mark at rest, gap `g` | 42, 34, 4 px | 52, 44, 4 (3 under 640 px) | 56, 40, 8 |
| Lifted: tall, long (`W` is the place's width) | 54, `W` + 20 | 64, `W` + 20 | 68, `W` + 28; a round seat gives a 68 px circle |

- **Stands out** 6 px past the bar on every side, 1.2 to 1.3 of its height; a rebuild measured against iOS 27 stands 1.3 (BM `read/rida-ui.md:62-67`). Near a box that clips it stands out by the room there is. A strip that pans clips for itself, so while its lens is up it lends its scroll to the port inside it and the lens stands beside the port, 6 px out on every side (round 3); while the row pans under a held lens, the lens waits 6 px past the edge. Its end is half its height at every size.
- **Magnifies** 1.15 about its own centre: a 14 px word reads 16.1 px, a 20 px icon 23. That rebuild uses 1.107, and 1.2 on a glyph (`rida-ui.md:296`, `:159`). The larger row is the lens's second copy, in the chosen ink: `arm:components/tabs/composables/useStripLens.ts:47-52` places it by `translate` today, and `scale` joins it.
- **Rim.** One 1 px line of the ink at 14 % (dark 16) all round (round 2), drawn with the lift. No light top, no dark foot, no shadow. **No bend.** Tried on paper only: bending the page needs a filter Safari does not draw behind an element (`BM:26`); bending the row needs a third copy under a ring-shaped cut, two more layers and a seam. Neither is free. What is free stays: a word crossing the rim breaks there, larger inside than out.
- **Stretch.** The rear edge trails by the speed times 24 ms, 19 px at most (7 px at 300 px/s), by nothing at rest. It never thins.
- **Lift and settle** ride the dock's spring (0.30 s, 0.88; `arm:composables/motion/spring/springPresets.ts:85-87`): 0.137 of the way in its largest frame, 0.30 % past its end.

**From first touch to rest,** in frames at 60 Hz. 0: a press on the chosen place; its layers were raised when the hand arrived (`arm:components/tabs/styles/segmented.css:329`). 1 to 3: the edges are out 0.5, 1.6 and 3 px of 10, the copy at 1.007, 1.024, 1.045. 12 (200 ms): lifted, the fill at its thinnest, the copy at 1.145, the hairline full. A slide of 6 px takes it, its front under the hand at every pointer event. Let go: the place nearest where it would rest, 0.12 s ahead, is chosen once; the lens flies there from its place and speed while all that lifted returns on the same spring, landing within half a pixel in 233 to 267 ms over 46 to 300 px. A press in flight takes it where it is drawn.

| `fig:` | Light | Dark |
|---|---|---|
| At rest | the ink at 17 %, 1.39 to 1.42 off the glass, no line | 13 %, 1.41 to 1.43 |
| Lifted (round 2) | the ink at 7 %, clear; a line of the ink at 14 % | 6 %; 16 % |

Round 2: the lifted fill was solid, since a quiet word beneath reads beside its larger self through anything thinner. The row beneath is masked where the lens is instead, so the lens can be clear. From rest to lifted and back the tint only thins and thickens, so it is never the bar's own colour.

**Who owns a gesture.** A press on the chosen place lifts the lens; a quick tap there shows the lift begin and fall, and chooses nothing. A slide of 6 px along the row brings the lens to the hand: from any place of a row that fits, from the chosen place alone in a row that scrolls, where a slide elsewhere pans the row as today (`R:78`). A tap on another place chooses it at the click and the mark flies there unlifted, as today. A slide across the row is the page's scroll: the lens returns and nothing is chosen. A place only passed is never chosen or pressed, and the lens lands only on a place that can be chosen. Keys, focus, ARIA and VoiceOver's order are untouched; the copy is `inert` and `aria-hidden`, and the lifted lens takes no pointer.

**Reduce Motion** gives a still form: no lift, no magnifying, no stretch. The flat mark follows the hand at its rest size and, let go, fades out where it is and in on the chosen place, 150 ms in all (`useStripLens.ts:97-107`).

**On a dock** the lens is the strip's, on a run that has a current place; a folded dock has none. Its copy is the run's seats with their badges and level rings, made when a hand comes to the row and never in a frame that starts a motion (`R:76`). A release presses the landed place once; if the site does not take it, the lens flies back.

## 3. Equal gaps, and a side dock's ends

**The rule.** The mark at rest is the chosen place's own box, read on both axes, and a bar's padding is one number on all four sides, so the mark's end radius is the bar's less that number. **The owner's picture, measured** (`python3 -I design/picture.py`, `design/picture.log`): the lens stands 0 px from its 42 px track above and below, and 4.5 px short of its end. **Its cause,** read in the sheet: `segmented.css:306-310` sets `inset: 0` on the lens's windows by a two-class selector, which outranks the one-class `inset-block` of the trim at `:321-323`. On a row the lens is therefore the strip's whole height, and a trim short of the end: the crescent. A column is right because its rule has two classes and comes later (`:344-346`). A dock's gaps are equal while its end pad follows its block pad (`arm:components/dock/styles/density.css:193-206`).

```
 ╭────╮   the end's radius is half the width; the first seat stands one pad in, on the end's centre
 │ ◉  │   seats fixed at the head hold
 │ ○  │ ┐
 │ ●  │ │ the run: whole seats only, scrolled and snapped, the current seat in view
 │ ○  │ ┘
 │ ◐  │   seats fixed at the foot hold
 ╰────╯   16 px clear of the window's visible edge
```

**A side dock** is never taller than the room it stands in: the window's visible height in `dvh`, less its inset at each end and the safe areas, and 48 rem at most. Today's `min(80vh, 48rem)` (`arm:styles/tokens/offsets.css:43`) knows neither where the dock starts nor Safari's bars. Inside, the ends hold and the middle gives: the run shows whole seats and scrolls the rest. A horizontal run does so (`arm:components/dock/styles/run.css:413-425`); a vertical one is refused it at `arm:components/dock/composables/useDockFit.ts:52` and `run.css:427`. The glass sheds the leftover, so each end stands one pad from a whole seat, and a seat in transit is cut by an arc on the end's own centre (`run.css:321`). A seat that would eat into an end pad is not shown (round 2). A dock in the page is held to the box that would cut it, with the same room at its foot as at its head (round 2). A ring or badge stays 2 px inside the end's arc: on a 40 px seat in a 64 px dock, a badge centred on the seat's rim is 10 px in radius at most (`fig:`).

## 4. The flat glass, value for value

The dock, its seats, the tabs, menus and hints read a few shared names; each is cut where it is declared. Paths are under `arm:`.

| Struck | Its value today | In its place |
|---|---|---|
| The dock's sheen | white at 34 % (dark 6 %) from 2 rem, gone by 3.75 rem (`components/dock/styles/dock.css:29`, `:38`, `:50`) | nothing: the fill alone, the card at 0.80 (dark 0.69) over a 10 px blur (`:25-28`, `:36-37`) |
| The dock's lit edge | 1 px: white 95 % at the top, 40 %, shade 22 % at the foot; dark, white 34, 9, 16 % (`:30`, `:39`, `:61`). Top and foot read up to 1.49 and 1.59 against the glass; dark, 3.09 and 1.67 | the same 1 px path in one ink, the foreground at 14 %, dark 16 (round 2) |
| The rim: a lit top, a shaded foot and side | `inset 0 1px 0` white 10 % (dark 8 %); `inset 0 -1px 0` ink 6 %, `inset 1px 0 0` ink 4 % (`styles/tokens/glass-fx.css:100-106`, `dark-arm.css:383`) | none; a plate's own 1 px border is its one line (a menu's: ink 16 %, `styles/glass/overlay-plate.css:426`) |
| The tabs' sunken well | `inset 0 1px 2px` ink 7 % (dark 11 %) (`styles/glass/glass-capsule.css:88`) | the track's flat fill and one 1 px line of the ink at 8 % (`--ink-seam`), 1.17 on the page |
| The shadow under a capsule, a menu or a hint | `0 8px 24px` at 14 % (`styles/tokens/shadow.css:25`, by `glass-fx.css:193`, `overlay-plate.css:434`, `styles/glass/ladder.css:144`); the overlay rung's `0 25px 50px -12px` at 25 % | none on a seat, a mark or a button; none under a menu, a hint or a card either (round 2, `INBOUND-LAW.md`) |
| The state light | a cream disc 36 % of the plate, to 0.16 strong, added by `plus-lighter` (`styles/glass/material.css:137-190`) | none; fill and ink tell a state |

## 5. Names a site may write

- **New:** `lens` on `SegmentedTabs` and `GlassDock`, on by default; `:lens="false"` turns it off. **Gone:** `draggable` on `SegmentedTabs` (`arm:components/tabs/types.ts:91`; no site sets it, `BM:315`).
- **Kept:** `--seat-tone`, unset by default; `data-fill`; `#capsule`; `DockSeparator`; `--dock-capsule-gap`; `--dock-max-block-size`, whose default becomes the room.
- **Nothing from 11.5.0, gone in 12.0.0:** `--glass-rim-top`, `--glass-rim-bottom`, `--tab-track-recess-ink`, `--glass-shadow-capsule`, the `--glass-specular-*` family.
- **The demo** loses its Glass and Colour switches (`arm:../demo/stories/dock/_parts/DockArms.vue:6-7`). One glass stays: 10 px, saturation 1.5, strength 0.80 and 0.69.

## 6. Gates

Read in Chromium's GPU lane and Playwright WebKit, light and dark, at 390 and 1440; "held" is each 60th of a second. `L:`'s gates stand where these are silent.

1. **Equal gaps.** At rest, on every strip of the demo and every dock row, the mark at the first, a middle and the last place, left to right and right to left: its gaps above, below and at an end agree within 0.5 px, and its end radius is the bar's less that gap. The owner's strip first (`arm:../demo/stories/dock/nav.vue:46`).
2. **The lens's shape,** held, through a lift, a slide at 300 and 900 px/s, a release and a press in flight: one capsule within 0.75 px of the mark's box grown by `g` + 6 px times the lift; longer at the rear by the speed times 24 ms, 19 px at most; never thinner; never over 6 px past a bar's end or cut by a box that clips; one edge in and one out on any line across it. No leg over two fifths of its change in a frame or under five frames; a release lands within 0.5 px in 270 ms over 300 px; nothing passes its rest by over 1 %.
3. **The copy:** at 1 + 0.15 times the lift about the lens's centre, and on the row beneath at rest, each within 0.5 px; no word beneath reads over 1.05 through a lifted lens; held still, a magnified stem's edge is within one device pixel of a resting stem's.
4. **Per frame,** by Chromium's trace and `getAnimations()`: in a lift and a settle, after the first frame, no layout, script or style write; only `translate`, `scale`, `opacity` and one colour of 200 ms or less. In the hand, one write per pointer event and no layout read. A page's first press, in WebKit: one forced restyle and one layout at most in its first frame, which is no longer than the next (`R:92`). No `will-change` at rest.
5. **Ownership,** by a scripted mouse and finger: every sentence of "Who owns a gesture"; a 5 px wobble is a tap; a place only passed gets no `click`; a link under the hand shows no drag image.
6. **Access and Reduce Motion:** tab order, keys, ARIA and the accessibility tree are the same with the lens on and off; the tabs' 23 tests pass unchanged (`LQ:28`); forced colours give `Highlight` and `HighlightText` at 4.5; gates 1 and 2 hold at 200 % text. Reduced, nothing scales or stretches and a release is two fades, 150 ms in all.
7. **Side docks whole.** With 1, 2, 6, 9 and 13 seats, with and without fixed seats, a level ring and a count badge on the first and last, at heights of 320, 420, 568, 720 and 900, at 100 % and 200 % text, open, folded and between, scrolled to both ends: no pixel of a seat, icon, ring or badge outside the capsule's path; every shown seat whole at rest; each end one pad from a seat within 0.5 px; the dock inside the visible window.
8. **Flat glass,** on a dock, seat, tab, track, menu and hint: no gradient in the computed style, the aurora and a scroll edge's mask aside; no inset shadow; no blurred shadow (round 2); over a flat ground an edge's top, foot and sides are within 2 of 255 of each other; `git grep` finds no reader of a struck name in `src/`; every word 4.5 or more.
9. **Safari:** gates 1, 2, 3 and 7 in Playwright WebKit and, held, in the iOS 26.5 simulator's Safari, with no frame time taken from it. `LQ:24` and `:34` stand unread (`@@SIM@@`, `@@WK@@`); this fills them.
10. **Names and size:** `lens` is the one new name; one composable serves the strip and the dock; the dock folder's count is reported against 4,885.

## Not read, and asked

- The cause in section 3 is a reading of the sheet that fits the picture's measure; no build was run, and gate 1 proves or refutes it. Why atlas's side dock overflows (its `shots/134618.png`) was not found; gate 7 holds whatever the cause.
- `LQ:`'s misses. Layout in the frames of an open and of a choice at 390 (`LQ:23`): the lens adds none (gate 4), and the dock's is read as time beside 11.4.1's (`R:94`). Words in sea (`LQ:26`): with no colour the default passes; a site's sea turns 0.24 of a word where the gate asks a quarter, to cure by the toned word's lightness (`arm:components/dock/styles/controls/mark.css:28`). Size (`LQ:30`): 35 lines over before this work.
- Asked of the orchestrator: whether `draggable` leaves in a minor or is read as `lens` until 12.0.0; where the dock folder's limit stands with the lens in it; whether cards and sheets lose the same rim and shadow in 11.5.0, since they read the same names.
- Atlas's `SHADING.md` did not exist at 14:25 (`ls`); section 4 is to be read against it when it does.
