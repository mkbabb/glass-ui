# MIGRATION rows for 12.0.0 (draft)

Drafted 2026-12-05 by the 12.0.0 removals census against release/11.2.0 at `544f552aa`. The evidence for every row, with the grep lines per site and ref, is in `CENSUS.md` beside this file.

How to carry these rows:

- The section below is written in the package's `MIGRATION.md` form, ready to land under `## 12.0.0` with the release. Each lane takes the rows for the names it removes.
- Each bullet ends with a **Sites to change** line naming the sites whose code changes, with the file and line at the ref the census read. Those lines feed the site messages and are cut from the published guide.
- Seven rows are conditional, and each says so in its Sites line: DockControl's `as` (the census proposes keeping it), the press curve `--spring-press` (proposed kept, so no row unless it goes), the move of `MetricStack` (proposed struck), `./sidebar` (two forms), the SegmentedTabs drag (the affordance precept keeps an opt-in drag; settle before building), `backdropMode`'s values (they follow the material's route) and the material tokens' successors (they come with the material's spec). A prop the shared easing picker drops is not named yet.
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

- **The `vReveal` directive is removed** from the root and from `@mkbabb/glass-ui/motion-core`. Nothing replaces it; a page with its own entrance directive keeps it.

  **Sites to change:** none (slides' `v-reveal` is its own directive).

- **`useScrollChrome` changes state once per change of scroll direction**, and the change plays on one curve rather than following the scroll. Its `velocityGate` option is removed: collapse follows position alone. `styles/scroll-chrome.css` keeps its path.

  **Sites to change:** none.

- **`DISSOLVE_DIALECTS`, `dissolveDialect` and the types `DissolveDialect` and `DissolveDialectRow` are removed** from `@mkbabb/glass-ui/motion-core`. The table described dismissals the library does not build; the one it builds is the toast's vaporize (`.glass-vaporize`, `VAPORIZE_CONSTANTS`).

  **Sites to change:** none.

- **The constellation warp takes a spring.** `WARP_RESPONSE` and `WARP_ZETA` are removed from `@mkbabb/glass-ui/constellation`, and `ConstellationWarpConfig`'s `response` and `zeta` give way to `spring`, a spring preset name.

  **Sites to change:** none.

### Press, hover and entrances

- **Controls no longer shrink when pressed.** `useLiquidPress` is removed from `@mkbabb/glass-ui/motion`, and the `tap-squish` class and the `--scale-press`, `--scale-press-sm` and `--scale-press-dock` tokens are gone with it. A press shows in the control's fill. Delete the class and the import; nothing else needs to change.

  **Sites to change:** value.js `demo/palettes/inspector/PaletteInspector.vue:186` and `:292` (and its test that wraps it); speedtest `src/components/survey/SurveyReview.vue:108` and its `tap-squish` classes; atlas's `tap-squish` classes (`src/charts/frame/PlateDial.vue:94`, `PlateDock.vue:517`, `src/platform/chrome/dock/components/DockSearch.vue:101` and others); Home Assistant `frontend/src/tiles/chip.ts:34`; keyframes.js `demo/components/instrument/pane/channel-controls/EasingField.vue:40` and `:130`; gaggle's `--scale-press` lines in its prototypes.

- **The moving light is removed.** `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, the `.glass-specular-track` class and every `--glass-specular-*` token are gone. A rule that zeroed one of those tokens can be deleted.

  **Sites to change:** atlas `src/platform/chrome/dock/components/DockCrest.vue:74`; speedtest `src/features/speedtest/ui/CompleteBadge.vue:14`; Home Assistant `frontend/src/styles/tokens.css:58`, `:71`, `:72` with the tests and gate rows that read them; gaggle `dashboard/src/report/styles/page-seats.css:13-15` and its prototypes.

- **A Button no longer writes `--glass-btn-press-t`.** To react to a press, read the Button's `:active` state.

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

### Focus rings

- **`--focus-ring-shadow`, `--shadow-focus-ring` and the `shadow-focus-ring` utility are removed.** Put `.focus-ring` on the element, or draw the ring as an outline:

  ```diff
  - box-shadow: var(--focus-ring-shadow);
  + outline: var(--focus-ring-width) solid var(--focus-ring-color);
  + outline-offset: 2px;
  ```

  **Sites to change:** value.js `ConsoleRail.vue:410`, `SpectrumCanvas.vue:321`, `PointerDebugOverlay.vue:220`, `ColorComponentDisplay.vue:248`, `ColorSpaceSelector.vue:461`, `GradientEasingEditor.vue:376`; keyframes.js `SequenceLanes.vue:345`, `SpringHeatmap.vue:800`, `demo/styles/design-idioms.css:113` and the pattern in `test/demo/instrument/playback-ribbon-contract.test.ts:624`; gaggle `dashboard/proto/F3/style.css:48`. daraksha declares its own `--focus-ring-shadow` and needs no change.

- **`--dock-ring` and `--dock-ring-color` are removed.** A dock seat's ring is the library's focus ring, coloured by `--focus-ring-color`.

  **Sites to change:** value.js `demo/shell/dock/DockViewSelect.vue:132` and `demo/shell/dock/Dock.vue:572`; daraksha `src/styles.css:128`. If the dock's `--dock-ring-width` and `--dock-ring-offset` go too, daraksha's `src/scripture/HeadDock.vue:205-206` follows.

### The dock

- **`DockBackgroundToggle` is removed**, with its `paused`, `pauseLabel` and `playLabel` props and its `update:paused` event. Wire any button to a Blob's or Aurora's `pause()` and `resume()`, or to its `v-model:paused`; inside a dock, use a `DockControl`.

  **Sites to change:** none.

- **`useDockSearch` is removed**, with `UseDockSearchOptions`, `UseDockSearchReturn` and the scroll options `collapseOnScroll`, `scrollContainer`, `chromeRef` and `scrollChrome`. Rank your search rows in your own code, in a command dialog or a field of your own.

  **Sites to change:** none.

- **`GlassDock` has no `#search` slot.** Put a search field in a seat of your own, or open your own search panel from a seat. The `--dock-search-*` tokens go with the slot.

  **Sites to change:** gaggle `dashboard/src/report/page/PageDock.vue:312` and `dashboard/src/report/page/dock/DockMain.vue:182`, with the rules in `dashboard/src/report/styles/dock.css:317-330` and the test lines `dashboard/scripts/test/report/rw10dock.test.ts:111` and `:120`; Home Assistant `frontend/src/styles/scale.css:148`. atlas's own search field reuses the class `dock-search-field` (`src/platform/chrome/dock/components/DockSearch.vue:101`) and loses the library's rules for it, so atlas checks it on the release candidate.

- **`useDockContext`, `provideDockContext` and `DOCK_CONTEXT_KEY` are no longer exported.** Inside a dock, read the context with `useOptionalDockContext`.

  **Sites to change:** none.

- **`DockLayerGroup` draws no switcher.** Its `showSwitcher`, `switcherPosition`, `motion` and `orientation` props are removed, and the `--dock-layer-switcher-*` tokens go with the switcher. Delete `:show-switcher="false"` where you set it.

  **Sites to change:** value.js `demo/shell/dock/Dock.vue:306`; daraksha `src/shell/SiteDock.vue:242` and `showSwitcher: false` in `test/glass-repro/dock-cutcap.ts:25` and `test/glass-repro/dock-press-scroll.ts:25`; Home Assistant `frontend/src/styles/scale.css:146-147`.

- **`DockControl`'s `asChild` is removed.** `as` stays, so a seat can still render as a link with `as="a"`.

  **Sites to change:** none. (Conditional: if `as` goes as well, the row reads "`DockControl` always renders a button; for a link seat, wrap the content in your own `<a>`", and atlas `src/charts/frame/PlateReadingDock.vue:106`, fourier `web/src/components/layout/AppDock.vue:627` and the invitation `src/parts/SiteDock.vue:272` each change one seat.)

- **`DockSeparator`'s `anchor` is removed.** Nothing replaces it.

  **Sites to change:** none.

- **`GlassDock` no longer exposes `graspHeld`.** Read `isHeld`.

  **Sites to change:** keyframes.js `test/demo/app/dock-context-slot-resolution.test.ts:120` and `:125`.

- **`Popover`'s `keepDockOpen` is removed.** A Popover opened from a dock's seat now holds the dock open by itself, so delete `keep-dock-open`.

  **Sites to change:** fourier `web/src/components/equation/EquationTools.vue:63`, `web/src/components/layout/AppDock.vue:716`, `web/src/components/auth/UserSlugBar.vue:377`; daraksha `src/scripture/TextSeat.vue:62`; gaggle `dashboard/src/report/page/DockChapters.vue:28`, `DockSheets.team.vue:32`, `dashboard/src/report/page/dock/DockLevels.vue:37`.

- **`GlassDock`'s `backgroundCanvas` is removed.** The dock samples no canvas; it reads the ground under it.

  **Sites to change:** value.js `demo/shell/dock/Dock.vue:302`.

- **Four dock tokens are removed**: `--dock-plate-collapsed-tier`, `--dock-icon-padding`, `--dock-open-pitches` and `--dock-open-seat`. A rule that sets one does nothing and can be deleted.

  **Sites to change:** value.js `demo/shell/dock/ActionBarToggle.vue:168`; daraksha `src/scripture/HeadDock.vue:192` and `src/shell/SiteDock.vue:376`; slides `src/deck/DeckView.vue:248` and `src/decks/parkway-lab/theme.css:42`; atlas `src/platform/chrome/dock/Dock.css:223`; Home Assistant `frontend/src/tiles/css/tabs.css:62` and `:69`, with its tests that read them.

- **The cut cap is gone**: the plate is a full capsule at every rest. `--dock-cap-rest`, `--dock-cap-cut`, the `gl-dock-cap-*` keyframes and the `--dock-run` scroll timeline are removed. The other `--dock-run-*` tokens are unchanged.

  **Sites to change:** gaggle `dashboard/src/App.vue:175` on its `tranche-c` line.

- **`[data-reserve]` is removed.** Use the dock's own reserve attribute in its place.

  **Sites to change:** none.

### Parts

- **`SegmentedTabs` no longer follows a drag**; a tap or the arrow keys select. Its `motion` prop, which only chose whether the drag ran, is removed.

  **Sites to change:** none set `motion`. Every SegmentedTabs loses its drag: atlas, the sci dashboards, value.js, keyframes.js, fourier, the tracker and speedtest. Home Assistant's `drag.css` import is under Stylesheets. (Conditional: the affordance precept keeps a drag where the host opts in; if that stands, this row becomes an opt-in prop instead.)

- **`Slider`'s `loupe` is removed.** A held slider shows its expanded view.

  **Sites to change:** none.

- **`Chip` takes booleans in place of `mode`.** `data-mode` on the chip becomes `data-selectable`, `data-removable` or `data-action`, and the `ChipMode` type is removed.

  ```diff
  - <Chip mode="selectable">Recent</Chip>
  + <Chip selectable>Recent</Chip>
  ```

  **Sites to change:** value.js `SearchFilterBar.vue:53`, `TagChipSet.vue:21`, `EasingSpecimenStrip.vue:113`; gaggle `dashboard/src/components/ItemFilters.vue:22`, `:32`, `:45` on its `tranche-c` line; speedtest `src/components/survey/SurveyField.vue:91`, `:110`, `:120`.

- **`Command` is always rendered.** Its `open` and `defaultOpen` props and its `update:open` event are removed; the Dialog or Popover that holds it owns open.

  **Sites to change:** fourier `web/src/components/paper/search/PaperSearchModal.vue:92-93`.

- **`DialogContent`'s `scroll` is removed.** Every Dialog fits the viewport and scrolls its body.

  **Sites to change:** value.js `FlagReportDialog.vue:14`, `MigratePalettesDialog.vue:14`; keyframes.js `demo/app/dock/menu/KeyboardShortcutsModal.vue:91`; fourier `GalleryCardModal.vue:121`, `ExportModal.vue:93`, `FullscreenViewer.vue:119`; daraksha `src/portraits/PortraitsGallery.vue:92`; gaggle `dashboard/src/report/page/PopupHost.vue:115`; the tracker `admin/parts/ReplyEditor.vue:67`.

- **`SheetContent`'s `side` takes `start` and `end`** in place of `left` and `right`, so a sheet follows the page's direction. `top` and `bottom` are unchanged, and the default is `end`.

  **Sites to change:** atlas `src/filter/ui/FilterPanel.vue:474`, `src/interaction/EntityDetail.vue:455`, `src/platform/provenance/DataViewerRoute.vue:361`; value.js `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6`; daraksha `src/palette/PickerDrawer.vue:95`; gaggle's sheets that pass `'right'`; speedtest `src/components/dashboard/ResultDetailSheet.vue:27`.

- **`SelectTrigger` sizes to its content.** Add `class="w-full"` where a full-width trigger is meant; inside a `LabeledField` it still fills.

  **Sites to change:** each site reads its Select triggers on the release candidate.

- **`EasingCurve`'s `travel` is removed.** The marker sits on the stroke at `progress`.

  **Sites to change:** none.

- **`DarkModeToggle`'s `disableTransitions` is removed**, with `useGlobalDark().disableTransitions` and `setDisableTransitions()`. Every theme change is one crossfade. To keep an element's own transition running through it, mark the element `data-allow-motion`.

  **Sites to change:** atlas `src/platform/chrome/dock/components/DockThemeToggle.vue:29`; the tracker `admin/App.vue:54`.

- **`HandMark` and `@mkbabb/glass-ui/handmark` are removed.** Use `TextMark` from `@mkbabb/glass-ui/text-mark`, which draws the underline and the highlight; the strike and the ring have no successor. `--hm-ink` becomes `--mark-ink` and `--hm-band` becomes `--mark-band`. The pen functions (`handLine`, `handRing`, `handBand`, `strokeRibbon`, `minJerk`, `markDuration`, `serialize`, `SHAPES`) have no successor; a page that draws its own strokes keeps a copy of them.

  ```diff
  - import { HandMark } from "@mkbabb/glass-ui/handmark";
  + import { TextMark } from "@mkbabb/glass-ui/text-mark";
  - <HandMark shape="underline">get online</HandMark>
  + <TextMark shape="underline">get online</TextMark>
  ```

  **Sites to change:** atlas `src/charts/frame/PlateReading.vue:16`, `src/editorial/CrownFigure.vue`, `src/editorial/DashboardHero.vue`, `src/editorial/EssayTitle.vue`, the pen in `src/charts/glyph/InkStroke.vue:12`, and `--hm-ink` at `src/design/tokens/color.css:641`; the sci dashboards `dashboards/home/HomeView.vue:15` and `:43`, `--hm-ink` at `dashboards/sci/DashboardBody.vue:276`, and the tests that match `<HandMark` or `.hm-ink`.

- **`Metric`, `MetricRow` and `MetricStack` stay in `@mkbabb/glass-ui/metric`.**

  **Sites to change:** none. (Conditional: if `MetricStack` moves out of the library after all, its row reads "`MetricStack` is removed; copy it into your source", and gaggle `dashboard/src/roles/total/NowView.vue:11` and the tracker `admin/pages/MessagesPage.vue:10` and `admin/pages/RepliesPage.vue:9` change.)

- **`@mkbabb/glass-ui/sidebar` keeps `useSidebarState` and its types; its other helpers leave the package.** `useScrollTracker`, `useSidebarFollow`, `useTreeIndex`, `buildTreeIndex`, `isActive`, `isInActiveChain`, `useScrollTo`, `useClickDelegate` and `useLazyLoader` are no longer exported.

  **Sites to change:** none. (Conditional: if the whole entry goes, the row reads "`@mkbabb/glass-ui/sidebar` is removed; copy `useSidebarState` and its tree index into your source", and fourier `web/src/components/paper/PaperView.vue:12` and `web/src/components/paper/paperToc.ts:25` change.)

### FourierField's maths

- **`@mkbabb/glass-ui/fourier-math` is removed, and `@mkbabb/glass-ui/fourier-field` no longer exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`.** FourierField draws through `@mkbabb/fourier`; use its functions directly:

  | removed | from `@mkbabb/fourier` |
  | --- | --- |
  | `dftFromPoints(points)` | `toComponents(spectrumOf(points, harmonics))`, with the points as one flat `Float64Array` |
  | `partialSumAt(components, t, maxTerms)` | `evaluateAt(fromComponents(components), t, maxTerms)` |
  | `positionsAt(components, t, maxCircles)` | `chainAt(fromComponents(components), t, maxCircles)`, which returns a flat `Float64Array` |
  | `type BasisComponent` | `import type { BasisComponent } from "@mkbabb/fourier"` |

  **Sites to change:** none.

### The aurora

- **The palette maths moves to `@mkbabb/glass-ui/aurora-palette`.** `deriveAurora` and `paletteToCssGradient` live there, in a module with no renderer and no shader; `@mkbabb/glass-ui/aurora` no longer exports them.

  ```diff
  - import { deriveAurora, paletteToCssGradient } from "@mkbabb/glass-ui/aurora";
  + import { deriveAurora, paletteToCssGradient } from "@mkbabb/glass-ui/aurora-palette";
  ```

  **Sites to change:** value.js `demo/app/composables/boot/useAtmosphere.ts:26-28` (`resolveRenderMode` stays on `./aurora`) and `demo/app/composables/boot/seeded-ground.ts:30`; speedtest `src/config/auroraConfig.ts:3`.

- **The aurora's mediums are renamed after how they lay colour down**: `pastel` and `crayon` become `chalk`, `watercolor` becomes `wash`, `oil` and `vangogh` become `dab`, `oil-pastel` becomes `stick`, and `kuwahara` becomes `knife`. `metal` and `metal-gradient` become `{ medium: "knife", finish: "metal" }`. The config is now the atoms shape, so `resolveAtoms`, `configToAtoms`, `DEFAULT_ATOMS` and the atoms types are removed, along with `vividness`, `DEFAULT_VIVIDNESS`, `VIVID_TARGET`, `huePath` and `AuroraHuePath`. `PAPER_WASH_GROUND` keeps its name.

  **Sites to change:** value.js `demo/app/composables/boot/atmosphere-calibration.ts:55` and `demo/scenes/atmosphere/AuroraPane.vue:78-83`; keyframes.js `demo/app/hero/HeroAurora.vue:69` and `:172`; gaggle `dashboard/src/field.ts:1` and `:20`; atlas `src/platform/chrome/background/composables/useAuroraConfig.ts:32`.

### Tokens and attributes

- **The overlay entrance attribute is `data-glass-reveal`**, with the same values (`menu`, `tooltip`, `overlay`). If an element of your own took the library's entrance by writing `data-reveal`, write `data-glass-reveal`. A `[data-reveal]` rule of your own no longer reaches the library's panels.

  **Sites to change:** fourier `web/src/components/paper/search/PaperSearchDropdown.vue:191` and `web/e2e/f-w14-uia-r2.spec.ts:200`.

- **`--z-fullscreen` and `--z-index-fullscreen` are removed.** An overlay opened inside an expanded `ExpandableContainer` portals into it.

  **Sites to change:** none (atlas's `var(--z-fullscreen, 150)` at `src/charts/frame/ChartFrame.css:493` falls back and can be deleted).

- **Five material tokens are removed**: `--dock-fg-on-aurora`, `--glass-veil-ink`, `--glass-backdrop-luma` (with `--glass-backdrop-luma-knee`), `--control-surface-blur` and `--input-on-glass`. `--ink-perimeter` keeps its name and changes what it holds. A rule that set a removed token does nothing and can be deleted; a rule that reads one moves to its successor in the material's token table.

  **Sites to change:** value.js `demo/shared/ui/api-status/ApiStatusChip.vue:67`, `demo/shell/dock/Dock.vue:220`, `demo/styles/shell.css:367`, `demo/workbenches/generate/GenerateControls.vue:449`, `demo/styles/utils.css:166` and the tests that read `--glass-veil-ink`; daraksha `src/scripture/HeadDock.vue:202`, `src/scripture/PhraseTray.vue:395`; Home Assistant `frontend/src/styles/tokens.css:27`, `:33`, `:56`, `:84`, `frontend/src/tiles/css/plate.css:22` and its tests; gaggle `dashboard/src/report/styles/dock.css:73` and its prototypes; slides `src/decks/parkway-lab/theme.css:41`, `:61`; the tracker `admin/style.css:114`, `:168`; atlas `src/design/tokens/elevation.css:130`; the invitation `src/styles.css:1786`, `:1830`. (Conditional: the successor names come with the material's spec, and `backdropMode`'s values follow its route.)

- **`--radius` is removed, and the library no longer overrides Tailwind's radius and shadow scales.** Read the role token you mean (`--radius-button`, `--radius-card`). `rounded-lg` now paints Tailwind's 8 px rather than 10 px, and `shadow-sm` through `shadow-2xl` paint Tailwind's shadows; the library's own are its role tokens, such as `--shadow-card`, `--shadow-elevated` and `--shadow-modal`.

  **Sites to change:** fourier `web/src/components/visualization/ContourEditorCanvas.vue:942`. atlas's `var(--radius, 6px)` falls back; Home Assistant and the tracker declare their own `--radius`.

- **`--radius-panel`, the `rounded-panel` utility and `--radius-strip` are removed.** Read `--radius-card` for a plate, or `--radius-button` for a panel inside one.

  **Sites to change:** atlas `src/interaction/HoverCard.vue:1191`, `src/platform/provenance/VizAppendixDock.vue:389`; Home Assistant `frontend/src/tiles/css/home.css:49` and `frontend/src/styles/scale.css:123`; value.js `demo/picker/controls/ComponentSliders/ComponentSliders.vue:29`, `demo/styles/foundation.css:453` and about a dozen other components; keyframes.js `demo/app/embed/EmbedCube.vue:442`; fourier `web/src/components/equation/ConvergencePlot.vue:873`, `web/src/components/equation/EquationView.vue:994` and three e2e tests.

- **`--configurator-stage-min` is removed.** The Configurator's stage gives way to its controls.

  **Sites to change:** none.

### Names removed in earlier majors, recorded here

Each of these left the package in an earlier major without a migration line. None has a successor. Each row goes into the section of the major that removed it.

- `critical-partition`
- `useBloomUp`
- `useDockFission`
- `useDockContextSilhouette`
- `useLiquidSpine`
- `docs/canon/primitives.json`

**Sites to change:** none.
