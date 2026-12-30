## atlas

Hi, this one's for the move to glass-ui 12.0.0: it changes how a strip without panels is announced, and how a chosen toggle is drawn.

- `src/filter/ui/components/YearScrubber.vue:213`: "Year scope" is read out as a radio group now, one of three, and all four arrow keys move it. The markup stays. `tests/browser/filter/ui/components/YearScrubber.browser.spec.ts:99` reads `aria-pressed`, so change it to `aria-checked`. The `role="group"` around it at line 208 carries the same name, "Year scope", so a reader hears it twice; I'd drop the role and the label from the outer box.
- `src/design/recipes/containers.css:131`: in a dock your chosen toggle is a heavier word and a 2px rule under it, with no box round it. Glass marks a chosen toggle by a 2px edge now, and a `background` of yours no longer takes it off, so in a dock you'd get the box back. Keep the underline as it is and add one rule after it, at 134:

  ```css
  .glass-dock .toggle-group__item[data-state="on"]::before {
      content: none;
  }
  ```

  The edge is that pseudo-element, and your `border-color: transparent` at 143 already clears the item's own border. In forced colours the item keeps a 2px outline in the system's highlight.
- `src/filter/ui/SelectionSetPane.vue:207` and `src/filter/ui/SourceDataBrowser.vue:420` pick up the new edge with nothing to change.
- `src/design/recipes/containers.css:22`: `.glass-chip--cell` is gone, so the selector can lose it: `.glass-chip:not(.glass-chip--icon)`.

Thanks,
Mike

## sci-report

Hi, the move to glass-ui 12.0.0 touches your strips, and only in how they're announced.

All 23 `SegmentedTabs` pass `semantics="toggle"`. Each one becomes a radio group: `role="radiogroup"` where it was `role="group"`, and `role="radio"` with `aria-checked` where each button had `aria-pressed`. All four arrow keys move and choose. The look is the same and no template changes.

Two reads in one test do change, both in `tests/browser/svf/views.browser.spec.ts`:

- line 64 looks for `aria-pressed` or `aria-selected`; add `|| b.getAttribute("aria-checked") === "true"`.
- line 117 counts `[data-testid=svf-grain-tabs] button[aria-pressed]`; make it `button[aria-checked]`.

The other `aria-pressed` reads I found, in the styles and in the tests, are on your own buttons (the weight presets, the letters, the report's years), and those are yours as they were.

`dashboards/speedtest/features/survey/SurveyChapter.vue:86` is a ToggleGroup, and its chosen item gains a 2px edge. Nothing to do there.

Thanks,
Mike

## value.js

Hi, a few lines for the move to glass-ui 12.0.0.

- `demo/workbenches/gradient/GradientVisualizer/GradientVisualizer.vue:298`: "Gradient type" is a radio group now, each type a radio. The template stays. The tests that find it by role change:
  - `e2e/smoke/url-state.spec.ts:47`: `getByRole("radiogroup", { name: "Gradient type" }).getByRole("radio", { name, exact: true })`, and `toBeChecked()` in place of `toHaveAttribute("aria-pressed", "true")` at 53, 149, 156 and 168.
  - `e2e/smoke/views/gradient-redesign.spec.ts:93`, `240`, `330` and `364`: `"group"` to `"radiogroup"`, and `"button"` to `"radio"` inside it.
- `demo/palettes/admin/panels/AdminNamesPanel.vue:28` and `demo/workbenches/mix/MixSourceSelector.vue:147` name their panels already, so they stay tablists. Neither has a name of its own; an `aria-label` on each ("Names", "Source") would help.
- The toggles at `demo/palettes/browser/search/SearchFilterBar.vue:35` and `demo/scenes/about/SpaceMix.vue:30` and `46` gain a 2px edge on the chosen item. To put it in a hue, set `--selection-tone` on the group.

Thanks,
Mike

## keyframes.js

Hi, glass-ui 12.0.0 now does by itself something your easing catalogue does by hand.

- `demo/components/EasingCatalogue/EasingCatalogue.vue:1443` to `1447` and `1471` to `1475`: your 1.5px outline on the chosen curve. A chosen toggle has a 2px edge of its own now, in forced colours too, so delete both rules or the tile has two edges. Keep the ones for the curve's stroke and the name (1448 and 1464).
- `EasingCatalogue.vue:1346`: delete the tile's own `border: 1px solid var(--border)` as well. The tile has `content-visibility: auto` at 1349, which cuts what's drawn over its border, so with a border colour of yours only one of the two pixels shows. Without the line glass draws the tile's edge at rest and turns it to the ink with the rest.
- Those tiles are pictures over a name, which is what `shape="cell"` is for. If you pass it on the group at line 84, the arrow keys go up and down the rows as well.
- `EasingCatalogue.vue:64`: "Filter curves by family" is a radio group. The template stays, and the tests at `easing-picker-hierarchy.test.ts:186` and `197` find its buttons by tag, so they pass as they are.
- `demo/scenes/spring/SpringPhysicsFacet.vue:177`: each preset sits in a tooltip's trigger, which used to take the chosen look off the item. It keeps it now, so look at that grid once. The comment at line 171 names `aria-pressed`; a group of one has `aria-checked`.

Thanks,
Mike

## fourier-analysis

Hi, here's what glass-ui 12.0.0 changes for you, with one strip that needs a line from you.

- `web/src/components/gallery/GalleryView.vue:479` says `semantics="tabs"` and its options name no panel. A strip is a tablist now only when each option names one, so without this it turns into a radio group and every `getByRole("tab", { name: "Drafts" })` in `web/e2e` finds nothing:
  - at 111 to 119, add `controls: "gallery-panel"` to each option: `{ label: "Gallery", value: "gallery", controls: "gallery-panel" }`, and the same on Drafts, Users, Flagged, Audit Log and Tokens;
  - at 506, name the panel: `<div id="gallery-panel" :key="activeTab" role="tabpanel" aria-label="Gallery" class="gallery-body flex flex-1 flex-col gap-4">`;
  - at 479, give the strip an `aria-label` too; it has none.
- `web/src/components/equation/EquationModeToggle.vue:59` becomes a radio group. The template stays; `web/e2e/equation-interaction.spec.ts:149` to `152` change to `getByRole("radiogroup", …)`, `getByRole("radio", …)` and `toBeChecked()`.
- `web/src/style.css:394`: a chosen toggle is marked by a 2px edge now, and your 12% tint stays under it as colour. The edge is in the text's ink until you hand it the hue. One rule does it for every chooser, and glass mixes the words' and the fill's colour from the same value, so the two rules at 394 to 400 can go: `.hue-chip { --selection-tone: var(--chip-hue); }`. `web/e2e/f-w14u-vstage.spec.ts:482` reads the chosen chip's background hue, so run it once after.
- `web/src/components/gallery/TierControl.vue:58` and `59`: the same, `[data-tier="featured"] { --selection-tone: var(--tier-featured); }` and `[data-tier="saved"] { --selection-tone: var(--tier-saved); }`, in place of the two colours.

Thanks,
Mike

## gaggle

Hi, two things in glass-ui 12.0.0 reach the dashboard.

A Card keeps the `role` and `tabindex` you put on it. Glass dropped both until now, so three of yours start to work:

- `dashboard/src/shell/StatePlate.vue:12`, `role="status"`: the plate's sentence is announced when it changes. A status holds words, and this one holds a Button too, so I'd move the role to the `<p>` at line 13.
- `dashboard/proto/M/App.vue:912`, `role="table"`: check that the rows and cells inside have their own roles, since a table with none reads as empty.
- `dashboard/proto/R/page/Figure.vue:225`, `tabindex="-1"`: a script can focus the figure now.

And the chosen item in a ToggleGroup is marked by a 2px edge. `dashboard/src/parts/RunBand.vue:110` has narrow columns 12px of drawing wide, so have a look at the chosen day there; `--selection-tone` on `.band__cols` sets its colour.

Thanks,
Mike

## slides

Hi, one rule to change for glass-ui 12.0.0.

`src/decks/feedback-coder/components/CodedTurnBank.vue:171` to `175` marks the chosen turn with a cyan border and a fill. Glass draws a 2px edge itself now, over the inner pixel of your 1.5px border. Give glass the cyan and keep your rule, so the half pixel outside the edge is cyan too:

```css
.turnbank__item { --selection-tone: var(--m-cyan-ink); }
.turnbank__item.is-on {
    border-color: var(--m-cyan-ink);
    background: color-mix(in srgb, var(--m-cyan) 18%, transparent);
}
```

The chosen turn then has one cyan edge, about 2.5px wide. The faint border on the others stays as it is.

Each turn sits in a Popover's trigger, which writes its own `data-state` over the item's, so `[data-state="on"]` at 172 never matched there. Your `.is-on` did the work, and that's the one to keep.

`src/decks/parkway-lab/slides/S08Guide.vue:141` gains the same edge with nothing to change.

Thanks,
Mike

## the invitation

Hi, this is for whenever the site and the admin page move to glass-ui 12.0.0. The two admin strips need a line each; the reply form is a matter of colour.

**The admin page.** A strip is a tablist only when each option names its panel:

- `admin/App.vue:20` and `21`: add `controls: "page"` to both, and at 56 make it `<main class="main"><div id="page" role="tabpanel" aria-label="Page">` around the Transition.
- `admin/parts/DraftsCard.vue:78`: the options are at line 20, so `({ value: d.id, label: draftLabel(d), controls: "draft" })`. Then turn the `<template v-if="draft">` at 86 into `<div v-if="draft" id="draft" role="tabpanel" aria-label="Draft">`. It's one box where there were two children, so give it the spacing they had.
- `admin/pages/MessagesPage.vue:95`, `admin/pages/RepliesPage.vue:116` and `admin/parts/ReplyEditor.vue:76` become radio groups and need nothing. The last is named by its field.

**The reply form.** Glass marks a chosen answer by a 2px edge of its own now. It's drawn over your 1px gilt border while the answer is chosen, so a `border-color` there doesn't show, and left alone the edge comes out in the page's ink. To keep it gold:

- `src/parts/RsvpForm.vue:295`: add `--selection-tone: var(--gilt-body);` to `.toggle-group__item`, and take out the `border-color` at 308. Glass holds the lightness so the edge reads at 3:1: by day it's a deeper gold than the other answers' border, by night a brighter one.
- `src/styles.css:2682`: the same, with `--selection-tone: var(--gold);`, and take out 2709. The forced colours rule at 2729 to 2733 can go as well, since glass marks the answer there.
- The fill and the words you set for a chosen answer stay. So does the red border at 2721 on an answer still missing.

`--card-fill` at `src/tokens.css:23` is all yours: glass's Card had a token of the same name and no longer does.

Thanks,
Mike

## speedtest

Hi, some lines for glass-ui 12.0.0. You're coming from 10.1, so these add to the ones before.

The underline strips were tablists with no panels to name. A strip is a tablist now only when each option names its panel in `controls`. These four do have panels:

- `src/layouts/AdminDashboardLayout.vue:179`: add `controls: "admin-view"` to each tab, and put `id="admin-view" role="tabpanel" aria-label="Dashboard"` on the scrolling box at 140.
- `src/layouts/PublicDashboardLayout.vue:175`: the same with `controls: "dashboard-view"`, and the box at 96.
- `src/views/AdminDataView.vue:140` and `146`: `controls: "data-view"`, and the `id` with `role="tabpanel"` on the grid at line 27.
- `src/views/ChartsView.vue:187`: `controls: "chart-view"`, and the `id` with `role="tabpanel"` on the box at line 47.

Without them they turn into radio groups, and `[role=tab]` in `tests/e2e/boot.spec.ts:92` and `[role="tablist"]` in `scripts/ae-challenge-admin.mjs:148` find nothing.

`src/components/dashboard/MetricSelector.vue:2` and `ResultsFilters.vue:136` choose a value, so they're radio groups and the markup stays. Each needs a name: `aria-label="Metric"`. The four strips above have none either.

`src/components/dashboard/ResultsFilters.vue:2` is a Card with `tabindex="0"`, which glass used to drop. It lands now, so the filters are a Tab stop, which is right for a box that scrolls. Give it a name to announce: `role="region" aria-label="Filters"`.

The Live and Test toggle at `src/components/admin/AdminDataSourceToggle.vue:97` and `128` gains a 2px edge on the chosen one.

Thanks,
Mike

## parkway

Hi, one strip and one key handler change with glass-ui 12.0.0.

- `src/components/board/PlacesPane.vue:129` says `semantics="tabs"` and its options name no panel, so it would turn into a radio group and `getByRole("tab", { name: /Stops/ })` in `tests/e2e/v3.spec.ts:376` would find nothing. At 55 to 58 add `controls: "places-list"` to each, and at 161 make the list `<div id="places-list" ref="scroller" role="tabpanel" aria-label="Places" class="places__list">`.
- `src/lib/useEmbed.ts:109` leaves Home and End alone inside a `[role=group]`. The strips without panels are `role="radiogroup"` now, so add `[role=radiogroup]` to that list.
- `PlacesPane.vue:154`, `src/components/dock/KeyDock.vue:90` and `TimeStops.vue:47` become radio groups with no change. Your capture scripts already try `radio` first.
- `src/App.vue:334` and `InsightPane.vue:175` name their panels, so they stay tablists.
- The chosen items in `src/components/dock/KeyRow.vue:28` and `src/components/survey/SurveyDialog.vue:71` gain a 2px edge. `--selection-tone` on the group sets its colour.

Thanks,
Mike

## Home Assistant

Hi, nothing breaks here with glass-ui 12.0.0, and one thing gets simpler.

Every ToggleGroup marks its chosen item by a 2px edge of solid ink, where it was a 1px line at 55% and a fill. You'll see it on the phases, the light's modes and swatches, and the climate choices. It's drawn on the item's `::before`, it follows whatever corner the item has, and nothing in the item moves. `--selection-tone` on the group or on one item sets its colour.

The simpler part: a hint can sit on the item itself now. Glass reads `aria-checked` for the look, so a tooltip's `data-state` over the item's no longer takes it off. The extra `span.choice-seat` in `frontend/src/tiles/presets.ts:205` was there for that, and so was the note at `frontend/src/tiles/tip.ts:11`. Your own selectors on `[data-state="off"]` or `[data-state="on"]` would still miss an item with a hint on it, so if you move one, read `aria-checked` instead. The witness at `tests/frontend/e2e/witness/stack.witness.ts:134` is one.

Thanks,
Mike
