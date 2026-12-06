# MIGRATION rows for 12.0.0 (draft)

Drafted 2026-12-05 by the 12.0.0 removals census against release/11.2.0 at `544f552aa` (round 1), redrafted from 23:27 that night against `3c9481d29` (round 2, on the round-1 critique), and redrafted from 00:26 on 2026-12-06 against `24cb192d1` (round 3, on the round-2 critique; no `src` line moved between the two). The dock rows are written for 11.3.0's dock, read on `bl/dock/wi8` at `eeda4cc64`, since 12.0.0's dock deletions land on it. The evidence for every row, with the grep lines per site and ref, is in `CENSUS.md` beside this file.

How to carry these rows:

- The section below is written in the package's `MIGRATION.md` form, ready to land under `## 12.0.0` with the release. Each lane takes the rows for the names it removes or the defaults it changes.
- Each bullet ends with a **Sites to change** line naming the sites whose code changes, with the file and line at the ref the census read. Those lines feed the site messages and are cut from the published guide. "Read on the release candidate" marks a change that alters what a site sees with no line the census can name.
- These rows are conditional, and each says so in its Sites line:
  - DockControl's link seat: form A (keep `asChild`, remove `as`, the census's proposal) or form B (remove both);
  - the new defaults of the dock's `collapse` and `fitContent`, whose values the lane states;
  - the dock's `shape`, which one site and one planned fold still use as `card`;
  - the seat fills under the plate;
  - the dock's `hoverIntent`, if the lane folds it into the intent token;
  - `--dock-morph-t`'s successor, read from the dock element's `style` as 11.3.0's dock writes it; if 12.0.0's dock derives `--dock-expand-t` in CSS instead, it registers it as a `<number>` and the row says to read it with `getComputedStyle`;
  - the SegmentedTabs drag, which an affordance rule may keep as an opt-in;
  - `backdropMode`'s values and the material tokens' successors, which come with the material's spec;
  - the aurora's medium names, which come with its design;
  - `.focus-ring` as the focus ring's other form, which holds only if `.focus-ring` is rewritten onto the focus ring's colour.
  
  A prop the shared easing picker drops is not named yet.
- `[data-reserve]` is held out of the section below until the dock's own reserve attribute has its name. Its row will read "**`[data-reserve]` is removed.** Use `<the dock's attribute>` in its place", and no site changes a line.
- `MetricStack` and `./sidebar` are written as removals, the owner's earlier rulings; keeping either is the conditional, for his word. `--spring-press` stays and has no row.
- Names removed in earlier majors without a row are listed at the end; each goes into the section of the major that removed it.

---

## 12.0.0

The CHANGELOG's 12.0.0 entry lists every breaking change with its migration step. The sections below give the detail. There are no aliases: each removed name is gone, and each renamed one answers only to its new name.

### Stylesheets: each part brings its own

- **`@mkbabb/glass-ui/styles` now carries the foundation only**: tokens, theme, typography, glass, base, transitions, utilities and accessibility. Each part's stylesheet has its own export, `@mkbabb/glass-ui/styles/<entry>`, named like the part's JS entry. Import the foundation once, then one line for each part the page renders. A part rendered without its stylesheet paints unstyled, so a missing import shows at once.

  ```diff
    @import "tailwindcss";
    @import "@mkbabb/glass-ui/styles";
  + @import "@mkbabb/glass-ui/styles/dock";
  + @import "@mkbabb/glass-ui/styles/button";
  ```

  **Sites to change:** every site that imports `./styles` adds its parts' lines under it: atlas `styles/index.css:7`, the sci dashboards `dashboards/styles.css:6`, value.js `demo/styles/foundation.css:69`, keyframes.js `demo/styles/style.css:3`, fourier `web/src/style.css:3`, daraksha `src/styles.css:3`, gaggle `dashboard/src/style.css:3` and `dashboard/src/report/styles/kit.css:3`, slides `src/styles/index.css:13`, the tracker `admin/style.css:5`, speedtest `src/design/index.css:42`.

- **`@mkbabb/glass-ui/styles.css` is removed**, with the `dist/component-styles.css` file behind it. Use `@mkbabb/glass-ui/styles` and the per-part imports above.

  **Sites to change:** value.js deletes `demo/styles/foundation.css:70`.

- **Tailwind no longer needs to scan glass's files.** Each part's stylesheet carries its compiled utilities, so an `@source` line that points into `node_modules/@mkbabb/glass-ui/dist` can go.

  **Sites to change:** gaggle `dashboard/src/style.css:5`, `dashboard/src/report/styles/kit.css:9` and its prototypes; slides `src/styles/index.css:15`; the tracker `admin/style.css:7`; Home Assistant's block of 81 `@source` lines in `frontend/src/core/sheet.css:68-148`, with the route check in `frontend/src/core/glass_css_route.ts` that lists them.

- **Stylesheets reached by a `dist/` path have moved.** A part's sheet that sat at `dist/components/<part>/…`, or at `dist/<entry>.css`, is now `dist/styles/<entry>.css`, exported as `@mkbabb/glass-ui/styles/<entry>`. Import it through the export rather than the file path. The foundation's own files keep their paths. Two paths are removed outright: `dist/styles/glass-specular-track.css`, with the moving light, and `dist/components/tabs/styles/drag.css`, with the tab strip's drag.

  **Sites to change:** Home Assistant `frontend/src/core/sheet.css:23-66` (44 imports; `CENSUS.md` section 13 maps each to its new import, and lines 28 and 46 are deleted); the invitation `src/styles.css:11-14` (four part sheets; lines 5-10 are foundation files and stay).

### Motion helpers

- **`useSpringMount` is removed from `@mkbabb/glass-ui/motion`.** Nothing replaces it.

  **Sites to change:** none.

- **`useSelectionIndicator` is removed from `@mkbabb/glass-ui/motion-core`.** SegmentedTabs and the dock draw their selection mark with their own code now.

  **Sites to change:** none.

- **`useDockCtaReceive`, `DOCK_CTA_RECEIVE_BANDS` and `useLiquidReveal` are removed**, with their types and the dock's call-to-action seat stylesheet. `useDockCtaReceive` is gone from both `@mkbabb/glass-ui/motion` and `@mkbabb/glass-ui/dock`. Nothing replaces them.

  **Sites to change:** none.

- **The `vReveal` directive is removed** from the root and from `@mkbabb/glass-ui/motion-core`. Nothing replaces it; a page with its own entrance directive keeps it. Inside a deck, a slide's element still takes the deck's entrance when it carries `data-reveal` itself.

  **Sites to change:** none (slides' `v-reveal` is its own directive; atlas writes the deck's `data-reveal` by hand at `src/platform/chrome/masthead/GalleryMasthead.vue:58` and keeps working).

- **`useScrollChrome` changes state once per change of scroll direction**, and the change plays on one curve rather than following the scroll. Its `velocityGate` option is removed: collapse follows position alone. `styles/scroll-chrome.css` keeps its path.

  **Sites to change:** none.

- **`DISSOLVE_DIALECTS`, `dissolveDialect` and the types `DissolveDialect` and `DissolveDialectRow` are removed** from `@mkbabb/glass-ui/motion-core`. The table described dismissals the library does not build; the one it builds is the toast's vaporize, the `.glass-vaporize` class.

  **Sites to change:** none.

- **The constellation warp takes a spring.** `WARP_RESPONSE` and `WARP_ZETA` are removed from `@mkbabb/glass-ui/constellation`, `ConstellationWarpConfig`'s `response` and `zeta` give way to `spring`, a spring preset name, and the `--constellation-warp-response` and `--constellation-warp-zeta` knobs go with them.

  **Sites to change:** none.

### Press, hover and entrances

- **Controls no longer shrink when pressed.** `useLiquidPress` is removed from `@mkbabb/glass-ui/motion`, and the `tap-squish` class and the `--scale-press`, `--scale-press-sm` and `--scale-press-dock` tokens are gone with it. A press shows in the control's fill. Delete the class and the import; nothing else needs to change. The press curve `--spring-press` stays: the library times its own state changes with it.

  **Sites to change:** value.js `demo/palettes/inspector/PaletteInspector.vue:186` and `:292` (and its test that wraps it); speedtest `src/components/survey/SurveyReview.vue:108` and its `tap-squish` classes; atlas's `tap-squish` classes (`src/charts/frame/PlateDial.vue:94`, `PlateDock.vue:517`, `src/platform/chrome/dock/components/DockSearch.vue:101` and others); Home Assistant `frontend/src/tiles/chip.ts:34`; keyframes.js `demo/components/instrument/pane/channel-controls/EasingField.vue:40` and `:130`; gaggle's `--scale-press` lines in its prototypes.

- **The moving light is removed.** `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, the `.glass-specular-track` class and every `--glass-specular-*` token are gone. A rule that zeroed one of those tokens can be deleted.

  **Sites to change:** atlas `src/platform/chrome/dock/components/DockCrest.vue:74`; speedtest `src/features/speedtest/ui/CompleteBadge.vue:14`; Home Assistant `frontend/src/styles/tokens.css:58`, `:71`, `:72` with the tests and gate rows that read them; gaggle `dashboard/src/report/styles/page-seats.css:13-15` and its prototypes.

- **A Button no longer writes `--glass-btn-press-t`.** To react to a press, read the Button's `:active` state, and list the property your `:active` rule changes in that element's `transition`, so the press eases in rather than landing in one frame.

  **Sites to change:** value.js `demo/shared/ui/SwatchButton.vue:175`.

- **`.glass-capsule-hover` means something only on a dock seat.** The library writes it there and nowhere else, and on any other element it does nothing. Delete it where you added it yourself.

  **Sites to change:** keyframes.js `demo/components/instrument/pane/channel-controls/EasingField.vue:40`; Home Assistant corrects the comment in `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5`.

- **A hover no longer scales anything.** `--scale-hover` is removed.

  **Sites to change:** speedtest `src/design/index.css:316`.

- **The plate grain is gone**, with `--glass-grain-opacity` and `--glass-grain-engage-duration`. The paper grain is unchanged.

  **Sites to change:** value.js `demo/shell/dock/Dock.vue:546`; daraksha `src/scripture/HeadDock.vue:181` and `src/scripture/PhraseTray.vue:380`; slides `src/views/HomeView.vue:126` and `:147` (their fallbacks keep them painting until deleted).

- **Entrances fade and move once, with no blur and no squish.** These tokens are removed: `--lq-enter-blur`, `--glass-reveal-blur`, `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-tooltip-blur`, `--top-layer-enter-blur`, `--lq-stretch-x`, `--lq-stretch-y`, and, for a surface that already scales from its anchor, `--enter-overlay-slide` and `--enter-menu-slide`. The `.is-cel` class and its keyframes are gone too.

  **Sites to change:** daraksha `src/shell/Gloss.vue` (the stretch and slide lines, and the blur line on its `origin/master`); Home Assistant `frontend/src/styles/scale.css:9`; fourier `web/src/components/visualization/VisualizationView.vue:1373` (its fallback holds until deleted).

- **`--ease-cartoon-punch` is removed.** Read `--spring-present`.

  ```diff
  - transition: translate var(--duration-fast) var(--ease-cartoon-punch);
  + transition: translate var(--duration-fast) var(--spring-present);
  ```

  **Sites to change:** value.js `demo/palettes/inspector/PaletteInspector.vue:531`; keyframes.js `demo/scenes/spring/SpringPhysicsFacet.vue:532`.

- **Under reduced motion the library no longer stops animations it does not own.** An animation of yours that reads no motion token follows your own `@media (prefers-reduced-motion)` rule.

  **Sites to change:** each site reads its own animations under reduced motion on the release candidate.

### Focus rings

- **`--focus-ring-shadow`, `--shadow-focus-ring` and the `shadow-focus-ring` utility are removed.** Draw the ring as an outline in the focus ring's colour:

  ```diff
  - box-shadow: var(--focus-ring-shadow);
  + outline: var(--focus-ring-width) solid var(--focus-ring-color);
  + outline-offset: var(--focus-ring-offset);
  ```

  **Sites to change:** value.js `ConsoleRail.vue:410`, `SpectrumCanvas.vue:321`, `PointerDebugOverlay.vue:220`, `ColorComponentDisplay.vue:248`, `ColorSpaceSelector.vue:461`, `GradientEasingEditor.vue:376`; keyframes.js `SequenceLanes.vue:345`, `SpringHeatmap.vue:800`, `demo/styles/design-idioms.css:113` and the pattern in `test/demo/instrument/playback-ribbon-contract.test.ts:624`; gaggle `dashboard/proto/F3/style.css:48`. daraksha declares its own `--focus-ring-shadow` and needs no change. (Conditional: the offset token is the one the focus ring's lane declares; `.focus-ring` on the element is offered as the other form only if that lane draws `.focus-ring` from `--focus-ring-color`, since today it mixes its colour from the foreground.)

- **`--dock-ring` and `--dock-ring-color` are removed.** A dock seat's ring is the library's focus ring, coloured by `--focus-ring-color`.

  **Sites to change:** value.js moves its per-view ring colour from the inline `--dock-ring` at `demo/shell/dock/DockViewSelect.vue:132` to an inline `--focus-ring-color` on the same element, and deletes `demo/shell/dock/Dock.vue:572`; daraksha deletes `src/styles.css:128`. If the dock's `--dock-ring-width` and `--dock-ring-offset` go too, daraksha's `src/scripture/HeadDock.vue:205-206` follows.

### The dock

- **`DockBackgroundToggle` is removed**, with its `paused`, `pauseLabel` and `playLabel` props and its `update:paused` event. Wire any button to a Blob's or Aurora's `pause()` and `resume()`, or to its `v-model:paused`; inside a dock, use a `DockControl`.

  **Sites to change:** none.

- **`useDockSearch` is removed**, with `UseDockSearchOptions`, `UseDockSearchReturn` and the scroll options `collapseOnScroll`, `scrollContainer`, `chromeRef` and `scrollChrome`. Rank your search rows in your own code, in a command dialog or a field of your own.

  **Sites to change:** none.

- **`GlassDock` has no `#search` slot.** Put a search field in a seat of your own, or open your own search panel from a seat. The `--dock-search-*` tokens go with the slot.

  **Sites to change:** gaggle `dashboard/src/report/page/PageDock.vue:312` and `dashboard/src/report/page/dock/DockMain.vue:182`, with the rules in `dashboard/src/report/styles/dock.css:317-330` and the test lines `dashboard/scripts/test/report/rw10dock.test.ts:111` and `:120`; Home Assistant `frontend/src/styles/scale.css:148`. atlas's own search field reuses the class `dock-search-field` (`src/platform/chrome/dock/components/DockSearch.vue:101`) and loses the library's rules for it, so atlas reads it on the release candidate.

- **`useDockContext`, `provideDockContext` and `DOCK_CONTEXT_KEY` are no longer exported.** Inside a dock, read the context with `useOptionalDockContext`.

  **Sites to change:** none.

- **`./dock` no longer exports its internal types**: `DockAnchor`, `DockCollapse`, `DockExpandOn`, `DockProps`, `DockFaceDescriptor`, `DockFaceRegistration`, `DockCrossfadeContext`, `UseDockStateOptions`, `UseDockStateReturn`, `DockState`, `DockContext` and `DockOrientation`. Type a dock's props with `InstanceType<typeof GlassDock>["$props"]`, which needs no other package (or with `ComponentProps<typeof GlassDock>` from `vue-component-type-helpers`, if you have it), and its instance with `InstanceType<typeof GlassDock>`.

  **Sites to change:** keyframes.js `test/demo/app/dock-context-slot-resolution.test.ts:27`.

- **`DockLayerGroup` draws no switcher.** Its `showSwitcher`, `switcherPosition`, `motion` and `orientation` props are removed, and the `--dock-layer-switcher-*` tokens go with the switcher. Delete `:show-switcher="false"` where you set it. A layer group no longer loads the switcher's code.

  **Sites to change:** value.js `demo/shell/dock/Dock.vue:306`; daraksha `src/shell/SiteDock.vue:242` and `showSwitcher: false` in `test/glass-repro/dock-cutcap.ts:25` and `test/glass-repro/dock-press-scroll.ts:25`; Home Assistant `frontend/src/styles/scale.css:146-147`.

- **A link seat is a `DockControl` with `as-child` around your link; `DockControl`'s `as` is removed.** The control lends the link its seat, its focus and its current mark.

  ```diff
  - <DockControl as="a" :href="homeHref" aria-label="Home">…</DockControl>
  + <DockControl as-child aria-label="Home"><a :href="homeHref">…</a></DockControl>
  ```

  **Sites to change:** atlas `src/charts/frame/PlateReadingDock.vue:104-106`; fourier `web/src/components/layout/AppDock.vue:620-621` (`f62g`); the invitation `src/parts/SiteDock.vue:267-272`. (Conditional: this is form A, the census's proposal. If the lane takes form B, both `as` and `asChild` are removed, the row reads "`DockControl` always renders a button; a link seat is a link of your own", and the same three seats change.)

- **`DockControl` has no `type` prop.** The attribute passes through to its button, which stays `type="button"` unless you set one.

  **Sites to change:** none (value.js's `type="submit"` at `demo/shell/dock/layers/SlugEditLayer.vue:124` keeps working).

- **Every `DockControl` is a plate.** Its hover, press and current fills are the plate's, drawn on the control's `::before`. A rule of your own on a seat's `::before` now paints over the plate; move its colour to the plate's tokens.

  **Sites to change:** gaggle rewrites `dashboard/src/report/styles/dock.css:133` and its test `dashboard/scripts/test/report/rw4fix.test.ts:149`; daraksha (`src/scripture/HeadDock.vue:194-197`, `src/scripture/PhraseTray.vue:390`), gaggle (`dashboard/src/report/styles/dock.css:54`, `dashboard/src/report/kit/Switch.vue:221`), value.js (`demo/picker/controls/ComponentSliders/ConsoleRail.vue:401`, `:404`), the invitation, speedtest and slides read their seats on the release candidate. (Conditional: if the dock's `--dock-control-hover-bg`, `--dock-control-active-bg` and `--dock-control-press-bg` stay as the plate's inputs, daraksha's and gaggle's token lines keep working; if not, each moves to the plate's token.)

- **A dock that opens on a press no longer folds the moment focus leaves it.** It folds after its linger, like a dock opened by hover. To fold at once, call the dock's exposed `collapse()` from your own focus handler.

  **Sites to change:** none; atlas `src/charts/frame/PlateReadingDock.vue:63`, fourier `web/src/components/shared/StageDock.vue:91`, daraksha `src/scripture/PhraseTray.vue:235`, gaggle `dashboard/src/report/page/dock/DockMain.vue:135`, the invitation `src/parts/SiteDock.vue:257` and Home Assistant `frontend/src/tiles/shell_dock.ts:243` read their press-opened docks on the release candidate.

- **`GlassDock`'s `collapse` and `fitContent` have new defaults.** A dock that relies on today's defaults says so: `collapse="closed"` and `:fit-content="false"`.

  **Sites to change:** daraksha adds `collapse="closed"` to `src/shell/SiteDock.vue:234` and its two repro harnesses; atlas (`src/charts/frame/PlateControls.vue:151`, `PlateDock.vue:453`, `PlateReadingDock.vue:63`, `src/charts/scene/StickyScene.vue:177`, `src/interaction/EntityDetail.vue:795`, `src/platform/chrome/dock/Dock.vue:589`, `:681`), daraksha (`src/scripture/HeadDock.vue:86`, `src/shell/ControlsSeat.vue:181`), slides (`src/deck/DeckView.vue:144`), speedtest (`src/components/Dock.vue:256`, `src/components/survey/SurveyResultDock.vue:38`) and keyframes.js's five test docks add `:fit-content="false"` where they keep today's width. (Conditional: the lane states the new values; the rows above assume `collapse: false` and `fitContent: true`.)

- **`GlassDock`'s `shape` is removed**, with its `"rounded"` and `"card"` values and the `--dock-card-radius` and `--radius-dock-card` tokens. Every dock is a stadium.

  **Sites to change:** fourier `web/src/components/visualization/AnimationControls.vue:395` (both refs; a radius of its own keeps its corner); every `shape="pill"` can be deleted (atlas six docks, the sci dashboards ten, Home Assistant `frontend/src/tiles/shell_dock.ts:247`, fourier `web/src/components/layout/AppDock.vue:610`, gaggle ten, the invitation two, speedtest one). (Conditional: one planned fold still uses `card` for the dock's hub; the lane reconciles it first, and may keep `shape` at its one value.)

- **`GlassDock`'s `hoverIntent` is removed.** Set the hover intent with the `--dock-intent` token on the dock.

  **Sites to change:** atlas `src/charts/frame/PlateDock.vue:453` (`:hover-intent`). (Conditional: written only if the lane folds the prop into the token.)

- **`--dock-morph-t` is removed.** Read `--dock-expand-t`: 1 open, 0 folded, moving with the plate through every fold and unfold. Since 11.3.0 the dock writes it on its own element's `style` when it mounts, at every rest and on every frame of a fold or an unfold, so a script reads it where it read `--dock-morph-t`, with no class check:

  ```diff
  - const open = !dock.classList.contains("collapsed");
  - const m = parseFloat(dock.style.getPropertyValue("--dock-morph-t"));
  - const t = dock.hasAttribute("data-morphing") ? (open ? m : 1 - m) : open ? 1 : 0;
  + const t = parseFloat(dock.style.getPropertyValue("--dock-expand-t"));
  ```

  `--dock-morph-t` ran from 0 to 1 on each fold and each unfold; `--dock-expand-t` runs from 0 to 1 as the dock opens and from 1 to 0 as it folds. So a rule that read `var(--dock-morph-t)` while the dock opens reads `var(--dock-expand-t)`, and a rule that read it while the dock folds reads `calc(1 - var(--dock-expand-t))`. A value you set on `--dock-morph-t` yourself now feeds only your own rules; write the number you meant there. On 11.2.0, `--dock-expand-t` comes from the dock's stylesheet and is not on the element's `style`, so make the switch on 11.3.0 or later.

  **Sites to change:** atlas deletes `src/platform/chrome/dock/Dock.css:109` and writes `:119` and `:123` at their rest values, `70%` card and a rim of `1` (on `--dock-expand-t` its folded rest would paint 62 % card and a half rim), and in `src/platform/chrome/dock/composables/useRailPosture.ts` reads `--dock-expand-t` from the root's style in place of `:38-42` and deletes the size-scale product at `:43-51` (from 11.3.0 the dock has no size scale and never writes `--dock-region-shift`, so that branch no longer runs); daraksha reads `--dock-expand-t` at `src/shell/SiteDock.vue:100` in place of `:99-101`; gaggle writes `dashboard/src/report/styles/dock.css:79` on `var(--dock-expand-t)` and `:89` on `calc(1 - var(--dock-expand-t))`, which gives its leaving face the same opacity as today at every point of a fold, and records `--dock-expand-t` in `dashboard/scripts/capture/rw6-fold.mjs:56`. (Conditional: written for 11.3.0's dock, which writes the number on its element. If 12.0.0's dock derives the value in CSS instead, it registers `--dock-expand-t` as a `<number>` and this row says to read it with `getComputedStyle(dock)`.)

- **The dock no longer writes `--dock-expanded-px`, `--dock-collapsed-px` or `--dock-plate-cross-px`.** Since 11.3.0 the dock's own element takes the size of the posture it rests in on the frame the posture changes, and the plate paints the fold inside it, so those names only copied the element's box. Measure the element with `getBoundingClientRect()` or a `ResizeObserver` and keep the open and folded widths yourself: each is read while the dock rests in that posture, and through a fold you have the one you kept and the one the element now has.

  **Sites to change:** atlas deletes `src/platform/chrome/dock/composables/useRailPosture.ts:43-51`, its only reader of the two widths, with the size-scale product (the row above); daraksha reads the two widths at `src/shell/SiteDock.vue:105` from the dock's own box, keeping the open width while the dock is open and the folded width while it is folded.

- **The dock's internal custom properties are private.** Thirty-eight `--dock-*` values the dock computes for its own rules (among them `--dock-cross`, `--dock-pitch`, `--dock-run-inset` and the `--dock-vertical-accent-*` knobs) are no longer public; `CENSUS.md` section 2c lists them.

  **Sites to change:** none.

- **`DockSeparator`'s `anchor` is removed.** Nothing replaces it.

  **Sites to change:** none.

- **`GlassDock` no longer exposes `graspHeld`.** Read `isHeld`.

  **Sites to change:** keyframes.js `test/demo/app/dock-context-slot-resolution.test.ts:120` and `:125`.

- **`Popover`'s `keepDockOpen` is removed.** A Popover opened from a dock's seat now holds the dock open by itself, so delete `keep-dock-open`.

  **Sites to change:** the sci dashboards `dashboards/svf/tool/docks/ChangesPopover.vue:51`, `dashboards/svf/tool/docks/ToolDocks.vue:294` and `:391`; fourier `web/src/components/equation/EquationTools.vue:63`, `web/src/components/layout/AppDock.vue:716`, `web/src/components/auth/UserSlugBar.vue:377`; daraksha `src/scripture/TextSeat.vue:62`; gaggle `dashboard/src/report/page/DockChapters.vue:28`, `DockSheets.team.vue:32`, `dashboard/src/report/page/dock/DockLevels.vue:37`.

- **`GlassDock`'s `backgroundCanvas` is removed.** The dock samples no canvas; it reads the ground under it.

  **Sites to change:** value.js `demo/shell/dock/Dock.vue:302`.

- **Four dock tokens are removed**: `--dock-plate-collapsed-tier`, `--dock-icon-padding`, `--dock-open-pitches` and `--dock-open-seat`. A seat's padding follows the dock's one base size.

  **Sites to change:** value.js `demo/shell/dock/ActionBarToggle.vue:168`; daraksha `src/scripture/HeadDock.vue:192` and `src/shell/SiteDock.vue:376`; slides `src/deck/DeckView.vue:248` and `src/decks/parkway-lab/theme.css:42`; atlas `src/platform/chrome/dock/Dock.css:223`; Home Assistant `frontend/src/tiles/css/tabs.css:62` and `:69`, with its tests that read them. The three that set `--dock-icon-padding` (value.js, daraksha's `HeadDock.vue:192`, slides' `DeckView.vue:248`) read their seats on the release candidate and set the base size if the padding moved.

- **The cut cap is gone**: the plate is a full capsule at every rest. `--dock-cap-rest`, `--dock-cap-cut`, the `gl-dock-cap-*` keyframes and the `--dock-run` scroll timeline are removed. The other `--dock-run-*` tokens are unchanged.

  **Sites to change:** gaggle `dashboard/src/App.vue:175` on its `tranche-c` line.

### Parts

- **`SegmentedTabs` no longer follows a drag**; a tap or the arrow keys select. Its `motion` prop, which on the tabs only chose whether the drag ran, is removed.

  **Sites to change:** none set `motion`. Every SegmentedTabs loses its drag: atlas, the sci dashboards, Home Assistant (`frontend/src/tiles/schedule/figure.ts:267`), value.js, keyframes.js, fourier, the tracker and speedtest. Home Assistant's `drag.css` import is under Stylesheets. (Conditional: an affordance rule keeps a drag where the host opts in; if that stands, this row becomes an opt-in prop instead.)

- **`SegmentedTabs` folds to its Select whenever the strip does not fit its own box, by default.** The `breakpoint` option of `responsive` is removed. A strip that must never fold sets `:responsive="false"`.

  **Sites to change:** keyframes.js deletes `breakpoint` at `demo/components/EasingCatalogue/EasingCatalogue.vue:302`; atlas, the sci dashboards, Home Assistant, value.js, fourier, the tracker and speedtest read their nineteen strips on the default on the release candidate.

- **A horizontal `LabeledField` stacks when the field, not the window, is narrower than 36rem.** The same holds for a `LabeledInput`, `LabeledSwitch` or `LabeledSlider` given `layout="horizontal"`, which pass it on to their field.

  **Sites to change:** none; fourier reads the six horizontal switches in its export dialog (`web/src/components/visualization/ExportModal.vue:107-112`), which now stack whenever the dialog is under 36rem, and Home Assistant its witness board's horizontal card (`tests/frontend/e2e/witness/r13/board/scenes.ts:25`, `:65`), on the release candidate.

- **`Slider`'s `loupe` is removed.** A held slider shows its expanded view.

  **Sites to change:** none (Home Assistant's and daraksha's tests that count `.glass-loupe` keep passing).

- **`--slider-touch-target` is removed.** A slider's coarse hit area is the shared hit slop around the slider.

  **Sites to change:** Home Assistant `frontend/src/styles/scale.css:64`, `:169` (with `frontend/scripts/codegen-scale.ts:73`, its gate row and its tests); value.js `demo/picker/controls/ComponentSliders/ComponentSliders.vue:371-372`, `demo/styles/foundation.css:489-491`, `demo/workbenches/generate/GenerateControls.vue:493-495`; keyframes.js `demo/styles/playback-idiom.css:152`; fourier `web/src/components/shared/FourierTimeline.vue:299` and `web/src/components/visualization/AnimationControls.vue:683` (`f62g`).

- **`PagerDots` always windows its dots to the seat, and `windowFit` is removed.** The accessible name carries the count.

  **Sites to change:** daraksha `src/pages/PortraitsPage.vue:562`.

- **`Chip` takes booleans in place of `mode`.** `data-mode` on the chip becomes `data-selectable`, `data-removable` or `data-action`, and the `ChipMode` type is removed. `@remove` fires after the chip's leave transition, up to 0.15 s after the click.

  ```diff
  - <Chip mode="selectable">Recent</Chip>
  + <Chip selectable>Recent</Chip>
  ```

  **Sites to change:** value.js `SearchFilterBar.vue:53`, `TagChipSet.vue:21`, `EasingSpecimenStrip.vue:113`, and its tests that select `button[data-mode=selectable]` (`demo/test/palettes/checkbox-contract.test.ts:40`, `demo/test/palettes/ss8-b10-browse.test.ts:217`); gaggle `dashboard/src/components/ItemFilters.vue:22`, `:32`, `:45` on its `tranche-c` line; speedtest `src/components/survey/SurveyField.vue:91`, `:110`, `:120`; Home Assistant's witness board, which mounts the chip through `h()` with `mode: "selectable"` (`tests/frontend/e2e/witness/r13/board/u2_marks.ts:131`), writes `selectable: true`.

- **`Command` is always rendered.** Its `open` and `defaultOpen` props and its `update:open` event are removed; the Dialog or Popover that holds it owns open. `CommandList` no longer emits `escapeKeyDown`, `pointerDownOutside`, `focusOutside` or `interactOutside`, and `CommandDialog` emits one `update:open`, the Dialog's. An inline Command no longer hides the rest of the page from assistive technology.

  **Sites to change:** fourier `web/src/components/paper/search/PaperSearchModal.vue:92-93`.

- **`DialogContent`'s `scroll` is removed.** Every Dialog fits the viewport and scrolls its body.

  **Sites to change:** value.js `FlagReportDialog.vue:14`, `MigratePalettesDialog.vue:14`; keyframes.js `demo/app/dock/menu/KeyboardShortcutsModal.vue:91`; fourier `GalleryCardModal.vue:121`, `ExportModal.vue:93`, `FullscreenViewer.vue:119` (it opted out of scrolling, so fourier also reads it on the release candidate); daraksha `src/portraits/PortraitsGallery.vue:92` and the `scroll: true` in `src/veil/pages/Leaf.vue:70`'s `v-bind` object; gaggle `dashboard/src/report/page/PopupHost.vue:115`; the tracker `admin/parts/ReplyEditor.vue:67`.

- **`SheetContent`'s `side` takes `start` and `end`** in place of `left` and `right`, so a sheet follows the page's direction. `top` and `bottom` are unchanged, and the default is `end`.

  **Sites to change:** atlas `src/filter/ui/FilterPanel.vue:474`, `src/interaction/EntityDetail.vue:765` (`:455` on its figures line), `src/platform/provenance/DataViewerRoute.vue:361`; value.js `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6`; keyframes.js `demo/components/instrument/pane/ControlsPaneWrapper.vue:672`, the `sheetSide` computed that returns `"right"` to the `:side` at `:252`; daraksha `src/palette/PickerDrawer.vue:95`; gaggle `dashboard/src/App.vue:108`, `dashboard/src/parts/ItemSheet.vue:87`, `dashboard/src/shell/FeedSheet.vue:26`, `dashboard/src/views/gaggle/SendsDrawer.vue:108` and its seven prototype sheets (`dashboard/proto/F0/App.vue:332`, `F1/App.vue:795`, `F5/App.vue:576`, `F6/RecordSheet.vue:26`, `M/App.vue:960`, `R/page/Page.vue:1132`, `kit/Specimen.vue:619`); speedtest `src/components/dashboard/ResultDetailSheet.vue:27`.

- **The library's parts take the page's direction where they are mounted.** To keep a part left-to-right inside right-to-left text, set `dir="ltr"` on a wrapper. A carousel snaps on the inline axis.

  **Sites to change:** none; daraksha and the invitation read their parts inside Arabic and Urdu text on the release candidate (daraksha's two docks there already set `dir="ltr"`).

- **Menu rows are 32 px tall on a fine pointer**, with a 44 px hit area on a coarse one.

  **Sites to change:** none.

- **`SelectTrigger` sizes to its content.** Add `class="w-full"` where a full-width trigger is meant; inside a `LabeledField` it still fills.

  **Sites to change:** each site reads its Select triggers on the release candidate.

- **`EasingCurve`'s `travel` is removed.** The marker sits on the stroke at `progress`.

  **Sites to change:** none.

- **`DarkModeToggle`'s `disableTransitions` is removed**, with `useGlobalDark().disableTransitions` and `setDisableTransitions()`. Every theme change is one crossfade. To keep an element's own transition running through it, mark the element `data-allow-motion`.

  **Sites to change:** atlas `src/platform/chrome/dock/components/DockThemeToggle.vue:29`; the tracker `admin/App.vue:54`.

- **`HandMark` and `@mkbabb/glass-ui/handmark` are removed.** Use `TextMark` from `@mkbabb/glass-ui/text-mark`, which draws the underline and the highlight; the strike and the ring have no successor. `color` becomes the `--mark-ink` token and `weight` the `--mark-weight` token, set on the mark or an ancestor. `trigger` is gone, since a TextMark draws when any part of it comes into view; `seed` and `play()` are gone too. `--hm-ink` becomes `--mark-ink` and `--hm-band` becomes `--mark-band`. The pen functions (`handLine`, `handRing`, `handBand`, `strokeRibbon`, `minJerk`, `markDuration`, `serialize`, `SHAPES`) have no successor; a page that draws its own strokes keeps a copy of them.

  ```diff
  - import { HandMark } from "@mkbabb/glass-ui/handmark";
  + import { TextMark } from "@mkbabb/glass-ui/text-mark";
  - <HandMark shape="underline" color="var(--ncsu-red)" trigger="in-view">get online</HandMark>
  + <TextMark shape="underline" style="--mark-ink: var(--ncsu-red)">get online</TextMark>
  ```

  **Sites to change:** atlas `src/charts/frame/PlateReading.vue:95`, `src/editorial/CrownFigure.vue:150`, `src/editorial/DashboardHero.vue:456`, `src/editorial/EssayTitle.vue:77` and `:78` (each drops `trigger`), the pen in `src/charts/glyph/InkStroke.vue:12`, and `--hm-ink` at `src/design/tokens/color.css:641`; the sci dashboards `dashboards/home/HomeView.vue:43` (drops `trigger`, moves `color` to `--mark-ink`), `--hm-ink` at `dashboards/sci/DashboardBody.vue:276`, and the tests that match `<HandMark` or `.hm-ink`.

- **`MetricStack` and `MetricRow` are removed from `@mkbabb/glass-ui/metric`.** A stack of labelled readings is a composition of its page; copy the two components, with their part of `metric/styles.css`, into your source. `Metric`, `coalesceMetric` and `metricPolarity` stay.

  **Sites to change:** gaggle `dashboard/src/roles/total/NowView.vue:11`; the tracker `admin/pages/MessagesPage.vue:10` and `admin/pages/RepliesPage.vue:9`. (Conditional: kept only on the owner's word.)

- **`@mkbabb/glass-ui/sidebar` is removed.** Its helpers live in the library's demo. Copy `useSidebarState`, its types and the tree index it uses into your source.

  **Sites to change:** fourier `web/src/components/paper/PaperView.vue:12` and `web/src/components/paper/paperToc.ts:25`. (Conditional: `useSidebarState` keeps its export only on the owner's word.)

- **The glass rung classes no longer set `position: relative` or a corner** (`.glass-wash`, `.glass-quiet`, `.glass-resting`, `.glass-floating`, `.glass-overlay`, `.glass-card`). An element of yours that relied on them adds `position: relative`, and its radius, itself.

  **Sites to change:** speedtest, slides, value.js, fourier, keyframes.js and atlas read their rung elements on the release candidate.

- **On a coarse pointer a control's 44 px target is a hit area around it, not its size.** Button, SelectTrigger, SegmentedTabs, Timeline, ExpandableContainer's toggle and SortableList's handle no longer take a 44 px minimum width and height under `(pointer: coarse)`. Each keeps the size its own tokens give it, and a centred hit area of at least 44 px in each axis takes the touch. The size tokens still grow on a coarse pointer, so a control sized by them stays at least 44 px tall. A layout that made room for a 44 px box around a smaller control reads the control's own size again.

  **Sites to change:** none; fourier reads `web/src/components/shared/NotFoundCard.vue:126-130`, whose link bleed is measured from the 44 px coarse box, and its Like button (`web/src/components/gallery/GalleryCardModal.vue:269`), keyframes.js its copy button (`demo/components/CopyButton/CopyButton.vue`), and every site its touch layouts, on the release candidate.

- **In a glass part's `class`, a shorthand passed after a longhand of the same family now overrides it** (`px-2 p-4` gives `p-4`).

  **Sites to change:** each site reads its parts on the release candidate.

### FourierField's maths

- **`@mkbabb/glass-ui/fourier-math` is removed, and `@mkbabb/glass-ui/fourier-field` no longer exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`.** FourierField draws through `@mkbabb/fourier`; use its functions directly. The library's terms run in frequency order (0, +1, −1, +2, −2, …), and the package's `evaluateAt` and default `chainAt` sum in amplitude order, so ask `chainAt` for frequency order to get the same truncated sums:

  | removed | from `@mkbabb/fourier` |
  | --- | --- |
  | `dftFromPoints(points)` | `spectrumOf(flat, Math.floor(points.length / 2))`, with the points as one flat `Float64Array`; a `Spectrum` in the same frequency order (for an even count its last slot, −N/2, holds zero) |
  | `partialSumAt(components, t, k)` | the last pair of `chainAt(spectrum, t, k, { order: "frequency" })` |
  | `positionsAt(components, t, k)` | `chainAt(spectrum, t, k, { order: "frequency" })`, the same points as a flat `Float64Array` |
  | `type BasisComponent` | `import type { BasisComponent } from "@mkbabb/fourier"` |

  `toComponents` sorts by amplitude and `fromComponents` forgets order, so neither stands in for a frequency-ordered list; a list kept in another order is summed by your own loop.

  **Sites to change:** none.

### The aurora

- **The palette maths moves to `@mkbabb/glass-ui/aurora-palette`.** `deriveAurora` and `paletteToCssGradient` live there, in a module with no renderer and no shader; `@mkbabb/glass-ui/aurora` no longer exports them.

  ```diff
  - import { deriveAurora, paletteToCssGradient } from "@mkbabb/glass-ui/aurora";
  + import { deriveAurora, paletteToCssGradient } from "@mkbabb/glass-ui/aurora-palette";
  ```

  **Sites to change:** value.js `demo/app/composables/boot/useAtmosphere.ts:26-28` (`resolveRenderMode` stays on `./aurora`) and `demo/app/composables/boot/seeded-ground.ts:30`; speedtest `src/config/auroraConfig.ts:3`.

- **The aurora's mediums are renamed after how they lay colour down**: `pastel` and `crayon` become `chalk`, `watercolor` becomes `wash`, `oil` and `vangogh` become `dab`, `oil-pastel` becomes `stick`, and `kuwahara` becomes `knife`. `metal` and `metal-gradient` become `{ medium: "knife", finish: "metal" }`. The config is now the atoms shape, so `resolveAtoms`, `configToAtoms`, `DEFAULT_ATOMS` and the atoms types are removed, along with `vividness`, `DEFAULT_VIVIDNESS`, `VIVID_TARGET`, `huePath` and `AuroraHuePath`. A config that spread `resolveAtoms({ … })` lists those atoms in the config itself: `...resolveAtoms({ motion: "drifting" })` becomes `motion: "drifting"`. `PAPER_WASH_GROUND` keeps its name.

  **Sites to change:** value.js `demo/app/composables/boot/atmosphere-calibration.ts:55` and `demo/scenes/atmosphere/AuroraPane.vue:78-83`; keyframes.js `demo/app/hero/HeroAurora.vue:69` and `:172`; gaggle `dashboard/src/field.ts:1` and `:20`; atlas `src/platform/chrome/background/composables/useAuroraConfig.ts:32`. (Conditional: the names come with the aurora's design, which may change them before it builds.)

### Tokens, classes and attributes

- **The overlay entrance attribute is `data-glass-reveal`**, with the same values (`menu`, `tooltip`, `overlay`). If an element of your own took the library's entrance by writing `data-reveal`, write `data-glass-reveal`. A `[data-reveal]` rule of your own no longer reaches the library's panels. A deck's own `data-reveal` entrance is unchanged.

  **Sites to change:** fourier `web/src/components/paper/search/PaperSearchDropdown.vue:191` and `web/e2e/f-w14-uia-r2.spec.ts:200`.

- **`--z-fullscreen` and `--z-index-fullscreen` are removed.** An overlay opened inside an expanded `ExpandableContainer` portals into it.

  **Sites to change:** none (atlas's `var(--z-fullscreen, 150)` at `src/charts/frame/ChartFrame.css:493` falls back and can be deleted).

- **Five material tokens are removed**: `--dock-fg-on-aurora`, `--glass-veil-ink`, `--glass-backdrop-luma` (with `--glass-backdrop-luma-knee`), `--control-surface-blur` and `--input-on-glass`. `--ink-perimeter` keeps its name and changes what it holds. A rule that set a removed token does nothing and can be deleted; a rule that reads one moves to its successor in the material's token table.

  **Sites to change:** value.js `demo/shared/ui/api-status/ApiStatusChip.vue:67`, `demo/shell/dock/Dock.vue:220`, `demo/styles/shell.css:367`, `demo/workbenches/generate/GenerateControls.vue:449`, `demo/styles/utils.css:166` and the tests that read `--glass-veil-ink`; daraksha `src/scripture/HeadDock.vue:202`, `src/scripture/PhraseTray.vue:395`; Home Assistant `frontend/src/styles/tokens.css:27`, `:33`, `:56`, `:84`, `frontend/src/tiles/css/plate.css:22` and its tests; gaggle `dashboard/src/report/styles/dock.css:73` and its prototypes; slides `src/decks/parkway-lab/theme.css:41`, `:61`; the tracker `admin/style.css:114`, `:168`; atlas `src/design/tokens/elevation.css:130`; the invitation `src/styles.css:1787`, `:1831` (`:1645`, `:1689` on its `text-1205` line). (Conditional: the successor names come with the material's spec, and `backdropMode`'s values follow its route.)

- **`--radius` is removed, and the library no longer overrides Tailwind's radius and shadow scales.** Read the role token you mean (`--radius-button`, `--radius-card`). `rounded-lg` now paints Tailwind's 8 px rather than 10 px, and `shadow-sm` through `shadow-2xl` paint Tailwind's shadows; the library's own are its role tokens, such as `--shadow-card`, `--shadow-elevated` and `--shadow-modal`.

  **Sites to change:** fourier `web/src/components/visualization/ContourEditorCanvas.vue:942`. daraksha points its eight shadow roles (`src/styles.css:36-47`, which rest on the library's `--shadow-sm` and `--shadow-md`) at a shadow of its own. fourier (`PaperTocBar.vue:453`, `PaperTocTree.vue:193`, `:207`, `PaperWindowSection.vue:113`), value.js (`CurrentPaletteEditor.vue:342`, `MiniColorPicker.vue:10`, `GradientCodeEditor.vue:120`, `demo/app/embed/EmbedPicker.vue:113`), speedtest (`SubnetAddDialog.vue:26`, `DistributionChart.vue:24`, `DashboardMapControls.vue:33`, `useEChartsTheme.ts:176`), keyframes.js (`demo/scenes/cube/CubeTarget.vue:96`, `demo/scenes/square/SquareScene.css:218`), atlas (`src/platform/chrome/shell/SiteShell.vue:147`) and Home Assistant (`frontend/src/tiles/css/slide.css:188`) read those lines on the release candidate. atlas's `var(--radius, 6px)` falls back; Home Assistant and the tracker declare their own `--radius`; slides declares its own scale and changes nothing.

- **`--radius-panel`, the `rounded-panel` utility and `--radius-strip` are removed.** Read `--radius-card` for a plate, or `--radius-button` for a panel inside one.

  **Sites to change:** atlas `src/interaction/HoverCard.vue:1191`, `src/platform/provenance/VizAppendixDock.vue:389`; Home Assistant `frontend/src/tiles/css/home.css:49` and `frontend/src/styles/scale.css:123`; value.js `demo/picker/controls/ComponentSliders/ComponentSliders.vue:29`, `demo/styles/foundation.css:453` and about a dozen other components; keyframes.js `demo/app/embed/EmbedCube.vue:442`; fourier `web/src/components/equation/ConvergencePlot.vue:873`, `web/src/components/equation/EquationView.vue:994` and three e2e tests.

- **The library no longer declares `--radius-xl`.** `rounded-xl` is Tailwind's 0.75rem, the same 12 px.

  **Sites to change:** none; value.js reads `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:298` and daraksha its two e2e probes (`e2e/rounding.spec.ts:45`, `e2e/veil-round.spec.ts:77`) on the release candidate.

- **`--control-pill-h` is renamed `--control-h-md`.**

  **Sites to change:** value.js `e2e/smoke/a11y-control-targets.spec.ts:293` and `e2e/smoke/mobile/a11y-control-targets.spec.ts:257`.

- **A plate's padding is set from its corner and is constant for its role** (a Sheet pads 20 px at a phone width, a toast 12 px). `--type-display-1` floors at 2.058rem.

  **Sites to change:** none; atlas, value.js and gaggle read their display headings at phone widths, and every site its plates, on the release candidate.

- **`--glass-fill-tinted` is declared on the glass atom and the chip only.** Reading it elsewhere reads nothing.

  **Sites to change:** none.

- **These utility classes are removed**: `.popover-content`, `.ios`, `.input-pill`, `.glass-top-layer`, `.gold-shimmer`, `.hover-lift`, `.liquid-stage`, `.motion-calm` and `.preserve-3d`. For `preserve-3d`, use Tailwind's `transform-3d`. If your page writes `ios` on `<html>` so that iOS does not zoom into a small field on focus, copy the rule into your own stylesheet:

  ```css
  .ios input,
  .ios select,
  .ios textarea,
  .ios [contenteditable] {
      font-size: max(1rem, 1em);
  }
  ```

  **Sites to change:** keyframes.js copies the `.ios` rule above into its own sheet, since it writes `ios` on `<html>` (`demo/utils/iosTextEntry.ts:16`) and its own rule covers `.kf-text-entry` alone (`demo/styles/style.css:300`); keyframes.js replaces `preserve-3d` with `transform-3d` on its cube (`demo/scenes/cube/CubeTarget.vue:29`, `:34`, `:49`, `:66`, `:67`, `:70`, `:81`); speedtest moves its `.input-pill` rules (`src/components/survey/SurveyStep.vue:157-172`) onto a field class of its own; fourier drops `.popover-content` from its spec's selector (`web/e2e/f-w14u-gallery.spec.ts:389`).

- **`--configurator-stage-min` is removed.** The Configurator's stage gives way to its controls.

  **Sites to change:** none.

### Types and entries

- **`SurfaceDecoration` is imported from `@mkbabb/glass-ui/axes`.** `ProgressOrientation` and `ScrollProgressRimOrientation` become `Orientation` from `@mkbabb/glass-ui/axes`; `SegmentedTabsActivation` becomes `TabActivation` from `@mkbabb/glass-ui/tabs`; `AuroraHarmony` becomes `ColorHarmony` from `@mkbabb/glass-ui/color`.

  **Sites to change:** atlas `src/editorial/story-card.ts:1`; value.js `demo/scenes/atmosphere/aurora-harmony-stops.ts:25` and `demo/scenes/atmosphere/AuroraPane.vue:27-28`.

- **`resolveCanvasColor` is removed from the root.** Use `resolveTokenColor` from `@mkbabb/glass-ui/color`, which now returns `rgb()` or `rgba()` for any token.

  ```diff
  - import { resolveCanvasColor } from "@mkbabb/glass-ui";
  + import { resolveTokenColor } from "@mkbabb/glass-ui/color";
  ```

  **Sites to change:** keyframes.js `demo/scenes/amiga/utils.ts:2` and `:39`, and the two tests that mock it.

- **`stepField` requires its random source.** Pass `mulberry32(seed)`.

  **Sites to change:** none.

### The package

- **The supported browsers are Chrome and Edge 123, Firefox 120, and Safari and iOS 17.5.**

  **Sites to change:** none; a site that serves older browsers reads the release candidate there.

- **Dark mode is the `.dark` class alone.** The library no longer writes `color-scheme` on `<html>`; `.dark` sets it.

  **Sites to change:** none.

- **`text-sm` and `text-xs` are Tailwind's again.** The theme no longer clears them, so a `text-sm` class paints 14 px rather than inheriting its size.

  **Sites to change:** keyframes.js `demo/components/instrument/keyframes/CSSCodeEditor.vue:59`; fourier `web/src/components/admin/AdminTokens.vue:135` and `:154` (or move each to the glass type scale).

- **The peers change.** `tw-animate-css` is no longer a peer; `@vueuse/core` is a required peer; the `vue` peer is `^3.5.25`; `typescript` is an optional peer at `>=6.0`.

  **Sites to change:** each site installs what its lockfile lacks.

- **The brand faces load by URL.** `@mkbabb/glass-ui/styles/fonts` points at `@mkbabb/glass-ui/fonts/*` with `font-display: swap` rather than inlining every face, and the fallback families are per platform. A font stack that names `"Plus Jakarta Sans Fallback"` names the new families or reads `--font-sans`.

  **Sites to change:** speedtest `src/design/tokens.css:57`; value.js reads its font plugin (`plugins/vite-defer-glass-fonts.ts`), which rewrites the inlined faces, on the release candidate.

- **Installing from a git URL no longer builds `dist/`.** Install from the registry.

  **Sites to change:** none.

### Names removed in earlier majors, recorded here

Each of these left the package in an earlier major without a migration line. None has a successor. Each row goes into the section of the major that removed it.

- `useDockFission` and `critical-partition`: under 7.0.0.
- `useLiquidSpine` and `docs/canon/primitives.json`: under the major that first shipped without them.

`useBloomUp` (8.0.0) and `useDockContextSilhouette` (never exported) already have their lines.

**Sites to change:** none.
