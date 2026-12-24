# The scroll edge, the bar and the strip in 12.0.0: the sites

Read 2026-12-24 between 03:30 and 04:10, the refs again at 04:51 and 05:43, each site read-only with `git grep` and `git show` at the refs in `tools/refs.txt`; gregg's working tree with `git grep --no-index`. The hits are in `readings/census/hits.tsv`, every `<FadingScroll>` and `<SegmentedTabs>` tag in `readings/census/tags-*.tsv`. The table with the counts is in `LANDING.md`.

No letter goes to daraksha (its three `draggable` lines are images), slides, parkway, the invitation or gregg: none of them sets or reads anything that changes. Their strips keep their looks and lose the pull on the mark.

The wedding tracker's source is closed to this session, and its deployed page was not read. Its letter goes to the wedding desk with what to look for.

## Letters

### atlas

Hi atlas,

One thing in Glass 12.0.0 shows in your Find panel. A Command's list now fades its two edges over its own padding, with a feather up to 12px wide that never moves. Your list sets `padding: 0.25rem 0.5rem 0.5rem` (`src/platform/chrome/dock/components/DockSearchPalette.vue:287`), so its rows are whole at rest as they are today, and the fade is 4px at the top and 8px at the bottom. That's a tighter edge than the 16px it fades over now.

You can leave it. If you'd like a softer edge, change that line to `padding: 0.75rem 0.5rem`; the first group then starts 8px lower and the list ends 4px higher.

Your `useScrollChrome` in `Dock.vue` is your own and doesn't change. Your tab strips look the same, and a press or the arrow keys choose.

Thanks,
Mike

### value.js

Hi value.js,

In 12.0.0 a FadingScroll's feather stands still. The port pads itself by `--fade-scroll-width` and reaches out of its place by the same amount, so a row at rest is whole and a row that has scrolled fades as it passes under. No animation or listener runs any more. All four of your ports need a change.

- **The panes**, `demo/shared/ui/PaneHeader.vue:103`. The port sits flush under the pane's header, so it shouldn't reach over it. Add `margin-block: 0` beside the `--fade-scroll-width: 1.5rem` you already set. Your 1.618rem of top padding is wider than the feather, so the first row stays where it is and rests whole. The last row will rest 1.5rem above the footer.
- **The code wells**, `demo/scenes/about/SpaceCode.vue:145`. The port fills its well, so give `.code-port` a `margin-inline: 0`, and change `.code-pre`'s padding at `:151` to `padding: var(--phi-1) 0`, since the port now brings the 1rem on each side.
- **Display formulas**, `demo/scenes/about/markdown/Markdown.vue:409`. Your `padding` shorthand sets the right side to 0, which would leave the end of a long formula under the feather. Write `padding-block: var(--phi-1)` and `margin-inline-start: calc(var(--phi-3) - var(--fade-scroll-width))`, and the formula keeps its indent. A formula is also wider than the box it stands in, so give that box its width: `.katex-row > div { inline-size: max-content; min-inline-size: 100%; }`. Your code wells already do this.
- **The specimen strip**, `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue`, needs two. The script at `:71-78` brings the chosen tile to the port's edge, and that edge is now outside the feather, so the first or last tile would come to rest part faded. Measure to the clear edges instead:

  ```ts
  const pr = port.getBoundingClientRect();
  const ps = getComputedStyle(port);
  const left = pr.left + parseFloat(ps.paddingInlineStart);
  const right = pr.right - parseFloat(ps.paddingInlineEnd);
  const er = el.getBoundingClientRect();
  const dx = er.left < left ? er.left - left : er.right > right ? er.right - right : 0;
  ```

  You can make that change today: the padding reads 0 until you upgrade. Then add `--fade-scroll-width: var(--easing-inset)` to `.specimen-strip` at `:142`. The panel clips at that inset, which is narrower than 1rem, so the feather should be as wide as the room it has.

`PaletteInspector`'s `:draggable` in `PalettesPane.vue:156` is yours and doesn't change. Your three SegmentedTabs strips look the same; a press or the arrow keys choose, and pulling the mark does nothing.

Thanks,
Mike

### keyframes.js

Hi keyframes.js,

12.0.0 makes a FadingScroll's feather a fixed edge. The port pads itself by `--fade-scroll-width` on each side that feathers and reaches out by as much, and its height now measures its content, with the feathers outside.

That last part meets your fold landings, which read `offsetHeight` and write it back as `max-block-size`: `demo/components/instrument/pane/composables/useFoldLanding.ts` (the `peek + chrome` line) and `demo/components/EasingCatalogue/EasingCatalogue.vue:433`, `:722` and `:750`. One rule keeps their arithmetic right:

```css
.controls-surface.fading-scroll,
.specimen-drawer.fading-scroll,
[data-fold-key].fading-scroll {
    box-sizing: border-box;
}
```

The catalogue's drawer needs two more lines in `EasingCatalogue.vue`. It stands 0.75rem under the divider, and in the scene `EasingTarget.css:58` and `:70` already set the margin at its foot, so give `.specimen-drawer` at `:1187` a `margin-block: -0.75rem 0`. Its top then meets the divider and its foot stays where it is. The port now brings the 1rem under the last row, so the `1rem +` in `.specimen-grid-group`'s `padding-block-end` at `:1270` can go. The first row starts 4px lower than today.

Then please look at two places at 1440 and 390: that the row the drawer's fold cuts still shows its 0.75rem, and the rail. Where the rail's ribbon stands closer than 1rem under a surface, the port now passes behind it; `--fade-scroll-width: 0.5rem` on `.controls-surface` narrows both the feather and the reach.

Three more ports have less than 1rem of room, so the feather would be cut or would run over a neighbour. Add `[--fade-scroll-width:0.5rem]` to each one's classes:

- the matrix rows, `demo/scenes/cube/matrix-editor/MatrixEditor.vue:54`, and the spring's sliders, `demo/scenes/spring/SpringPhysicsFacet.vue:97`: both sit in a ConfiguratorLayer, whose body clips 8px past its content;
- the shortcut list, `demo/app/dock/menu/KeyboardShortcutsModal.vue:144`, which stands 12px under the dialog's header, and 8px on a phone.

Your `--fade-scroll-width: 0px` at the drawer's peek (`ControlsPaneWrapper.css:109`) still draws a hard edge, and now gives up the room as well. The `fadeStart` and `fadeEnd` you switch in `ControlsPaneWrapper.vue` move the padding and the margin together, so the rows hold still. Any probe that reads `--fade-end` to learn whether more is below should compare `scrollTop` with `scrollHeight`.

The catalogue's strip-or-Select measure (`EasingCatalogue.vue:282-299`) reads the same `scrollWidth`. We held it to 11.4.0's at nine widths across the point where the strip overflows, and it turns where it did.

Thanks,
Mike

### fourier

Hi fourier,

FadingScroll's feather is a fixed edge in 12.0.0: no animation, no listener. The port pads itself by the feather's width and reaches out of its place by the same amount. All three of your ports need a change: two set padding of their own on the axis they scroll, and the third has close neighbours.

- **The rendered series**, `web/src/components/equation/EquationResult.vue:157`. In `.eq-scroll-region`, replace `padding: 0.5rem 1rem 1rem` with `padding-block: 0.5rem 1rem`, and add `margin-inline: 0` and `box-sizing: border-box`. The port then pads each side by your 2rem feather. In the `[data-dense]` rule, `padding: 0` becomes `padding-block: 0`.
- **The curve legend**, `web/src/components/equation/convergence/ConvergenceLegend.vue:71`. Add `--fade-scroll-width: 0.5rem`, `margin-block: 0` and `box-sizing: border-box` to `.legend-overlay`; your 0.5rem of padding is then exactly the feather's room. In `.legend-overlay--wrapped`, `padding: 0` becomes `padding-inline: 0`, and `max-height: 4.5rem` becomes `5.5rem` if you want the same two rows.
- **The coefficient list**, `web/src/components/shared/CoefficientsSpectrum.vue:148`. It stands 4px under its column heads and 8px over "Show more", so it shouldn't reach out. Make its classes `my-0 max-h-[300px] [--fade-scroll-width:0.5rem]`. The 300px now measures the rows alone, and they rest 8px further in at each end.

Your two SegmentedTabs strips look the same, and a press or the arrow keys choose.

Thanks,
Mike

### sci-report

Hi sci-report,

Glass 12.0.0 changes how a FadingScroll fades. Its feathers no longer move with the scroll: the port pads itself by 1rem on each side that feathers and reaches out by the same 1rem, so a chip at rest is whole and one that has scrolled fades as it passes under.

- **The every-year table**, `dashboards/svf/tool/table/EveryYearTable.vue:73`. The scroller's `clientWidth` now includes the 1rem under the end feather, so the focus year could come to rest there. Read the clear width instead: `const clear = sc.clientWidth - parseFloat(getComputedStyle(sc).paddingInlineEnd);`, and use `clear` for both `sc.clientWidth`s on that line.
- **The two chip strips.** Each starts just after its field's search icon, and a scrolled chip would fade over the icon. Put `--fade-scroll-width: 0.5rem` on `.svf-search__chips` (`dashboards/svf/tool/docks/SearchField.vue:268`) and on `.edd-place__chips` (`dashboards/eddiediff/tool/row/PlaceField.vue:793`).
- **The year strip**, `dashboards/svf/tool/aside/map/YearTimeline.vue`, centres a year with `clientWidth` and uses it to tell whether the new To is in view. It now includes the padding on both sides, so a year could stand 1rem off centre, or count as in view with its last 2rem faded or cut off. At `:186`, and again above `:218`, read `const s = getComputedStyle(el); const clear = el.clientWidth - parseFloat(s.paddingInlineStart) - parseFloat(s.paddingInlineEnd);` and use `clear` for `el.clientWidth` at `:186`, `:218` and `:219`. The strip is already sized to its years, so the last one clears the end feather. If the phone page has less than a 1rem gutter there, add `margin-inline: 0` and `box-sizing: border-box` to `.svf-strip__port.fading-scroll` at `:305`.

The head and body of the table still scroll together: both ports take the same room at their end.

Thanks,
Mike

### speedtest

Hi speedtest,

Two things in the survey change with 12.0.0, both in `src/components/survey/SurveyWizard.vue`.

`[data-scroll-reveal]` is gone. Delete it from the scroller at `:87`, import `vLatch` from `@mkbabb/glass-ui/motion-core`, and put `v-latch` on the step's body, the block under the sticky header. The body then rises 6 px and fades in as it arrives. Leave it off the header, which has to stay pinned. The notes at `:64-84` and `:625-645` about the old reveal can go too.

FadingScroll's feather no longer moves with the scroll. It's a fixed edge, and at the top it would lie over your sticky header, so add `:fade-start="false"` to the scroller at `:85`. At the bottom the feather reaches 1rem past the scroller's place, and your card clips there, so also add `my-0 box-border` to its classes. The bottom then fades inside the card, over 1rem of room, and the step's body ends 1rem above the card's foot instead of on it.

Keep `card-scroll-host`: the header's shrink needs it. Its own moving fade steps aside on a FadingScroll, so nothing on the scroller animates as it scrolls.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

Three of the stylesheets you import are smaller in 12.0.0 and keep their paths: `scroll-driven.css`, `scroll-choreography.css` and `scroll-chrome.css` (`frontend/src/core/sheet.css:38`, `:39` and `:41`). Nothing your frontend draws reads what left them. The parts' own sheets, `card/scroll.css` and `tabs/styles/drag.css` among them, move to new paths in the same release; the note on stylesheet paths gives each line.

One line to delete: `--scroll-cascade-rise: 20px` at `frontend/src/styles/scale.css:90`. The recipe that read it is gone. If you ever want tiles to appear as they scroll in, `v-latch` from `@mkbabb/glass-ui/motion-core` does it, and `--scroll-reveal-rise` sets how far they travel.

`--fade-scroll-width: 16px` at `:13` still means the same thing.

Two small things as you move. Your `@source` line for glass's `useScrollChrome` chunk (`frontend/src/core/sheet.css:141`) carries a build hash, which changes with the release. And the note at `frontend/src/tiles/dock_fold.ts:26` takes its 116 px from `collapseRangePx`, an option that's gone; the distance is now yours alone, and your fold doesn't read glass's.

Thanks,
Mike

### gaggle

Hi gaggle,

You took glass's FadingScroll out of the day strip because its scroll-driven animations never stopped (`dashboard/proto/F0/DayStrip.vue:10`). You were right, and 12.0.0 cures it: the feather is now a fixed mask. Nothing animates, nothing listens to the scroll, and nothing is written while the strip moves, which we counted in Chromium at every frame of a full scroll.

If you'd like the faded ends back, wrap the columns in `<FadingScroll axis="x">`. It needs 1rem clear on each side of the strip; if the strip runs to the edge of its plate, add `margin-inline: 0`.

Thanks,
Mike

### The wedding desk, for the tracker

Hi wedding desk,

Glass 12.0.0 removes a few names, and I can't read the tracker's source from here. Would you search it for `data-scroll-reveal`, `scroll-cascade`, `useFadingScroll` and `<FadingScroll`?

If the first two turn up, replace them with `v-latch` on each row that should appear as it scrolls in, imported from `@mkbabb/glass-ui/motion-core`. `useFadingScroll` becomes the `<FadingScroll>` component. A `<FadingScroll>` you already have needs 1rem clear at each end it fades, or a margin of 0 there.

If none turn up, there's nothing to do.

Thanks,
Mike
