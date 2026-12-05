// The census's prose per name. gen.mjs adds each name's grep lines from readings/.
import fs from "node:fs";
import path from "node:path";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const read = (f) => fs.readFileSync(path.join(D, f), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));

export const HEAD = () => {
  const sites = read("tools/sites.tsv");
  const refs = sites.map((s) => `| ${s[0] === "wedding" ? "invitation (`src/`) and tracker (`admin/`)" : s[0]} | \`${s[1].replace("/Users/mkbabb", "~")}\` | \`${s[2]}\` | \`${s[3]}\` | ${s[4]} | ${s[5]} |`).join("\n");
  return `# 12.0.0 removals census

Build seat, round 1, of \`bl-1200-census.js\` (lane B24), \`claude-opus-5-5\`, asserted from its own system identity. Written 2026-12-05 from 03:47 EST by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**Base.** release/11.2.0 at \`544f552aa\` (2026-12-05 03:44, "fix(overlay): a menu, popover or non-modal dialog inside a shadow root closes on its own trigger once"), read with \`git log\` in \`~/Programming/.glass-release-1120\` and taken by \`git archive\` (\`docs/\` left out) into \`trees/r1-544f552aa\`, made its own git root, \`node_modules\` a link to the main checkout. The tree was deleted when its readings were taken (\`~/.dev-logs/disk-reclaim/DELETED.tsv\`).

**Sites and refs read.** Each repo was read with \`git -C <repo> grep\`, \`git ls-tree\` and \`git cat-file --batch\` at the pinned sha below, never checked out. Each site's newest ref is read beside its \`origin/master\` (or its live line where \`origin/master\` is stale). Atlas's \`~/Programming/.u-build/lv-atlas\` checkout is absent; its branch \`u/lv-atlas\` is read instead. \`~/Programming/gregg\` has no commit and was not read. The pin column is the \`@mkbabb/glass-ui\` range in the ref's first \`package.json\`.

| site | repo | ref | sha | commit time | glass pin |
| --- | --- | --- | --- | --- | --- |
| glass | \`trees/r1-544f552aa\` | release/11.2.0 | \`544f552aa\` | 2026-12-05 03:44 | itself |
${refs}

**Method** (\`tools/\`; the grep passes, the surface read and the first join ran under \`guarded --light\`, and \`gen.mjs\` writes this file from \`notes.mjs\` while the tree exists, since section 13 reads it):
- \`run.mjs\`: per ref, one \`git grep -P\` with every key of \`keys.mjs\` over code files (\`*.vue\`, \`*.ts\`, \`*.js\`, \`*.css\`, \`*.html\` and kin; \`dist/\`, \`node_modules\`, \`docs/\` and \`.claude/\` left out), a context grep for the keys that need one, and one \`cat-file --batch\` of every file that imports \`@mkbabb/glass-ui\` or holds a parsed component's tag. From those files it reads the named imports and each tag's attributes. A tag counts as glass's only where the file imports the component from glass. Outputs: \`readings/hits.tsv\` (key lines), \`readings/props.tsv\` (tag attributes), \`readings/imports.tsv\` (every glass import), \`readings/refs.tsv\`.
- \`surface.mjs\`: every runtime name each of the 64 JS entries publishes, read through the TypeScript checker on the tree (no build): \`readings/surface.tsv\`.
- \`p6.mjs\`: each published runtime name joined to its site imports, its demo files and its other \`src\` files: \`readings/p6.tsv\`.
- Home Assistant's \`www/glass/\` bundles and value.js's \`bench/paired/sheets/\` and \`bench/corpus/\` hold built copies of glass's CSS and JS. They are counted apart and are not readers.
- A line is quoted once per site, with the refs that carry it in brackets. A line that differs between refs (moved or changed) is quoted per ref.

`;
};

const P = (part, intro) => ({ part, intro });
export const SECTIONS = [
  P("1. BM-9's removals", "BM-9 names eight removals. Two have changed under them since the wave was written: the SegmentedTabs drag is no longer a `draggable` prop, and two of the cited site lines have moved."),
  {
    title: "useSpringMount", group: "BM-9", keys: ["useSpringMount"],
    def: "`src/composables/motion/spring/useSpringMount.ts:160`, published on `./motion` (`src/composables/motion/index.ts:20`). The root index names it only in a comment (`src/index.ts:39`); BM-9's \"and the root index\" has no export to remove.",
    finding: "Glass's two callers stay until BM-6 moves them: `DialogContent.vue:162` and `SheetContent.vue:152`. No site imports it. Home Assistant's `frontend/src/core/sheet.css:144` lists the hashed chunk `dist/useSpringMount-D1VbogrA.js` as a Tailwind `@source`. That line names a build file, not the export; it is the `@source` row in section 5.",
    migration: "Removed from `./motion`, no successor. No site changes a line.",
  },
  {
    title: "useSelectionIndicator", group: "BM-9", keys: ["useSelectionIndicator"],
    def: "`src/composables/motion/morph/useSelectionIndicator.ts:85`, published on `./motion-core` (`src/composables/motion/core/index.ts:115`). Its glass caller is `useSelectionGroup.ts:2`, reached by SegmentedTabs and DockLayerGroup.",
    finding: "No site imports it.",
    migration: "Removed from `./motion-core`; the selection mark 11.4.0 ships takes its place inside glass. No site changes a line.",
  },
  {
    title: "useTabDragMorph", group: "BM-9", keys: ["useTabDragMorph"],
    def: "`src/components/tabs/composables/useTabDragMorph.ts:47`, called once at `SegmentedTabs.vue:142`. It is not published: no entry exports it (`readings/surface.tsv`).",
    finding: "Not a public name, so its removal needs no MIGRATION row. Its bytes go with the drag (next section).",
  },
  {
    title: "The SegmentedTabs drag (BM-9's `:draggable`)", group: "BM-9", keys: ["SegmentedTabs-draggable"],
    def: "SegmentedTabs has no `draggable` prop on release/11.2.0. The drag is armed by `motion` (`src/components/tabs/types.ts:95`, documented at `:88-94`): `\"full\"`, the default, lets the pill follow a pointer, and `\"reduced\"` and `\"off\"` give the click-only strip. `SegmentedTabs.vue:147` passes `draggable: () => motionAxis.armed.value` to `useTabDragMorph`. The drag's stylesheet is `src/components/tabs/styles/drag.css` (`.glass-drag-grabbable`, `.glass-drag-lift`), shared with DockLayerGroup's switcher drag.",
    extra: "SegmentedTabs is mounted from glass at seven sites, every one on the default `motion`, so every one drags today: atlas (`src/filter/ui/components/YearScrubber.vue`), the sci dashboards (three filter bars), value.js (three demo panels), keyframes.js (`EasingCatalogue.vue`), fourier (`EquationModeToggle.vue`, `GalleryView.vue`), the tracker (`admin/App.vue` and four more), speedtest (six files). Home Assistant imports the drag's stylesheet by path: `frontend/src/core/sheet.css:46`, `@import \"…/dist/components/tabs/styles/drag.css\"`.",
    finding: "No site sets `motion` or `draggable` on SegmentedTabs, so no template line changes; the drag leaves every mounted strip at once. With the drag gone, `motion` on SegmentedTabs chooses nothing, so it leaves with it. One point is open for the lane: BM-0's drafted affordance row for the SegmentedTabs mark reads \"drag where the host opts in\" (`study/pass-10/precepts.md:78`), which keeps an opt-in drag, while BM-9 removes the drag. BM.md's rule (\"where a precept and DESIGN disagree, the wave stops\") applies before this removal is built.",
    migration: "SegmentedTabs no longer follows a drag; a tap or the arrow keys select. Its `motion` prop is removed. Home Assistant deletes `sheet.css:46`, the `drag.css` import, once DockLayerGroup's switcher also leaves (the stylesheet has no other reader).",
  },
  {
    title: "The CTA seat: useDockCtaReceive, useLiquidReveal, cta-seat.css", group: "BM-9", keys: ["useDockCtaReceive", "useLiquidReveal", "cta-seat"],
    def: "`useDockCtaReceive`: `src/composables/motion/morph/useDockCtaReceive.ts:146`, published on `./motion` (`motion/index.ts:55`, with `DOCK_CTA_RECEIVE_BANDS`) and again on `./dock` (`dock/index.ts:86-90`, one of the dock release's 17 names). `useLiquidReveal`: `src/composables/motion/reveal/useLiquidReveal.ts:63`, on `./motion` (`motion/index.ts:47`). `cta-seat.css`: `src/components/dock/styles/cta-seat.css`, imported by `dock/styles/index.css:84`.",
    finding: "No site imports either composable or the stylesheet. speedtest's `--dock-cta-*` lines are its own tokens. Home Assistant reaches `cta-seat.css` only through `dock/styles/index.css`, so the import line goes inside glass and Home Assistant's path import is unchanged.",
    migration: "`useDockCtaReceive` (from `./motion` and `./dock`), `DOCK_CTA_RECEIVE_BANDS`, `useLiquidReveal` and their types are removed, no successor. No site changes a line.",
  },
  {
    title: "./fourier-math and the fourier-field barrel's maths names", group: "BM-9", keys: ["fourier-math", "fourier-maths-names"],
    def: "`./fourier-math` (`package.json:275-277`) publishes `src/components/fourier-field/math.ts`: `comp`, `positionsAt`, `partialSumAt`, `dftFromPoints`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`, and the types `BasisComponent` and `HarmonicTerm`. The `./fourier-field` barrel re-exports `dftFromPoints`, `partialSumAt`, `positionsAt`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS` and `BasisComponent` (`fourier-field/index.ts:2-11`).",
    finding: "No site imports `./fourier-math`, and no site imports a maths name from glass. Every fourier line is fourier's own `BasisComponent` (its `@mkbabb/fourier` package, `packages/fourier/src/spectrum.ts:18`, and `web/src/lib/types`). The package's counterparts, read at fourier `8fa4188` (`packages/fourier/src/index.ts`, version 0.2.0): `spectrumOf` (`transform.ts:68`) with `toComponents` (`spectrum.ts:58`) for `dftFromPoints`; `evaluateAt` (`evaluate.ts:79`) for `partialSumAt`; `chainAt` (`evaluate.ts:116`) for `positionsAt`; its `BasisComponent` type. The figure presets (`makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`) are not BM-9's; they stay on `./fourier-field` unless BM-13 moves them.",
    migration: "`./fourier-math` is removed, and `./fourier-field` no longer exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`. Import the package's functions from `@mkbabb/fourier`. No site changes a line.",
  },
  {
    title: "DockLayerGroup's switcher and `show-switcher`", group: "BM-9", keys: ["switcher", "DockLayerGroup-props"],
    def: "`src/components/dock/DockLayerGroup.vue`: `showSwitcher` (`:57`, default `true` at `:70`), `switcherPosition` (`:59`), the switcher's pull-to-switch drag through `motion` (`:67`), `orientation` (`:55`). The switcher's classes are `.dock-layer-switcher*` and its tokens `--dock-layer-switcher-*` (`dock/styles/layer-group.css`).",
    finding: "Two sites pass `:show-switcher=\"false\"`, at lines moved from BM-9's citations: value.js `demo/shell/dock/Dock.vue:306` (BM-9: `:305`) and daraksha `src/shell/SiteDock.vue:242` (BM-9: `:244`), on both refs of each. daraksha's two repro harnesses pass `showSwitcher: false` through `h()`. Home Assistant sets `--dock-layer-switcher-gap` and `--dock-layer-switcher-padding` (`frontend/src/styles/scale.css:146-147`), which become dead declarations. No site sets `switcherPosition`, `orientation` or `motion` on DockLayerGroup. O-211's reading (DockLayerGroup pulls the switcher's machinery, about 5.8 KB gzip) is B19's, not this census's.",
    migration: "DockLayerGroup draws no switcher; `showSwitcher`, `switcherPosition`, `motion` and `orientation` are removed from it (the last three are also among the dock release's 17). value.js and daraksha delete `:show-switcher=\"false\"`; daraksha deletes `showSwitcher: false` from its two harnesses; Home Assistant deletes its two `--dock-layer-switcher-*` lines.",
  },
  {
    title: "--ease-cartoon-punch (Z-16)", group: "BM-9", keys: ["--ease-cartoon-punch"],
    def: "`src/styles/tokens/scheme-motion.css:151` (`var(--spring-panel)`), with its reduced arm at `:268` (`var(--ease-standard)`). Read in glass by `glass/glass-atom.css:51-52` and four more `src` files until BM-3 moves them.",
    finding: "Two site readers, as BM-9 says, one at a moved line: value.js `demo/palettes/inspector/PaletteInspector.vue:531` and keyframes.js `demo/scenes/spring/SpringPhysicsFacet.vue:532` (BM-9: `:531`), on both refs of each.",
    migration: "Removed. Read `--spring-present` instead. value.js and keyframes.js each change one transition line.",
  },
  {
    title: "The Slider's `loupe` (Z-2)", group: "Z-2", keys: ["Slider-loupe"],
    def: "`src/components/slider/types.ts:41` (`loupe?: boolean`), default `false` (`Slider.vue:34`). Opt-in since 11.0.2; while a slider with `loupe` is held it mounts the lens and the focus veil (`Slider.vue:591-614`, `loupeRef` at `:577`), and the drag-velocity bridge feeds the lens (`:579-586`). 11.1.2 cured its rendering (train row 204).",
    finding: "No site sets it on Slider or LabeledSlider.",
    migration: "Removed, no successor; the Slider's expanded view, on by default from 11.4.0, is what a held slider shows. No site changes a line.",
  },
  {
    title: "useScrollChrome and velocityGate (BM-9's changed bar; Z-27)", group: "BM-9", keys: ["useScrollChrome", "velocityGate"],
    def: "`src/composables/motion/scroll/useScrollChrome.ts:111`, on `./motion-core` (`core/index.ts:98`); `velocityGate` at `:58`. `src/styles/scroll-chrome.css` keeps its path (BM-9).",
    finding: "No site imports glass's `useScrollChrome`. atlas's hits are its own composable of the same name (`src/platform/chrome/dock/composables/useScrollChrome.ts:97`). Home Assistant imports `styles/scroll-chrome.css` by path (`frontend/src/core/sheet.css:41`), which BM-9 keeps, and names the composable in two comments. No site passes `velocityGate`.",
    migration: "`useScrollChrome` sets its state once per change of direction and plays the change on one curve; `velocityGate` is removed, no successor. No site changes a line.",
  },

  P("2. The dock release's 17 names (Z-15, question 20), and the dock's other 12.0.0 names", "The 17 are `MEASURE-7.md:224-231` (the wi8 branch's count, `RULINGS-9.md:712`): `DockBackgroundToggle` with its three props and its emit; `useDockSearch` and `#search`; `useDockCtaReceive` from `./dock` (section 1); `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY`; DockLayerGroup's `orientation`, `switcherPosition`, `motion` (section 1); DockControl's `as` and `asChild`; DockSeparator's `anchor`. All 17 still exist on release/11.2.0. Two of them now have readers that the November reads did not find."),
  {
    title: "DockBackgroundToggle, its props `paused`, `pauseLabel`, `playLabel` and its emit `update:paused`", group: "Z-15", keys: ["DockBackgroundToggle", "DockBackgroundToggle-props"],
    def: "`src/components/dock/DockBackgroundToggle.vue` (props `:36-40`, emit `:49`), exported at `src/components/dock/index.ts:37`. Glass's own readers are the Blob README, three demo stories and the 11.0.2 hover harness.",
    finding: "No site mounts it. speedtest names it in two comments that record its removal there.",
    migration: "Removed. Wire any button to the Blob's or Aurora's `pause()` and `resume()`, or to `v-model:paused`; in a dock, a `DockControl`. No site changes a line.",
  },
  {
    title: "useDockSearch, its types, and its scroll options", group: "Z-15", keys: ["useDockSearch", "useDockSearch-options"],
    def: "`src/components/dock/composables/useDockSearch.ts:146`, exported at `dock/index.ts:106`, types `UseDockSearchOptions` and `UseDockSearchReturn` at `composables/index.ts:10`. W-0.8's options: `collapseOnScroll` (`:90`), `scrollContainer` (`:92`), `chromeRef` (`:94`), and the return's `scrollChrome` (`:119`).",
    finding: "No site imports it. gaggle names it in two comments and asserts its absence in a test (`dashboard/scripts/test/report/rw10dock.test.ts:116`).",
    migration: "`useDockSearch` and its types are removed, with its scroll options. A page ranks its own search rows (a command dialog, or its own field). No site changes a line.",
  },
  {
    title: "The `#search` slot and its field", group: "Z-15", keys: ["search-slot"], filter: String.raw`#search|v-slot:search|slot=["']search|--dock-search|dock-search-field`,
    def: "`src/components/dock/GlassDock.vue:811` (`<div v-if=\"$slots.search\" class=\"dock-search-field\">`), styled by `src/components/dock/styles/search.css` and `--dock-search-*` tokens.",
    finding: "**gaggle's newest line fills the slot.** At `site-r-w6` (`b4ebd351`, 2026-12-05 02:44) `dashboard/src/report/page/PageDock.vue:312` and `dashboard/src/report/page/dock/DockMain.vue:182` render `<template #search>`, `dashboard/src/report/styles/dock.css:317-330` styles `.dock-search-field`, and `rw10dock.test.ts:111` and `:120` assert the template. Question 12's premise (no site uses it) held at the November refs and does not hold today. dns-analysis's two `<template #search>` (`DomainsPage.vue:223`, `InstitutionsPage.vue:232`) sit in a GlassDock its files do not import from glass, and its `package.json` has no glass dependency, so they are not glass's. atlas's search is its own component (`src/platform/chrome/dock/components/DockSearch.vue`), but it reuses the class name `dock-search-field` (`:101`) beside its own rules (`:144-175`); glass's rules for that class leave with the slot, so atlas reads its field once on the release candidate. Home Assistant sets `--dock-search-field-gap` (`frontend/src/styles/scale.css:148`). The invitation's `vite.config.ts:311` lists `dock-search-field` among glass classes its build keeps.",
    migration: "GlassDock has no `#search` slot and no search field. A site moves its field into a seat of its own, or opens its own search panel from a seat. gaggle moves the field its `#search` templates render (`PageDock.vue:312`, `DockMain.vue:182`) and updates the test and `dock.css` rules that name the slot; Home Assistant deletes `--dock-search-field-gap`; atlas checks its own `dock-search-field` without glass's rules.",
  },
  {
    title: "useDockContext, provideDockContext, DOCK_CONTEXT_KEY as exports", group: "Z-15", keys: ["dock-context"],
    def: "`src/components/dock/composables/dockContext.ts:84` (`DOCK_CONTEXT_KEY`) with its accessors, exported at `dock/index.ts:63-66`. `useOptionalDockContext` stays.",
    finding: "No site imports any of the three. keyframes.js names `provideDockContext` in a test comment (`test/demo/app/dock-context-slot-resolution.test.ts:16`); the test mounts a real GlassDock.",
    migration: "The three exports are removed; inside a dock, read the context with `useOptionalDockContext`. No site changes a line.",
  },
  {
    title: "DockControl's `as` and `asChild`", group: "Z-15", keys: ["DockControl-as"],
    def: "`src/components/dock/DockControl.vue:64` (`as`, default `\"button\"` at `:78`) and `:66` (`asChild`).",
    finding: "**`as` has three readers**, each rendering a seat as a link with `as=\"a\"`: atlas `src/charts/frame/PlateReadingDock.vue:106` (all three atlas refs), fourier `web/src/components/layout/AppDock.vue:627` (`origin/master`; `:621` at `f62g`), and the invitation `src/parts/SiteDock.vue:272` (`refine`). Each file imports DockControl from `@mkbabb/glass-ui/dock`. The wi8 count (SURFACE.md:125, \"0 uses\") is out of date for `as`. No site sets `asChild`.",
    migration: "Proposal: keep `as` (a link seat has three sites) and remove `asChild` only. If the lane removes `as` as well, its row reads: DockControl always renders a button; a link seat wraps its content in the site's own `<a>` styled as a dock seat, and atlas, fourier and the invitation each change one seat.",
  },
  {
    title: "DockSeparator's `anchor`", group: "Z-15", keys: ["DockSeparator-anchor"],
    def: "`src/components/dock/DockSeparator.vue:54` (`anchor?: boolean`, default `false`).",
    finding: "No site sets it.",
    migration: "Removed, no successor. No site changes a line.",
  },
  {
    title: "Z-15's additions: the collapsed summary's `aspect-ratio`, and R-339's prop count", group: "Z-15",
    def: "The collapsed summary's square comes from `aspect-ratio: 1` on the summary pane (`src/components/dock/styles/morph.css:100`, cited by `density.css:59`). GlassDock's props on release/11.2.0 are eleven (`DockProps`, `src/components/dock/composables/useDockShellProps.ts:49-160`): `fitContent`, `backdropMode`, `shape`, `orientation`, `collapse`, `expandOn`, `run`, `anchor`, `collapsedLabel`, `hoverIntent`, `backgroundCanvas`.",
    finding: "The `aspect-ratio` is a rule, not a name; rulings-10's Q-10 decides it, and no site reads it (no key hit). R-339 asks for \"fourteen props to eight\". 11.0.0 already took GlassDock from fourteen props to six (CHANGELOG 11.0.0); the count since is eleven. The 12.0.0 rows remove `backgroundCanvas` (section 7) and may rename `backdropMode`'s values (section 7); no record names a further prop. This census proposes that B24 strike R-339 as a separate row, with that reason, and that the dock's 12.0.0 prop changes stay the named ones.",
  },
  {
    title: "The exposed `graspHeld`", group: "Z-15", keys: ["graspHeld"],
    def: "`src/components/dock/GlassDock.vue:620` (`defineExpose`). RULINGS-6 keeps it through 11.2.0 and removes it in 12.0.0 \"with the types\".",
    finding: "keyframes.js reads it in a test: `dock.vm.graspHeld` at `test/demo/app/dock-context-slot-resolution.test.ts:120` and `:125`, on both refs.",
    migration: "GlassDock no longer exposes `graspHeld`; read `isHeld`. keyframes.js changes its test's two expectations.",
  },
  {
    title: "Popover's `keepDockOpen`", group: "Z-15", keys: ["keepDockOpen", "Popover-keepDockOpen"], filter: String.raw`keep-dock-open|keepDockOpen`,
    def: "`src/components/popover/Popover.vue:25`, default `false` (`:64`). RULINGS-6 makes it a no-op in the dock release and deletes it in 12.0.0; on release/11.2.0 it still holds a dock.",
    finding: "Three sites set `keep-dock-open` on glass's Popover: fourier (`EquationTools.vue:63`, `AppDock.vue:716`/`:713`, `UserSlugBar.vue:377`/`:375`), daraksha (`src/scripture/TextSeat.vue:62`), gaggle (`DockChapters.vue:28`, `DockSheets.team.vue:32`, `dock/DockLevels.vue:37`).",
    migration: "Removed. A Popover opened from a dock's seat holds the dock open by itself from the dock release. fourier, daraksha and gaggle delete `keep-dock-open` (three, one and three lines).",
  },
  {
    title: "The dock tokens RULINGS-6 defers to 12.0.0", group: "Z-15", keys: ["dock-12-tokens"], filter: String.raw`--dock-plate-collapsed-tier|--dock-icon-padding|--dock-open-pitches|--dock-open-seat|fitCurve|fit-curve`,
    def: "`--dock-plate-collapsed-tier` (`src/components/dock/styles/shell.css:129`), `--dock-open-pitches` (`run.css:123`), `--dock-open-seat` (`run.css:124`), and `--dock-icon-padding`, a knob with no declaration that `controls/icon-button.css:43` reads. `fitCurve` is not on the tree. RULINGS-6's other 12.0.0 items (`shape`'s two unused values, the 14 unused types, about 104 unused custom properties, the four output names) are counted on the wi8 branch, not here.",
    finding: "Each token has site writers: `--dock-icon-padding` at value.js (`ActionBarToggle.vue:168`), daraksha (`HeadDock.vue:192`, `SiteDock.vue:376`) and slides (`DeckView.vue:248`); `--dock-open-pitches` at atlas (`Dock.css:223`) and Home Assistant (`tiles/css/tabs.css:62`, its tests); `--dock-open-seat` at Home Assistant (`tabs.css:69`); `--dock-plate-collapsed-tier` at slides (`decks/parkway-lab/theme.css:42`).",
    migration: "Removed. A declaration that sets one becomes dead and is deleted: value.js one line, daraksha two, slides two, atlas one, Home Assistant three (and its tests that read them).",
  },

  P("3. The focus-ring token and its aliases (Z-10)", ""),
  {
    title: "--focus-ring-shadow, --shadow-focus-ring and the `shadow-focus-ring` utility", group: "Z-10", keys: ["focus-ring-shadow"], glassCap: 14,
    def: "`--focus-ring-shadow` at `src/styles/tokens/scale-paper.css:40`; `--shadow-focus-ring` with its utility at `src/styles/theme/bridges.css:343`.",
    finding: "W-R.1 says no rule reads `--focus-ring-shadow` after 11.1.1; on release/11.2.0 glass still reads it (the code lines above, among them `data-table/styles.css:317` and `dark-mode-toggle/dark-mode-toggle.css:33`), matching the placement's \"14 readers\". Sites: value.js reads it in six components, keyframes.js in three rules and one test, gaggle in one prototype. daraksha declares its own `--focus-ring-shadow` (`src/styles.css:124` at `ship-1204`, `:123` at `origin/master`) and reads that, so its five readers keep working. No site reads `--shadow-focus-ring` or the utility.",
    migration: "`--focus-ring-shadow`, `--shadow-focus-ring` and `shadow-focus-ring` are removed. Put `.focus-ring` on the element (an outline `--focus-ring-width` wide, 2 px off its edge, `utilities/base.css:144-151`), or draw `outline: var(--focus-ring-width) solid var(--focus-ring-color)` with `outline-offset: 2px`. W-K.4's row names `--focus-ring-offset`, which is not declared on the tree. value.js changes six rules, keyframes.js three rules and its test's pattern, gaggle one prototype rule; daraksha's own token needs no change.",
  },
  {
    title: "--dock-ring and --dock-ring-color", group: "Z-10", keys: ["dock-ring"], filter: String.raw`--dock-ring(?:-color)?(?![-\w])|--dock-ring-(?:width|offset)`,
    def: "`--dock-ring` at `src/styles/tokens/sizing.css:274`; `--dock-ring-color` at `src/components/dock/styles/index.css:263`, beside `--dock-ring-width` and `--dock-ring-offset` (`:261-262`).",
    finding: "value.js writes `--dock-ring` inline (`demo/shell/dock/DockViewSelect.vue:132`) and sets `--dock-ring-color` (`demo/shell/dock/Dock.vue:572`); daraksha sets `--dock-ring-color` (`src/styles.css:128`), and `--dock-ring-width` and `--dock-ring-offset` (`src/scripture/HeadDock.vue:205-206`). W-K.4 removes `--dock-ring` and `--dock-ring-color` and says the dock reads the house ring; it does not say whether `--dock-ring-width` and `--dock-ring-offset` stay. The lane decides, and daraksha's two lines follow. `--dock-ring-reserve` (atlas, fourier, gaggle) is a different token and stays.",
    migration: "`--dock-ring` and `--dock-ring-color` are removed; a dock seat's ring is the house ring, set through `--focus-ring-color`. value.js deletes its inline `--dock-ring` and its `--dock-ring-color` line, and daraksha its `--dock-ring-color` line (the ring takes `--focus-ring-color`, which both sites already set to the same ink).",
  },

  P("4. HandMark (Z-11)", ""),
  {
    title: "HandMark, `./handmark`, its pen and its tokens", group: "Z-11", keys: ["HandMark", "handmark-pen", "handmark-css"], cap: 18,
    def: "`HandMark` at `src/components/handmark/index.ts:6` (`HandMark.vue`); the subpath `./handmark` (`package.json:359`); the pen in `stroke.ts`: `SHAPES`, `handBand`, `handLine`, `handRing`, `markDuration`, `minJerk`, `serialize`, `strokeRibbon`; the tokens `--hm-ink` (read at `HandMark.vue:111`) and `--hm-band`; the classes `.hm-*`. TextMark is not on release/11.2.0; it ships in 11.3.0.",
    finding: "atlas imports HandMark from glass in four files at its newest ref (`src/charts/frame/PlateReading.vue:16`, `src/editorial/CrownFigure.vue`, `src/editorial/DashboardHero.vue`, `src/editorial/EssayTitle.vue`; mounted at `PlateReading.vue:95`, `CrownFigure.vue:150`, `DashboardHero.vue:457`, `EssayTitle.vue:77`), imports the pen (`src/charts/glyph/InkStroke.vue:12`: `handLine`, `handRing`, `strokeRibbon`, the type `Point`) and sets `--hm-ink` (`src/design/tokens/color.css:641`). The sci dashboards mount it (`dashboards/home/HomeView.vue:43`, with `shape`, `color` and `trigger`) and set `--hm-ink` (`dashboards/sci/DashboardBody.vue:276`); their tests read `.hm-ink` and match the template. value.js and speedtest name it in comments only. Atlas's R-322 moves EChartOrnament to TextMark; the pen's three functions still need a home in atlas before the tag.",
    migration: "HandMark and `./handmark` are removed. Use `TextMark` from `./text-mark` with the same `shape` (underline or highlight); the strike and the ring have no successor. `--hm-ink` becomes `--mark-ink` and `--hm-band` `--mark-band`. The pen (`handLine`, `handRing`, `strokeRibbon` and the rest) has no successor: copy `stroke.ts` into the site. atlas changes its mounts, `InkStroke.vue` and `color.css:641`; the sci dashboards change `HomeView.vue:43`, `DashboardBody.vue:276` and the tests that match `<HandMark` or `.hm-ink`.",
  },

  P("5. Stylesheet paths and the aurora's palette maths (W-G.7, Z-8)", "W-G.7, as its addendum reconciles it: each component entry gets its own stylesheet, `dist/styles/<entry>.css`, exported as `./styles/<entry>`; `./styles` delivers the foundation only (tokens, theme, typography, glass, base, transitions, utilities, accessibility); `./styles.css` and `dist/component-styles.css` are removed; the `@source \"../*.js\"` backstop is deleted; `deriveAurora` and `paletteToCssGradient` move to `./aurora-palette`. On the tree, `dist/styles/*` and `dist/components/*` are copies of the `src/` stylesheets in the style closure (`vite.style-fold.ts:421-422`)."),
  {
    title: "`./styles.css` (`dist/component-styles.css`)", group: "Z-8", keys: ["styles.css-entry"],
    def: "`package.json:475`.",
    finding: "One site imports it: value.js `demo/styles/foundation.css:70`, the line after its `@import \"@mkbabb/glass-ui/styles\"` (`:69`).",
    migration: "Removed. Import `@mkbabb/glass-ui/styles` once, and `@mkbabb/glass-ui/styles/<entry>` for each part a page renders. value.js deletes `foundation.css:70` and adds its entries' imports.",
  },
  {
    title: "`./styles` becomes the foundation only", group: "Z-8", keys: ["glass-styles-import"], filter: String.raw`@import\s+["']@mkbabb/glass-ui/styles["']`, cap: 6,
    def: "`./styles` (`package.json`, `exports`) delivers every component's stylesheet today (`src/styles/index.css`).",
    finding: "Every site that renders glass parts imports `./styles` and relies on it for each part's CSS: atlas (`styles/index.css:7`), the sci dashboards (`dashboards/styles.css:6`), value.js (`demo/styles/foundation.css:69`), keyframes.js (`demo/styles/style.css:3`), fourier (`web/src/style.css:3`), daraksha (`src/styles.css:3`), gaggle (`dashboard/src/style.css:3`, `dashboard/src/report/styles/kit.css:3`, and its prototypes), slides (`src/styles/index.css:13`), the tracker (`admin/style.css:5`), speedtest (`src/design/index.css:42`). Home Assistant and the invitation import by `dist/` path instead (next sections).",
    migration: "`@mkbabb/glass-ui/styles` carries the foundation only. Beside it, import `@mkbabb/glass-ui/styles/<entry>` for each part the page renders (for a dock, `@mkbabb/glass-ui/styles/dock`). A part rendered without its stylesheet paints unstyled. Every site above adds its entries' imports under its `./styles` line.",
  },
  {
    title: "Tailwind `@source` lines over glass's `dist`", group: "Z-8", keys: ["source-over-glass"], filter: String.raw`^\s*@source`, cap: 8,
    def: "Glass deletes its own `@source \"../*.js\"` backstop (`src/styles/index.css:283-313` as W-G.7 read it; the comment remains at `:295`); component utilities ship compiled in each entry's stylesheet.",
    finding: "gaggle (`dashboard/src/style.css:5`, `dashboard/src/report/styles/kit.css:9`, ten prototypes), slides (`src/styles/index.css:15`) and the tracker (`admin/style.css:7`) scan `node_modules/@mkbabb/glass-ui/dist`. Home Assistant lists 81 `dist/*.js` files one by one, most of them content-hashed chunks, (`frontend/src/core/sheet.css:68-148`), checked by its `frontend/src/core/glass_css_route.ts`; those names change on every glass build.",
    migration: "No `@source` line over glass's `dist` is needed, since each entry's stylesheet carries its compiled utilities. gaggle, slides and the tracker delete theirs; Home Assistant deletes its `@source` block and the route check that lists it.",
  },
  {
    title: "Stylesheets imported by `dist/` path", group: "Z-8", keys: ["glass-dist-path"], filter: String.raw`@import`, cap: 12,
    def: "`dist/` paths sit outside `exports`; a site reaches them through a relative `node_modules` path. The table at the end of this file maps each of Home Assistant's 44 imported paths and the invitation's 10 to the source file it copies on the tree.",
    finding: "Home Assistant imports 44 stylesheets by path (`frontend/src/core/sheet.css:23-66`, the same on `master` and `apx/ui-r16`), the invitation 10 (`src/styles.css:5-14` at `refine`). atlas reads three `dist/` files in tests only. Under W-G.7 the foundation partials keep their paths, the component sheets (`dist/components/…`) and the per-entry Vite sheets (`dist/switch.css` and kin) move into `dist/styles/<entry>.css`, and two of Home Assistant's paths are removed outright: `styles/glass-specular-track.css` (Z-7, section 9) and `components/tabs/styles/drag.css` (section 1). BM.md's rule holds each moved path to a MIGRATION row and a line in Home Assistant's message.",
    migration: "Component stylesheets move from `dist/components/<part>/…` and `dist/<entry>.css` to `dist/styles/<entry>.css`, exported as `./styles/<entry>`. Home Assistant and the invitation replace each component path with its entry's `./styles/<entry>` import (table at the end), keep the foundation paths, and delete the `glass-specular-track.css` and `drag.css` imports.",
  },
  {
    title: "deriveAurora, paletteToCssGradient, resolveRenderMode", group: "Z-8", keys: ["aurora-derive"], cap: 10,
    def: "`deriveAurora` and `paletteToCssGradient` on `./aurora` (`src/components/aurora/index.ts`); `resolveRenderMode` at `src/components/aurora/constants/renderMode.ts`, called by `Aurora.vue:116`.",
    finding: "value.js imports all three from `./aurora` (`demo/app/composables/boot/useAtmosphere.ts:26-28`, `seeded-ground.ts:30`), and speedtest imports `deriveAurora` (`src/config/auroraConfig.ts:3`). atlas names `resolveRenderMode` in a comment. W-G.7's MIGRATION says W-G.1 deletes `resolveRenderMode`; W-G.1 is in the blob run (13.0.0, RELEASE-TRAIN §1.7), so in 12.0.0 `resolveRenderMode` stays on `./aurora`.",
    migration: "`deriveAurora` and `paletteToCssGradient` move to `@mkbabb/glass-ui/aurora-palette`, which carries no renderer; `./aurora` no longer exports them. value.js and speedtest change their import lines. `resolveRenderMode` is unchanged in 12.0.0.",
  },

  P("6. The reserve attribute (Z-14)", ""),
  {
    title: "[data-reserve]", group: "Z-14", keys: ["data-reserve"],
    def: "`src/components/dock/styles/dock.css:260` (`[data-reserve] { … }`), documented at `:255-259`. 11.1.2 narrowed it to wrappers that hold a dock; the dock-owned name is M-23's (the next minor).",
    finding: "No site sets it. value.js names it in an e2e comment.",
    migration: "Removed; use the dock-owned reserve attribute the dock release adds. No site changes a line.",
  },

  P("7. The overlay layer, the material and the radius tokens (Z-18, Z-19, Z-20, Z-21)", ""),
  {
    title: "data-reveal becomes data-glass-reveal (Z-19)", group: "Z-19", keys: ["data-reveal"], cap: 10,
    def: "Written by the overlay seam (`src/components/_shared/overlay/content.ts:53`, `:78`) and read by `reveal.css` and `overlay-plate.css`; `vReveal` writes the same attribute for its own entrance (`src/composables/motion/reveal/vReveal.ts:21`). The deck's capture rules read `[data-reveal]` (`deck/styles/capture.css:73-74`).",
    finding: "fourier writes `data-reveal=\"menu\"` on its own dropdown to take glass's menu register (`web/src/components/paper/search/PaperSearchDropdown.vue:191`) and reads it in an e2e test (`web/e2e/f-w14-uia-r2.spec.ts:200`). slides has its own `[data-reveal]` entrance (`src/deck/reveal.ts:11`, its deck CSS), and atlas its own (`src/platform/chrome/masthead/GalleryMasthead.vue:58`); both are the collision the rename ends.",
    migration: "Glass's overlay register is `data-glass-reveal`, with the same values (`menu`, `tooltip`, `overlay`). An element of your own that took glass's register with `data-reveal` writes `data-glass-reveal`. fourier changes `PaperSearchDropdown.vue:191` and its test; slides and atlas change nothing, and their own `[data-reveal]` rules stop reaching glass's plates.",
  },
  {
    title: "vReveal (W-L.6's wire or delete)", group: "Z-19", keys: ["vReveal"],
    def: "`src/composables/motion/reveal/vReveal.ts:25`, published on the root (`src/index.ts:515`) and `./motion-core` (`core/index.ts:54`).",
    finding: "No site imports it and no demo story reads it (`readings/p6.tsv`). slides' 95 `v-reveal` lines are its own directive (`src/deck/reveal.ts`). By W-L.6's rule (a function with no reader and no caller in `src`) the verdict is DELETE, which also leaves the rename one writer fewer.",
    migration: "Removed, no successor. No site changes a line.",
  },
  {
    title: "DialogContent's `scroll` (Z-19)", group: "Z-19", keys: ["DialogContent-scroll"],
    def: "`src/components/dialog/DialogContent.vue:60` (`scroll?: boolean`, default `false`). SheetContent has its own `scroll` (`SheetContent.vue:58`), which Z-19 does not name.",
    finding: "Seven sites set it: value.js (two dialogs), keyframes.js (`KeyboardShortcutsModal.vue:91`), fourier (`GalleryCardModal.vue:121`, `ExportModal.vue:93`, and `FullscreenViewer.vue:119` with `:scroll=\"false\"`), daraksha (`PortraitsGallery.vue:92`), gaggle (`PopupHost.vue:115`), the tracker (`admin/parts/ReplyEditor.vue:67`).",
    migration: "Removed: every Dialog is capped to the viewport and scrolls its body. Delete `scroll` (and `:scroll=\"false\"`) from `DialogContent`: value.js two lines, keyframes.js one, fourier three, daraksha one, gaggle one, the tracker one.",
  },
  {
    title: "--z-fullscreen and useModalShortcutBarrier (Z-19)", group: "Z-19", keys: ["z-fullscreen", "useModalShortcutBarrier"],
    def: "`--z-fullscreen` at `src/styles/tokens/scheme-motion.css:188`, bridged as `--z-index-fullscreen` (`theme/bridges.css:275`). `useModalShortcutBarrier` at `src/components/_shared/overlay/shortcuts.ts:24`, exported from `_shared/overlay/index.ts:44`, which is not a package entry, so it is not a public name.",
    finding: "atlas reads `var(--z-fullscreen, 150)` (`src/charts/frame/ChartFrame.css:493`), whose fallback keeps it working. fourier names the token in comments. No site imports the barrier.",
    migration: "`--z-fullscreen` and `--z-index-fullscreen` are removed; an overlay inside an expanded ExpandableContainer portals into it. atlas may delete its fallback reader. `useModalShortcutBarrier` needs no row.",
  },
  {
    title: "The material tokens Z-18 removes", group: "Z-18", keys: ["--dock-fg-on-aurora", "--glass-veil-ink", "--glass-backdrop-luma", "--control-surface-blur", "--input-on-glass", "--ink-perimeter"], cap: 8,
    def: "`--dock-fg-on-aurora` (`src/styles/tokens/glass.css:149`; `dock/styles/adaptive-legibility.css:47`, `:71`); `--glass-veil-ink` (`tokens/glass.css:34`, `tokens/dark-arm.css:284`); `--glass-backdrop-luma` (`adaptive-legibility.css:82`) with `--glass-backdrop-luma-knee` (`tokens/glass-fx.css:145`); `--control-surface-blur` (`tokens/glass.css:264`); `--input-on-glass` (`tokens/on-glass-fg.css:37`, `dark-arm.css:318`); `--ink-perimeter` (`tokens/color-radius.css:147`), which changes role.",
    finding: "Writers and readers per token: `--dock-fg-on-aurora` at value.js (reads it in `ApiStatusChip.vue:67`, writes it inline in `Dock.vue:220`) and daraksha (`HeadDock.vue:202`, `PhraseTray.vue:395`); `--glass-veil-ink` at Home Assistant (`styles/tokens.css:33`, `tiles/css/plate.css:22`), value.js tests, gaggle (`report/styles/dock.css:73` and prototypes), slides (`parkway-lab/theme.css:41`, `:61`) and the tracker (`admin/style.css:114`, `:168`); `--control-surface-blur` set to `none` at atlas (`design/tokens/elevation.css:130`), Home Assistant (`styles/tokens.css:56`, `:84`) and the invitation (`src/styles.css:1786`, `:1830`); `--input-on-glass` at Home Assistant (`styles/tokens.css:27`) and value.js (`styles/shell.css:367`, `GenerateControls.vue:449`); `--ink-perimeter` read in a `color-mix()` at value.js (`styles/utils.css:166`) and Home Assistant's a11y test. No site reads `--glass-backdrop-luma`. The successors are the route's tokens in D3's converged spec, which B32 builds; until it names them the rows below say what leaves.",
    migration: "The five tokens are removed and `--ink-perimeter` changes meaning; the successor names come with the material's spec. A declaration that sets a removed token becomes dead: Home Assistant, gaggle, slides, the tracker, atlas, the invitation, value.js and daraksha delete or re-point theirs (counts in the finding). value.js re-points its two readers of `--dock-fg-on-aurora` and `--ink-perimeter`.",
  },
  {
    title: "GlassDock's `backgroundCanvas` and `backdropMode` (Z-18)", group: "Z-18", keys: ["backgroundCanvas", "backdropMode"], filter: String.raw`background-canvas|backgroundCanvas|backdrop-mode=|backdropMode`, cap: 8,
    def: "`backgroundCanvas` in `DockProps` (`src/components/dock/composables/useDockShellProps.ts:151`), read at `GlassDock.vue:305`. `backdropMode` (`\"live\" | \"static\"`) on GlassDock, Surface and Card.",
    finding: "value.js binds `:background-canvas=\"fieldCanvas\"` (`demo/shell/dock/Dock.vue:302`). keyframes.js has dropped its binding (one comment remains at `demo/app/dock/ChromeDock.vue:259`). `backdrop-mode=\"static\"` is set at atlas, the sci dashboards, Home Assistant, daraksha, gaggle, the invitation and keyframes.js; W-H.1's route A renames the values to `\"glass\" | \"opaque\"`, routes C to E rename them per their spec, so its rows wait on D3's route.",
    migration: "`backgroundCanvas` is removed: the dock samples no canvas. value.js deletes `:background-canvas`. `backdropMode`'s row is written with the route D3 takes.",
  },
  {
    title: "--radius and controlSizeClass (Z-20, W-C.4)", group: "Z-20", keys: ["--radius", "--control-pill-h"], filter: String.raw`--radius(?![-\w])|--control-pill-h|controlSizeClass`,
    def: "`--radius` at `src/styles/theme/radius.css:115` (0.625rem). `--control-pill-h` has no declaration; `glass/control-surfaces.css:41` and `utilities/components.css:33` read it as a knob. `controlSizeClass` is already gone (`src/components/_shared/control.ts:13`), so W-C.4's row for it is met.",
    finding: "fourier reads `var(--radius)` with no fallback (`web/src/components/visualization/ContourEditorCanvas.vue:942`); atlas reads it with a fallback (`src/filter/ui/VizOptionsBand.vue:186`). Home Assistant (`styles/scale.css:119`) and the tracker (`admin/style.css:119`) set their own. dns-analysis declares its own scale. value.js's e2e lists `--control-pill-h`. W-C.4's Tailwind override rows (`--radius-lg` and the five shadows go back to Tailwind's values) change the paint of `rounded-lg` and `shadow-*` at every site; this census does not count those utilities.",
    migration: "`--radius` is removed; read the role token you mean (`--radius-button`, `--radius-card`). fourier changes `ContourEditorCanvas.vue:942`; atlas's fallback reader and the two sites that set `--radius` change nothing that paints. `rounded-lg` paints 8 px and `shadow-*` paints Tailwind's shadows. W-C.4's row points to `--shadow-plate` and `--shadow-raised`, which are not declared on the tree; the library's shadow roles are `--shadow-card`, `--shadow-elevated` and `--shadow-modal`.",
  },
  {
    title: "Chip's `mode` becomes booleans (Z-21)", group: "Z-21", keys: ["Chip-mode", "ChipMode"],
    def: "`src/components/chip/types.ts:18-48` (`mode` per variant), `ChipMode` at `:5`, exported at `chip/index.ts:3`.",
    finding: "value.js (`SearchFilterBar.vue:53`, `TagChipSet.vue:21`, `EasingSpecimenStrip.vue:113`), gaggle at `tranche-c` only (`dashboard/src/components/ItemFilters.vue:22`, `:32`, `:45`) and speedtest (`SurveyField.vue:91`, `:110`, `:120`) set `mode=\"selectable\"`. W-E.6 wrote \"no sibling repo imports `./chip`\"; that no longer holds. No site imports `ChipMode`.",
    migration: "`mode` is replaced by booleans: `<Chip mode=\"selectable\">` becomes `<Chip selectable>`, and likewise `removable` and `action`; `data-mode` becomes `data-selectable`, `data-removable` or `data-action`; `ChipMode` is removed. value.js, gaggle (`tranche-c`) and speedtest change three lines each.",
  },
  {
    title: "--radius-panel and --radius-strip (Z-21)", group: "Z-21", keys: ["--radius-panel", "--radius-strip"], cap: 10,
    def: "`--radius-panel` and its `rounded-panel` utility at `src/styles/theme/radius.css:139`; `--radius-strip` at `:174`.",
    finding: "`--radius-panel` or `rounded-panel` is read at atlas (`HoverCard.vue:1191`, `VizAppendixDock.vue:389`, a test), Home Assistant (`tiles/css/home.css:49`), value.js (about a dozen components and `foundation.css:453`), keyframes.js (with a fallback, `EmbedCube.vue:442`) and fourier (`ConvergencePlot.vue:873`, `EquationView.vue:994`, three e2e tests). Home Assistant sets `--radius-strip` (`styles/scale.css:123`).",
    migration: "`--radius-panel`, `rounded-panel` and `--radius-strip` are removed. Read `--radius-card` for a plate, `--radius-button` for a panel inside one. atlas, Home Assistant, value.js, keyframes.js and fourier re-point each reader; Home Assistant deletes its `--radius-strip` line.",
  },
  {
    title: "Command's `open`, `defaultOpen` and `update:open` (Z-21)", group: "Z-21", keys: ["Command-open"],
    def: "`src/components/command/types.ts:9`, `:13`; defaults at `Command.vue:35-36`.",
    finding: "fourier binds both on Command (`web/src/components/paper/search/PaperSearchModal.vue:92-93`, `:91-92` at `f62g`).",
    migration: "Removed: a Command is always rendered and its host (a Dialog or Popover) owns open. fourier moves `:open` and `@update:open` to the dialog that holds the Command.",
  },
  {
    title: "Sheet's `side` takes `start` and `end` (Z-21)", group: "Z-21", keys: ["Sheet-side"], cap: 10,
    def: "`src/components/sheet/SheetContent.vue:44` (`side`, default `\"right\"` at `:65`).",
    finding: "`\"right\"` is set at atlas (three sheets, in a ternary with `'bottom'`), value.js (`VersionHistoryDrawer.vue:6`), daraksha (`PickerDrawer.vue:95`), gaggle (its prototypes and report sheets) and speedtest (`ResultDetailSheet.vue:27`). dns-analysis's `side=\"left\"` is on a SheetContent it does not import from glass. The default also changes, from `right` to `end`.",
    migration: "`side=\"left\"` and `side=\"right\"` become `side=\"start\"` and `side=\"end\"`; `top` and `bottom` are unchanged. atlas, value.js, daraksha, gaggle and speedtest change each `'right'`.",
  },

  P("8. The aurora's medium names and atoms (Z-23)", ""),
  {
    title: "AuroraMedium's values, the atoms helpers, vividness and huePath", group: "Z-23", keys: ["aurora-atoms", "Aurora-medium", "aurora-medium"], filter: String.raw`resolveAtoms|configToAtoms|DEFAULT_ATOMS|AuroraHuePath|AuroraAtoms|AuroraZones|DEFAULT_VIVIDNESS|VIVID_TARGET|"(?:pastel|crayon|watercolor|vangogh|oil-pastel|kuwahara|metal-gradient)"|:config`, cap: 8,
    def: "`AuroraMedium` at `src/components/aurora/constants/presets.ts:79` (`smooth`, `pastel`, `watercolor`, `oil`, `crayon`, `vangogh`, `oil-pastel`, `kuwahara`, `metal`, `metal-gradient`); the atoms helpers in `src/components/aurora/composables/atoms.ts`.",
    finding: "W-G.4's MIGRATION removes `resolveAtoms` with the atoms types. `resolveAtoms` is imported by value.js (`demo/app/composables/boot/atmosphere-calibration.ts:55` and more), keyframes.js (`demo/app/hero/HeroAurora.vue:69`, `:172`) and gaggle (`dashboard/src/field.ts:1`, `:20`, both refs); atlas imports `AuroraHuePath` (`useAuroraConfig.ts:32`); value.js lists the medium names in its picker (`demo/scenes/atmosphere/AuroraPane.vue:78-83`). atlas and keyframes.js spread `PAPER_WASH_GROUND`, whose medium is `crayon`. Z-23 is a design-first lane, so its names may change before it builds.",
    migration: "The medium names change: `pastel` and `crayon` become `chalk`, `watercolor` `wash`, `oil` and `vangogh` `dab`, `oil-pastel` `stick`, `kuwahara` `knife`, and `metal` and `metal-gradient` take `{ medium: \"knife\", finish: \"metal\" }`. The config is the atoms shape, so `resolveAtoms`, `configToAtoms`, `DEFAULT_ATOMS` and the atoms types are removed, with `vividness` and `huePath`. value.js, keyframes.js, gaggle and atlas change their aurora configs.",
  },

  P("9. Restraint's removals (Z-7, W-R.1)", "Z-7 is a 12.0.0 row with its own deletion list (W-R.1 §2.1 and §2.2). Its names are censused here because they are 12.0.0 removals that share files with the rows above."),
  {
    title: "The specular gleam: vSpecular, createSpecularWriter, useSpecularTracking, .glass-specular-track, --glass-specular-*", group: "Z-7", keys: ["specular"], cap: 10,
    def: "Root exports (`src/index.ts`) from `src/composables/glass/index.ts:9-12`; the class and tokens in `src/styles/glass-specular-track.css` and `src/styles/tokens/property-regs-specular.css`.",
    finding: "No site imports the three functions. `.glass-specular-track` is on atlas's `DockCrest.vue:74` (`:68` at `u/lv-atlas`) and speedtest's `CompleteBadge.vue:14`. Home Assistant sets `--glass-specular-intensity-*` and `--glass-specular-capsule-hover` to 0 (`styles/tokens.css:58`, `:71-72`, with tests and gate rows), as does gaggle (`report/styles/page-seats.css:13-15`, prototypes). Home Assistant imports `styles/glass-specular-track.css` by path (`core/sheet.css:28`).",
    migration: "The gleam is removed: `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, `.glass-specular-track`, every `--glass-specular-*` token, and `dist/styles/glass-specular-track.css`. atlas and speedtest delete the class; Home Assistant and gaggle delete their zeroing lines (and Home Assistant its tests and the stylesheet import).",
  },
  {
    title: "The press indent: useLiquidPress, tap-squish, --scale-press*, interactive-item's press", group: "Z-7", keys: ["press"], filter: String.raw`useLiquidPress|tap-squish|--scale-press|interactive-item`, cap: 10,
    def: "`useLiquidPress` on `./motion` (`src/composables/motion/index.ts:26`); `--scale-press`, `--scale-press-sm`, `--scale-press-dock` (`tokens/scale-paper.css:10-26`); `tap-squish` and the press leg of `interactive-item` (`utilities/base.css:255-333`).",
    finding: "`useLiquidPress` is imported by value.js (`demo/palettes/inspector/PaletteInspector.vue:186`, its test) and speedtest (`SurveyReview.vue:108`). `tap-squish` is on atlas (several plates and `DockSearch.vue:101`), Home Assistant (`tiles/chip.ts:34`), keyframes.js (`EasingField.vue:40`, `:130`) and speedtest. gaggle sets `--scale-press` and `--scale-press-sm` to 1 in its prototypes. fourier writes `interactive-item` in an e2e fixture.",
    migration: "Controls no longer shrink on press. `useLiquidPress` is removed; `tap-squish` and `--scale-press*` are removed. Delete the class and the import; a press shows in the control's fill. value.js and speedtest delete their `useLiquidPress` calls; atlas, Home Assistant, keyframes.js and speedtest delete `tap-squish`; gaggle deletes its `--scale-press` lines.",
  },
  {
    title: "--spring-press and its family (W-R.1 OQ-5, conditional)", group: "Z-7", keys: ["press"], filter: String.raw`--spring-press`, cap: 6,
    def: "`--spring-press`, `--spring-press-duration`, `--spring-press-exit-duration` and kin, generated from the `press` preset. W-R.1 OQ-5 removes the preset and `--spring-press` only \"if no reader remains\".",
    finding: "The family has wide site use: atlas, the sci dashboards, Home Assistant, value.js, fourier, gaggle and the invitation's `master` time their own transitions with it. OQ-5's condition reads glass's own readers; at the sites it does not hold.",
    migration: "Proposal: keep `--spring-press` and its durations through 12.0.0, or give each site line its replacement curve in the row if the lane removes them.",
  },
  {
    title: "--scale-hover, the grain, the enter blurs, --lq-stretch-*, the second slide, .is-cel", group: "Z-7", keys: ["--scale-hover", "glass-grain", "enter-blur", "--lq-stretch", "enter-slide", "is-cel"], cap: 6,
    def: "`--scale-hover` (`tokens/scale-paper.css:9`); `--glass-grain-opacity` (`tokens/glass-fx.css:10`) and `--glass-grain-engage-duration` (`:22`); `--lq-enter-blur` (`glass/liquid-enter.css:48`), `--glass-reveal-blur` (`glass/reveal.css`), `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-tooltip-blur` (`tokens/motion-registers.css:73-87`), `--top-layer-enter-blur` (`tokens/scroll-tokens.css:70`); `--lq-stretch-x` and `--lq-stretch-y` (`liquid-enter.css:52-53`, `reveal.css:84-85`); `--enter-overlay-slide` and `--enter-menu-slide` (`motion-registers.css:74`, `:81`); `.is-cel` and `gl-cel-slam` (`liquid-enter.css:122-126`).",
    finding: "speedtest reads `--scale-hover` (`src/design/index.css:316`). value.js and daraksha set `--glass-grain-opacity: 0`; slides reads it with fallbacks. daraksha sets `--enter-overlay-blur: 0px` at `origin/master` only, and `--lq-stretch-x`/`-y: 1` (`src/shell/Gloss.vue`). Home Assistant sets `--enter-overlay-slide: 8px` (`styles/scale.css:9`), daraksha `4px`, fourier reads it with a fallback. The invitation's `src/parts/tokens.css:96` is a copied keyframe of its own. No site uses `.is-cel`.",
    migration: "Removed: the hover lift's scale, the plate grain, every enter blur, the squish channels, the second slide of an overlay that scales, and `.is-cel`. Each site line above sets or reads a token that no longer exists and is deleted: speedtest one, value.js one, daraksha up to five, slides two, Home Assistant one, fourier one.",
  },

  P("10. Specular's two deprecations", "`design/specular/RULING.md` item 4 left both in place through 11.x as deprecated, and BM-9's list did not carry them."),
  {
    title: ".glass-capsule-hover outside a dock", group: "specular", keys: ["glass-capsule-hover"], filter: String.raw`glass-capsule-hover`,
    def: "Matched only inside a dock, by the dock clip (`src/styles/glass/glass-capsule.css:124`, `.glass-dock .dock-icon-button.glass-capsule-hover`). Glass still writes it on Button (`Button.vue:120`), Chip (`chipVariants.ts:6`), Configurator's preset chips (`Configurator.vue:431`), DockControl (`DockControl.vue:93`) and others.",
    finding: "keyframes.js writes it on a control outside a dock (`demo/components/instrument/pane/channel-controls/EasingField.vue:40`), where it matches nothing. Home Assistant's chips carry it through glass's `chipVariants` (`frontend/src/tiles/chip.ts:34`), and its hover witness's comment names it (`tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5`). value.js names it in a comment.",
    migration: "Glass writes `.glass-capsule-hover` only on a dock seat, and the class means nothing elsewhere. keyframes.js deletes it from `EasingField.vue:40`; Home Assistant corrects its witness's comment.",
  },
  {
    title: "The Button's --glass-btn-press-t write", group: "specular", keys: ["--glass-btn-press-t"],
    def: "Written by Button through `useLiquidPress` (`src/components/button/Button.vue:112`), registered at `src/styles/tokens/property-regs-specular.css:46`, read only under `.glass-specular-track` (`glass/material.css:231`).",
    finding: "value.js reads it for its swatch's wet look: `var(--glass-btn-press-t, 0)` at `demo/shared/ui/SwatchButton.vue:175`. After the removal the fallback 0 holds, so the swatch keeps its hover wetness and loses its press wetness.",
    migration: "Button no longer writes `--glass-btn-press-t` (it goes with the press and the gleam). value.js reads the press from the Button's `:active` state instead (`SwatchButton.vue:175`).",
  },

  P("11. The `./sidebar` demotion (COLO-2)", ""),
  {
    title: "./sidebar", group: "COLO-2", keys: ["sidebar"],
    def: "`package.json:243` publishes `src/composables/sidebar/index.ts`: `useScrollTracker`, `useSidebarFollow`, `useSidebarState`, `useTreeIndex`, `buildTreeIndex`, `isActive`, `isInActiveChain`, `useScrollTo`, `useClickDelegate`, `useLazyLoader`, and their types. No `src` file outside the module imports it (L13's premise holds).",
    finding: "**fourier imports it**: `useSidebarState` (`web/src/components/paper/PaperView.vue:12`) and the type `GenericSidebarState` (`web/src/components/paper/paperToc.ts:25`), on both refs. COLO-2's \"zero importers\" counted glass's `src` only.",
    migration: "Proposal: demote every name but `useSidebarState` and its types, which keep their door, or demote all and give fourier the row: `./sidebar` is removed; copy `useSidebarState` and the tree index it uses into the site. fourier changes `PaperView.vue:12` and `paperToc.ts:25`.",
  },

  P("12. Z-27's removal halves", ""),
  {
    title: "--configurator-stage-min", group: "Z-27", keys: ["--configurator-stage-min"],
    def: "`src/styles/tokens/sizing-config.css:49`, read at `configurator/styles.css:321`.",
    finding: "No site reads or sets it.",
    migration: "Removed: the Configurator's stage yields to its controls. No site changes a line.",
  },
  {
    title: "disableTransitions and setDisableTransitions", group: "Z-27", keys: ["disableTransitions", "DarkModeToggle-disableTransitions"], filter: String.raw`disable-transitions|disableTransitions|setDisableTransitions`, cap: 8,
    def: "DarkModeToggle's prop at `src/components/dark-mode-toggle/DarkModeToggle.vue:14`; `useGlobalDark().setDisableTransitions` at `src/composables/dark/useGlobalDark.ts:43`, `:171`.",
    finding: "atlas passes `:disable-transitions` to glass's DarkModeToggle (`src/platform/chrome/dock/components/DockThemeToggle.vue:29`) and threads a `disableTransitions` prop of its own through its dock (`Dock.vue:100-762`). The tracker passes `:disable-transitions=\"false\"` (`admin/App.vue:54`). fourier names it in a comment; gaggle asserts its absence in a test. The removal waits for BM-1's crossfade (T-27).",
    migration: "Removed: every theme flip is one crossfade; mark an element `data-allow-motion` to keep its own transition through the flip. atlas deletes `:disable-transitions` at `DockThemeToggle.vue:29` and may retire its own prop; the tracker deletes its attribute.",
  },
  {
    title: "WARP_RESPONSE, WARP_ZETA and the warp's response and zeta options", group: "Z-27", keys: ["warp"],
    def: "`src/components/constellation/constants.ts:48-49`, exported from `./constellation`; `ConstellationWarpConfig.response` and `.zeta`.",
    finding: "No site reads them.",
    migration: "Removed; the warp takes `ConstellationWarpConfig.spring`, a spring preset name. No site changes a line.",
  },
  {
    title: "DISSOLVE_DIALECTS, dissolveDialect and their types", group: "Z-27", keys: ["dissolve-dialects"],
    def: "`src/composables/motion/dissolve/dissolveGrammar.ts:27-52`, on `./motion-core`.",
    finding: "No site reads them.",
    migration: "Removed, no successor; the toast's vaporize (`VAPORIZE_CONSTANTS`) is the dismissal glass builds. No site changes a line.",
  },
  {
    title: "SelectTrigger's `w-full` and EasingCurve's `travel`", group: "Z-27", keys: ["EasingCurve-travel"],
    def: "`w-full` in SelectTrigger's class list (`src/components/select/SelectTrigger.vue:71`); `travel` at `src/components/easing/EasingCurve.vue:48`. Both are W-L.1's 11.0.0 rows, still unbuilt on release/11.2.0.",
    finding: "No site sets `travel`. Every SelectTrigger at every site fills its container today; this census does not read which of them rely on it.",
    migration: "SelectTrigger sizes to its content; add `class=\"w-full\"` where a full-width trigger is meant (a LabeledField still fills). EasingCurve's `travel` is removed; its marker sits on the stroke at `progress`. Each site reads its Select triggers at the release candidate.",
  },
  {
    title: "The cut cap's tokens (W-I.1)", group: "Z-27", keys: ["cut-cap"], filter: String.raw`--dock-cap-(?:rest|cut)|gl-dock-cap-|--dock-run(?![-\w])`,
    def: "`--dock-cap-rest` and `--dock-cap-cut` (`src/components/dock/styles/run.css:760-780`), the `gl-dock-cap-*` keyframes, the `--dock-run` scroll timeline.",
    finding: "gaggle sets `--dock-cap-cut` at `tranche-c` only (`dashboard/src/App.vue:175`); Home Assistant's test asserts its absence; value.js names the keyframes in e2e comments. `--dock-run-gap` and the other `--dock-run-*` tokens are different names and stay.",
    migration: "Removed: the plate is a stadium at every rest. gaggle's `tranche-c` deletes its `--dock-cap-cut` line.",
  },
  {
    title: "R-314: exports removed in earlier majors with no MIGRATION row", group: "Z-27", keys: ["earlier-major"],
    def: "`critical-partition`, `useBloomUp`, `useDockFission`, `useDockContextSilhouette`, `useLiquidSpine` and `docs/canon/primitives.json` are not published on release/11.2.0; glass names some of them in comments only.",
    finding: "No site reads any of them.",
    migration: "One row each in the earlier major's section, each \"removed, no successor\". No site changes a line.",
  },
  {
    title: "R-338: MetricStack and the metric files move to speedtest", group: "Z-27", keys: ["MetricStack"], filter: String.raw`glass-ui/metric|<MetricStack|MetricStack\b`, cap: 10,
    def: "`./metric` (`package.json:379`) publishes `Metric`, `MetricRow`, `MetricStack`, `coalesceMetric`, `metricPolarity` (`src/components/metric/index.ts:1-4`) and `components/metric/styles.css`.",
    finding: "**MetricStack has two readers outside speedtest**: gaggle (`dashboard/src/roles/total/NowView.vue:11`, `:157`, at `site-r-w6`) and the tracker (`admin/pages/MessagesPage.vue:10`, `:77`; `admin/pages/RepliesPage.vue:9`, `:96`). `Metric` is imported by Home Assistant (seven tiles), fourier (five files), gaggle (four files), the tracker and speedtest, and Home Assistant imports `components/metric/styles.css` by path (`core/sheet.css:66`). A move to speedtest breaks four sites.",
    migration: "Proposal: strike R-338's move, or narrow it to a part no other site reads; nothing in `./metric` qualifies at today's refs. If the lane moves MetricStack anyway, gaggle and the tracker each copy it into their source and change their import lines.",
  },
  {
    title: "F-26's dropped picker prop", group: "Z-27",
    def: "F-26 replaces EasingPicker with keyframes.js's newer picker in 11.4.0, and a prop the new picker drops is Z-27's.",
    finding: "No prop is named until F-26 is built; this census reads it at the next round.",
  },
];

export const TAIL = () => {
  let s = `\n## 13. Home Assistant's and the invitation's stylesheet paths, mapped\n\nEach \`dist/\` path a site imports, the source file it copies on the tree (\`vite.style-fold.ts:421-422\`), and where W-G.7 puts it. "Foundation" paths stay (W-G.7 item 3). "Entry" paths move into the entry's \`dist/styles/<entry>.css\`. "Built" paths are emitted by the build, with no source file of the same name.\n\n| site | line | \`dist/\` path | source on the tree | under W-G.7 |\n| --- | --- | --- | --- | --- |\n`;
  const HA = [[23,"styles/tokens.css","foundation"],[24,"styles/typography.css","foundation"],[25,"styles/theme.css","foundation"],[26,"styles/glass.css","foundation"],[27,"styles/track-well.css","not in W-G.7's foundation list; the lane places it"],[28,"styles/glass-specular-track.css","removed with the gleam (Z-7)"],[29,"styles/paper.css","not in W-G.7's foundation list; the lane places it"],[30,"components/dock/styles/index.css","entry: `./styles/dock`"],[31,"components/dock/styles/controls.css","entry: `./styles/dock`"],[32,"components/card/styles.css","entry: `./styles/card`"],[33,"components/_shared/feedback/feedback-tone.css","shared partial; carried by each entry that needs it"],[34,"components/_shared/feedback/dot-ring.css","shared partial; carried by each entry that needs it"],[35,"styles/transitions.css","foundation"],[36,"styles/animations.css","not in W-G.7's foundation list; the lane places it"],[37,"styles/viz-reveal.css","not in W-G.7's foundation list; the lane places it"],[38,"styles/scroll-driven.css","not in W-G.7's foundation list; the lane places it"],[39,"styles/scroll-choreography.css","not in W-G.7's foundation list; the lane places it"],[40,"components/card/scroll.css","entry: `./styles/card`"],[41,"styles/scroll-chrome.css","keeps its path (BM-9)"],[42,"styles/utilities.css","foundation"],[43,"components/_shared/menu/menu.css","shared partial; carried by `./styles/menu` and `./styles/select`"],[44,"components/button/styles.css","entry: `./styles/button`"],[45,"components/tabs/styles/segmented.css","entry: `./styles/tabs`"],[46,"components/tabs/styles/drag.css","removed with the drag (BM-9)"],[47,"components/sheet/styles.css","entry: `./styles/sheet`"],[48,"components/dialog/styles.css","entry: `./styles/dialog`"],[49,"components/slider/styles.css","entry: `./styles/slider`"],[50,"styles/components.css","built (compiled component utilities); replaced by each entry's compiled utilities"],[51,"styles/accessibility.css","foundation"],[52,"index.css","built (the root entry's Vite sheet); entry: `./styles/<entry>` per part"],[53,"switch.css","built; entry: `./styles/switch`"],[54,"control.css","built (a shared chunk's sheet); carried by each entry that needs it"],[55,"toggle-group.css","built; entry: `./styles/toggle-group`"],[56,"data-table.css","built; entry: `./styles/data-table`"],[57,"collapsible.css","built; entry: `./styles/collapsible`"],[58,"checkbox.css","built; entry: `./styles/checkbox`"],[59,"radio-group.css","built; entry: `./styles/radio-group`"],[60,"separator.css","built; entry: `./styles/separator`"],[61,"status-dot.css","built; entry: `./styles/status-dot`"],[62,"label.css","built; entry: `./styles/label`"],[63,"labeled-field.css","built; entry: `./styles/labeled-field`"],[64,"progress.css","built; entry: `./styles/progress`"],[65,"number-field.css","built; entry: `./styles/number-field`"],[66,"components/metric/styles.css","entry: `./styles/metric`"]];
  const INV = [[5,"styles/tokens.css","foundation"],[6,"styles/theme/radius.css","foundation (a theme partial)"],[7,"styles/theme/bridges.css","foundation (a theme partial)"],[8,"styles/theme/dark.css","foundation (a theme partial)"],[9,"styles/glass.css","foundation"],[10,"styles/utilities/base.css","foundation"],[11,"components/button/styles.css","entry: `./styles/button`"],[12,"components/dock/styles/index.css","entry: `./styles/dock`"],[13,"components/dock/styles/controls.css","entry: `./styles/dock`"],[14,"components/dark-mode-toggle/dark-mode-toggle.css","entry: `./styles/dark-mode-toggle`"]];
  const T = path.join(D, "trees/r1-544f552aa");
  const src = (p) => (/^(styles|components)\//.test(p) ? (fs.existsSync(path.join(T, "src", p)) ? `\`src/${p}\`` : "none") : "none (a Vite sheet)");
  for (const [ln, p, fate] of HA) s += `| Home Assistant | \`frontend/src/core/sheet.css:${ln}\` | \`${p}\` | ${src(p)} | ${fate} |\n`;
  for (const [ln, p, fate] of INV) s += `| invitation | \`src/styles.css:${ln}\` | \`${p}\` | ${src(p)} | ${fate} |\n`;

  // P-6
  const rows = read("readings/p6.tsv");
  const LISTED = new Set(["useSpringMount","useSelectionIndicator","useTabDragMorph","useDockCtaReceive","DOCK_CTA_RECEIVE_BANDS","useLiquidReveal","positionsAt","partialSumAt","dftFromPoints","comp","FOURIER_FIGURE_KEYS","makeEllipticSpectrum","makeHarmonicFigure","FOURIER_FIGURES","DockBackgroundToggle","useDockSearch","useDockContext","provideDockContext","DOCK_CONTEXT_KEY","HandMark","SHAPES","handBand","handLine","handRing","markDuration","minJerk","serialize","strokeRibbon","vReveal","useScrollChrome","vSpecular","createSpecularWriter","useSpecularTracking","useLiquidPress","WARP_RESPONSE","WARP_ZETA","DISSOLVE_DIALECTS","dissolveDialect","configToAtoms","DEFAULT_ATOMS","DEFAULT_VIVIDNESS","VIVID_TARGET","resolveAtoms","useScrollTracker","useSidebarFollow","useSidebarState","useTreeIndex","buildTreeIndex","isActive","isInActiveChain","useScrollTo","useClickDelegate","useLazyLoader","Metric","MetricRow","MetricStack","coalesceMetric","metricPolarity"]);
  const kind = (r) => /vue-shim/.test(r[2]) ? "component" : /^[A-Z][A-Z0-9_]+$/.test(r[1]) ? "constant" : /^use[A-Z]|^provide[A-Z]|^v[A-Z]/.test(r[1]) ? "composable" : "function";
  const verdict = (r) => { const k = kind(r); const src = Number(r[7]); if (k === "component") return "WIRE"; if (k === "constant") return "UNEXPORT"; return src > 0 ? "UNEXPORT" : "DELETE"; };
  const PRECEPT = {
    useLiquidFlex: "writes `--lq-stretch-*` per frame, a squish; P5 bars a custom property written per frame to drive motion, and W-R.1 keeps it only for the drag morph and the pager worm",
    useDragMorph: "its callers are the SegmentedTabs drag and the switcher drag, both removed in 12.0.0 (sections 1 and 2)",
    useElementMorph: "the morph machinery of the CTA seat and the drags; after section 1 its readers are internal",
    lockSpatialTransition: "part of the same morph machinery",
    useDragVelocity: "its one caller is the Slider's velocity bridge for the loupe (`Slider.vue:579-586`), which leaves with the loupe (Z-2)",
    writeVelocityWeight: "writes a motion weight onto an element per frame (P5)",
    motionWeightOf: "part of the same per-frame weight writer",
    capAtWeight: "part of the same per-frame weight writer",
    effectiveCap: "part of the same per-frame weight writer",
    MOTION_WEIGHT_REST: "part of the same per-frame weight writer",
    useSheetDetents: "the detent engine BM-10's native scroller replaces for detented sheets (Z-3); it stays only if a sheet without detents still runs it",
    BLOB_STRETCH_GAIN: "a stretch gain; restraint keeps stretch to the spatial morphs the owner ruled, and the blob run is 13.0.0's",
    BLOB_STRETCH_MAX: "as `BLOB_STRETCH_GAIN`",
    DEFAULT_MAX_STRETCH: "the pager worm's stretch; W-R.1 keeps the worm's flex, so UNEXPORT, not DELETE",
    isSoftwareWebGLRenderer: "the WebGL tier probe; W-G.1 (13.0.0) removes the tier resolver",
    IMAGE_BLUR_MIN_DEFAULT: "the aurora's image source, which W-L.6 retires through W-G.4 (Z-23)",
    IMAGE_BLUR_MAX_DEFAULT: "as `IMAGE_BLUR_MIN_DEFAULT`",
  };
  const prop = rows.filter((r) => r[3] === "-" && Number(r[5]) === 0 && !LISTED.has(r[1]));
  const seen = new Set();
  const uniq = prop.filter((r) => { const k = r[1]; if (seen.has(k)) return false; seen.add(k); return true; });
  const all = new Set(rows.map((r) => r[1]));
  const siteRead = new Set(rows.filter((r) => r[3] !== "-").map((r) => r[1]));
  const demoOnly = new Set(rows.filter((r) => r[3] === "-" && Number(r[5]) > 0).map((r) => r[1]));
  const none = new Set(rows.filter((r) => r[3] === "-" && Number(r[5]) === 0).map((r) => r[1]));
  s += `\n## 14. W-L.6's whole-surface P-6 pass (proposals only)\n\n**The census.** On release/11.2.0 the 64 JS entries publish ${rows.length} entry and name pairs, ${all.size} distinct runtime names (\`readings/surface.tsv\`; types left out). Joined to every named import at the refs above (\`readings/imports.tsv\`) and to the demo's files: ${siteRead.size} names are read by a site, ${[...demoOnly].filter((n) => !siteRead.has(n)).length} by the demo only, and ${[...none].filter((n) => !siteRead.has(n) && !demoOnly.has(n)).length} by nobody (\`readings/p6.tsv\`). W-L.6 read 227 of 468 unread at 10.1.0, over a roster that also held chicago, scaena, bbnf-buddy, muster, words and bbnf-lang; this roster is the brief's ten sites plus the sci dashboards, speedtest and dns-analysis.\n\n**The rule** is W-L.6 §3.2's, by kind: a component a site would mount is WIRED into a demo story; a composable or function is UNEXPORTED if \`src\` still calls it and DELETED if nothing does; a constant or table is UNEXPORTED; an entry left with no published name leaves \`exports\`. Read against BM's precepts (restraint, P5's compositor rule, the one selection mark), a few names carry a second reason, given in the last column.\n\n**The names beyond the lists above** (${uniq.length}; the names sections 1 to 12 already remove are left out). The \`src\` column counts other \`src\` files that name it, barrels left out.\n\n| entry | name | kind | \`src\` files | verdict | precept note |\n| --- | --- | --- | --- | --- | --- |\n`;
  for (const r of uniq) s += `| \`${rows.filter((x) => x[1] === r[1]).map((x) => x[0]).join("`, `")}\` | \`${r[1]}\` | ${kind(r)} | ${r[7]} | ${verdict(r)} | ${PRECEPT[r[1]] || ""} |\n`;
  const read2 = rows.filter((r) => PRECEPT[r[1]] && (r[3] !== "-" || Number(r[5]) > 0));
  if (read2.length) {
    s += `\n**Names with a reader that a precept would still change** (proposals; each keeps its door until a row with its own MIGRATION line moves it):\n\n`;
    const done = new Set();
    for (const r of read2) { if (done.has(r[1])) continue; done.add(r[1]); s += `- \`${r[1]}\` (${r[0]}; read by ${r[3] !== "-" ? r[3] : "the demo"}): ${PRECEPT[r[1]]}.\n`; }
  }
  const entriesEmpty = ["./fourier-math", "./pager-dots", "./handmark", "./axes"].filter((e) => { const rs = rows.filter((r) => r[0] === e); return rs.length && rs.every((r) => r[3] === "-" && Number(r[5]) === 0); });
  s += `\n**Entries the rule would empty.** ${entriesEmpty.length ? entriesEmpty.map((e) => `\`${e}\``).join(", ") + ": every runtime name on it is unread, so the entry leaves \`exports\` once its names go." : "none."} \`./fourier-math\` and \`./handmark\` already leave (sections 1 and 4).\n\n**Each proposal still needs**, before a lane builds it: a re-read at the sites' newest refs on the day; for a component, the demo story that wires it or the owner's word to delete it; and its MIGRATION row, \"removed, no successor\" for a DELETE and \"no longer exported\" for an UNEXPORT.\n`;
  s += `\n## 15. Open points this census hands to the 12.0.0 lanes\n\n- **The SegmentedTabs drag.** BM-9 removes it; BM-0's drafted affordance row keeps \"drag where the host opts in\". Settle before building (section 1).\n- **\`#search\`.** gaggle's newest line fills the slot; question 12's \"no site uses it\" no longer holds (section 2).\n- **DockControl's \`as\`.** Three sites render a link seat with it; the census proposes keeping it (section 2).\n- **R-339.** Proposed struck, with its reason (section 2).\n- **\`--dock-ring-width\` and \`--dock-ring-offset\`.** W-K.4 does not say whether they stay; daraksha sets both (section 3).\n- **\`resolveRenderMode\`.** Its deletion is W-G.1's, which is 13.0.0; it stays on \`./aurora\` in 12.0.0 (section 5).\n- **\`--spring-press\`.** OQ-5's condition fails at the sites; the census proposes keeping the family (section 9).\n- **\`./sidebar\`.** fourier reads \`useSidebarState\`; demote around it or give fourier the row (section 11).\n- **R-338.** MetricStack and Metric are read by four sites besides speedtest; the census proposes striking the move (section 12).\n- **Z-18's successor names.** They come with D3's converged spec (B32); the rows here say what leaves.\n- **F-26's dropped prop.** Read at the next round, once F-26 is built.\n`;
  return s;
};

// The sites that change a line for each name, as the sections' MIGRATION rows give them.
export const CHANGES = [
  ["useSpringMount", "none"], ["useSelectionIndicator", "none"], ["useTabDragMorph", "none (not public)"],
  ["The SegmentedTabs drag", "Home Assistant (one import); seven sites lose the drag with no line to change"],
  ["The CTA seat", "none"], ["./fourier-math", "none"], ["DockLayerGroup's switcher", "value.js, daraksha, Home Assistant"],
  ["--ease-cartoon-punch", "value.js, keyframes.js"], ["The Slider's", "none"], ["useScrollChrome", "none"],
  ["DockBackgroundToggle", "none"], ["useDockSearch", "none"], ["The `#search` slot", "gaggle, Home Assistant"],
  ["useDockContext", "none"], ["DockControl's", "none if `as` stays; else atlas, fourier, invitation"], ["DockSeparator", "none"],
  ["Z-15's additions", "none"], ["The exposed `graspHeld`", "keyframes.js (a test)"], ["Popover's", "fourier, daraksha, gaggle"],
  ["The dock tokens", "atlas, Home Assistant, value.js, daraksha, slides"], ["--focus-ring-shadow", "value.js, keyframes.js, gaggle"],
  ["--dock-ring", "value.js, daraksha"], ["HandMark", "atlas, sci dashboards"], ["`./styles.css`", "value.js"],
  ["`./styles` becomes", "every site that imports `./styles` (eleven)"], ["Tailwind `@source`", "Home Assistant, gaggle, slides, tracker"],
  ["Stylesheets imported", "Home Assistant, invitation"], ["deriveAurora", "value.js, speedtest"], ["[data-reserve]", "none"],
  ["data-reveal becomes", "fourier"], ["vReveal", "none"], ["DialogContent's", "value.js, keyframes.js, fourier, daraksha, gaggle, tracker"],
  ["--z-fullscreen", "none (atlas's fallback holds)"], ["The material tokens", "atlas, Home Assistant, value.js, daraksha, gaggle, slides, tracker, invitation"],
  ["GlassDock's", "value.js; `backdropMode` waits on D3's route"], ["--radius and", "fourier"], ["Chip's", "value.js, gaggle (`tranche-c`), speedtest"],
  ["--radius-panel", "atlas, Home Assistant, value.js, keyframes.js, fourier"], ["Command's", "fourier"], ["Sheet's", "atlas, value.js, daraksha, gaggle, speedtest"],
  ["AuroraMedium's", "value.js, keyframes.js, gaggle, atlas"], ["The specular gleam", "atlas, speedtest, Home Assistant, gaggle"],
  ["The press indent", "atlas, Home Assistant, value.js, keyframes.js, gaggle, speedtest"], ["--spring-press", "proposed kept; else seven sites"],
  ["--scale-hover", "Home Assistant, value.js, fourier, daraksha, slides, speedtest"], [".glass-capsule-hover", "keyframes.js; Home Assistant (a comment)"],
  ["The Button's", "value.js"], ["./sidebar", "fourier, unless `useSidebarState` keeps its door"], ["--configurator-stage-min", "none"],
  ["disableTransitions", "atlas, tracker"], ["WARP_RESPONSE", "none"], ["DISSOLVE_DIALECTS", "none"], ["SelectTrigger's", "read at the release candidate"],
  ["The cut cap's", "gaggle (`tranche-c`)"], ["R-314", "none"], ["R-338", "proposed struck; else gaggle, tracker"], ["F-26's", "not yet named"],
];
