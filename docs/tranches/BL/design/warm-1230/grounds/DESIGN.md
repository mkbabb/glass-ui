# Grounds: an even field that leans to the hand, and ruled paper that gives under it

Designed 30 December 2026 (finished 12:50); folded the same day, finished 22:23 by this Mac's clock (`date`). Seats: the design and the fold, claude-fable-5-2, each from its own system identity; the prototype and the challenge, claude-opus-5-6. This is the design as it stands after the fold, as one text: each finding of `challenge.md` that its evidence shows is written in where it belongs, and the table under "What the prototype showed" says where. The fold launched no browser and changed nothing in `src/`.

Where a figure comes from:

- sums: the design seat's `design/ink.mjs`, `design/field.mjs` and `design/motion.mjs`, each with its `.log`; and the fold's `design/fold.mjs` (`design/fold.log`, blocks A to M), which runs the prototype's own `groundField.ts` and `prng.ts` in node;
- the study's readings: `STUDY.md`, `gates/stats.log`, `gates/faults.json`, `gates/bench-chromium.json`;
- the prototype's readings: `PROTOTYPE.md`, `gates/proto-chromium.json`, `gates/chromium-2.log`, `gates/chromium-3.log` and `shots/proto/`, taken on `trees/proto`;
- the challenge's readings: `challenge.md`. Its scripts and pictures were not kept, so the fold checked each finding against the prototype's source, a picture in `shots/proto/` or a sum, and names that beside the finding.

Short paths: `src/` is `trees/t/src/`, an archive of release/11.5.0 at 4da7093f5, which is still that branch's head (`git -C /Users/mkbabb/Programming/.glass-release-1150 log -1 --format=%h`). `proto:` is `trees/proto/src/components/`. `12:` is `src/` on release/12.0.0 at 5d01bf65a. `atlas:` is `/Users/mkbabb/Programming/.u-build/r13-latch-atlas/src/`. `O/` is atlas's `sci-report/atlas/docs/tranches/U/design/owner-1230/`: `O/LANGUAGE.md` as it stood at 20:00 and `O/SHELL.md` at 21:26. `dock:` is `docs/tranches/BL/design/dock/owner-1229/`. `BL/` is `docs/tranches/BL/`.

## The design in one paragraph

Glass has two grounds, and they are one sheet. The constellation is an even field: each node has a home that no other home stands within one spacing of, turns round it within an eighth of a spacing on a turn of 20 to 32 seconds, and comes back. A site's own places are thinned to the same spacing, in the order the site gives them, never moved and never invented, and linked by a reach taken from the places themselves, so open country leaves no dot alone. Grid paper is a part of its own: a warm paper, a 1 px line each 24 px, and a fifth line that stands 1.3 to 1 off the paper in light and 1.4 in dark, ruled in across the page once and still after that, moving only when the site turns a page. Both answer a hand. Near a moving pointer or a finger the sheet is drawn toward it by 6 px at the most, nodes and lines together, felt inside 100 ms and home 0.6 s after the hand leaves. Over a field the reach is 120 px at the least and grows where places are sparse, so a dot moves 3 px or more at nine pointer places in ten, and the pointer is joined to its three nearest dots. They read the page's own pointer, so they answer under content. No ink is an opacity: each is a contrast against the paper, and the part solves the opacity. A fine line and a resting link may pass under any word; a fifth line, a lit link and a node keep out of the words a page marks; so a word over a ground keeps 4.5 to 1 on any site's colours. At rest the grid runs no script and no animation, and the constellation draws 30 times a second. The heap under the pointer, the ring on a tap and the second grid rhythm are deleted.

## What the prototype showed

The design of 12:50 was built (`PROTOTYPE.md`) and read against the owner's words by a critic who had no part in it (`challenge.md`). Its verdict: the even field, the bounded lean and the spacing rule hold, and neither the 11.5.0 rows nor the later minor lands as it stands.

**What held**, by the prototype's readings in Chromium and the challenge's own:

- glass's own field reads an evenness of 1.78 to 1.82 where the head reads 1.13 to 1.15, and its nearest pair is 58 to 115 px where the head's is 7 (`PROTOTYPE.md`, gate 1);
- every dot drawn from a site's places stands on a given place, 0 px off, and the kept set is the rule's (gate 2);
- a pointer held for 8 s gains one node within 60 px, by that node's own turn, where the head draws six in to 5 px apart (gate 3);
- a near node 54 px from a moving pointer moves 4.3 to 4.8 px in 100 ms and is home 1.9 s after it stops; a tap and a cancelled touch are answered and let go (gate 4, `gates/chromium-2.log`, `gates/chromium-3.log`);
- the grid has three inks and no fourth at a crossing, its lines are 1 px on whole device pixels at scale 1, 2 and 3, and at rest it runs 0 callbacks and 0 animations (gates 6, 7 and 9; `challenge.md`, "Tried, and it held");
- under Reduce Motion 0 pixels change in 2.5 s and under a sweep (gate 8); off screen, hidden and paused the field draws nothing and returns within 0.2 px (gate 9);
- a frame reads no style and no box (gate 11); `data-theme` is heard (gate 13); no name is gone from the package (`gates/names.log`);
- a page turned under a live lens kept the lens's lines within a pixel of the sheet's in eight turns (`challenge.md`, "Tried, and it held").

**What it broke.** Fourteen findings and a small one. The fold checked each and took all of them.

| # | The finding | Checked by the fold against | Where it is now |
|---|---|---|---|
| 1 | A pale square follows the pointer when the paper changes after mount | `proto:grounds/GridPaper.vue:43-52` reads the paper on mount, on `opacityCeiling` (`:180`) and on a theme change (`:178`); the box's paper is CSS (`:219`) and the lens fills the colour it read (`:149-150`); `proto:grounds/law.ts:93` keeps an alpha of 128 to 254 as solid | 1.2, 2.3, gate 19 |
| 2 | The new paper is fainter than the one he called undefined | `design/fold.log`, block A, gives the critic's pixels back by sum: `.paper-grid` 1.17 and 1.51, the prototype 1.06 and 1.13; `shots/proto/today-1440-light-paper.png` beside `whole-1440-light-paper.png` | 1.2, 2.3, gates 5 and 6 |
| 3 | A quarter of the field is dead to the cursor | `proto:grounds/hand.ts:8` (one reach, 120 px) and `proto:constellation/evenField.ts:120` (lean 2, 4, 6 px); block D gives the critic's table back: no dot moves 3 px at 42 % of pointer places at 36 px, 50 % at 64 and 60 % at 96 | 1.1, 1.4, gates 4, 20 and 21 |
| 4 | On real places the links fall away, and it reads as specks | `proto:constellation/evenField.ts:11` and `composables/useConstellation.ts:100` (every place reaches 1.5 spacings); block E: 64 of 119 dots in the box alone at 36 px with two links a place; `shots/proto/whole-1440-light-places.png` | 1.3, gate 1 |
| 5 | Atlas's home would lose the motion he asked for | `atlas:platform/chrome/background/Atmosphere.vue:167-171`, `:338-349` (his two orders, and a sweep of 971 px in 140 s); `proto:grounds/hand.ts:107` reads the box once as a hand arrives; block G | 1.5, section 7, question 2 |
| 6 | "It changes no ink" is not true on an ordinary screen | `proto:grounds/GridPaper.vue:142` rounds the lens's place to CSS px and `:152` strokes 1 CSS px; `proto:grounds/gridPaper.ts:77-80`; block H; a 1 px line laid between two pixels reads 1.03 by sum where the critic read 1.043 (block D3, last line) | 2.3, gates 7 and 14 |
| 7 | The 11.5.0 rows reach nothing he can see, and they take things away | the head documents the web to the pointer and the ring on a tap (`src/components/constellation/README.md:44-45`, `:145`); `rows/8-warm-inks.patch` multiplies every node by `--constellation-alpha`; `proto:constellation/constellationField.ts:92-116` lays `seedField` evenly, and slides counts on its draw order (`slides/src/decks/_parked/til-briefing/constellation.ts:378-381`); `PROTOTYPE.md`, gate 9: 120 draws a second at rest | section 6, question 1 |
| 8 | The paper is not warm | `proto:grounds/GridPaper.vue:219` falls back to `--background`, rgb 251, 250, 248; block B | 1.2, 2.3 |
| 9 | At rest the paper is still, and he was not asked | `PROTOTYPE.md`, gate 9: 0 animations once the lines are ruled in | 1.5, question 3 |
| 10 | Words are crossed while the page scrolls | `proto:constellation/composables/useConstellation.ts:409-415`: the marked boxes are read again 150 ms after a scroll stops | 2.1, 2.3, gate 5 |
| 11 | A hand resting on a mouse makes the sheet pulse | `proto:grounds/hand.ts:68`: any new reading of the pointer, however small, sets the answer off again | 1.4, gate 4 |
| 12 | Cost: the grid under a hand, the field at its cap, the theme watcher | `PROTOTYPE.md`, gate 10 and item 2; `proto:grounds/law.ts:116` hears every inline style on the root, which `src/composables/dark/useGlobalDark.ts:229`, `src/composables/motion/route/useRouteTransition.ts:216` and `atlas:platform/chrome/surfaces/useSurfaceSeat.ts:85` write; block I | 1.2, 1.6, gates 10 and 11 |
| 13 | Section 8 answers an older LANGUAGE.md | `O/LANGUAGE.md:146-157` (20:00) and `O/SHELL.md:313-345` (21:26) | sections 8 and 9 |
| 14 | The demo's own controls are the base's: square tabs with a ring, buttons on a soft shadow | `shots/proto/whole-1440-light-paper.png` | `BUILD.md` |
| | `README.md` says `link` is px as it is given | `proto:constellation/composables/useConstellation.ts:100` multiplies it by the field's width over 1280 | row 4 |

The prototype also differs from the first design in nine places (`PROTOTYPE.md`, "Where the build differs"). Eight are kept and written in below: the door `@mkbabb/glass-ui/grounds`, a fill that tries three places a cell, links that do not cross and stop at a dot's edge, the marked boxes read again after a scroll, a field that runs past its edge, a whole px for a square at three pixels to one, a lens that needs an opaque paper, and the three edge tokens read by `readPalette` alone. The ninth, a wait of 28 ms between draws at rest, is replaced in 1.6.

## 1. The laws

### 1.1 One measure

The square is 1.5rem, 24 px: atlas's square (`O/LANGUAGE.md:151`; `atlas:editorial/StoryGround.vue:229`), and larger than glass's 16, as the owner asked on 18 June ("the grid should be consistent and larger", `STUDY.md:94`). Every other length is a count of it.

| Length | Value | Why |
|---|---|---|
| square, g | 24 px, laid on whole device pixels | C-21: "blurry mess" |
| fifth line | 5 g = 120 px | keyframes.js's rhythm (`STUDY.md:79`); `O/LANGUAGE.md:151` |
| spacing between homes, s | 4 g = 96 px, unless the site gives one | 0.64 to 0.76 nodes to a 100 px square at every size (`gates/fill.log`) |
| a link's reach, glass's own field | 1.5 s; three links a node at the most, none across another | 0.2 to 0.6 % of nodes with no link as built (`gates/fill.log`); none of 931 by 1.3's order (block N) |
| a link's reach, a site's places | for each place a quarter past its second nearest neighbour, never under 1.5 s, never over the greater of 3 s and 120 px; the loneliest place is linked first | finding 4; 1.3 |
| the hand's reach over the paper | 5 g = 120 px | one square of fifth lines each way; `O/LANGUAGE.md:153` |
| the hand's reach over a field | the greater of 120 px and 2.5 s; more where places are sparse, to 420 px (1.4) | finding 3 |
| the lean | 6 px for a near node, 5 for a middle one, 4 for a far one and for every grid line; never over s / 4 | `O/LANGUAGE.md:153`; P0a's "4 px or less" for an edge (`docs/precepts/motion-canon.md:64`); finding 3 |
| the wander | s / 8 from home for a near node, s / 16 for a far one | 12 and 6 px at 96; 4.5 and 2.3 at atlas's 36 (block G) |
| room round a marked word | 24 px for a node, a link and a line to the cursor; the word's own box for a fifth line | `O/LANGUAGE.md:154`; `proto:grounds/clear.ts:5` |
| dots | 2.5, 3.5 and 5 px across, far to near | read 2.1, 3.3 and 4.8 (`PROTOTYPE.md`, gate 17) |

### 1.2 An ink is a contrast

A ground's ink is stated as how far it stands off the paper, G to 1. A word that stands W to 1 on the paper then stands W / G over that ink, because the ink lies between the two in lightness and contrast ratios multiply along such a chain (`design/ink.log` prints both readings for every ink). So a word keeps 4.5 where G is W / 4.5 or less. The law divides by 4.6: the tenth covers rounding to whole colour levels (`proto:grounds/law.ts:28`).

There are two kinds of ink.

- **A fine line and a link at rest run under any word.** Their room is the quiet ink's: G ≤ quiet / 4.6. Where a page's quiet ink leaves less than the target, the ink takes the room.
- **A fifth line, a link the hand has lit, a line to the cursor and a node keep out of the words a page marks** (2.1, 2.3). Their room is the page's ink's: G ≤ ink / 4.6. A bare quiet word on a ground is marked with `v-ground-clear`, or stands on a plate. One that is neither reads under 4.5 where such an ink lies under it, 3.84 to 4.24 over a fifth line in light (block C), and gate 5 fails on it. Nodes were already of this kind in the first design.

The first design held the fifth line to the quiet ink's room as well. On glass's light page that room is 1.13, so the grid came out at 1.06 and 1.13, fainter than every grid the owner has seen. That is finding 2. Each line against its paper, by sum (block A; the critic's pixels agree within 0.02):

| | fine line | heavier line | the quiet ink over the heavier line |
|---|---|---|---|
| keyframes.js, 3 and 11 %, the grid he named on 18 June ("It's a SIMPLE grid--like in keyframes.js", `STUDY.md:94`) | 1.06 | 1.25 | 4.16 |
| glass's `.paper-grid` today, which he called "too much" on daraksha (`STUDY.md:81`) | 1.17 | 1.51 | 3.43 |
| atlas's card grid, 5 %, one weight: what he saw on 30 December | 1.10 | none | 5.01 |
| atlas's stand-in on a dense screen, 4.5 and 8.5 % times 1.6 (`O/SHELL.md:338-339`; block L) | 1.15 | 1.30 | 4.22 |
| the prototype as built | 1.06 | 1.13 | 4.59 |
| this design | 1.08 | 1.30 | no fifth line lies under a marked word |

**Targets**, by the paper's own lightness:

| | fine line | fifth line | link: at rest, lit | node: far, middle, near | a node under the hand |
|---|---|---|---|---|---|
| a light paper | 1.08 | 1.30 | 1.18, 1.50 | 1.30, 1.60, 2.00 | three tenths more of what it stands off, inside its room |
| a dark paper | 1.10 | 1.40 | 1.22, 1.70 | 1.50, 2.10, 2.70 | the same |

The lit link's 1.50 and 1.70 are atlas's "links ink to 20 %", which reads 1.49 and 1.73 on its papers (`O/LANGUAGE.md:153`; block C). In dark the fifth line's 1.40 is inside the quiet ink's room on glass's and atlas's colours (1.57 to 1.68), so it needs no mark there; under a quiet ink at 6.08 to 1, the every-app law's (`~/.dev-logs/glass-studies-1230/SURFACES.md:65`; block L), it does. The rule for a page is the same in both themes: mark a bare quiet word.

**The paper.** `--ground-paper` is the colour both grounds stand on. A site sets it; unset, a `Constellation` takes the page's `--background`, and `GridPaper` paints a warm paper of glass's own: `oklch(0.972 0.012 64)` in light, rgb 252, 244, 238, and `oklch(0.175 0.014 64)` in dark, rgb 21, 15, 10 (block B). The first design used the page's own colour, whose three channels are 3 apart, and beside a card it read white and cold: finding 8. The warm one's channels are 14 apart against atlas's 19, in atlas's hue; the page's ink reads 16.08 on it and the quiet ink 4.99, which leaves the fine line its 1.08; a darker cream would not. The two values live with the part, behind `--ground-paper`, and are no new public name. A page that lays a `Constellation` on a `GridPaper` sets `--ground-paper` once, where both can read it.

**The part solves the opacity.** It reads four colours, the paper, the ground's ink (`--ground-ink`) and the page's two word inks, and finds by halving the opacity at which the ink over the paper reads each target. `opacityCeiling` multiplies what an ink stands off the paper and can only lower it.

- It reads them on mount, at the window's `load`, on a theme change, and each time a hand arrives, in the one read that already takes the box. It solves again only if one of the four has changed.
- A theme change is the root's `class`, its `data-theme`, the system's scheme, or the root's inline `color-scheme` (`src/composables/dark/useGlobalDark.ts:229`). Any other inline style on the root is not one: the watcher compares `style.colorScheme`, which reads no computed style. The prototype heard every inline write, and one root property written a frame drove about nine style reads a frame from the two grounds (finding 12).
- **The lens paints no paper.** Its box takes the part's own background by CSS, so it is the paper's colour in the frame the paper changes, wherever the site set it. The prototype filled the lens with the colour it had read, and a paper set on the part, on a wrapper or by a late sheet left a 248 px square of the old one under the hand: finding 1.
- A paper with any alpha under 255 is clear: the grid is ruled in and turns, and no lens is laid (2.3).

**The ground's ink is the paper's own hue, deeper**: `oklch(0.50 0.085 64)` on light paper, `oklch(0.86 0.07 76)` on dark. Today's nodes are `hsl(36 8% 46%)` (`src/styles/tokens/color-radius.css:272`), 8 % saturation, and read grey. A site sets the hue; glass sets the strength.

What the law draws (block C). "Quiet over it" is a bare quiet word that the page did not mark.

| Page | fine line: opacity, quiet over it | fifth line: opacity, ink over it, quiet over it | link at rest; lit | middle node | ink over a lit near node |
|---|---|---|---|---|---|
| glass, light, its warm paper | 5.7 %, 4.62 | 18.9 %, 12.37, 3.84 | 6.0 % (1.08); 28.5 % | 32.7 % | 6.99 |
| glass, light, a field alone on the page | 5.6 %, 4.81 | | 8.9 % (1.13); 28.0 % | 32.1 % | 7.29 |
| glass, dark, its warm paper | 5.5 %, 6.74 | 15.6 %, 10.92, 5.30 | 10.2 %; 22.4 % | 29.5 % | 4.76 |
| glass, dark, a field alone on the page | 6.3 %, 7.01 | | 11.3 %; 23.5 % | 30.3 % | 4.95 |
| atlas, Paper, its own ink | 4.1 %, 5.10 | 13.4 %, 11.19, 4.24 | 8.6 %; 20.2 % | 23.2 % | 6.32 |
| atlas, Dark, its own ivory | 4.4 %, 6.55 | 13.3 %, 10.11, 5.15 | 8.5 %; 19.5 % | 26.1 % | 4.60 |

Atlas's own figures are 4.5 % for a line, 22 and 26 % for a dot, 7 to 8 % for a link and 20 % for a lit one (`O/LANGUAGE.md:103`, `:152-153`): the law gives each back within two points. Its fifth line is 8.5 and 8 % there and 13.6 and 12.8 % as its stand-in draws it on a dense screen (`O/SHELL.md:338-339`); the law gives the second. On glass's warm paper a link at rest takes the quiet ink's room, 1.08, where it asked 1.18.

A grid line is one of three values and never a fourth: each weight is one tile whose two arms are a single shape, so a crossing is inked once (2.3). Nodes never add up: no two can touch (1.3).

### 1.3 An even field

- **Seeded.** Homes are a Poisson-disc fill: no two nearer than s. Each cell of a mesh tries three places (`proto:constellation/groundField.ts:35`): evenness 1.76 to 1.78 by sum and 1.78 and 1.81 in the browser, where chance is 1.0 and today's field 1.07; 23 nodes on a phone and 92 at 1440 by 900 (`gates/fill.log`; `PROTOTYPE.md`, gate 1; block D). Twelve tries read 1.79 to 1.83 and lay more nodes than gate 1 allows.
- **The fill starts at the box's top-left corner and grows outward in rings**, so a larger window shows more of the same field and a resize moves no home. Today a resize stretches every node's place (`src/components/constellation/constellationField.ts:87-102`).
- **A field runs past its edge.** Homes are laid half a spacing outside the box, so links lead off the sheet and nothing lines up along the border.
- **`count` still works.** A field given a count takes the spacing that count needs, √(0.62 × area / count): 56, 112 and 189 px for 64 nodes at the three sizes (`design/field.log`).
- **`seedField` returns what it returns today.** The part lays its own field by a function the barrel does not export. The prototype changed `seedField` itself, and the slides deck calls it for captures that count on its draw order (finding 7).
- **A site's places** (`nodes`, in the unit square, with `aspect` and `fit`) are kept in the order given: a place stays if no place kept before it stands within s. So the site's order says which of two close places outlasts the other, every node is a true place, and nothing is added where the map is empty. `fit` is `meet` (the whole box of places inside the field), `slice` (the field filled and the places cropped) or `fill` (the places stretched to the field's own shape, which atlas's stand-in does: `O/SHELL.md:321`, `:432`).
- **The order is the site's tool.** On atlas's own layout at 36 px, taking the most crowded place away first reads an evenness of 1.29 and loses no place as the window grows from 1280 to 1600 px; the digest in the order it has today reads 1.25 and loses 1, 2 and 4 (block F). The first design's reasons for the order given were read at 96 px and do not hold at 36. The same digest sorted once, most spread first, and then kept in that order reads 1.29 and loses 1 at each step (block F2). So the rule stays one pass in the order given, and a site that wants the crowded to go first gives its places in that order.

| Atlas's 293 places | kept | in the box | evenness | of 100 equal boxes, empty |
|---|---|---|---|---|
| as given, stretched to 1440 by 900 | 293 | 293 | 0.63; 79 within 7 px of another | |
| the whole state 1392 px wide, 36 px (`O/LANGUAGE.md:151`) | 109 | 109 | 1.25 | |
| cropped to fill 1440 by 900, 36 px | | 119 | 1.18 | |
| stretched to 1440 by 900, 36 px | 132 | 132 | 1.11 | 43 |
| stretched to 1440 by 900, 64 px | 82 | 82 | 1.23 | 46 |
| stretched to 390 by 844, 28 px | 89 | 89 | 1.15 | 46 |

(Blocks F, F2 and M. `O/LANGUAGE.md:151` counts 116 at 1392 px, by a rule of its own.) North Carolina does not fill a rectangle, so thinning cannot: more than four boxes in ten stay empty at any spacing, and every dot is a school unit.

- **Links on a site's places.** One reach of 1.5 spacings suits a field glass fills and not a map: at 36 px with two links a place it left 64 of 119 dots alone (block E; the critic counted 57 of 117). Each place now reaches a quarter past its second nearest neighbour, at least 1.5 s and at most the greater of 3 s and 120 px, and two places may be linked when either reaches the other, none across another, `degree` a place. Links are laid in two passes: first each place, the loneliest first, takes the nearest of its four nearest neighbours it may; then the rest are laid nearest first. Nearest first alone gives the close pairs their links before a lone place is reached, and leaves 3 of 35 dots alone on a phone with the state stretched at 64 px, and 2 of 18 with the whole state in view at 36. With the order, 2 of 119 are alone at 36 px cropped to a desk, and 1 of 153 at the most in every other layout and spacing read: cropped, stretched and whole, desk and phone, 28, 36 and 64 px (block N has both). Atlas's stand-in holds its links under 118 px (`O/SHELL.md:324`), which is this cap at its spacings. On glass's own field a second neighbour stands about 1.2 s off, so the reach there is 1.5 s as before, and the order leaves none of 931 nodes alone (block N).
- **A link's ink follows its length**: whole at one spacing and under, nothing at the pair's reach (`proto:constellation/groundField.ts:143-146`). At 36 px, 9 of 119 dots have no link drawn at a quarter of a link's ink or more (block E2).
- **No node on another, ever.** Two nodes can come no nearer than s less two wanders and two leans: 60 px at 96, 9 px at 28. Over 120 s with the hand held still, the nearest pair in 12 fields was 75.9 px (`design/field.log`).
- **How many.** The prototype keeps 1,024 at the most (`proto:constellation/groundField.ts:15`). Under a hand such a field took 0.95 ms of script a frame, where gate 10 allows 0.5 (finding 12). By the critic's two readings 0.5 ms falls at about 420 nodes (block I). So the most is what gate 10 passes at, and 512 is the first figure to read; a field asked for more takes the spacing that many needs. `MAX_NODES` stays 256 for a field given a count.

### 1.4 The hand

```
lean
 P ┤        ╭───╮                 P = 6 px near, 5 middle, 4 far and lines
   ┤     ╭──╯   ╰───╮             u(d) = P · 3.494 · x (1 − x²)²,  x = d / R
   ┤   ╭─╯          ╰────╮
 0 ┼───╯                 ╰────    toward the hand
   0      0.45 R           R
```

- **One field moves nodes and lines.** At the hand it is zero, so nothing is pulled onto the pointer and no heap can form. It is whole at 0.447 of the reach. At the reach it is zero with no slope, so a bowed line meets the straight line beyond it without a corner. A near node's spacing changes by 17 % at the most at a reach of 120 px and 9 % at 240, and never folds (block D; `design/motion.log`).
- **The reach.** Over the paper it is 120 px. Over a field it is at least the greater of 120 px and 2.5 spacings, so the hand always has homes where the lean is whole. Where a site's places are sparse it grows until the second nearest place stands where the lean is whole, to 420 px at the most, and it stops before a thirteenth place comes within three quarters of it, where a lean is half its whole:

```
R = max(R₀, min(420, d₂ / 0.447, d₁₃ / 0.75))        R₀ = max(120, 2.5 s)
```

  d₂ and d₁₃ are the hand's distances to its second and thirteenth nearest homes, found in the frame's own pass over the nodes. Both change smoothly as the hand moves, so the reach does. Nothing is read from the page.
- **Why.** The first design had one reach of 120 px and leans of 2, 4 and 6 px. Over a 20 px mesh of pointer places no dot moved 3 px at 42 % of them on atlas's places at 36 px, and at 36 to 40 % on glass's own field at 96 (block D): finding 3. With this reach and these leans a dot in the box moves 3 px or more at 92 to 99 % of pointer places on atlas's places cropped to fill, at 94 to 100 % stretched, and at every one on glass's own field; the dots that move over 2 px average 3.9 to 9.0 and are 20 at the most (blocks D3 and M). On atlas's places cropped to fill, the reach is past its least at about three pointer places in four.
- **Ink.** Within the reach a node's ink rises by three tenths of what it stands off the paper. A link's ink rises toward the lit link's as the hand nears either of its ends. Links also strengthen as the lean shortens them.
- **Lines to the cursor.** The pointer is joined to its three nearest homes within the reach by three lines in the lit link's ink, each fading with its length as a link does and rising and falling with the hand's strength. They are not drawn inside a marked word's room. Today the pointer is joined to every node in its reach (`src/components/constellation/constellationField.ts:325-352`), which under a heap is the knot in `shots/fault-2-heap-under-pointer.png`; the first design drew none. Three is atlas's stand-in ("the pointer joins the field as a point, linked to the three units nearest it", `O/SHELL.md:326`) and it answers at every pointer place that has a home in reach. Question 1 is whether they stay.
- **Nothing else is drawn.** No dot under the pointer and no ring on a tap (`src/components/constellation/constellationRender.ts:112-154`). Atlas's session read the rings as "a stack of thin rings that looks mechanical" (`O/GLASS-STOCK.md:195`) and its language has "No ring, trail or glow" (`O/LANGUAGE.md:153`). Both are documented behaviour of the head, so their going is named in question 1.
- **Strength.** It rises as 1 − e^(−t / 80 ms): 0.46 at 50 ms, 0.71 at 100 ms. It falls as e^(−t / 150 ms): under 2 % at 0.59 s. A mouse that stops is held for 0.6 s and then let go, so a resting cursor leaves flat paper and a field at its own life. Once let go, the answer comes back on a press, or when the pointer has travelled 3 px or more from where it rested. The prototype set it off on any new reading, so a hand resting on a mouse, moving 1 px each 0.8 s, sent a far node out 2 px and back eight times (finding 11). A finger's answer ends when it lifts or the browser takes it for a scroll, and a tap is held 240 ms so its answer finishes rising. The pointer's place is eased by `usePointerVelocityField`, the one smoother the canon allows outside its spine (`docs/precepts/motion-canon.md:372-377`).
- **Never frantic.** The lean does not grow with the pointer's speed. Over 120 s under a held hand the nodes within 60 px of it went from 0.9 to 2 at the most; today's field reads 0.3 to 21 (`gates/stats.log`).
- **Quiet** while the page scrolls, while the paper advances, when the pointer leaves the window, under Reduce Motion and when paused.
- **Where it is read.** One passive listener set on the window, `useRoutePointer`, which today hears `pointermove` alone (`src/composables/motion/pointer/useRoutePointer.ts:136`) and gains `pointerdown`, `pointerup` and `pointercancel`. The ground's own box is read once when a hand arrives, never in a frame; today it is read every frame (`src/components/constellation/composables/useConstellation.ts:538`). A ground whose parent moves it between two arrivals is answered beside the pointer, which is why a sweep belongs to the field's own clock (1.5).

### 1.5 Life at rest

A node's place is a closed form of the field's clock: its home, plus 0.7 of its wander turning one way and 0.3 turning the other 1.618 times as fast. Nothing is integrated, so 30 frames a second in Low Power Mode draw the same path as 120 (`STUDY.md:159`; today a node moves per frame, twice as fast at 120 as at 60, `src/components/constellation/constellationField.ts:139-140`). The turns take 20 to 32 s and 12.4 to 19.8 s, 0.031 to 0.081 Hz, more than 2.4 times slower than the 0.2 Hz Apple warns of (`STUDY.md:124`). A near node moves 4.47 px a second at the most at 96 px, and 1.68 at 36 (block G). The links' ink follows their length, so the field breathes without a node going anywhere.

**The sweep.** Atlas's home crosses the whole state over the screen today, 971 px in 140 s, with three layers drifting 16 px, and that is its answer to two of the owner's orders: "too small and frozen" (17 November) and "confined to the viz area" (4 December) (`atlas:platform/chrome/background/Atmosphere.vue:167-171`, `:338-349`). The first design replaced it with a field that stands and did not weigh either order: finding 5. A field at atlas's spacing wanders 4.5 px at the most. Two forms answer both orders, and question 2 puts them to him:

- **Stretched and standing**, atlas's stand-in: the places fill the window's own shape (`fit="fill"`), every unit is in view and none is cropped, and each dot turns in place.
- **In its true shape and crossing**: `pan`, seconds a leg. The field keeps the box's height and its own shape (`fit="slice"`), and the box's window crosses it from one end to the other and back on a sine: 6.9 px a second on average and 10.9 at the most at 1440 by 900, 0.23 px a draw (block G). It is the field's own clock, so homes shift together, the hand is read in the field's own px and no box is read. Under Reduce Motion and `freeze` the window rests at the middle. A pan round the canvas by the site is not the way: the canvas must then be the whole field's size, 33.1 MB against 19.8 at 1440 by 900 and 29.1 against 5.0 on a phone (block G), and a parent that moves makes the box read at the hand's arrival wrong (`proto:grounds/hand.ts:107`). `pan` is not built; it is built if he asks for the crossing.

**The grid at rest does not move.** A drift of 1 px a second takes 24 s to cross one square, and `docs/precepts/restraint.md:252` cuts a motion nobody can see; a faster one runs under every word on the page. It is ruled in over 0.9 s, turns with each story point, and bows under a hand. On a phone page with no story points it is still after its first second, and the owner's words were "needs to be animated": finding 9, and question 3. The other form is a swell: the fifth lines' standing layer falls to two thirds of its opacity and comes back, 8 s each way, so a fifth line reads 1.30 down to 1.19 in light and 1.40 down to 1.23 in dark, at 0.063 Hz (block K). It is one opacity animation on one layer, it only lowers an ink, and it stops under Reduce Motion, `freeze`, a pause, off screen and in a hidden tab. It is not built.

### 1.6 What it costs

Read in Chromium's GPU lane on this Mac (`PROTOTYPE.md`, gates 9 and 10; `gates/bench-proto.json`, `gates/bench-proto-hand.json`). No iPhone's number exists for any of it.

| | Reads | Against |
|---|---|---|
| the field, the page scrolling | 0.10 ms a frame on the page's thread | today's 0.18 |
| the field under a hand, 112 nodes | 0.27 to 0.29 ms | gate 10's 0.5 |
| the field under a hand, 1,024 nodes | 0.95 ms (`challenge.md`, finding 12) | fails gate 10; 1.3 sets the most |
| grid paper at rest | 0 callbacks, 0 animations, 0 style reads | |
| both grounds, the page scrolling | 0.11 ms | |
| grid paper under a hand | 1.1 ms, of which 0.7 is the browser working styles out again at each write of the lens's place | fails gate 10's 0.5 |
| draws a second at rest | 32.5 | gate 9 asks 30 within 2 |

- **The live field** is one canvas at the device's scale, 2 at the most: 5.0 MB on a phone, 19.8 MB at 1440 by 900, 56.3 MB at 2560 by 1440 (`design/motion.log`). A frame is one fill for each depth and one stroke for each ink the links share, where today it is one stroke a link (`src/components/constellation/constellationRender.ts:62-80`).
- **The rate at rest is the idle lane's.** `BL/design/idle-rate/idle-1150.patch` gives the canvas lifecycle an `idleHz`, in `src/composables/glass/webgl/createCanvasLifecycle.ts`, the file the prototype's own timer is written in (`prototype.patch`): two seconds after the last input a field's frames fall on a fixed grid of due times, and an input brings the display's rate back in one refresh (`BL/design/idle-rate/IDLE.md:18-24`, `:52-54`). Its first form waited a fixed time after each draw and rested at 33.5 a second, which is the prototype's fault here: 28 ms after each draw gives 32.5. The constellation takes `idleHz` at 30 and adds no timer of its own.
- **The grid's lens.** The 0.7 ms is a fault of four sheet rules that made every inline style write dear, cured for 11.5.0 by `BL/design/sheet-writes/writes-1150.patch`: one write fell from 2.1 to 3.4 ms to 0.025 to 0.04 (`BL/driver/resume/RESUME-2026-12-21.md:22`). The grid has not been read on a tree that carries it, and row 17 does not ship until it has.
- **While the page scrolls** nothing a scroll waits on is done: the grid is a painted layer, the hand is quiet, and the field's frames are small frames of script.
- **Grid paper's canvas** is 248 px square, 0.2 to 2.1 MB, redrawing 22 lines at the most (`design/motion.log`).

## 2. The parts

### 2.1 The constellation (`Constellation`, live)

**Depth.** Each node has had a depth since it was first seeded, and nothing drew it (`src/components/constellation/constellationField.ts:69`). Now three depths: far (four tenths of the nodes), middle, near (a quarter). A near node is larger, inkier, wanders farther and leans farther; a far one is small, faint and nearly still. A link takes the ink of its farther end.

**Links** are 1 px, between homes, three a node at the most (`degree`), by the reach and in the order of 1.3. None crosses another and each stops at its dots' edges, so no pixel carries two inks (`proto:constellation/groundField.ts:104-140`; `proto:constellation/laidField.ts:183`).

**Words.** A page marks a bare word with `v-ground-clear`. Nodes whose home lies within 24 px of its box, and links that cross that room, fade out over 200 ms; a line to the cursor is cut at the room's edge. Boxes are read when the field is laid, when the field or a marked element changes size, and 150 ms after a scroll stops. So the room is kept at rest. While a page scrolls over a field that stays put, the boxes are the old ones: the critic counted four nodes in a heading's room as the page came back to its top (finding 10). A field that stays put while words scroll over it is laid behind words on a plate; the README says so, and gate 5 reads it. A word in the page's ink needs no mark; a word on a plate is not on the ground.

| State | What is seen | Why |
|---|---|---|
| before the field is laid | the paper | a fill by spacing needs the box in px, which only the browser knows; nothing is shown that could be wrong |
| found | nodes come in across the page, then their links | section 3 |
| at rest | each node on its turn round its home | 1.5 |
| under the hand | lean, ink, and three lines to the pointer | 1.4 |
| a place joins or leaves (resize, a new `nodes`, a marked word) | its ink fades over 200 ms; no node moves to make room | |
| off screen, tab hidden, paused | the last frame; the clock stands | `STUDY.md:41`, kept |
| `freeze`, Reduce Motion | every node on its home; no answer | |
| forced colours, `prefers-contrast: more` | not drawn | |

### 2.2 The still constellation (`StillConstellation`)

It stays. A card's ground must be still paint with no canvas and no layer (`atlas:editorial/StoryGround.vue:1-8`). Given `spacing` it thins by the same rule, links by the same reach, takes `fit="fill"`, and takes the law's inks and three sizes. It draws in the box's own px (one size observer), so dots are filled circles and nothing hangs on `vector-effect`, which the owner's picture suggests Safari did not honour: 8 px dots where 3.5 were asked (`STUDY.md:26`; unread in WebKit). It reads 2.2, 3.4 and 4.8 px in Chromium (`PROTOTYPE.md`, gate 17).

### 2.3 Grid paper (`GridPaper`)

```
.grid-paper        the paper: --ground-paper, or glass's warm one
 ├ fifth lines     a window and a sheet; one tile, 120 px, one shape for both arms
 ├ fine lines      a window and a sheet; one tile, 24 px
 └ lens            a 248 px canvas on the part's own paper, shown only while the hand's strength is above nothing
```

- **Lines** are 1 px in the ground's ink. Each weight is one conic tile that inks its top row and left column as one shape, so a crossing is inked once and every pixel is paper, fine or fifth. Today's class stacks four gradients and blends them (`src/styles/paper.css:208-240`).
- **Whole pixels.** The square is rounded to whole device pixels where it is laid. A browser lays a tile out in 64ths of a px, so where the rounded square is not one, as 25.5 px at three pixels to one, the square takes a whole px (`proto:grounds/gridPaper.ts:77-80`). A 24 px square is a whole number of device pixels at scale 1, 1.25, 1.5, 1.75, 2, 2.5 and 3. At a browser zoom of 1.1 or 2.2 it is 26.4 or 52.8, and the nearest whole one is not a 64th of a px, so a tile of it creeps (block H). There the lines are as the browser draws them, of two widths, and no lens is laid.
- **Drawn in.** Each sheet sits in a window; the window slides in from the start edge while the sheet's back slides the other way by the same amount, so the lines stand still and are uncovered the way a pen rules them. It is the dock's device (`dock:DESIGN.md`, section 4) and moves `translate` alone.
- **It advances.** `offset`, in squares, is the paper's place. A change moves both sheets by `translate`; the sheets are one fifth line larger than the window, and on landing the offset is taken modulo five squares, which is the same picture. Atlas sets it to its story point, so the paper moves one square the way the reader went (`O/LANGUAGE.md:153`).
- **A marked word cuts the fifth lines.** Inside the box of a word marked `v-ground-clear` the fifth lines' standing layer is clipped away, by one still clip, and the fine line under them runs on, so a fifth line passes behind a caption at the fine weight. That layer does not move when the lines are ruled in or the page turns (`proto:grounds/GridPaper.vue:233-237`, `:270-279`), so the clip is painted once for each change of the boxes. The lens leaves its fifth lines out of the same boxes.
- **Before the words are read, the fifth lines carry no ink of their own.** A page a server drew shows the paper before any box is known. There the fifth lines' layer stands at opacity 0, so every line is at the fine weight, which any word can lie over; once the script has cut the marked boxes out it comes up over 200 ms, 150 under Reduce Motion, by opacity alone. A part mounted in the browser has its boxes before its first frame and starts whole.
- **Paper that stays put while words scroll over it** keeps the old boxes until 150 ms after the scroll stops, as the field does. Lay the paper where it scrolls with its words, or stand a bare quiet word on a plate.
- **It gives under the hand.** The lens is a small canvas on the pointer, with the part's own paper behind it and the lines that cross it drawn on it, bowed by 1.4's field. At its edge the bow is zero with no slope, so its lines meet the sheet's. Both weights are stroked as one path each, so crossings stay single.
- **The lens is drawn on device pixels.** Its place, its lines' width and each run's cross-axis place are whole device pixels, the ones the sheet inks, so a bowed line is drawn in whole-pixel steps and every pixel of it carries the sheet's ink. The prototype rounded to CSS px and stroked 1 CSS px: at scale 1 a line inside the lens read 1.043 against 1.070 outside it, a bleached patch more than a bow, and at scale 1.25, 1.5, 1.75 and 2.5 the lens stood 10 to 16 of 255 off the sheet (finding 6). Whether whole-pixel steps read as a bow or as a jitter at scale 1 has not been seen; section 9 has what follows from each.
- **It needs the paper's colour.** A grid laid over something else (`--ground-paper: transparent`, as keyframes.js lays its grid over an aurora, `kf62g:demo/components/instrument/shell/EditorShell.vue:12-19`) is ruled in and advances and does not bow.
- **Behind data.** A figure's plate is solid and covers the paper (`O/APPLE.md:267`; `O/LANGUAGE.md:127`); nothing is faded for it.

| State | What is seen |
|---|---|
| a server's paint, no script yet | the paper, and the lines being ruled in, every one at the fine weight |
| at rest | still lines; no script, no animation, the lens not laid out |
| under the hand | the lens |
| `offset` changes | the sheets travel one square a step |
| `freeze`, Reduce Motion | the whole grid from the first frame; no lens; an advance dips |
| forced colours, `prefers-contrast: more` | the paper alone |

### 2.4 With the dock

The dock is designed elsewhere and nothing here changes it. A ground is a still layer behind the page with no `filter`, `mask`, `opacity` or `view-transition-name` on anything that holds a dock, which is what frosted glass needs to sample it (`dock:frosted/FROSTED.md:16`). The fifth lines' clip and their one rise in opacity are on a layer inside the ground, not on what holds a dock. That glass let 22 px text through at 1.03 to 1 at the most (`dock:frosted/FROSTED.md:13`); a ground's strongest ink is a 5 px dot at 3.2. The pointer over a dock is still the page's pointer, so the sheet behind the glass still gives. No one has seen the dock's glass over a bowing sheet: gate 15 is unread.

### 2.5 The door

`GridPaper`, `v-ground-clear` and `useGrounds` come from `@mkbabb/glass-ui/grounds`, a new subpath. `Constellation` and `Aurora` stay at theirs.

## 3. Motion, start to stop

| Motion | Start | Travel | Stop | Reduce Motion |
|---|---|---|---|---|
| **Grid, ruled in** | first paint, by CSS | the fifth lines' window crosses in 600 ms on `--ease-out-expo`; the fine lines' starts 150 ms later and takes 750 ms. 0.16 of the way in one frame at the most (`design/motion.log`; read, `PROTOTYPE.md`, gate 12) | 0.9 s; then no animation is left | the lines are there in the first frame |
| **Fifth lines, to their own strength** | on a page a server drew, once the marked boxes are cut out | their layer's opacity, 200 ms, `--ease-out` | at the law's ink | 150 ms |
| **Grid advances** | `offset` changes | both sheets, `translate`, on `--spring-world` and its own clock, 0.57 s, no overshoot; 0.10 a frame at the most. A second change starts from where the sheets are | on the square | the lines fade out where they are, land unseen and fade in, 100 ms each way (`docs/precepts/motion-canon.md:281-283`) |
| **Field, found** | the first frame after it is laid | a front crosses from the start edge in 600 ms on the same curve; a node's ink rises over 200 ms as it passes; a link draws from its first node to its second over 240 ms once both stand | 1.05 s; the nodes are already on their turns | one fade of the whole field, 150 ms, nodes on their homes |
| **Life at rest** | with the field | 1.5 | a pause eases the clock to rest over 400 ms, and a play eases it back; read at 0.45 s (`PROTOTYPE.md`, gate 18). Today a paused field stops in one frame. Off screen or in a hidden tab the loop parks and the clock stands | none |
| **The hand, in** | a pointer moves or goes down over the ground; after a rest, a press or 3 px of travel | strength to 1; 0.19 of it in one 60 Hz frame, 0.34 at 30. Lean, ink and the lines to the cursor all ride it | 0.95 at 240 ms | no answer |
| **The hand, out** | 0.6 s after a mouse stops; at once when a finger lifts or is cancelled, the pointer leaves, or the page scrolls | strength to 0 | under 2 % at 0.59 s; then the lens is taken out of layout and the field goes back to 30 a second | |
| **A place joins or leaves** | the change | its ink and its links' ink, 200 ms | | 150 ms |
| **Theme** | the root's `class`, `data-theme` or `color-scheme` changes; today only `class` is heard (`src/components/constellation/composables/useConstellation.ts:433`) | the inks are solved again and drawn in that frame, inside the page's own theme cross-fade | | the same |

No leg lands more than two fifths of its travel in a frame, at 60 or at 30 a second, and none is shorter than five frames (`docs/precepts/motion-canon.md:106-108`).

## 4. One shape, and the public names

| | Aurora | Constellation | StillConstellation | GridPaper |
|---|---|---|---|---|
| strength: `opacityCeiling` | has | has | by the law, with `spacing` | **new** |
| answers the hand: `pointerReactive` | **new**: reads the page's pointer itself | has; it now reads the page's pointer | never | **new** |
| held still: `freeze` | `renderMode="css"` | has | always | **new** |
| repeatable: `seed` | in `config` | has | its `nodes` | nothing is random |
| `pause()`, `resume()` | has | has | | |
| one switch for the page: `useGrounds().paused` | heard | heard | | heard |

**Added in the later minor:** the part `GridPaper` with `step`, `major` and `offset`; `spacing` on both constellations; `nodes`, `aspect`, `fit` and `degree` on `Constellation`, the names `StillConstellation` has for them, and `fit="fill"` on both; `v-ground-clear`; `useGrounds()`; the tokens `--ground-paper`, `--ground-ink` and `--constellation-node-size` (the middle dot; the far and near dots are 0.7 and 1.4 of it); the door `@mkbabb/glass-ui/grounds`. `useGrounds()` gives a page one thing to bind a switch to, which WCAG 2.2.2 asks of anything that moves by itself for more than five seconds (`STUDY.md:133`); glass ships the state, and each site places the switch in its menu.

**Held, each for one word:** `pan` (question 2), the paper's swell (question 3), and `near`, an event that says which kept place is nearest the hand and where it stands, which atlas needs to name a place beside the pointer (`O/SHELL.md:327`; section 8).

`FourierField` is not a ground: its `interactive` makes it a slider with a role (`src/components/fourier-field/FourierField.vue:244`), and it keeps its names.

## 5. What is deleted

In 12.0.0, and nothing before it.

| Goes | Where | Replaced by |
|---|---|---|
| `backgroundInteractive`, and the route well it turns on | `src/components/constellation/constellationTypes.ts:426`; `src/components/constellation/composables/useConstellation.ts:70-77` | `pointerReactive` reads the page's pointer |
| `gravityWell`, `holdWellAt`, `releaseWell`, `stepWell`, `DEFAULT_WELL_CONFIG`, the `--constellation-well-*` tokens | `src/components/constellation/constellationWell.ts`, 139 lines | the lean. A pull that adds speed to nodes is what made the heap |
| the dot under the pointer, the rings, `fireBurst`, `BURST_FIRE_THRESHOLD`; and `appendPointerWeb` if question 1 is answered "nothing" | `src/components/constellation/constellationField.ts:325-352`; `src/components/constellation/constellationRender.ts:112-154` | three lines to the cursor, or nothing |
| `buildEdges`, `MAX_DEGREE`, `E_MAX`, `refitField`, `parallaxNodePos`, `DEFAULT_PARALLAX` | `src/components/constellation/constellationField.ts:87-102`, `:280-318`, `:361-377` | links on the homes; homes that a resize does not move; depth |
| `--constellation-node`, `-node-dim`, `-line`, `-alpha`, `-edge-alpha`, `-edge-focus-alpha`, `-edge-floor` | `src/styles/tokens/color-radius.css:272-289`; `src/styles/tokens/dark-arm.css:244-257` | `--ground-ink` and the law. Until then the three edge tokens are read by `readPalette` alone, for the slides deck |
| `--grid-pitch`, `--grid-major`, `--grid-line`, `--grid-line-major` | `src/styles/tokens/scale-paper.css:135-138`; three of the four are read by nothing (`STUDY.md:51`) | `step` and `major` |
| `--paper-grid-texture`, `-texture-size`, `-line`, `-line-major`; the blend modes; the Reduce Transparency rule no iPhone can reach | `src/styles/tokens/scale-paper.css:155-166`; `src/styles/paper.css:239-255` | `.paper-grid` stays, as the still form of the new ruling |

Not this track's: `warpOnClick`, `wander`, `pinned`, `pinnedDrift`, `accentEdges`, `warpAutoRelease` and `drawOverlay` draw a focal mark for a deck. No site mounts `Constellation` at all (`git grep '<Constellation'` at the head of slides, fourier-analysis, keyframes.js, value.js, speedtest, daraksha, gaggle and muster, and `grep` of `atlas:`); slides calls the engine's functions instead. They are left for the 12.0.0 plan to rule on.

## 6. The rows, by release

The orchestrator's record lands this lane after 11.5.0 (`BL/driver/resume/RESUME-2026-12-21.md:16`), and 11.4.2 is not tagged (`git tag -l 'v11.4.*'` lists 11.4.0 and 11.4.1). A row marked 11.5.0 is one fit for that minor: a fault cured with no new name. If 11.5.0 is cut without it, it rides the next release after.

### 11.5.0: faults of the live field, with no new name

| # | Row | Stands | The fold changes |
|---|---|---|---|
| 1 | Even homes, a turn round each by the clock, a bounded lean (the first design's rows 1 to 3) | built: `rows/1-the-field.patch` | the reach and leans of 1.4; an answer that returns on 3 px or a press; three lines to the cursor kept, the dot and the ring gone, by question 1; `seedField` put back as the head has it |
| 4 | With no `link` given, the reach is 1.5 spacings | built: `rows/4-link-reach.patch` | the README's line on `link` says it is scaled by the field's width over 1280 |
| 5 | `data-theme` is heard | built: `rows/5-data-theme.patch` | none |
| 6 | The page's pointer: down, up and cancel are heard; `backgroundInteractive` is read live | built: `rows/6-the-pages-pointer.patch` | a mouse pressed where it rested is answered; the later minor's cure comes forward (`PROTOTYPE.md`, item 3) |
| 7 | A frame reads no style and no box, and strokes once a weight | built: `rows/7-less-a-frame.patch` | none |
| 8 | Warm node and line tokens | built: `rows/8-warm-inks.patch` | nodes are not multiplied by `--constellation-alpha`. Glass's two node tokens take the colours that read the same on its page at full strength: rgb 197, 176, 155 and 214, 198, 184 in light, 97, 84, 66 and 79, 68, 54 in dark (block J). A site's own node colour shows as it did |

Rows 1, 4, 6, 7 and 8 build on row 1's render and go in as a set; row 5 applies alone (`rows/ROWS.md`). Row 1 takes away the dot and the ring, which the head documents, and a minor removes nothing. So the set lands in a minor once question 1 is answered, and row 5 can go before it. `StillConstellation` reads `--constellation-node`, so its default dots turn from grey to warm: that goes in the CHANGELOG's list of defaults that change a page without the site doing anything.

No site mounts the live `Constellation` (section 5), and atlas's home draws `StillConstellation` (`atlas:platform/chrome/background/Atmosphere.vue:230`), so none of these rows reaches the picture the owner sent. The CHANGELOG says that the live field is cured, and does not say his picture is. What reaches it is `nodes` on the live field, in the later minor, which is where the lane's effort goes first after these (the order's G8).

### A later minor: the new names

| # | Row | Stands | The fold changes |
|---|---|---|---|
| 9 | The ink law and its solver; `--ground-paper`, `--ground-ink` | built | two kinds of ink and the targets of 1.2; when the colours are read; `style` heard only for `color-scheme`; an alpha under 255 is clear |
| 10 | `spacing`, 96 px when no `count` is given; the corner-grown fill; links on the homes | built | the most nodes is what gate 10 passes at |
| 11 | `nodes`, `aspect`, `fit`, `degree`; thinning in the order given | built | `fit="fill"`; a link's reach taken from the places |
| 12 | Three depths; `--constellation-node-size` | built | none |
| 13 | `v-ground-clear` | built for nodes and links | it cuts the fifth lines and the lines to the cursor too; the README's rule for a ground that stays put under scrolling words |
| 14 | Found; 30 a second at rest; frames drawn at the field's clock, so a pause eases | built, at 32.5 a second | the idle lane's `idleHz`, no timer of its own |
| 15 | `StillConstellation`: `spacing`, its box's px, the law's inks | built | `fit="fill"`; the same link reach |
| 16 | `GridPaper`: paper, two tiles, ruled in, `offset` | built | the warm paper; the fifth line at 1.30 and 1.40; the cut at marked words; on a server's paint, no ink of their own until the words are read |
| 17 | `GridPaper`'s answer to the hand | built; fails gates 10 and 14 | the lens on the part's own paper and on device pixels; ships only when gates 7, 10, 14 and 19 hold in both engines; row 16 stands without it |
| 18 | `pointerReactive` on `Aurora` and `GridPaper`; `useGrounds()` | built | none |
| 19 | `docs/precepts/restraint.md:138` names the constellation with the aurora, the gamut and the blob | not written | the precepts are the owner's: the orchestrator is asked first |
| 20 | `pan` | held | built on question 2's answer |
| 21 | The paper's swell | held | built on question 3's answer |
| 22 | `near` | held | built on atlas's word |

### 12.0.0

Section 5's deletions, and `.paper-grid` takes the new ruling so a bar that wears the class lines up with a `GridPaper` behind it.

**What changes there.** Component rules sit in `@layer components.glass` (`12:components/constellation/Constellation.vue:119`, `12:components/aurora/Aurora.vue:305`, `12:styles/paper.css:207`), so `GridPaper`'s sheet does too; the prototype's is in `components` (`proto:grounds/GridPaper.vue:206`). Each part's sheet has a door of its own there, `./styles/<part>` to `dist/styles/<part>.css`, built by `vite.part-sheets.ts`, and the one sheet's door is `./styles` where 11.5.0 has `./styles.css` (`git show 5d01bf65a:package.json`; `git ls-tree --name-only 5d01bf65a`). So `./grounds` arrives there with `./styles/grounds`, and the door the prototype enters in `package.json`, `scripts/data/surface.json` and `scripts/lib/subpath-policy.mjs` (`prototype.patch`) is entered again in that branch's lists. `./sidebar`, `./fourier-math` and `./handmark` are gone there. `WARP_RESPONSE` and `WARP_ZETA` are gone from the barrel and `field.warpCfg` is `{ spring }` (`git diff --shortstat 4da7093f5 5d01bf65a -- src/components/constellation`: 7 files, 29 lines added, 67 removed); neither touches a row above. The grid tokens and `.paper-grid` are otherwise the same there (the same diff on `src/styles/paper.css` and `src/styles/tokens/scale-paper.css`: 6 lines added, 12 removed). The idle lane's and the sheet rules' patches have a form for that branch (`BL/design/idle-rate/idle-1200.patch`, `BL/design/sheet-writes/writes-1200.patch`).

## 7. What each site changes

| Site | In the later minor | By 12.0.0 |
|---|---|---|
| atlas, home | Its stand-in ships in atlas first and is replaced whole (`O/SHELL.md:315`). The replacement is one `Constellation` with `nodes`, `fit="fill"`, `degree="2"`, `spacing` 36 and 28 on a phone, and `--constellation-node-size: 4px` for its dots of 2 px in radius (`O/SHELL.md:321-324`). The title, its words and each block it marks `data-clear` take `v-ground-clear`. `--ground-ink` is its ink or ivory by theme; White dims with `opacityCeiling`. Its places are given districts first, each group most spread first, so a district outlasts a charter school (`O/SHELL.md:322`). Its pause wiring binds `useGrounds().paused` (`atlas:platform/chrome/background/composables/useAtmosphereActivity.ts:68`). Naming a place waits for `near`. Today's three `StillConstellation`s, their loops, the `:deep` dot size and the 768 px gate go (`atlas:platform/chrome/background/Atmosphere.vue:183`, `:214-240`) | |
| atlas, dashboards | `GridPaper` behind each page in Paper and Dark, `offset` bound to the story point. A bare quiet word on the page, as the title row's line of state may be (`O/LANGUAGE.md:300`), takes `v-ground-clear` | |
| atlas, cards | `StoryGround`'s own 24 px grid becomes `GridPaper` with `freeze`, which mounts no canvas and runs nothing; its `StillConstellation` takes `spacing` (`atlas:editorial/StoryGround.vue:168`, `:223-231`) | |
| fourier-analysis | nothing: its three `.paper-grid`s paint as today (`f62g:web/src/App.vue:193`, `FourierMorphDemo.vue:21`, `PaperTocBar.vue:92`) | the page's becomes `GridPaper`; the two bars keep the class, which then rules 24 and 120 with it. Its paper stays put behind a page that scrolls, so its bare quiet words take a plate |
| keyframes.js | may trade `.grid-background` for `GridPaper` with `step="1rem"` and a transparent paper: ruled in, no bow (`kf62g:demo/components/instrument/shell/EditorShell.vue:19`, `:216`) | |
| speedtest | nothing | its one `.paper-grid` card rules 24 and 120 (`src/components/dashboard/charts/MetricGaugeCards.vue:9`); its own SVG tile is its own |
| daraksha | nothing: it took the grid off on the owner's word (`STUDY.md:81`) | |
| slides | its six imports resolve, and `seedField` returns for a seed what it returns today. The deck is parked on 10.1.4 and sees nothing until it moves (`src/decks/_parked/til-briefing/constellation.ts:378-382`) | `field.warpCfg` |
| value.js, gaggle, muster | Aurora alone. `pointerReactive` is there if a site wants glass to read the pointer; value.js feeds it itself (`demo/app/composables/boot/useAtmosphere.ts:279`) | |

## 8. Atlas's language and its stand-in

Read against `O/LANGUAGE.md`'s "The two grounds" (`:146-157`) and `O/SHELL.md` section 10 (`:313-345`), the stand-in atlas ships first.

It agrees on: 24 px squares with every fifth line heavier, hard lines as strong at the page's edge as in its middle; ruled in once over 0.9 s; the paper advancing one square with a story point, on glass's `world` spring; no grid in White; true places, thinned; at most two links a point, each under about 120 px; a lean of up to 6 px toward the cursor, home in about half a second, with no ring, trail or glow; the pointer joined to the three units nearest it; nothing within 24 px of the title or any marked words; a stop when the page is hidden; and its inks for a line, a dot, a link and a lit link, which the law returns within two points (1.2). The third pass's disc of ink round the pointer, which the first design's section 8 answered, is gone from both (`O/LANGUAGE.md:157`), and with it the first design's "more ink" as a retreat.

It differs in eleven places.

1. **The fifth line's strength.** `O/LANGUAGE.md:103` has 8.5 and 8 %, which read 1.18 and 1.20. Glass draws 1.30 and 1.40, 13.4 and 13.3 % of atlas's inks, because 1.18 is fainter than the heavier line of each grid he has named, 1.25 and 1.51 (1.2's table). Atlas's stand-in already draws 13.6 and 12.8 % on a dense screen. Its quiet ink over such a line reads 4.24 in Paper, so its bare quiet words on the page are marked.
2. **A line's width.** The stand-in draws one device pixel at 1.6 times the ink on a dense screen (`O/SHELL.md:338`). Glass draws 1 px at the law's ink: gate 7 reads that width on device pixels at seven scales, and the ink a pixel carries is the same 1.30. Neither has been set beside the other on a 2x and a 3x screen.
3. **Which places stay.** Atlas takes the nearest pairs first, drops of each the one in the thicker crowd, and lets a district outlast a charter school (`O/SHELL.md:322`). Glass keeps the order given, in one pass. A take-away rule run once to its end and reversed is such an order: for the most-crowded-first rule it reads the same 1.29 as running the rule at each size (1.3). Atlas's own rule has not been put through it.
4. **The reach.** 120 px in the language, 130 in the stand-in. Glass has 120 px at the least and more where places are sparse, because 120 px alone leaves no dot moving 3 px at 42 % of pointer places on atlas's own map (1.4).
5. **A dot under the hand.** The stand-in inks it to 62 %, which stands 4.41 off Paper; the page's ink over it reads 3.30, and 2.33 in Dark (block L). Glass stops at what the page's ink can lie over, 51 % in Paper and 38 % in Dark, and lights a near dot to 38.6 and 38.1 %.
6. **A place's name.** After 260 ms of rest the stand-in writes the nearest unit's name beside the pointer (`O/SHELL.md:327`). The name is atlas's content. Glass can say which kept place is nearest the hand and where it stands: `near`, held for atlas's word.
7. **Under content.** The stand-in does not answer over a plate, glass, a button or a link (`O/SHELL.md:328`). Glass answers there, as its brief asks; a dot under a solid plate is not seen either way.
8. **A finger.** The stand-in gives none an answer (`O/SHELL.md:329`); glass answers a tap and a drag, and lets go when the browser takes the finger for a scroll.
9. **Reduce Motion.** In the stand-in points still ink up and are named (`O/SHELL.md:330`). Glass draws nothing new under a hand there: its brief asks for a still and finished picture, and gate 8 reads 0 pixels under a sweep. `near` would still be sent.
10. **The drift.** "Under 4 px" (`O/LANGUAGE.md:153`) and "within 2.2 px" (`O/SHELL.md:325`). At 36 px glass's dots stray 2.3 to 4.5 px. Finding 5 weighs for the larger: the owner called a field that barely moved "frozen".
11. **A resting mouse.** Neither page says. Glass lets the answer go 0.6 s after the mouse stops and brings it back on a press or 3 px of travel.

Its dots are "2 px" in the language and "2 px in radius" in the stand-in; either is one token, `--constellation-node-size`.

## 9. Where the evidence cannot decide

**The paper's answer to the hand: the bow, or none.** The first design's other form, more ink inside a disc that follows the pointer, is a painted light by atlas's reading and `docs/precepts/restraint.md:50`, and is not shown to him. The bow has three things against it that no reading has yet settled:

- its cost, 1.1 ms a frame against 0.5, until it is read with the sheet rules' cure in (1.6);
- its seam at the scales between 1 and 3, until the lens is drawn on device pixels (2.3);
- its look at scale 1, where a bow of 4 px is four whole-pixel steps.

Gates 7, 10, 14 and 19 decide, in Chromium and in WebKit. If any fails at a scale the gates read, the paper ships with no answer to the hand: row 16 without row 17. If the steps read as a jitter at scale 1 and hold at 2 and over, the lens is laid only on a screen of two pixels to one or more, and the owner is told that a 1x screen's paper is still under the cursor.

**Three things only he can say** are the questions at the foot.

## 10. Gates

Read in Chromium's headless shell and in Playwright WebKit, light and dark, at 390 by 844 and 1440 by 900, on the demo's gate page (`demo/Gate.vue`), which mounts both grounds behind a page of text with `pointer-events: none` on the grounds. Gates 3, 4, 8, 9, 13, 14 and 19 are read once more in the iOS 26.5 simulator's Safari, which shows behaviour; no frame time is taken from it. Frame rates are read in Chromium's GPU lane only. "Held" means the page's clock is set to each 60th of a second. For 11.5.0: gates 3, 4, 11, 16 and 20 whole, gate 1 less its clauses on nodes a square and on a site's places, gate 13's clause on the theme, and gate 21 while the lines stay. All for the later minor.

| # | Reads | Passes when | Must fail on |
|---|---|---|---|
| 1 | `tools/stats.mjs` on the field, 20 seeds, three sizes; the dots' centres from a picture in each engine; atlas's 293 places at 28, 36 and 64 px, desk and phone, cropped, whole and stretched | evenness 1.6 or more on glass's own field; no pair nearer than the spacing less 0.5 px; 0.6 to 0.75 nodes a 100 px square at every size; under 5 % of the dots in the box without a link, on glass's field and on each of atlas's layouts | today: 1.07, 11.8 px, 1.94 against 0.17, 26 of 64 (`gates/stats.log`); the prototype on atlas's places: 54 % alone at 36 px (block E) |
| 2 | atlas's 293 places at 28 and 64 px, at 1280, 1440 and 1600 px wide, under Reduce Motion | every dot within 0.5 px of a given place; none within the spacing of another; the kept set is the order-given rule's; a place that stays does not move; one that joins or leaves takes five frames or more | a build that adds a point of its own |
| 3 | a pointer held still in the middle for 120 s; then 1.3 s after it stops | nodes within 60 px of it never more than 2 over the start; no pair nearer than 1.3's bound; at 1.3 s every node within 0.5 px of its own path and no lens laid out | today: 21 nodes at 120 s; 76.9 px off its path at 5 s (`gates/stats.log`, `gates/faults.json`) |
| 4 | a `pointermove` over the text; a tap of 80 ms; a touch the browser cancels for a scroll; a mouse that rests, then moves 1 px each 0.8 s eight times, then 4 px, then is pressed where it rests | at 100 ms a near node at 0.45 of the reach has moved 3 px or more toward the hand, and never more than 6; pixels change within the reach and none more than 30 px past it, which for the paper is none past 150 px; the tap's answer passes 0.9 by 240 ms and is gone by 0.9 s; after a cancel, nothing 0.6 s later; the eight small moves move no node 0.5 px and lay no lens; the 4 px move and the press each bring the answer back | today: 0.1 px at 0.5 s; atlas's home 0 pixels; a finger 0.03 of 1 (`gates/faults.json`); the prototype: a far node out 2 px and back eight times (`challenge.md`, finding 11) |
| 5 | in pixels, each word's ink against every ground pixel in its line box, at rest, under the hand, through 30 s, and through a scroll with the paper laid in the scroller; on glass's two papers and atlas's three sets of colours. Every bare quiet word on the page is marked; one is left unmarked for the last column; one stands on a plate over grounds that stay put while it scrolls | the page's ink 4.5 or more over anything; the quiet ink 4.5 or more over every line; at rest no dot, link or line to the cursor within 24 px of a marked word and no fifth line in its box; the word on the plate has no ground pixel in its box in any frame of the scroll | today's node: 3.96 and 1.56; the unmarked quiet word over a fifth line in light, 3.84 to 4.00 by sum (block C) |
| 6 | each ink against its paper, on those five pages; the grid's pixel values; today's class, the prototype as built and this, side by side in both themes | each within 0.03 of `design/fold.log`, block C; the grid has three values; no crossing is a fourth; in light the fifth line stands further off its paper than keyframes.js's 1.25 and nearer than `.paper-grid`'s 1.51 | two gradients crossed; the prototype's fifth line, 1.15 |
| 7 | each grid line's cross-section at scale 1, 1.25, 1.5, 1.75, 2, 2.5 and 3, root font 16 and 17 px; the page at scale 1.1 and 2.2 | 1 px wide, both edges on device pixels, at the seven scales; at 1.1 and 2.2 the picture is kept and no lens is laid | a 25.5 px square at scale 1 |
| 8 | under Reduce Motion: 5 s of pictures from 300 ms; a pointer sweep; an `offset` change | no pixel changes; nodes on their homes; every line there in the first frame; the advance fades 100 ms each way and nothing translates | |
| 9 | frame callbacks and canvas draws: at rest on screen; 4,000 px off screen; tab hidden; `paused`; and a node's place before a park and after | constellation 30 a second at rest, within 2; grid 0 callbacks, nothing in `document.getAnimations()`, lens not laid out; parked, 0 of each within 0.5 s; the node returns within 0.5 px of where it parked | the prototype: 32.5 a second |
| 10 | Chromium's GPU lane, both sizes, the text scrolling for 5 s over both grounds, with and without a moving pointer (`tools/bench-proto.mjs`); the field at the most nodes it keeps; the tree carrying `writes-1150.patch` | no late frame; the 95th frame gap within 1 ms of the page with no ground; the page's thread gains 0.3 ms a frame or less at rest and 0.5 under the hand, for the field at its most too | the prototype: the grid 1.1 ms under a hand; 1,024 nodes 0.95 ms |
| 11 | a wrapper that counts `getBoundingClientRect` and `getComputedStyle` from the grounds, and Chromium's trace; one property written on the root each frame | 0 in any frame at rest; one read of the box and the four colours as a hand arrives; no layout forced by a ground's frame; 0 style reads from a ground while the root's inline style changes and its `color-scheme` does not | today: one of each every frame (`src/components/constellation/composables/useConstellation.ts:449`, `:538`); the prototype: about nine style reads a frame under a root write |
| 12 | held frames of every row of section 3, both ways, and an advance turned round half way | no leg over two fifths in a frame; five frames or more; first and last frames are the rests; grid motions list only `translate` and `opacity` | |
| 13 | the frames from first paint to the end of the entrances; a theme change by `class` and by `data-theme` | the first frame is the paper; no frame lighter or darker than both its neighbours; the canvas is never seen at its default size; the inks change inside the theme's fade either way; on a page a server drew, no pixel in a marked quiet word's box stands further off the paper than the fine line before the boxes are cut | today: `data-theme` unheard |
| 14 | the lens's seam: held frames with the hand moving and still, along lines and on bare paper across its edge, at scale 1, 1.25, 1.5, 1.75, 2, 2.5 and 3, light and dark; a line's ink inside the lens against outside it | no step over 2 of 255; a line's median contrast inside the lens within 0.01 of outside it | a lens laid half a device pixel off; the prototype: 16 of 255 at scale 1.5, and 1.043 against 1.070 at scale 1 |
| 15 | the dock's own contrast gates on its pages, with each ground behind | the same readings as over bare paper, within 0.1 | |
| 16 | `git grep` for every prop, export and token of 11.5.0's head; slides's six imports and each site's build against the packed tarball; `seedField` for the head's seed | each name still declared before 12.0.0; every build passes; `seedField` returns the head's nodes, place for place | the prototype's `seedField` |
| 17 | dot sizes in each engine at scale 1, 2 and 3, still and moving, live and `StillConstellation` | 2.5, 3.5 and 5 px, within 0.5 | the owner's picture: 8 px |
| 18 | `useGrounds().paused` set and cleared with an Aurora and a constellation on the page | both stop inside 0.5 s and start again, each by an ease and not a cut | today: the constellation stops in one frame |
| 19 | `--ground-paper` changed on the part, on a wrapper, on the root and by a style sheet added after mount, with a hand down and with none; a paper at alpha 0.6 | in the next frame the lens's paper is within 2 of 255 of the paper round it; after the next hand or theme change each line is within 0.03 of its target on the new paper; the paper at 0.6 lays no lens | the prototype: 251, 250, 248 inside 253, 243, 234 (`challenge.md`, finding 1) |
| 20 | a pointer at each point of a 20 px mesh over the part of the box the field covers, both sizes; glass's own field at 48, 64 and 96 px and by a count of 64; atlas's 293 places at 28, 36 and 64 px, cropped, whole and stretched; read on the page's own nodes | a dot in the box moves 3 px or more at 90 % of pointer places or more, on each; the dots that move over 2 px average 10 or fewer and are never more than 24 | the prototype: 58 % at 36 px on atlas's places, 64 % at 96 px on glass's own (block D) |
| 21 | the lines to the cursor, while question 1 stands at its default: a pointer swept, and held 120 s; a pointer over a marked word | never more than three lines, each to one of the three nearest homes, none longer than the reach; no pixel of one inside a marked word's room; each comes and goes with the hand's strength over five frames or more; none under Reduce Motion | today: a line to every node in reach (`src/components/constellation/constellationField.ts:325-352`) |

**What the fold did to the gates.** No threshold is lower. Gates 1, 4, 5, 6, 7, 10, 11, 14 and 16 read more than they did, and 19, 20 and 21 are new. Two readings changed their place and kept their number: gate 4's node "54 px from the pointer" is the node at 0.45 of the reach, which is 54 px at a reach of 120; and its "none past 150" is 30 px past the reach, which is 150 px for the paper and more for a field, because finding 3 moves the field's reach. Gate 6's inks are block C's: the targets changed by finding 2, and the 0.03 did not.

## Questions for the owner

Each has a default, and the work goes on with it. They are on `OWNER-READ.md` with pictures.

1. **At the cursor.** Today's live field draws a line from the cursor to every dot near it, a dot under the cursor and a ring on a tap. Default: three lines, to the three nearest dots; no dot and no ring. The other answers are nothing drawn at all, or the ring kept. A minor takes nothing away, so the rows that change this land once he has answered.
2. **Atlas's home.** Default: as atlas's stand-in has it, the state stretched to the window with every unit in view, each dot turning in place (`O/SHELL.md:432` puts the same choice to him). The other is the state in its true shape crossing the screen as it does today, for which glass builds `pan`.
3. **The paper at rest.** Default: still, once it is ruled in. The other is the swell of 1.5.

Not asked, because a ruling or a sum settles it: the fifth line's strength (1.2's table; he is shown today's, the prototype's and this side by side); open country (atlas's language keeps every point a true place); a switch to stop the grounds (each site puts one in its menu, bound to `useGrounds().paused`).

## Not read

- **WebKit and the simulator: everything.** The orchestrator withdrew this lane's run at 15:12 so that 11.4.2's could go, and asked for no other until 11.4.2 is tagged (`INBOUND-WEBKIT.md`); it is not tagged. So the 8 px dots are unexplained, and the lens's seam, the conic tile's edges, a clip over a moving sheet, and a 30-a-second canvas under a 120 Hz scroll are unread there.
- **An iPhone, and Low Power Mode on one.** The brief's own test.
- **Everything the fold added**, in any browser: the warm paper, the fifth line at 1.30 and 1.40, the cut at marked words and the rise after a server's paint, the lens on the part's own paper and on device pixels, the reach that grows, the leans of 4, 5 and 6 px, the lines to the cursor, the link reach from the places, `fit="fill"`, and the idle lane's rate. Each number for them is a sum in `design/fold.log`.
- Gate 15, the dock's glass over a ground. A tap on the later minor at 390 px. Gate 5 on atlas's colours in pixels. Gate 3 over 120 s and gate 8 over 5 s in a browser. A place joining or leaving on a resize. The field's legs held frame by frame. Each site's build against a tarball.
- The grid under a hand on a tree that carries `writes-1150.patch`.
- Atlas's stand-in itself, running: its figures here are `O/SHELL.md`'s words, read as contrasts by sum.
- The grounds on 12.0.0's dark plate, and the whole of this on that branch.
