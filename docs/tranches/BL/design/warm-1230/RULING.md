# The owner on glass's warmth, 2026-12-30, 07:08 to 07:28 EST

Said on an audit of every atlas page and relayed by atlas's session, whose file holds all of it with pictures: `/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/owner-1230/ORDER.md`. What reaches glass:

> It seems like much of the glass-ui warm soul was sucked out, things are square and cold. That's not right at all. The prior problems were giant ellipsies and elements that were too large being TOO rounded--that doesn't mean square off everything.

> Our design language, and for glass-ui, for the majority of the atlas and SCI vizzes should be ios 27 and apple inspiried, glass-ui. Not squared like this. And with better and more properly defined background components, like the constellation item (this needs major tuning and design from glass-ui and us), and our grid-paper (needs to be animated and more well defined)

> the constellation is not interactive with your cursor, is too clustered, and looks awful. The dock areas are far too squared, the carousel area is too square

> this dock should fission, expand, and collapse. And be placed on the bottom, or maybe kept at the top.

> tab based story points with full rednedered preview icons in a tab-based carousel approach, with the dock on the bottom ... with full bi-driectional animation

> our theme sqitcher, which also needs to be animated like our darkmode toggle / clicking a theme option should not dismiss the picker

## What it settles

1. **The corner order of 15 December was read too widely, by us.** 11.4.0 took controls to 6 px, surfaces to 10 and marks to 4. The complaint was about LARGE shapes drawn as full ellipses. Now: a small control and a one-row dock are capsules; a panel, card, sheet or carousel has a generous corner in proportion to its size, with inner corners concentric to it; no large shape is an ellipse; nothing is squared off.
2. **What it reverses here:** the values of `--radius-control`, `--radius-surface` and `--radius-mark` (11.4.0), the Chip's default of `rounded` and the plan's removal of its `pill` (PLAN 3.10, question 7), and `design/dock/owner-1229/DESIGN.md` section 5's line that corners on a page stay as 15 December left them.
3. **Warmth is more than corners.** Material, light, colour and how a thing answers belong to it. restraint-1200 takes away the pointer's gleam and the press's shrink: read what is left of the warmth once those are gone, and say so if it is too little.
4. Still in force: a hover never shifts a card; every change is tweened both ways; WCAG AA; one shape with one edge on a chosen control; fast on Safari on iOS.

## Read already (11.4.1's demo, Chromium, ten pages, light and dark; `quick/three.mjs`)

`--radius-control: var(--radius-stadium); --radius-surface: 20px; --radius-mark: 8px` on `:root` gives capsule buttons, chips and short strips, fields bounded at 16 px, wrapped and wide bars bounded at 12 px, and cards at 20 px. No part over 60 px tall drew a corner over 26 px. Pictures: `quick/*-a.png` (as it is) and `*-b.png` (with the three lines).

## From atlas's session, 2026-12-30 (facts for the other two tracks)

- **Story: hold.** Atlas's lane draws the working pattern on /sci and /school-grades and sends it as the brief for glass's carousel. EdNC sees /school-grades on 2027-01-13, so atlas may ship its own first and move to glass's later. The longest page has 16 points in 7 groups. Its previews are the figure's own marks at small size with no text, drawn once per theme and data change (`GlanceThumb.vue`, dashboards/school-grades/parts/shell on u/school-grades-sci), never a live copy. The other pages' counts will be in owner-1230/STORY-POINTS.md. The theme picker does not wait for this.
- **Constellation.** Atlas's points are North Carolina's real school units at their places, so the field must take points a site gives and thin them to an even spread, not only seed its own; few links, a quiet ink, warm in Paper and Dark. Colours and densities will be in owner-1230/LANGUAGE.md.
- **Jitter (order row 5):** /sci at 1440, the site dock over the title: the mark, the section name with its progress along the edge, and Filters. Atlas's lane traces it and will name the component.

## The segmented strip belongs to the dock's run (recorded 2026-12-30 07:38)

The owner asked for the segmented tabs to be "more draggable optionally as a lens on top, more animated, and a bit more rounded, too", and for the dock's mark to be soft. The strip's mark, lens and motion are drawn by `driver/dock-liquid-1230.js` with the dock's (`design/dock/owner-1229/RULING.md`, last section). The warm track gives the strip's corner by its law and leaves its mark alone; any other chosen control it draws takes that same soft mark.

## The shading, a second time (14:23, 2026-12-30, through the house's session)

Of a room tile (`/Users/mkbabb/.local/state/apotheosis/owner-1230b/w01.png`): "this sort of shading is just not right--it's an AI tell in someway. Generalize over thise, communciate to our other sessions running a similar study to abrogate and refine our glass and other UI elements."

So the order covers cards, not the dock alone. In 11.4.1 the Card's share is the lit top line and the foot line (`--glass-rim-top`, `--glass-rim-bottom`: `tokens/glass-fx.css:100`, `tokens/dark-arm.css:386`), a 1px border and `--shadow-card`, 20 px wide. The fade is not the Card's. Ruled: the plate keeps one even hairline; the two rim lines go; a shadow, where one stays, is small and tight. The icon atom's gradient (`glass-atom.css:83`) is on the list to read. The house writes its own rulings in `owner-1230b/SURFACE.md`.
