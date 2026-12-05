# The run mark marks only a seat, and the caption floors at 14 px below 768 px: root

Build seat, `claude-opus-5-5`, 2026-12-05 by this Mac's clock: round 1 from 01:49, round 2 from
03:22. Two rows, two patches, one record. Base: `release/11.2.0` at `90cb12268` (the touch-press
row over the rc.5 train; `LANDING.md` has the history, and the overlay commit `544f552aa` that
landed at the end of round 2, which shares no file with either patch). Round 2's trees, each an archive of its
commit with `docs/` left out and its own git root, `node_modules` a link to the main checkout's:

- `trees/b`, the base;
- `trees/c`, the base with both cures (one commit per step: round 1's two patches, then round 2's
  edit);
- `trees/g`, the cure with rc.4's PagerDots line put back (`tools/variant-guard.diff`), read only
  to weigh the critique's option (b) (below).

Round 1's `trees/r3` (`v11.2.0-rc.3`, `d515ec44b`, the release atlas measured on) gave the rc.3
readings, which stand. The witness page is `tools/slim` (built into each tree's `slim-dist`), the
probe `tools/probe.mjs`, the verdicts `tools/sum.mjs`, the per-mode facts `tools/facts.mjs`.
Round 2's readings carry the prefix `r2-`.

## R68-1: the dock's run mark copies a square corner from inside a pager

### The cause

A navigation run draws one selected plate, `.dock-run-mark`, and glides it to its destination.
`useDockRunMark.ts` found the destination with `run.querySelectorAll('[aria-current]:not([aria-current="false"])')`:
the first rendered current element at any depth of the run. `plateOf` then measures that
element's layout box and copies its `border-top-left-radius` into `--dock-run-mark-r`. Two rules in
`run.css` read the same any-depth selector: while the run carries `data-marked`, every current
element in it loses its own fill (`background-color: transparent; box-shadow: none;
backdrop-filter: none`), and under Reduce Motion every current element in it paints
`--dock-control-active-bg`.

PagerDots in its `group` register sets `aria-current="true"` on the chosen dot's button. That
button is the dot's transparent hit cell, `--pager-hit-cell` (24 px, 44 px under a coarse pointer),
square; the round face is the bed pip behind it. In atlas's home deck dock (a quiet icon Button, a
PagerDots with `:ring="false"`, a Button) the pager's dot was the run's only current element, so
the mark drew a square under it, and under Reduce Motion the button painted the square itself.

Measured on rc.3 in round 1 (`trees/r3`, `readings/chromium-atlas-r3.json`): a mark of 44 x 44 px
at a 0 px corner under the chosen dot at 390 (touch), 24 x 24 px at 1440 (mouse), gliding dot to
dot on a turn beside the pager's own worm; under Reduce Motion no mark is drawn and the dot's
button reads `color(srgb 0.204 0.148 0.083 / 0.18)` in light and `oklab(0.926 0.002 0.006 / 0.14)`
in dark, the dock's selected fill. Every cell of the eight (390 and 1440, light and dark, with
motion and under Reduce Motion) is red, in Chromium and in Playwright WebKit
(`readings/webkit-atlas-r3.json`).

rc.4 (`3b342164e`, the ports lane's row 54) added `if (el.closest('[data-slot="pager-dots"]'))
continue;` to `destinationOf`. So atlas's exact dock draws no square on rc.4 or on the base: its
eight cells are green there. What rc.4 left:

- The rule is the pager's alone. Any other component in a dock that marks its own current item
  becomes the run's destination: the base draws the mark on a step list's current step and glides
  it from step to step (`alone`, 8 of 8 red), and when a link seat stops being current the mark
  leaves for the step list instead of the next link (`composite`, the 4 cells with motion red).
- The two paint rules still read any depth. With a link seat current beside a pager, the run is
  marked, and under Reduce Motion the pager's chosen dot paints the square again: 44 x 44 at
  390, 24 x 24 at 1440 (`link` and `wrap`, the 4 reduced cells of each red). With motion the same
  rule clears the dot's own fill, which is already transparent, so nothing shows there; a
  component whose own marker sits in glass's layer (as the pager's styles do) would lose it.

The root: the destination and the two paint rules read "any current element in the run", where
the dock's seats are its run's children and its declared seats.

### The cure (`rows/r68-1-1120.patch`)

One selector, in script and in the stylesheet:

```ts
const SEAT = `[${DOCK_SEAT_ATTR}]`;
const DESTINATION = `:scope > ${CURRENT}, ${SEAT}${CURRENT}, :scope ${SEAT} ${CURRENT}`;
```

A current child of the run (a `RouterLink` seat), a declared seat that is current (a
`DockControl`), or the current element inside a declared seat (a site's wrapper seat holding a
`RouterLink`). `destinationOf` queries it, and the pager line goes. The two `run.css` rules take
the same three arms. A composite the seat rule leaves undeclared keeps its own marker: the mark,
the clearing and the reduced-motion paint never reach it.

### A composite declared as a seat

rc.4's line skipped a PagerDots wherever it stood. The cure has no line for any component: it
reads seats, and a site that puts `data-glass-dock-seat` on a PagerDots has made it one, a
declared seat that holds the current element. The mark then lands on the chosen dot's button, as
on rc.3. The critic of round 1 found this with `pagerseat`, atlas's dock with that one attribute on
the pager, and round 2's reads agree (`readings/r2-chromium-mark-b-c.sum.txt`): the base is 8 of
8 clean; the cure is 0 of 8, a 26 x 44 mark at 390 and 24 x 24 at 1440 at a 0 px corner, gliding
dot to dot (22 or 23 frames), and under Reduce Motion the dot's button fades into the dock's
selected fill.

Round 2 keeps the cure and states the condition, the critique's option (a):

- **The seat rule keeps composites undeclared.** `useDockRun.ts` (THE SEAT RULE) roves a declared
  seat as one stop: the run writes its `tabIndex` and claims the keys pressed inside it. A
  composite (a RadioGroup, a ToggleGroup, a container holding one) keeps its own tab stop and its
  own arrows only while it is undeclared. The open seat's rule in `run.css` already widens a
  declared seat that holds the current element, so on the base a declared pager is the open seat:
  its dots squeeze to 26.39 px at 390, where an undeclared pager's are 44. On the cure the mark
  agrees with the open seat about which seat is current.
- **No site declares a composite** (`SITES.md`).
- **rc.4's line would cure half of it, for one component.** With a link current beside a declared
  pager (`pagerlink`), the run is marked, and both `run.css` rules reach the pager's dot through
  the declared-seat arm. Under Reduce Motion the dot paints the dock's selected fill in the 4
  reduced cells, on the base, on the cure and on `trees/g` (the cure with rc.4's line kept), in
  Chromium and in WebKit; with motion the mark sits on the link in all three. `trees/g` does clear `pagerseat` (table below).
  Closing `pagerlink` as well would take the same PagerDots test in the stylesheet, in both rules.

So the README line, the CHANGELOG line and the two source comments now say "a composite that is
not a declared seat" (README, CHANGELOG) or "left undeclared" (`useDockRunMark.ts`, `run.css`), and
the comment in `useDockRunMark.ts` adds that a composite a site declares is a seat like any other.
The atlas letter asks atlas to keep the attribute off its pager.

### Why a declared seat anywhere in the run, not only one that is a run child

The row's text reads "a run child with aria-current, or a declared seat that holds one". Round 1's
first cut read the declared seat as a run child, as the open seat's rule in `run.css` does. The
site survey (`SITES.md`) found four docks whose `DockControl` seats sit inside a wrapper of the
site's own and that rely on the gliding mark:

- Gregg's page dock (`PageDock.vue`: a `div.page-dock__run role="group"`, tabs with
  `aria-current="location"`; its comment cites the run mark since 11.1.0) and the hero's Arrange
  tabs (`HeroPlate.vue`: a `div.dock-run.hero-tabs role="group"`);
- value.js's Home seat, inside its main `DockLayer` (`div.dock-face > div.dock-face-content`);
- the tracker's NavDock and each FilterDock (`div.contents role="group"`).

Under the first cut all of them lose the mark. The final selector keeps them, and the unit case
"still marks a declared seat that a site holds in a group of its own" pins it: it failed on the
first cut's source in round 1 and passes on the base and the cure
(`readings/r68-unit-mutant-literal.txt`). The open seat's own width rule
(`> [data-glass-dock-seat]:has(...)`) is unchanged; the mark has always reached further than the
open seat.

The narrowing has one cost the critic named: a current link held in a plain wrapper that is
neither a run child nor a declared seat (`nested`) was marked on the base and is not on the cure,
with or without motion, and the link shows no selected fill of its own. No site has that shape
(`SITES.md`). The CHANGELOG line tells a site that has it to declare the link itself and leave the wrapper plain: a declared child of the run takes the run's roving tab stop, so a declared wrapper would become an arrow-key stop where Enter does nothing (the round-2 critic's reading).

### The witnesses

The page (`tools/slim/mounts/page.vue`), one dock per load:

| mode | the dock | what is checked |
| --- | --- | --- |
| atlas | atlas's home deck: quiet icon Button, PagerDots (`ring` off, named dots, group register), Button, in Tooltips; `:collapse="false"`, static backdrop, pill, fit-content | no `.dock-run-mark` and no `data-marked` at rest, in any frame of a turn (Next pressed) or at the end; the chosen dot's button transparent throughout; the worm's centre on the chosen dot at rest and at the end |
| link | RouterLink Home, RouterLink About, PagerDots | Home marked; the route moves to About: with motion the mark sits on the seat (centred, 1 px, inside its box), takes 3 or more frames between the two, and the marked seat's own fill is transparent in every frame; under Reduce Motion no mark is drawn and About paints its own plate, passing through 3 or more values; the pager's dot transparent throughout |
| wrap | the same links, each inside a `div[data-glass-dock-seat]` | as link |
| composite | RouterLink Home, a step list (`role="group"`, the current step `aria-current="step"`, its own green marker), RouterLink About | as link, and the step's own marker keeps its colour throughout |
| alone | a Button and the step list | no mark, no `data-marked`, at rest, as a step is picked, and at the end; the step's marker keeps its colour |
| tabs | three `DockControl` tabs | as link without the pager: the dock's own run-mark cells |
| gregg | three `DockControl` tabs inside a `role="group"` div, `aria-current="location"` | as tabs |
| tracker | three link `DockControl`s inside a `display: contents` group | as tabs |
| pagerseat | atlas's dock with `data-glass-dock-seat` on the PagerDots | as atlas: the shape this record reports, not a witness the cure passes |
| pagerlink | the links of `link` beside a PagerDots with `data-glass-dock-seat` | as link |
| nested | the links of `link`, each in a plain `span`, beside a PagerDots | facts only: marked or not, the link's fill, the dot's |

Each mode at 390 x 844 (touch, coarse) and 1440 x 900 (mouse), light and dark, with motion and under
Reduce Motion: 8 cells a mode, 88 a tree. Frames are read every animation frame for 1.1 s from the
change. Round 2 added the last three modes and two checks from the critique (the marked seat
unfilled in every frame with motion; the reduced plate fading through 3 or more values).

Chromium 149.0.7827.55 under Playwright 1.61.1 (`readings/r2-chromium-mark-b-c.json`, `.sum.txt`,
`.facts.txt`; `r2-chromium-pagerseat-pagerlink-g.json` for `trees/g`; rc.3 from round 1):

| mode | rc.3 | base `90cb12268` | cure | cure with rc.4's line (`g`) |
| --- | --- | --- | --- | --- |
| atlas | 0 of 8: the square, 44 x 44 / 24 x 24 at 0 px; the dot painted under Reduce Motion | 8 of 8 | 8 of 8 | |
| link | | 4 of 8: the 4 reduced cells paint the dot (44 x 44 at 390, 24 x 24 at 1440) | 8 of 8 | |
| wrap | | 4 of 8, as link | 8 of 8 | |
| composite | | 4 of 8: with motion the mark ends on the step list's current step (x 141.61 against About's 209.41 at 390, 675.95 against 744.06 at 1440) | 8 of 8 | |
| alone | | 0 of 8: a 28 x 28 mark on the current step, gliding as a step is picked | 8 of 8 | |
| tabs | | 8 of 8 | 8 of 8 | |
| gregg | | 8 of 8 | 8 of 8 | |
| tracker | | 8 of 8 | 8 of 8 | |
| pagerseat | | 8 of 8 | 0 of 8: 26 x 44 / 24 x 24 at 0 px; the dot painted under Reduce Motion | 8 of 8: no mark; the dot clear |
| pagerlink | | 4 of 8: the 4 reduced cells paint the dot | 4 of 8, the same | 4 of 8: the 4 reduced cells paint the dot |
| nested | | marked (69 x 36 / 76 x 36 at 999 px) and gliding; under Reduce Motion the link paints its plate and the dot paints too | unmarked, no plate, the dot clear | |

The base fails the same 20 cells of the eight witness modes as round 1 read on `76414be25` and the
critic on `90cb12268`, for the same reasons, and the cure passes all 64. On the cells both trees
pass, the base and the cure read the same marks to the hundredth: tabs 148 x 38 at a 22 px corner
at 390 and 136 x 38 at 20 px at 1440; Gregg's 62 x 38 and 69 x 38; the tracker's 63 x 38 and
70 x 38; the links' 148 x 36 and 136 x 36 at 999 px. With motion the mark takes 26 to 29 of about
133 frames between two seats on both, and the marked seat is unfilled in every frame. Under Reduce
Motion the reached seat's plate passes through 16 to 19 values on both: GM-12's reduced-motion
layer at the end of `run.css` fades it. The pager's worm, PagerDots's own marker, stays on the chosen dot at
rest and at the end in every atlas cell on both trees.

The step list's own marker keeps its colour on the base too: the page's rule is outside every
cascade layer, so it outranks `run.css` (in `@layer components`) whatever the specificity. The
pager's styles are in the same layer as `run.css`, which is why its dot is painted. A site's
composite styled in a layer (or in glass's) would lose its marker on the base the same way.

Playwright WebKit 26.5 (`readings/r2-webkit-mark-c.json`, `r2-webkit-mark-b.json`,
`r2-webkit-pagerseat-pagerlink-g.json`, each with its `.sum.txt`; one run per tree under the
machine's WebKit lock; rc.3 from round 1):

| mode | rc.3 | base `90cb12268` | cure | cure with rc.4's line (`g`) |
| --- | --- | --- | --- | --- |
| atlas | 0 of 8: 44 x 44 / 24 x 24 at 0 px; the dot painted under Reduce Motion | 8 of 8 | 8 of 8 | |
| link | | 4 of 8: the 4 reduced cells paint the dot (44 x 44 at 390, 24 x 24 at 1440) | 8 of 8 | |
| wrap | | 4 of 8, as link | 8 of 8 | |
| composite | | 4 of 8: the mark ends on the current step (x 141.59 against About's 209.41 at 390, 675.94 against 744.05 at 1440) | 8 of 8 | |
| alone | | 0 of 8: a 28 x 28 mark on the current step | 8 of 8 | |
| tabs, gregg, tracker | | 8 of 8 each | 8 of 8 each | |
| pagerseat | | 8 of 8 | 0 of 8: 26 x 44 / 24 x 24 at 0 px; the dot painted under Reduce Motion | 8 of 8 |
| pagerlink | | 4 of 8: the 4 reduced cells paint the dot | 4 of 8, the same | 4 of 8, the same |
| nested | | marked (69 x 36 / 76 x 36) and gliding; under Reduce Motion the link and the dot paint | unmarked, no plate, the dot clear | |

The same cells fail for the same reasons as in Chromium, and the marks the trees share read the
same sizes and corners as Chromium's to within 0.03 px. WebKit drew 67 or 68 frames in the 1.1 s
window (Chromium about 133); a glide took 11 to 15 of them, and a reduced plate passed through 8
or 9 values, on every tree.

### The unit cases

`tests/components/custom/dock/GlassDock.run-mark.test.ts`:

- "a current item inside a seat that is not the run's destination draws no mark": a Button, a
  `role="group"` of two buttons whose second is `aria-current="true"`, and a link. No mark and no
  `data-marked` while only the group's item is current; with the link current the mark is drawn
  and measures the link (its stubbed 77 px width, where the group's buttons read 24).
- "still marks %s", one `it.each`: three `DockControl`s in a site's `role="group"` (the second arm,
  a declared seat that is current), and a run child `div[data-glass-dock-seat]` holding a current
  `<a>` (the third arm, the current element inside a declared seat).
- The static case pins the seat-scoped rules, and that no rule reads `[data-marked] [aria-current]`
  at any depth.

happy-dom computes no `overflow` from a stylesheet, which the mark would read as a scroller around
a nested item, so the new cases resolve it to `visible` through one helper, `visibleOverflow()`.

On `90cb12268` (`readings/r2-unit-*.txt`): over the base source the no-mark case and the static
case fail and the rest pass; on the cure all pass; mutant A, the cure without its third arm
(`readings/r2-mutant-A.diff`), fails "still marks the current link inside a declared seat". In
round 1 that mutant passed every unit case and only the browser's `wrap` mode held the arm.

## GR-1: the caption step and the `-sm` rung under 14 px in a narrow mouse window

### The cause

`--type-caption` is `clamp(var(--type-caption-floor), 0.71rem + 0.21vw, 1rem)`
(`typography/scale.css`). `sizing.css` declares the floor at 0.75rem, and rc.4's coarse block in
`light-dark.css` lifts it to 0.875rem under `(pointer: coarse)` only. The `-sm` control rung is
`calc(var(--type-caption) * var(--ui-scale))`, and `--ui-scale` is 1 under a mouse, so in a mouse
window the caption, `sm` Button and Badge, the menu's label and shortcut
(`--dropdown-text-secondary`) and every `--type-caption` reader follow the fluid term: 12.03 px at
320, 12.18 px at 390, 12.97 px at 767.

### The cure (`rows/gr-1-1120.patch`)

The floor's 14 px moves out of the coarse block into its own:

```css
@media (pointer: coarse), (width < 768px) {
    :root {
        --type-caption-floor: 0.875rem;
    }
}
```

No new name; the rc.4 floor's reach widens from touch to touch or a window under 768 px. The coarse
block keeps `--control-text-sm: var(--type-caption)` and the 16 px default and field floors, which
stay touch-only. `proportion-register.test.ts` held the token layer to one width query (the
spacing transposition); it now lists the caption floor's block beside it. The patch is unchanged
from round 1.

### The witnesses

A `sm` Button, a Badge `sm`, a `.menu__label`, a `.menu__shortcut` and a `.text-caption`, computed
`font-size`, at 320, 390, 767, 768 and 1440, under a mouse and under touch
(`readings/r2-chromium-type-b-c.json` on `90cb12268`; round 1's `chromium-type-b-c.json` on
`76414be25` reads the same):

| cell | base: all five | cure: all five |
| --- | --- | --- |
| 320, mouse | 12.03 | 14 |
| 390, mouse | 12.18 | 14 |
| 767, mouse | 12.97 | 14 |
| 768, mouse | 12.97 | 12.97 |
| 1440, mouse | 14.38 | 14.38 |
| 320, 390, 767 and 768, touch | 14 | 14 |
| 1440, touch | 14.38 | 14.38 |

Playwright WebKit 26.5 (`readings/r2-webkit-type-b-c.json`) reads every cell as Chromium does, to
the hundredth, with `(pointer: coarse)` true in each touch cell and false in each mouse cell:
base 7 of 10 (the three narrow mouse cells red), cure 10 of 10. Chromium the same.

### What the ruling leaves under 14 px

A mouse window 768 px or wider keeps the fluid step, and the fluid step is under 14 px up to about
1257 px: 12.97 px at 768, 13.51 px at 1024, 14 px from 1258. Atlas's 22 floors and Gregg's root
floor hold their text at 14 px there, so neither can drop with this patch; atlas's right-seat `sm`
action buttons, which no floor covers, stay under 14 px in that band (`SITES.md`). A floor at every
width would be `--type-caption-floor: 0.875rem` in `sizing.css` with the media block deleted, and
both sites' floors, and atlas's right-seat question, would go with it.

Two notes for the orchestrator, from the critique:

- **The caption shrinks as a mouse window widens across 768.** It reads 14 px at 767 and 12.97 px
  at 768, so a window dragged wider drops captions and `sm` controls by 1 px in one step. That is
  the ruling's shape, and it sits against the rule that nothing changes at once. The floor at
  every width removes this step and the band under 14 px together.
- **The boundary differs from the library's other phone queries.** The floor reads
  `width < 768px`, as the ruling's "768 as today" asks and as atlas's seat query
  (`max-width: 767.98px`) splits. The spacing set in `sizing.css` reads `max-width: 768px`,
  `Progress.vue` the same, and toggle-group and the field control `width <= 768px`. So at exactly
  768 the spacing is the phone set and the caption is the desktop step.

## Runs and deletions

Every build, unit and browser run went through `~/.claude/guard/guarded`; WebKit with
`--exclusive webkit`; the test typecheck with `--light`. Vitest with `--maxWorkers=2`; one browser
per probe run, one context per cell, each closed in a `finally`. Round 2's runs are in
`readings/chain2.log` (`tools/chain2.sh`, `tools/units2.sh`). No run was refused or stopped; the chain ran from 03:28:59 to 03:57:13. The guard warned that the
kernel zone leak is armed (a warning only) on every run.

Deleted trees are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Round 1: `b` and `c` made on
rc.4 before the train landed (01:55), the literal-reading mutant `m` once its unit read was taken
(its source is `readings/mutant-literal.diff`), the stack's scratch tree `stk`, and `b`, `c` and
`r3` at 02:58. Round 2: the stack's scratch tree `stk` at 03:29, and `b`, `c` and `g` (29 MB each) at 03:57 once every reading here was taken. `tools/tree.sh`,
`tools/slim/build.sh`, the two patches and `tools/variant-guard.diff` remake them.
