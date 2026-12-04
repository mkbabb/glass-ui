# M-26: the dock's capsule slot

Design seat, 2026-12-04. This document and `mock.html` beside it are the whole output. Nothing under `src/` or `tests/` was written. No test, build, server or browser was run; the mock's script was parsed for syntax only (`node --check`, under the guard).

**The ask.** Mike, 2026-12-03 23:44, of the invitation's dock: "darkmode and now playing should fission out of the dock on expand". It also answers his 2026-12-02 17:03 ask of the tracker's dock, "fissioned with search and darkmode".

**The row** (`driver/RELEASE-TRAIN.md:436`). One slot on `GlassDock`. Its seats sit inside the folded face. When the dock expands they split away into a capsule of the dock's own beside it, and when it folds they merge back. The pair has one toolbar and one name. A press on the capsule is a press inside the dock, and 11.1.4's hover rule carries to it. A dock with the slot unauthored stays byte-identical.

**What was read.** The dock at `release/11.2.0`, head `908a3d985` (worktree `.glass-release-1120`). No file under `src/components/dock/` differs from `237e9fa69`. Every `file:line` below is at that head. GM-12 is not in that head; it is read from `design/dock-rail/rows/GM-12.patch`. The two consumers were read only: the invitation's `src/parts/SiteDock.vue` and `src/styles.css` on branch `refine` at `9c09cae`, and the tracker's `dashboard/src/components/NavDock.vue`.

---

## 1. The public surface

| Surface | Kind | Type | Default |
| --- | --- | --- | --- |
| `capsule` | slot | no slot props | unauthored |
| `--dock-capsule-gap` | CSS custom property, read on the dock | `<length>` | `0.5rem` |

No prop, no emit, no new exposed member. While the slot is authored the dock stamps `data-capsule` on its root, as it stamps `data-persistent` today (`GlassDock.vue:611`); the dock's own rules are keyed on it and a host may read it.

The name is in the dock's slot vocabulary (`README.md:94-103`: `default`, `collapsed`, `persistent`, `persistent-end`, `search`). `capsule` is the dock's own word for its rest shape (`README.md:105`) and names what the region becomes. `split` and `actions` are not used: `#split` was the retired facility's and `#actions` is the Configurator's (`GlassDock.vue:812-813`), and neither gets an alias.

The slot takes seats: `DockControl`, `DockTrigger`, or a host's own control that carries `data-glass-dock-seat` (`useDockRun.ts:87-103`). It is for one to three of them. It is the trailing end only: the inline end of a horizontal dock, the block end of a vertical one. There is no leading capsule and no second one.

Proposed line for `README.md`, under Slots:

> - `capsule`: trailing seats that sit inside the folded face and stand in a capsule of their own, `--dock-capsule-gap` off the dock's end, while the dock is open. A press on them is a press inside the dock.

Unauthored, the slot renders no element and stamps no attribute, and every rule it adds is keyed on `[data-capsule]`, `.dock-capsule` or `.dock-capsule-plate`, so no rule matches.

---

## 2. Anatomy

The capsule is a trailing persistent region that leaves the plate when the dock opens. That one sentence is the structure: the region is a `.dock-persistent`, so the seat rules, the hover rule, the rigid-region rule of the morph and GM-12's guards reach it with no new branch. What is new is its glass.

### 2.1 The elements

```html
<div class="glass-dock …" data-capsule>          <!-- the root: the pair's box, in every posture -->
  <div class="dock-plate">…</div>                 <!-- the main body's glass (today's plate) -->
  <div class="dock-plate dock-capsule-plate" aria-hidden="true"></div>   <!-- the capsule's glass -->
  <div class="dock-controls">                     <!-- display: contents, as today -->
    [ .dock-persistent.dock-persistent-start ]
    .dock-layers                                  <!-- the run, the summary, the search field -->
    [ .dock-persistent.dock-persistent-end ]
    <div class="dock-persistent dock-capsule"><slot name="capsule" /></div>
  </div>
  <div class="dock-run-status" …></div>
</div>
```

- **The root's box is the pair's box**, folded and open. A host lays out one element, the measure's two endpoints stay what they are (`dockMorphMeasure.ts:250-343`), and the morph still grows from the measured origin (`README.md:76-80`).
- **The capsule region** is rendered once and never moved in the tree, copied or remounted. A focused seat, a pressed seat, a tooltip and a popover anchor all survive the split and the merge.
- **The capsule's plate** is a second `.dock-plate`, so every material rule the plate has (veil, lens, edge, grain, the static backdrop mode, the dark arm, the held register) reaches it, and a host that paints `.dock-plate` paints both bodies. The second class carries its geometry only. It is a child of the root, not of the region, so its own opacity can fade under reduced motion without putting its lens under a backdrop root.

### 2.2 The measures

Horizontal, house density (`density.css:119-163`): seat 40, block pad 8, inline pad 12, run gap 8, layer gap 6. Coarse pointer: seat 44.

| Length | Value | From |
| --- | --- | --- |
| Capsule's pad, both ends | 8 | `--dock-pad-collapsed` (`morph.css:112-115`): the block pad, so the end seats are concentric with the cap |
| Between capsule seats | 6 | `--dock-layer-gap`, the `.dock-persistent` gap (`shell-regions.css:29-34`) |
| The gap, G | 8 | `--dock-capsule-gap`: what both sites set between their two docks today |
| Capsule, two seats, K | 102 x 56 (110 x 60 coarse) | 8 + 40 + 6 + 40 + 8 |
| Capsule, one seat | 56 x 56, a circle | 8 + 40 + 8 |

### 2.3 The four phases

```
FOLDED, at rest                       one plate, one edge, one cast
 ( 8 | summary | 8 | seat | 6 | seat | 8 )
               ^ the seam: the capsule region's leading edge. Nothing is drawn there.

EXPANDING                             two plates from the first frame
 ( … main body … ]>[ 8 | seat | 6 | seat | 8 )     the seam's corners round: a notch above and below
 ( … main body … )( 8 | seat | 6 | seat | 8 )      the bodies touch at one point
 ( … main body … ) ( 8 | seat | 6 | seat | 8 )     the gap opens

EXPANDED, at rest                     two bodies, one cast for the pair
 ( 12 | run … | 12 )  8  ( 8 | seat | 6 | seat | 8 )
 |<------------------ the root's box ------------------>|

FOLDING                               the same frames, backwards
```

| | Folded, at rest | Open, at rest |
| --- | --- | --- |
| Main plate's box | the root's box | the root's box less K + G at the trailing end |
| Capsule's plate | not painted (`visibility: hidden`, box kept) | the trailing K |
| Seam corners | none | the rest corner, `--dock-cap-rest` |
| Root's trailing pad | 0: the capsule region carries its own pad | 0 |
| Capsule region's leading margin | 0 | `--dock-padding-inline` + G |
| Capsule's seats | live, full strength | live, full strength |

Folded, the paint is the paint of today's dock with a `#persistent-end` region: one plate over the root's box. The two differences are in layout: 8 px between the summary and the first capsule seat where a persistent end keeps 6, and the capsule's own 8 px pad at the trailing end.

The capsule's seats never fade, scale or reflow. Their spacing inside the capsule is the same folded and open, so nothing inside the capsule moves against it.

---

## 3. Motion

### 3.1 One scalar, two windows

The split adds no clock and no spring. It reads `--dock-expand-t` (`morph.css:47-65`), written from the one dock spring (`springPreset("dock")`: response 0.3, damping 0.88; the morph lands at about 265 ms), and cuts it by the window the two faces already fade on, `--dock-fade-window: 0.55` (`shell.css:91`, `layers.css:217-223`).

```css
/* T = --dock-expand-t: 0 folded, 1 open, in both directions. w = --dock-fade-window. */
--dock-neck: clamp(0, calc(T / w), 1);              /* the first 55 % of the travel */
--dock-part: clamp(0, calc(1 - (1 - T) / w), 1);    /* the last 55 % */
```

- **The neck** rounds the four seam corners, two on each body, from 0 to the rest corner, and brings the two seam edges up from clear to the plate's edge ink. The straight run of contact between the bodies shrinks from the full cross extent to a point.
- **The part** opens the gap from 0 to G.

The windows overlap between T 0.45 and 0.55, about one frame: the gap starts as the last 10 px of contact closes.

At rest the two are constants: 0 and 0 folded, 1 and 1 open.

### 3.2 Expanding, frame by frame

House density: the body is 56 px across, the rest corner 28, G 8.

| ms | T | Seam corner | Contact | Gap | Folded face | Run |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0.00 | 0 | 56 | 0 | 1.00 | 0 |
| 17 | 0.05 | 2.6 | 51 | 0 | 0.91 | 0 |
| 33 | 0.16 | 8.2 | 40 | 0 | 0.71 | 0 |
| 50 | 0.30 | 15.2 | 26 | 0 | 0.46 | 0 |
| 67 | 0.44 | 22.3 | 11 | 0 | 0.20 | 0 |
| 83 | 0.56 | 28 | 0 | 1.6 | 0 | 0.20 |
| 100 | 0.67 | 28 | 0 | 3.2 | 0 | 0.39 |
| 133 | 0.82 | 28 | 0 | 5.4 | 0 | 0.68 |
| 167 | 0.92 | 28 | 0 | 6.8 | 0 | 0.85 |
| 200 | 0.97 | 28 | 0 | 7.5 | 0 | 0.94 |
| 233 | 0.99 | 28 | 0 | 7.9 | 0 | 0.98 |
| 263 | 1.00 | 28 | 0 | 8.0 | 0 | 1.00 |

What the eye gets: the pill pinches at the seam while the folded face fades (0 to 80 ms), the two bodies stand tangent for a frame, and the capsule draws away on the spring's tail while the run's seats fade in on the main body. The gap's first 5 px take 50 ms and its last 1 px takes 90.

### 3.3 Folding

The same function of T, run backwards, so a fold is not a mirror in time: the spring's fast start closes the gap and its tail heals the seam.

| ms | T | Gap | Seam corner | Contact | Run | Folded face |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 1.00 | 8.0 | 28 | 0 | 1.00 | 0 |
| 17 | 0.95 | 7.2 | 28 | 0 | 0.91 | 0 |
| 33 | 0.84 | 5.7 | 28 | 0 | 0.71 | 0 |
| 50 | 0.70 | 3.7 | 28 | 0 | 0.46 | 0 |
| 67 | 0.56 | 1.6 | 28 | 0 | 0.20 | 0 |
| 83 | 0.44 | 0 | 22.5 | 11 | 0 | 0.20 |
| 100 | 0.33 | 0 | 16.9 | 22 | 0 | 0.39 |
| 133 | 0.18 | 0 | 9.0 | 38 | 0 | 0.68 |
| 167 | 0.08 | 0 | 4.1 | 48 | 0 | 0.85 |
| 200 | 0.03 | 0 | 1.6 | 53 | 0 | 0.94 |
| 263 | 0.00 | 0 | 0 | 56 | 0 | 1.00 |

A reversal in flight is the spring's own (it complements position and velocity). Every value above is a function of T alone, so a reversal at any frame continues from the paint on screen.

### 3.4 The glass

**The material.** Both bodies paint the plate's one rule: the veil's ink lerped on `--dock-expand-t` from the folded tier to the open one (`dock.css:118-125`), the lens (`dock.css:78`), the grain. They read the same scalar, so they match on every frame and there is no second tint to tune. The capsule is the dock's glass, not a chip of another weight.

**One plate at rest folded, two from the first frame.** Folded and still, the main plate spans the root and the capsule's plate is not painted, so there is no seam to see: no edge joint, no break in the lens. On the first frame of an expand the main plate takes its own box and the capsule's plate appears against it, square corner to square corner with clear seam edges, which paints the same pill. The last frame of a fold is that swap in reverse. Two plates are never left abutting at rest, because two lenses side by side each sample only their own box and a detailed backdrop shows the join.

**The rim.** The edge each body shows is its plate's border (`dock.css:150-163`), 1.5 px of the foreground at 5 % folded and 8 % open. The seam side of each body takes that ink multiplied by the neck, so an edge exists as soon as the surface does. While the bodies still touch, the two seam edges lie side by side along the contact and read as a crease that shortens to a point; on a fold it lengthens from a point and clears.

The root's two inset rim layers (`shell.css:233-235`) follow the root's box, which is now the pair's box, and would draw a line across the gap. While the dock is split or morphing the root keeps its cast and drops those two layers. By paint order they lie under the plate today (the plate is a negative-z child, `dock.css:63`, and paints over the root's own insets), so nothing visible should change; the lane confirms that in a capture.

**The cast.** One cast for the pair, on the root, as today: `--shadow-dock` open, `--shadow-dock-collapsed` folded (`morph.css:176-180`). It follows the pair's outline and does not fall into the cut, so the cut shows the page as it is and neither body's shadow lies on the other. A cast per body was weighed and set aside: an outer shadow paints over whatever is beside it, so at contact one body's shadow would lie on the other's end at about 7 % of the shadow colour, and it would appear in one frame. (Open question 1.)

**The specular.** The dock's plate has no specular layer at this head, and the slot adds none. No sweep, no bridge element and no goo filter: a `filter`, `mask` or `clip-path` on an ancestor of a lens flattens it (`shell.css:286-305`), and the retired facility's bridge stays absent. The seats' own hover and press faces are untouched.

**The held register.** A hold on any seat opens the dock's glass (`GlassDock.vue:636-652`). The dock has one held state, so both bodies answer it together: the capsule's plate carries `data-held` and mounts the same two carriers.

**Weight.** The motion's weight is the dock spring's, as for every dock motion (`shape.css:96-103`: no second punch clock). The split borrows its shape instead of adding a bounce: a pinch that takes the fast part of the spring and a separation that takes its tail.

### 3.5 The geometry the build holds on every frame

E is `--dock-expanded-px`, C `--dock-collapsed-px`, s `--dock-size-scale` (`layers.css:92-105`), K the capsule region's measured size, G the gap, o the morph origin.

1. **The pair.** The root is reserved at E and scaled by s about o, clipped on the morph axis, exactly as today. Its painted size is W = C + (E - C) T.
2. **The capsule.** Rigid, K long, its trailing edge on the root's trailing edge. The region and its plate share one laid box in every layout a morph reads (the trailing K of the reserved box) and one rigid rule (`shape.css:133-155`), so they cannot part mid-flight.
3. **The main body.** Its leading edge is the root's. Its trailing edge is the capsule's leading edge less G x part. Its painted size is M = W - K - G x part.
4. **Seam corners** on both bodies: the rest corner x neck. The other four corners: the rest corner.
5. **The run** is clipped at the main body's trailing pad edge. The root's clip is at the pair's edge, and the run lies where it rests while the box grows over it, so without this, on a centred dock, its seats show in the gap and on the capsule from 45 % of an expand.
6. **Nothing lays out per frame.** Every quantity above is a transform, a radius, a colour or a clip.

The main plate's box at rest open is `inset-inline-end: calc(K + G)`. Mid-morph it keeps that box and takes one more scale about its leading edge, so its net scale on the axis is

```css
/* m: the main body's painted size over its rest size. A length over a length, as --dock-size-scale is. */
--dock-main-scale: calc(
    (var(--dock-expanded-px) * var(--dock-size-scale) - var(--dock-capsule-px) - var(--dock-capsule-gap) * var(--dock-part))
    / (var(--dock-expanded-px) - var(--dock-capsule-px) - var(--dock-capsule-gap))
);
/* the plate's own scale is m / s, because the root already applies s */
```

and its corners are counter-scaled by m where the root's are by s (`run.css:914-921`). A per-frame `inset-inline-end: calc((K + G x part) / s)` gives the same paint with less arithmetic and was set aside because it lays the plate out on every frame.

For the run's clip, with B the distance from the morph origin to the root's trailing edge, the inset from the run box's trailing edge on an expand is

```
max(0, B x (1 - s) - G x (1 - part))
```

It is 0 at rest and 0 throughout on a dock pinned at its end. On a fold the layers' box is laid out by the folded posture's rules, so the lane derives the inset from the layers' laid trailing edge, which `anchor()` already reads. The check for both: the visible run ends `max(--dock-padding-inline, --dock-run-reserve-inline)` before the main plate's trailing edge on every frame.

### 3.6 Reduced motion

A fade, as GM-12 gives the rest of the dock. The scalar lands in one frame (`useDockMorph.ts:55-77`), nothing travels and no neck is drawn. Over `--dock-fade-reduced` (140 ms) on `--exit-curve`:

- the main body's glass cross-fades between the box it painted and the box it has, held at full strength where the two overlap;
- the capsule's glass and its seats fade out where they stood and in where they stand, by the rule GM-12 gives a region;
- the two faces fade as they do today.

The capsule's seats stay live under the fade. GM-12's fade assumes one plate over the root's box; section 7 lists what it must learn.

---

## 4. Press, hover, focus, keyboard

### 4.1 Pointer

| Posture | Act | Result |
| --- | --- | --- |
| Folded | The pointer rests on the capsule's part: from the seam to the trailing edge, the plate around the seats included | The hover wait never starts (11.1.4; `useDockState.ts:679-697` reads every `.dock-persistent`). A move from there onto the summary starts it |
| Folded | A press on a capsule seat | The seat's own act. It never opens the dock, by any pointer (`README.md:119-123`) |
| Folded, coarse | A press held still for 500 ms on a capsule seat | Pins the dock open; the release presses nothing |
| Open | A press on a capsule seat | The seat's own act, and a press inside the dock: no click-away fold (`useDockState.ts:522-525`, `891-904`), and an armed idle window starts again (`497-500`) |
| Open | The pointer crosses or rests in the gap | Still on the dock: the gap is inside the root's box, so there is no leave and the dock holds (`594-598`) |
| Open | A press in the gap | Inside the dock. It does nothing |
| Open, hover-opened | The pointer leaves after a capsule press | The ordinary idle window, 6000 ms. Not the at-once fold a persistent seat's press arms (`785`, `801-802`): the row says the switch never folds the dock |

**The switch never moves the dock.** No capsule press changes a length. K, G and both pads are theme-independent lengths, so a dark-mode press changes the inks of both bodies and neither box, in either posture.

Under `expandOn="press"` nothing differs: a press on the capsule is inside, so the pinned dock stays; a press outside, Escape or focus leaving the pair folds it.

### 4.2 The toolbar and its name

With `#capsule` authored the toolbar is the pair. The claim moves from the run (`GlassDock.vue:730-731`) to the root: the root takes `role="toolbar"` and `aria-orientation` while every child of the run and every child of the capsule region is a declared seat, separators and the form select aside (`useDockRun.ts:134-139`), and the run element claims no role. The `aria-label` a host writes on `<GlassDock>` already lands on the root (`GlassDock.vue:599`), so it now names the toolbar: one toolbar, one name. If the claim fails, no role is written anywhere and each declared seat still roves, as today.

### 4.3 Focus and keys

- **One stop for the pair.** The roving set is the run's declared seats, then the capsule's, in document order. Tab enters on the open seat (`aria-current`), or on the first seat when there is none (`useDockRun.ts:357-377`).
- **Arrows** move along the whole set and cross the gap: the next key after the run's last seat is the capsule's first. **Home** and **End** are the set's ends. No wrap (`useDockRun.ts:423-427`).
- **Folded**, the run is inert, so the set is the capsule's seats: one stop among them, with the summary's disclosure button keeping its own stop before it. Under `expandOn="hover"` keyboard focus on a capsule seat opens the dock, as focus on any persistent seat does (`useDockState.ts:809-820`); the seat keeps focus as its body parts from the dock.
- **Escape** on a capsule seat folds the dock, as on a run seat (`GlassDock.vue:492-499`). Focus stays on the capsule seat, which is live in both postures; it is not handed to the summary (`516-534` already leaves focus outside the run where it is).
- **A fold while a capsule seat holds focus** leaves it there. The ring travels with the seat.
- **Tab order** is document order: a leading persistent region, the pair's one stop (wherever in the pair it stands), a trailing persistent region's own stops.
- **The ring** is the dock's: 2 px, 2 px off, inside the capsule's 8 px pad.

---

## 5. Placement

### 5.1 At 1440

A fine pointer, house density. The capsule is 102 x 56, 8 px off the main body's end, on the dock's own centre line. Eight icon seats give a 400 px main body and a 510 px pair. On a host that centres the dock, the pair is centred in both postures, and the capsule rides the pair's trailing edge through the morph as a persistent end does today.

### 5.2 At 390

A coarse pointer: seats 44, the body 60 across, the capsule 110 x 60. With 16 px insets the host is 358, so the main body has 358 - 110 - 8 = 240 and its run port 216: four seats and the peek of a fifth.

### 5.3 When space is short

The capsule is counted chrome (`run.css:144-155`, `236-238`: `flex: 0 0 auto`): it keeps its seats, its pads and its gap. The run is the one member that gives way: it scrolls, and the main body's trailing cap is cut (`--dock-cap-cut`) to say more seats lie that way, exactly as a dock with no capsule reports it. The capsule never wraps, stacks, shrinks or hides. Below one seat pitch of run the dock overflows its host as a dock with too many persistent seats does today; the slot adds no second arrangement.

### 5.4 Light and dark

The same boxes. Both bodies read the plate's tokens:

| | Light | Dark |
| --- | --- | --- |
| Veil ink | `oklch(0.28 0.035 70)` | `oklch(0.17 0.03 70)` |
| Veil, folded to open | 0.06 to 0.10 | 0.10 to 0.14 |
| Lens | `blur(16px) saturate(1.2)` | `blur(16px) saturate(1.3) brightness(1.14)` |
| Edge | foreground at 5 % to 8 % | the same, of the light foreground |
| Cast | `0 0 20px` at 14 % open, `0 0 12px` at 12 % folded | the same, of the dark shadow colour |

### 5.5 What the host decides

The dock centres itself in its box and its morph grows from where the host lays it (`README.md:74-80`). That holds for the pair:

- **Centred** (the default): the folded pill and the open pair are both centred. The capsule's seats travel with the trailing edge when the dock folds or opens, by half the difference of the two sizes. `dock-hover/NOTE-wedding.md` measured the invitation's cards dock at 642 px open and 118 folded at 1440, and 237 and 118 at 390; with a two-seat capsule that is about 270 px of travel at 1440 and 68 at 390.
- **Pinned at its end** (a wrapper sized to the open pair with the dock at its end): the capsule holds still and the main body grows away from it. The folded pill then rests at the trailing end of the open footprint.

Both are host CSS; the slot serves either. (Open question 2.)

### 5.6 Other postures

- **Vertical.** The same rules with inline and block exchanged: the capsule is the block-end region, the seam is horizontal, the gap opens downward. The mock draws the horizontal dock only.
- **With `#persistent-end`.** The trailing persistent region stays on the main body and the capsule follows it: `run | persistent end` then the gap then the capsule.
- **A dock that never folds** (`:collapse="false"`, the tracker's): the pair is split at rest and there is no morph. The toolbar, the name and the press rules are the gain.
- **No `#collapsed`.** The persistent seats are the folded face today (`README.md:98-100`), and the capsule's seats are persistent seats: the dock folds to its capsule, and on an expand the main body grows out of the capsule's leading edge from nothing. A hover anywhere on that face opens the dock, as on any persistent face.

---

## 6. Adoption

### 6.1 The invitation (`src/parts/SiteDock.vue`)

```vue
<nav class="site-dock" aria-label="Site" :data-wide="wide || undefined">
    <GlassDock
        ref="dock"
        fit-content
        collapse="open"
        :expand-on="coarse ? 'press' : 'hover'"
        backdrop-mode="static"
        shape="pill"
        aria-label="Cards, day and night, and the song"
        :collapsed-label="`Open the dock. On top: ${top.word}`"
    >
        <!-- the seat pill and the six card seats, as they are -->
        <template #collapsed><!-- as it is --></template>

        <template #capsule>
            <span class="theme-wrap" @click.capture.stop.prevent="turnTheme()">
                <DarkModeToggle size="dock" class="theme-seat" :aria-label="label" />
            </span>
            <DockControl class="song-seat" :aria-pressed="…" :aria-label="songLabel" @click="…"><!-- as it is --></DockControl>
        </template>
    </GlassDock>
    <span id="song-links" class="song-links" popover …><!-- as it is --></span>
</nav>
```

What goes: the second `GlassDock` (`dock-actions`), the `.actions-seat` wrapper, and `holdCards` and `freeCards`. The `.cards-seat` reserve and `openW` with its `ResizeObserver` go too if the folded dock is to sit centred; they stay, sized to the open pair with the dock at its end, if the capsule is to hold still (open question 2).

What moves in `src/styles.css` (`@utility site-dock`, 1879-1890): the border, the background and the backdrop filter written on `.glass-dock` go to `.dock-plate`, which matches both bodies. Left on the root they would paint one pill across the pair, gap included. The box shadow stays on the root: it is the pair's cast.

Two notes. The `.theme-wrap` span is an undeclared child, so the pair claims no toolbar role until the toggle is the slot's direct child with `data-glass-dock-seat` (the site's theme turn would then listen on the `<nav>` in the capture phase). And `#song-links` was placed against `.actions-seat`; it needs the `<nav>` or the seat as its anchor.

### 6.2 The tracker (`dashboard/src/components/NavDock.vue`)

```vue
<nav class="hq-dock" aria-label="Sections">
    <GlassDock
        ref="dock"
        class="hq-dock__shell"
        :collapse="false"
        fit-content
        aria-label="Sections, search and day or night"
    >
        <!-- the eight page seats, as they are -->
        <template #search><!-- as it is --></template>

        <template #capsule>
            <Tooltip :disabled="!isDesktop">
                <TooltipTrigger as-child>
                    <DockControl aria-label="Search" data-seat="search" @click="find?.toggle()"><!-- as it is --></DockControl>
                </TooltipTrigger>
                <TooltipContent side="top"><!-- as it is --></TooltipContent>
            </Tooltip>
            <DarkModeToggle data-glass-dock-seat size="dock" class="hq-sky" />
        </template>
    </GlassDock>
</nav>
```

What goes: the second `GlassDock` (`hq-dock__side`) and its CSS rule. The row's `gap` has nothing left to space, and `.hq-dock__shell`'s `margin-inline: 0` (written so glass's auto margins would not split the pair) can go with it. The pair claims the toolbar role only when every child of the run and of the capsule is a declared seat; the `role="group"` div around the page seats is an undeclared child today, so the tracker's run claims none now and the pair will claim none until that div goes.

---

## 7. Risks for the build lane

The lane shares `GlassDock.vue`, `useDockState.ts` and the morph with the dock-rail lane and starts when that lane closes. Lines are at `908a3d985`.

### `GlassDock.vue`

| Line | What stands there | What the slot needs |
| --- | --- | --- |
| 19-20, 812-813 | Comments: the fission facility and `#split` are definition-absent | Still true of that facility. Rewrite the two comments so they do not read as forbidding this slot; no alias for `#split` or `#actions` |
| 434-436 | `persistentFace()` counts `persistent` and `persistent-end` | Count `capsule` |
| 611 | `data-persistent` | Count `capsule`; add `data-capsule` |
| 643-652 | One `.dock-plate` holding the grasp carriers and `data-held` | The second plate after it in the tree (GM-12 takes the first match), with the same `data-held` and carriers. `dock.css:182-187` (the clip and grain stand-down) must match it |
| 492-499 | Escape folds, bound on the run; an open layer is exempt only inside `fullEl` | Bind on the capsule region too; an open layer inside the capsule region is exempt |
| 516-534 | The collapse hand-off: focus held in the run goes to the summary | Holds as written: focus on a capsule seat is not in `fullEl`. GM-12 edits line 527; rebase on it |
| 728-741 | The run claims `role="toolbar"` | With `#capsule`, the root claims it and the run does not (section 4.2) |
| 794-799 | The trailing persistent region | The capsule region follows it, guarded by `$slots.capsule`, class `dock-persistent dock-capsule` and not `dock-persistent-end` |

### `composables/useDockState.ts`

| Line | What stands there | What the slot needs |
| --- | --- | --- |
| 504 | `seatAct = onSeat(e.target)` | False for a capsule seat's press while the dock is not collapsed, so line 801 does not fold at once after it. The one new condition in this file |
| 343-347 | `onSeat`: any `.dock-persistent` in the root | Holds. The capsule's own pad is inside the region, so a press on it is a seat's |
| 679-697 | `onPersistentPart` | Holds: the capsule's part runs from its leading edge to the root's trailing edge. A test at the seam and at the trailing edge |
| 594-598 | `pointerRests`: the root's `:hover` | Holds if the gap hit-tests as the root. A host that sets `pointer-events: none` on the root would make the gap a leave; the invitation sets it on the `<nav>` and restores it on `.glass-dock` |

### `composables/dockMorphMeasure.ts` and `useDockMorph.ts`

| Line | What stands there | What the slot needs |
| --- | --- | --- |
| 250-343 | `capture()`: the two endpoints from each posture's chrome (264-269) | Holds: the gap, the pads and the margin are chrome and each posture reads its own. Write `--dock-capsule-px` here, at rest and at an arm |
| 415-426 | `observe()` | The capsule region's size changing re-captures, so K follows a seat that arrives |
| 638-640, 646-655, 756-781 | `rigidRegions`, `first`, the region loop of `anchorPanes` | The capsule's plate is carried as the capsule region is: same origin, same shift. Give the region and the plate one laid box mid-morph in both directions. On a fold the folded posture's rules lay the reserved box out (`morph.css:121-132`, `176-178`); if the region and the plate are laid apart there they drift by up to a quarter of that distance at mid-fold. The main plate is not rigid |
| 657-665 | `release()` | Clear every property the slot writes |
| 667-688 | `anchor()` | Write the length the run's clip needs (section 3.5) |
| first paint | K is unknown until the first measure | A dock mounted open paints its first frame before `--dock-capsule-px` exists unless the mount measures first. A server-rendered dock has no K until hydration. Until K is written the dock should paint as one body; the lane states and tests that |

### `composables/useDockRun.ts`

| Line | What stands there | What the slot needs |
| --- | --- | --- |
| 64-68, 106-108 | Seats are the run's direct children | The set is the run's, then the capsule region's |
| 134-139 | `isToolbar(run)` | Read both containers; return the claim for the root |
| 287 | `reach(seat)` scrolls the run to a seat | A capsule seat is not in the run's port: no reach |
| 357-377, 392-430 | `syncRoving`, `onKeydown` | One stop across both; the key handler bound on the capsule region as well |
| 491-521 | The mutation observer on the run | Watch the capsule region too |

### Styles

| File and line | What stands there | What the slot needs |
| --- | --- | --- |
| `shell.css:217`, `morph.css:130-132` | The root's inline pad, each posture's own | Trailing pad 0 under `[data-capsule]`; the capsule region carries `--dock-pad-collapsed` at both ends |
| `run.css:170-221` | The layers' margins beside `.dock-persistent-end` | The capsule must not match them: the run ends at the main plate's own cap, with `--dock-run-edge-end` left at 1 |
| `shell.css:233-235`, `morph.css:176-180`, `357-359` | The root's box shadow: two inset rims and the cast | Cast only while `[data-capsule]` is split or morphing |
| `dock.css:54-164` | `.dock-plate`: `inset: 0` (56), `border-radius: inherit` (71), the clip (93), the material (125), the border (162-163) | The main plate's own box and four corners under `[data-capsule]`; the capsule plate's box, corners, `visibility` and rigid transform. The seam borders' ink x neck |
| `run.css:903-921` | The stadium corner, counter-scaled by s mid-morph on the root | The main plate counter-scales by m (section 3.5) and no longer inherits its trailing corners |
| `run.css:942-966`, `1013-1016`, `1049-1070` | The cut cap: scroll-driven animations on `.dock-plate` that write its end corners | The seam corners are the main plate's trailing cap. Mid-morph both of that animation's radii are multiplied by the neck (capsule-mode keyframes on the trailing cap), so an overflowing run's cut cap neither fights the neck nor steps at the settle. The capsule's plate takes `animation: none` |
| `shape.css:133-155` | The rigid rule for `.dock-persistent` and `.dock-layers` | Add the capsule's plate |
| `shell.css:286-311` | The morph clip is `overflow: clip` on the root; the comment rejects `clip-path` because it forms a backdrop root and flattens a held lens | The run's clip (section 3.5) is a `clip-path` on `.dock-layers`, mid-morph only, lifted under `.is-press-keepalive` as the root's is. The panes are below full opacity for all but the end frames of a morph since 11.1.2 (`layers.css:217-223`), so they are backdrop roots already; the lane proves that against the grasp capture. If it fails, the route that forms no backdrop root is a second scale on `.dock-layers` with its inverse on the panes and `overflow: clip` |
| `morph.css:292-304`, `317-322` | The persistent face: zero margins, and every `.dock-persistent` made a one-cell grid | With no `#collapsed`, a two-seat capsule would stack in that grid: exclude `.dock-capsule`. The root's leading pad is 0 when the capsule alone is the face |
| `dock.css:235-242`, `shell.css:135-138` | A `ScrollProgressRim edge="border"` traces the root's box | On a split dock that box is the pair's. State in the README that the rim traces the pair, or seat it on the main plate; decide in the build |
| `layers.css:92-105` | `--dock-size-scale` by a length over a length | The same arithmetic carries `--dock-main-scale`. The origin and the clip are physical (left and right); follow what `anchor()` does for a right-to-left dock |
| every rule above | Horizontal and vertical arms | Each new rule needs its vertical twin |

### GM-12 (`design/dock-rail/rows/GM-12.patch`)

| Patch line | What it does | What the slot needs |
| --- | --- | --- |
| 186, 348 | Takes the plate as `:scope > .dock-plate:not([data-copy])`, the first match | The main plate first in the tree, or the query excludes `.dock-capsule-plate` |
| 169-176 | `carried()` skips anything matching `.dock-plate` | The capsule's plate must be carried: it fades as a region does |
| 349, 351 | The old box is the root's old rect; the new box is the plate's rect | On a fold the old paint is two bodies. The main plate's own old rect is the old box |
| 194, 197, 360 | Copies take the root's radius and the root's box shadow | The main plate's own corners; the cast stays on the root and is not copied onto a body |

### Proof

- A dock with no `#capsule` renders the same DOM and the same computed styles as before: a snapshot over the existing dock fixtures.
- The frames of sections 3.2 and 3.3, read from the painted boxes at 50, 83 and 133 ms in both directions.
- The folded dock, at rest, with and without `#capsule` beside a `#persistent-end` twin of the same seats: the same plate paint.
- A press on a capsule seat, folded and open, fine and coarse: the root's box and the capsule's box equal before and after.

---

## 8. Open questions for Mike

1. **The cut.** As designed, the pair casts one shadow and the 8 px between the bodies shows the page with no shadow in it. Your two sites today show two docks, each with its own shadow, so the gap there is a little darker than the page. Which do you want? The mock draws the first. The second costs a shadow layer under both bodies and a faint darkening where each body's shadow passes under the other.
2. **The fold on the invitation's centred layout.** M-26 puts the two seats inside the folded face, so where the dock is centred something has to travel when it folds. As designed and as the example in 6.1 lays it out, the folded dock sits centred and the two seats travel to it: about 270 px at 1440 and 68 at 390. The other choice holds the capsule still and lets the folded dock rest at the right end of the open footprint, beside where the capsule stood. The invitation's own check reads the capsule moving 0 px through a fold today; only the second choice keeps that reading. Either is the site's CSS (the second keeps the reserve the site has, with the dock at its end). Which should the invitation have?


**The orchestrator's calls (2026-12-04 09:07), standing until Mike says otherwise.**
- Question 1, the library's look: one shadow cast by the root, as the mock draws it. A site that wants two can put a shadow on `.dock-plate` in its own CSS.
- Question 2 is the invitation's CSS, so the wedding desk asks Mike. The recommendation is the second choice: the capsule holds still and the folded dock rests at the right end of the open footprint. It keeps the invitation's 0 px reading of the capsule through a fold, where the centred layout moves the seats about 270 px at 1440.

---

## The mock

`mock.html`, one file, no build step, no network. First a live dock with the invitation's two seats in its capsule and a scrubber for the split, then the four phases side by side in light and in dark, then the pair at 390. It draws both bodies from the two windows of section 3.1 and the tokens copied by value. It lays each body out at the size the dock paints it instead of scaling a reserved box, and it does not draw the veil's added ink over a bright backdrop or the grain. It was not opened in a browser by this seat; its script was parsed for syntax only.
