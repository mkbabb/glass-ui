# A dock that grows into its panel, and one law for everything that opens

> 2026-12-31 10:49 EST: OWNER-0740.md and GROW.md win over this text. The windows ("The cut") are dropped for one `clip-path`, and the corner is rounder while the plate is small.
> Round 2, same day: three rules were added after the review, and are written in their places below: when the glass changes strength ("The travel"), what lies on the button's spot ("Role and keys"), and a theme row that needs no `shape` ("The theme row").
> Round 3, same day: a theme that turns while the plate is up ("The travel").

2026-12-31 06:49 EST (`date`). Design seat, claude-fable-5-2 by its own system identity. No browser was launched; nothing was built. A number is arithmetic (`node design/frames.mjs`, its output `design/frames.log`, cited `fr:` and a section), a line of source, or another seat's reading, named. Figure: `figure.svg` (`node design/figure.mjs`; `figure.png` is ImageMagick's drawing of it). `R:` is `src/` at release/11.5.0's head, 4da7093f5; `S:` `~/.dev-logs/glass-studies-1230/SURFACES.md`; `O:` `../owner-1229/`; `AP:`, `BR:`, `OR:` atlas's `owner-1230/APPLE.md`, `BRAND.md`, `ORDER.md`; `IN:` `INBOUND-BM.md`.

**His words** (`OR:102`): "this should be a dock and our container item should grow from that, communicate with glass-ui". Minutes later he widened it to all of glass-ui: what is pressed grows into what it opens, as in iOS 27, and nothing teleports. That it goes back the same way is the sessions' reading and Apple's rule (`AP:22`).

## The law

1. **One box.** What a press opens is drawn first as the box that was pressed (place, size, corner, colour) and travels as one plate to its own box; closed, it goes back the same way. Glass the pressed thing stands in is the plate's glass: that piece is hidden from first frame to last, so there is one glass, one blur and one edge throughout.
2. **Nothing is scaled.** The plate is laid out once, at rest and final size; only a cut travels over it. What it holds fades up as the cut makes room; what the pressed thing held fades out. The scale in `originFrame` (`R:components/_shared/overlay/origin.ts:37`) goes.
3. **One spring, one number.** The dock's row (0.30 s, 0.88; `R:composables/motion/spring/springPresets.ts:85-87`), played by `playSpring` and held at its rest (`R:composables/motion/spring/playSpring.ts:103`). The number is what is left of the block leg, in px. The inline edge runs ahead (what is left of its way is the cube of what is left of the block's), so the box is a bar before it is a panel and a row has room end to end before the foot reaches it. Every part writes its `translate` or `opacity` from the number. A turn-round is `retarget` (`:45`): from what is drawn, at its speed.
4. **Back.** The pressed box is read once more. If it is gone or off the window, a plate on a window edge draws back to a bar there and fades in its last 90 ms; any other fades where it stands, 150 ms.
5. **Not grown:** a hint, a hover card, a toast; a toggle, a step along a row, a value that changes in place; a Dialog or Sheet that code opened (a fade in place, 150 ms, unscaled).

**The cut.** A window is a box the size of the plate at rest, with its corner, that clips and moves by `translate`; what is inside moves back by as much, so glass and rows stand still and only the cut moves.

```
 the plate at rest (dashed), laid out once     which corner each gives
 ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╮
 ╎        ╭────────────────●╮  ●  stays: the plate's own corner
 ╎        │  the box seen   │╎  X  moved in by dx: the other corner of the fixed edge
 ╎        ╰─────────────────╯╎  Y  moved up by dy: the corner under ●
 ╎<- dx ->        ^ dy       ╎  D  moved by both: the far corner
 └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘     inside all three, moved back by both: glass, edge, rows
```

One axis needs one window, and reka's wrapper is it. Two axes need three: the wrapper, the content element and one box more, with the glass, the site's class and its slot on a box inside. Each window draws its own stretch of the 1 px edge as a border and the others trim it, so the edge is whole in every frame.

- **Corner.** A grown plate keeps the corner of what it grew from, held to 16 to 28 px: a 40 px seat's 20 px end and its 8 px pad make 28, the dock's own end, so the close is concentric (`AP:17`). The first box is never under twice the corner. Corners over 2 px apart travel by `border-radius`: a style and a layer commit a frame, no layout.
- **Cost.** First frame: two reads, one style pass, the layout any popover has. Then, by construction, nothing on the page's thread: four `translate`s, three `opacity`s and the glyphs' turn on the compositor, and one blur of the box seen, 0.03 to 2.62 million device pixels on a phone (`fr:` 4). Safari runs those off the page's thread and `clip-path` on it (`O:STUDY.md:188-192`).
- **Stand-in,** for an engine that fails gate 1: the same box as one `clip-path` on the plate, a style and a clip a frame on the page's thread, 60 Hz in Safari. The owner is told.

**Against what shipped (`IN:`).** `readOrigin` (`origin.ts:24`) and `playSpring` are used as shipped; `originFrame` gives the windows' offsets where it gave a scale. The menu's clip of 11.4.0 (`R:styles/glass/reveal.css:266-325`) stays in 11.5.0 for a plate beside its trigger. Reversed, for the changelog: a Dialog that grew from a press goes back into it. Gaggle's `motion/morph.ts` gave the rule (a cap that stands, a foot that rides) but not its scaled band: glass scaled is a blur scaled, and three pieces are three blurs with a line between (`O:frosted/critique.md:9`). To replace it, the piece lays paint over the larger of the two boxes, so a box can shrink, and what follows in flow rides the foot. Its `motion/grow.ts` scales a title; here two titles cross by the fade.

## A line for each part

| Part | Grows from | Goes back | Not grown |
|---|---|---|---|
| GlassDock | its fold and open are this law already; under `grow` its glass is its panel's first box | the panel, into it | |
| Popover | under `grow`, the glass holding its trigger, laid over it (a seat among others keeps its dock; the plate's glass comes up in 50 ms). Else beside the trigger, as today | into that box | `trigger="hover"` |
| DropdownMenu | the same; a ContextMenu from a row-high box at the pointer | the same | |
| Select | its trigger, the chosen option where the value stood | into it | the phone's sheet form |
| Dialog | its `origin` (`R:components/dialog/Dialog.vue:19`) or its trigger | into it | opened by code |
| Sheet | a pressed box on its own edge, else that edge | the same way | under a drag it follows the hand |
| ExpandableContainer | its `origin` (`R:components/expandable-container/ExpandableContainer.vue:123`) | into it, as today | |

A row that closes its plate and opens another hands the box on; the second goes back to the first's origin. That covers the presses `IN:` lists for /school-grades.

## The dock

**At rest:** one seat, 56 by 56 (`O:lens/DESIGN.md:41`), glass at 80 % (dark 78), one 1 px edge, no shadow, a 24 px glyph (`S:39, 56, 60`), 16 px from the window or the safe-area inset.

```
 the brick outside (chosen)                    inside
 ┌───────────┐  23 px  ╭────╮                 ╭───────────────────────╮
 │ the brick │         │ ☰  │                 │ │ the brick │    ☰    │
 └───────────┘         ╰────╯                 ╰───────────────────────╯
```

**The brick stands outside:** the University's file, on the page with no plate and 11 px clear (`BR:20`), 23 px before the dock, gone under 720 px (`BR:268`). Inside it needs 70 px, over a capsule's 64, and a mark beside an icon on one glass reads as one button (`AP:139`). Open, light glass lets its red through at a tenth (250, 226, 221 against 255, 251, 246; `fr:` 4); the site may fade it.

**Two docks, one source.** Today's dock lends its one plate (`R:components/dock/styles/shell.css:225`); the new one lends the piece its trigger stands in, left out of its outline (`O:lens/trees/arm/src/components/dock/composables/outline.ts:17`). The piece that grows is the same files in both.

**The travel,** top right, 390 by 844, a 60th a frame (`fr:` 2a; `figure.svg`); corner 28 px and one edge on four sides throughout.

| Frame, ms | Box | Icon | Rows | Glass |
|---|---|---|---|---|
| 0 | 56 × 56 | three bars | none | the dock's hidden; the plate's at the dock's strength, so no pixel changes |
| 2, 33 | 180 × 179 | bars 0.80 | none | |
| 4, 67 | 304 × 385 | bars 0.13, close 0.57, a quarter turn on one centre | head and field 0.57, cut at their start | a wash at 50 % (dark 45) comes up: the menu's 90 % (dark 88) |
| 6, 100 | 347 × 561 | close | first letters clear; rows 1 to 7 whole | |
| 10, 167 | 358 × 750 | | rows 8 to 11 came in under the foot | |
| 16, 267 | 358 × 812 | | 12.9 of 20; the list scrolls | windows off; the plate's border is the edge |

**The glass keeps the panel's strength for all but the last stretch.** Between the dock's strength and the panel's, any strong colour underneath lights up (a red block read 128 of 255 where the panel at rest lets 73 through). So the wash is whole once the cut stands one dock-height past the dock, and 0.70 of it a third of that way: on the way out it is there by the first or second frame, on the way back it leaves over the last 60 px. Glass that no dock lends comes and goes over the same stretch.

**The button's picture on the way back wears the fill the button will have**: closed, and under a mouse if one still rests there. When the button is back it goes on from that fill in 120 ms, so a mouse that came or went is no step. The trip ends when the box is home, not when the spring's unseen swing has died away.

Largest step a frame: 0.27 of a leg, 0.35 of a fade. The inline edge takes 8 frames, the block edge 16, a fade 5 or more (`fr:` 1, 2a, 3). **Turned round** at 100 ms the foot goes on 29 px, repasses that place in 33 ms and is home 276 ms after the turn (`fr:` 3).

**A theme may turn while the plate is up,** and a theme row in the panel does just that. The plate wears two glasses, the dock's and its own, so both are read again when either changes and before the way back: at rest it crosses to the new theme in 180 ms, in flight the trip goes on in the new colours.

**Corners.** `side` is the way it grows, `align` the corner it shares: down and inward from a top corner, up from a bottom one, mirrored right to left; inside the window less 16 px (`R:components/popover/PopoverContent.vue:108`) and the safe areas.

**The long panel** (`fr:` 2a, 2b): a head of the dock's height (title, close); a 48 px search field; one scrolling list of a 124 px theme block and 20 rows of 44, showing 12.9 rows at 844 and 8.9 at 667. The field stands 72 to 120 px down, so a keyboard does not move it; the foot is held 8 px over the keyboard by one write a `visualViewport` resize, as the Sheet does (`R:components/sheet/SheetContent.vue:510`). Keyboards of 336 and 260 px (taken, not read) leave 8.3 and 6.0 rows. From a bottom corner the field is the row nearest the dock and the plate rides up (`AP:172`). Its text is 16 px (`AP:179`).

**Role and keys.** A panel with a field or a theme row is a `Popover`: `role="dialog"`, not modal, named, and a theme chosen does not close it (`OR:46`); a `DropdownMenu`, `role="menu"`, is for commands alone. Enter or Space opens; focus goes to the close, the plate's first control, and Tab stays inside (`PopoverContent.vue:327`); Escape, a press outside or the close sends it back and focus to the trigger, which keeps its name, `aria-expanded` and `aria-controls` (`R:components/popover/PopoverTrigger.vue:39`). 

**What lies on the button's spot.** A second press there never runs what came in under the hand. While the plate moves, a press on the button's box turns it round, whatever is drawn there. At rest a panel's site puts its close there. A menu is made of commands alone, so the plate keeps a line for the button itself: as high as the button, its name at one end, a close where its glyph stood, at the plate's top or foot, whichever is over the button. A press on the line closes the menu; the rows scroll past it. The line is drawn for the eye and the hand (`aria-hidden`): the menu's name, keys and rows are what they were, and Escape closes it.

The plate's parts add no role, name or tab stop. Reduce Motion: a fade in place, 150 ms. Forced colours: `Canvas`, `CanvasText`, a 1 px edge in every frame (in flight the line is a background, so the edge sets its own colour there).

## The one new name

`grow`, on `Popover` and `DropdownMenu` (Select and a Dialog's trigger in their lane): the plate lies over the glass that holds its trigger, corner on corner, and that glass is the plate. Under it the two offsets are not read and the dock is held open. No other menu changes.

```vue
<Popover v-model:open="open" grow keep-dock-open>
  <DockTrigger for="popover" aria-label="Menu"><Menu /></DockTrigger>
  <PopoverContent side="bottom" align="end" :side-offset="-48" :align-offset="-12" aria-label="Menu" class="p-2">
    <header><h2>Menu</h2><Button aria-label="Close menu" @click="open = false"><X /></Button></header>
```

The close, 40 px and 8 px in, stands on the trigger's centre. On published 11.4.2 `grow` is dropped: `Popover.vue:56` and `DropdownMenu.vue:28` set `inheritAttrs: false` and bind no `$attrs` (`git show v11.4.2:src/components/popover/Popover.vue`); the offsets (seat and pads, `R:components/dock/styles/density.css:124, 127`) lay the panel over its button, and it fades in. The build proves both, and SUNDAY.md is this section drawn on 11.4.2.

## The theme row

```
 A, chosen: three small pages                  B: one strip
 ┌────────┐ ┌────────┐ ┏━━━━━━━━┓             ╭──────────────────────────────╮
 │ Aa  ▬  │ │ Aa  ▬  │ ┃ Aa  ▬  ┃             │ ○ White   ○ Paper  ( ● Dark ) │
 └────────┘ └────────┘ ┗━━━━━━━━┛             ╰──────────────────────────────╯
   White      Paper       Dark
```

**A:** a `ToggleGroup`, `type="single"`, whose items the site's sheet stands in a column, a picture over a name (`sunday/panel.css`, `.themes`). `shape="cell"` does the same from 11.5.0 (`R:components/toggle-group/README.md:13`), but 11.4.2 and the new dock's tree have no such value, so the recipe does not ask for it. Each picture is a page of 109 by 60 px wearing its theme's class, so its ground, the ink of "Aa" and the rule's accent are that theme's tokens. At 6,540 px² each, White and Paper, 3.6 L* apart (`fr:` 4), are told at a glance. **B:** a strip of names after 16 px dots of ground; the two pale dots read as one, like the suns (`OR:101`). A is chosen.

## Gates

Chromium's GPU lane and Playwright WebKit, light and dark, 390 by 844, 390 by 667, 1440 by 900; held (each 60th) in the simulator's Safari, no frame time taken.

1. **The cut,** on a lab page first: three windows over one blur at 1, 2, 3 px a point, eight places: blur within 1 px of the box on sides and corners; inside, over a flat ground, neighbours within 2 of 255. A failing engine takes the stand-in.
2. **The box,** held, through an open, a close and turns at 50, 100, 150 ms: within 0.75 px of the law's; shared corner within 0.5; one edge in and out on any line, four sides within 2 of 255; under 0.5 px past rest; landed by 270 ms; no leg over two fifths a frame or under five frames; at a turn no edge steps back further than it last came on.
3. **Hand-over:** over the button's box, the frame before the press against frame 0, and the last of the way back against the next: no pixel over 2 of 255.
4. **Nothing scaled or twice:** `getAnimations()` names only `translate`, `opacity`, `rotate`; text boxes at resting size within 0.5 px in every held frame; the two glyphs never sum over 1.
5. **A frame,** by Chromium's trace: between first and last no layout, script, style or paint on the page's thread; one forced layout at most in the first.
6. **In the window,** four corners, 100 % and 200 % text: inside it less 16 px and the safe areas every frame. Keyboard up (simulator): the field moves 0 px from a top corner and stands 8 px over the keyboard from a bottom one; three whole rows at 667.
7. **Access:** each clause of "Role and keys" by a scripted keyboard and the accessibility tree, the same with `grow` and without.
8. **Names:** none gone (`git grep`); the markup above on published 11.4.2: no warning, no `grow` attribute, `vue-tsc` passes.
9. **Two patches:** the piece is the same bytes in both; each dock adds the rule that hides the glass it lends, 12 lines or fewer (the folder is 252 over, `O:lens/LENS.md:58`).
10. **Gaggle,** in a copy: its popup and day turn run on the piece with `grow.ts` and `morph.ts` deleted.

## Not read, and asked

- Nothing was drawn by a browser. Gate 1 decides the cut: frosted's glass, cut by windows of one level (`O:liquid/DESIGN.md:24`), read within 0.56 px in the simulator (`O:frosted/FROSTED.md:60`); liquid found Chromium drawing a blur past a `clip-path` under a rounded parent (`O:liquid/LIQUID.md:46`).
- A one-seat dock's box on 11.4.2 and 11.5.0 is not measured; the two offsets and their signs are read from the sheet and reka's props, and the build reads them in a browser.
- Asked: that `playSpring` take `rotate` (`playSpring.ts:17`), else the glyphs cross unturned; whether a plate beside its trigger moves to one window now or after; whether at 12.0.0 a dock's trigger grows unasked. The inline lead is a choice: without it first letters clear at frame 11, not 6 (`fr:` 4).
