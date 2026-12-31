# How the parts close (2026-12-31 15:58, the orchestrator)

Three rounds are done. Every row but one stands; the strip's fold has failed each round on a layout nobody had tried, and its script now reads each box around the strip. That reading is dropped.

## Ruled: the box does not depend on the form

1. The strip and its Select stand in one wrapper, whose box is the same whichever is drawn: its inline size is the strip's natural width (all tabs on one line, read once from the tabs and again when they or the font change, written as one custom property), `max-inline-size: 100%`, `min-inline-size: 0`, `flex-shrink: 9999`. The Select fills no more than that box, and its own width inside it is free.
2. The form follows that box alone: narrower than the natural width by more than a pixel, a Select; otherwise the strip. One ResizeObserver on the wrapper; no neighbour, row, grid or ancestor is read, nothing is tried on and measured, no scroller is moved. Since the form changes neither the wrapper's size nor anything outside it, a fold cannot cause the next one.
3. Where a layout gives the wrapper its whole natural width past its own room (a max-content box, a grid track sized by its content), nothing folds, as with any element there, and README, MIGRATION and CHANGELOG say so in one sentence with the line that cures it (`min-inline-size: 0` on the item, or a width on the box). A strip in a dock's seat is such a place.
4. Kept as they are: the arriving form's short fade, none at first paint or under Reduce Motion; the reading owed while a Select is open; `responsive` false turns it off; the vertical strip.

useStripFold.ts should come out a good deal shorter than it is. If this form can't hold a layout sci-report, atlas or gaggle has today, say which, and the default goes back to off for 12.0.0 with `responsive` asking for it.

Done when: the sweep of round 2 and critic 3's panes and grids show no strip or Select past its box where rule 3 doesn't name it, and no replacement at rest in 2 s, in Chromium; one WebKit run of the panes; types and the units of tabs. Then the patches are cut again, LANDING's two hashes put right.
