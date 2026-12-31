# Letters for the move to glass-ui 12.0.0

One a site, each read at the ref named under its heading.

## atlas

_Read at `u/filters-1231-atlas`, e746d934, and `u/o95-r13-speed-atlas`, aafd31d7._

Hi, the two things you asked for are in glass-ui 12.0.0, and one default changes under you.

- **A bar at the foot.** `useScrollLatch` takes `foot`, the height of what's stuck at the bottom, as `inset` is the top bar's. `src/platform/chrome/shell/SiteShell.vue:69` becomes `useScrollLatch({ inset: shellTop, foot: shellFoot })`, where `shellFoot` is a ref or a getter in px. A figure under the bar is out of view, and it comes in once a quarter of it shows above the bar. Leave it out, or pass 0, and nothing moves. Like the inset, a changed foot makes the latch's observers again, so give it the bar's resting height and not one that runs with a scroll.
- **A popover clear of the bar.** `PopoverContent` takes `collisionPadding` as `TooltipContent` does, a number or one a side, and 16 is still the default. In a record a side you leave out is 0, so name all four: `:collision-padding="{ top: 16, right: 16, bottom: foot + 16, left: 16 }"`. The ones that open over a figure on a phone are `src/interaction/FigureNote.vue:103`, `src/interaction/Term.vue:237` and `src/charts/legend/LegendTierSeat.vue:157`.
- **A strip that doesn't fit is a Select now, by default.** `src/filter/ui/components/YearScrubber.vue:213` used to pan "Year scope" when the drawer was too narrow for it. Look at it at 390; if you'd rather it panned, add `:responsive="false"`. `tests/browser/filter/ui/FilterPanel.drawer.browser.spec.ts:196` expects to find `.segmented-tabs` in the drawer, so it will tell you which one you got.
- `tests/unit/laws/glass-contract.spec.ts:263` (262 on `u/o95-r13-speed-atlas`) and line 8 have a comment about glass clearing `--text-sm`. It doesn't any more: `text-sm` is Tailwind's own 14px.

Thanks,
Mike

## sci-report

_Read at `u/svf-live-prod-1231`, 3c7df2b95. `u/school-grades-saved-1231`, 20935c73f, `u/eddiediff-tool`, 2c73356dc, and `u/o1230-rc13-sci`, 08388d1bf, have the same code; where a line sits elsewhere there, it's in brackets._

Hi, glass-ui 12.0.0 changes how your strips behave on a narrow screen, and there are a few places to look at.

A `SegmentedTabs` folds to its Select when its tabs don't fit its own box, whatever the window's width, and it does so by default. The `breakpoint` option is gone.

- `dashboards/svf/tool/docks/ToolDocks.vue:297` (295): drop `breakpoint: '768px'` and keep the rest, `{ ariaLabel: COPY.seat.show, triggerClass: 'svf-docks__select w-auto' }`.
- `dashboards/svf/tool/table/ChangeTable.vue:322` (332): the same with `'640px'`, which leaves `{ ariaLabel: PRESET.label }`.

A strip in a plain row of yours gives its neighbours the first cut: text wraps and a title shortens, and when they can give no more the strip folds, under a label of its own or not. Both of these sit in a dock, though, and a dock's row scrolls, so it never runs out of room for them: on a phone they'd stay strips and the dock would pan. If you want the Select there, give the strip's seat a width it can't pass, `max-inline-size: calc(100vw - 6rem)` or whatever the dock leaves.

The strips with no `:responsive` used to pan and will fold instead. The ones in a narrow column are the likely ones: `dashboards/ecf/features/filter/EcfFilter.vue:218` and `298`, `dashboards/svf/filter/SvfFilter.vue:264` and `297` (244 and 277), `dashboards/usf-integrity/features/filter/ConsultantFilter.vue:64` and `79` (61 and 76), and `dashboards/school-grades/all/figures/growth/WeightDials.vue:103` (104). Your own skin on `.segmented-tabs` in `dashboards/school-grades/styles/grades-controls.css` doesn't reach the Select, so in the report I'd set `:responsive="false"` wherever you want the strip kept.

`dashboards/eddiediff/tool/records/RecordsSection.vue:173` has a narrow look of its own, the rules from 304 on, and `tests/unit/eddiediff/link-at.spec.ts:66` reads them. If the lists still don't fit in it they fold, so `:responsive="false"` belongs there too. `u/eddiediff-tool` has no strip there any more.

Two more, with nothing to do:

- The home page's dots at `dashboards/home/hero/HeroStage.vue:157` (156) are all there still. On a narrow page the dock is as wide as its dots (line 336), so six stay six; between the chevrons they'd drop to what fits.
- Your sliders are as tall on a phone as on a desk. Glass's 44px target lies round the band and takes no room, and it ends at a button or a link beside it.

Thanks,
Mike

## value.js

_Read at `origin/master`, 769384bf9; `c62g`, 81f7a2bdc, is the same._

Hi, 12.0.0 does for every slider what you do by hand on a phone, so most of this is deleting.

`--slider-touch-target` is gone. On touch a slider keeps its band's height, and its 44px target lies round it without taking room, ending where a neighbour begins.

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:360` to `365`: your 46px target, chosen so two rails 47px apart leave no seam a finger can fall in, is now `--touch-target: 2.875rem;` in that block. The margin beside it goes, and `--channel-rail-band` just above with it.
- `demo/styles/foundation.css:487` to `498`: delete the block. The 24px band above it stays.

If you leave the negative margins in, each slider pulls its neighbours over it, since there's no 44px box for them to undo any more. `e2e/smoke/mobile/channel-console.spec.ts:55` measures the rails by their boxes, so have it press 20px either side of a rail instead.

The others:

- `input-bar` is 40px tall, from 36. You wear it in eight places, all with `search-seated`: `demo/palettes/BrowsePane.vue:9`, `demo/palettes/PalettesPane.vue:75`, `demo/palettes/admin/AdminPane.vue:17` and `74`, and `AdminAuditPanel.vue:16` and `25` and `AdminTagsPanel.vue:64` and `83` in its `panels`. To keep 36, add `--control-h-md: var(--control-h-sm);` to `.search-seated` at `demo/styles/utils.css:153`.
- `--control-pill-h` is `--control-h-md`: `e2e/smoke/a11y-control-targets.spec.ts:293` and `e2e/smoke/mobile/a11y-control-targets.spec.ts:257`.
- `demo/workbenches/gradient/GradientVisualizer/GradientVisualizer.vue:303`: "Gradient type" folds by its own row now and not at 640px. Keep the `:responsive` for its name and class.
- `demo/palettes/admin/panels/AdminNamesPanel.vue:28` and `demo/workbenches/mix/MixSourceSelector.vue:147` fold too when they don't fit. `:responsive="false"` keeps either a strip.

Thanks,
Mike

## keyframes.js

_Read at `origin/master`, fa3914fe, and `ship-1230`, 27c13b46._

Hi, glass-ui 12.0.0 folds a strip by its own box, which is what your easing catalogue works out for itself.

- `demo/components/EasingCatalogue/EasingCatalogue.vue:275` to `306`: the `breakpoint` option is gone, and so is the need for it. Delete `STRIP_MIN_WIDTH`, `NEVER`, `wideViewport`, `hostWidth`, `stripWidth`, `measureStrip` and its observer, `filterIsStrip`, `filterResponsive` and the watch at 306, and drop `:responsive` at line 69. The strip has its name from `aria-label` already. In the popover it folds because the menu is narrow, and on the stage it's a strip whenever the families fit.
- `test/demo/scenes/easing-picker-hierarchy.test.ts:153` narrows the window to get the Select. There's no layout in that test, so nothing overflows and it will find a strip. Move the check to a browser test, or drop it.
- You've already taken the slider's touch token out of `demo/styles/playback-idiom.css`, and nothing goes in its place. The time scrub answers a finger over 44px by itself, and its box stays as tall as the rail, so check the row's spacing on a phone. If a button sits within 16px above or below the rail its target ends there; `min-block-size: var(--touch-target)` on it, for a coarse pointer, gives the scrub the box it has today.
- `demo/components/instrument/keyframes/CSSCodeEditor.vue:62`: `text-sm` is Tailwind's again, so this message is 14px. It was the size of the text around it.

Thanks,
Mike

## fourier-analysis

_Read at `origin/master`, 9f46469._

Hi, here's what glass-ui 12.0.0 changes for you.

- **The contents rail loses its corner.** `web/src/components/paper/PaperTocDrawer.vue:101` wears `glass-quiet`, and a glass class sets no corner or position now. You set `--radius-ctx` at line 333; add the two it feeds under it: `border-radius: var(--radius-ctx); position: relative;`. Your other plates (`ConvergencePlot.vue`, `EquationView.vue`, `PaperTocBar.vue`, `PaperSearchDropdown.vue`) set their own corner and nothing in them is placed by the plate, so they don't change.
- **The sliders' touch token is gone.** Delete both coarse-pointer blocks that set it, `web/src/components/shared/FourierTimeline.vue:297` to `302` and `web/src/components/visualization/AnimationControls.vue:669` to `673`. The timeline's also takes the block padding off, because glass's box used to be 44px tall, and that box is the band's height now. The strength slider needs nothing in its place.
- **Strips fold by default.** `web/src/components/equation/EquationModeToggle.vue:59` has two short options and won't. `web/src/components/gallery/GalleryView.vue:484` will on a phone, where the five admin tabs are wider than the box; add `:responsive="false"` if you'd rather it panned. The `overflow-x-auto` you put round it at `483` isn't needed either way: the strip never runs past its box. The Select shows an option's `label` and not your `option` slot.
- **`text-sm` works again**, at 14px: `web/src/components/admin/AdminTokens.vue:136` and `156`. Those two took their parent's size until now.

Thanks,
Mike

## daraksha

_Read at `origin/master`, b5545bf, and `check-live-hover`, 2b99f05._

Hi, one prop to delete for glass-ui 12.0.0 and one rule to add. `PagerDots` measures its seat and draws the dots that fit, so `windowFit` is gone.

At `src/pages/PortraitsPage.vue:562`, delete `:window-fit="cramped ? 3 : narrow ? 5 : undefined"`, and `cramped` and `narrow` too if nothing else reads them.

The rail needs a bound in its place. Your `.rail` (line 884) is `max-content` wide, so the dots get all the room they ask for, and on a phone all eighteen would run off the left of the screen. Put this after your last `.pager` rule, at line 1030:

```css
.pager {
    --most: 18;
    max-inline-size: calc(var(--most) * (var(--pager-hit-cell) + var(--pager-rail-gap)) - var(--pager-rail-gap) + 2 * var(--space-atom));
}
@media (max-width: 40rem), (max-height: 30rem), (pointer: coarse) and (max-width: 63.9rem) {
    .pager {
        --most: 5;
    }
}
@media (max-width: 22rem) {
    .pager {
        --most: 3;
    }
}
```

Those are the two queries `narrow` and `cramped` hold now, so you get the same five and three, and all eighteen on a desk.

Each dot's name says how many there are, "Go to slide 3 of 18", so the tests that ask for one by name change: `e2e/portraits.spec.ts:183`, `329`, `614`, `631`, `1015`, `1061`, `1069` and `1080`. A pattern such as `/^Go to slide 3 of /` is the least to write.

Thanks,
Mike

## Home Assistant

_Read at `master`, fd9258a52, and `apx/wave-a`, a24c3f1b7, whose lines are in brackets._

Hi, glass-ui 12.0.0 takes `--slider-touch-target` away, and there's one line to change to keep your 44px rule whole. A slider on touch is now as tall as its band, 28px on your rails, with its 44px target laid round it. That target ends at a button or another rail beside it, and at the edge of a box that clips, so in a tight card it can come out under 44. Keep the room on the rail itself and it can't.

- `frontend/scripts/codegen-scale.ts:73` (75): `property: "min-block-size"`, and add `media: "(pointer: coarse)"` under the value. That gives the rail the 44px box it has today on touch, with the band in the middle of it, and leaves a mouse's alone. Write `frontend/src/styles/scale.css` again; lines 64 and 174 to 177 follow, one lower on `apx/wave-a`.
- `frontend/scripts/gates/library_reach_rows.ts:62` (142) names the token in its reason, and so do the comments at `tests/frontend/e2e/witness/r13/regions.ts:6` and `tests/frontend/e2e/witness/r12/u8_reads.ts:182`. What those two read, the slider's box as its touch region, stays true.
- `tests/frontend/unit/r13/shell.test.ts:169` and `174` read the rule and the property by name, so both take the new ones.

Your strips fold to a Select when they don't fit now, and one of them mustn't. `frontend/src/pages/home/Parts.ts:109` (235) works out what was chosen from the button that was pressed, so it wouldn't work as a Select. Add `responsive: false` to it. The others take the model's update and work either way: `frontend/src/pages/home/FloorChoice.ts:99`, `frontend/src/pages/plants/PlantDay.ts:219` and `frontend/src/tiles/presence_lights.ts:144` (154), and on `apx/wave-a` `frontend/src/pages/car/Miles.ts:133`, `frontend/src/pages/energy/Energy.ts:87` and `frontend/src/pages/energy/Where.ts:232`.

Thanks,
Mike

## speedtest

_Read at `glass-10.1`, 4af04ba0._

Hi, a glass class on its own markup no longer rounds it, and your tab strips read their own width. That's all glass-ui 12.0.0 changes here.

- `src/components/dashboard/DashboardMap.vue:67`: the veil over the map while it refetches wears `glass-floating` and had a 10px corner from it. Add `rounded-card` to keep it, or leave it square if the map is. The other two, `SubnetAddDialog.vue:26` and `charts/DistributionChart.vue:24`, name their own.
- `src/layouts/AdminDashboardLayout.vue:43`, `src/layouts/PublicDashboardLayout.vue:66` and `src/views/AdminDataView.vue:14` turned into a Select under 640px. They do it when their tabs don't fit now, so on a tablet the strip may stay, or go sooner beside the data toggle. `:responsive="true"` is the default and can come out.
- `src/views/ChartsView.vue:20`, `src/components/dashboard/ResultsFilters.vue:136` and `src/components/dashboard/MetricSelector.vue:2` used to pan and will fold. The filter card is the narrow one, so look there first. `:responsive="false"` keeps the strip.

Thanks,
Mike

## the invitation

_Read at `refine`, c8969f3, and `grow-1231`, dd0bb78._

Hi, only the admin pages meet this one. From glass-ui 12.0.0 a tab strip that doesn't fit its box is a Select.

`admin/App.vue:46` is the page's own navigation, so I'd add `:responsive="false"` there and let it pan on a phone as it does today. `admin/pages/MessagesPage.vue:95`, `admin/pages/RepliesPage.vue:116`, `admin/parts/DraftsCard.vue:78` and `admin/parts/ReplyEditor.vue:76` can take the default. The reply editor's Select takes its name from the same `aria-labelledby`.

Thanks,
Mike

---

Read and not reached, so no letter: gaggle (`site-r-w6`, 8630d298, and `tranche-c`, 221b6606), slides (`npig`, 3cec2cb) and gregg (on disk; it has no commit). Not read: the wedding tracker, which is read through its own desk. parkway is retired and gets no letter.
