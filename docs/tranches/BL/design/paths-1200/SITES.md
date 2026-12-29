# Letters

One a site, for 12.0.0's stylesheets, fonts and package. Every site was built in a copy at its newest commit with the lines below in it, on 12.0.0's package. Nothing was written in a site's own repository.

---

## atlas

Hi,

glass 12.0.0 is coming, and it changes how the styles arrive. Each glass part now brings its own stylesheet with its script, utilities included, so nobody scans glass's files and nobody needs `tw-animate-css`. I built `be90b8da` that way. The build passes with four lines, and the tests with three more:

- `styles/index.css` (36), delete: `@import "tw-animate-css";`
- `tests/browser/glass-root.css` (4), delete the same line
- `package.json` (154), delete: `"tw-animate-css": "^1.4.0",`
- `package.json` (175): `"typescript": "^5.9.0"` becomes `"typescript": "^6.0.3"`

`@mkbabb/glass-ui/styles` and `styles/font-files` stay as you import them (42), and your preset's order still holds.

TypeScript is the one to do first. glass's types need 6, and npm stops the install beside 5.9 even though the peer is optional. Your build, types and all, is clean on 6.0.3.

Two of your tests need a line or two:

- `tests/unit/laws/styles-contract.spec.ts` (172), after `"zoom-reset": "action hook (ZoomLens)",` add `"zoom-in": "action hook (ZoomLens)", "zoom-out": "action hook (ZoomLens)",`. Those two are button names in your `ZoomLens.vue`. The animation package happened to have utilities called the same, so the test never noticed them, and with the package gone it calls them dead classes.
- `tests/unit/laws/rc1-sheet-exit.spec.ts` (19): `dist/components/sheet/styles.css` is now `dist/styles/sheet.css`
- `tests/unit/laws/rc1-sheet-exit.spec.ts` (21): `data-side="bottom"` becomes `data-side="?bottom"?`, because the published sheet drops the quotes

With those in, 3,980 of your 3,982 unit tests pass. The other two read the version pin, and will want the new number. I drew atlas through sci-report's pages, before and after, and they match.

Thanks,
Mike

---

## sci-report

Hi,

Both branches build on glass 12.0.0 with atlas packed on top of it. Your root sheet doesn't change: `dashboards/styles.css` (5 to 7) is right as it is. The edits are in the package and the compiler's settings.

- `dashboards/package.json` (42), delete: `"tw-animate-css": "^1.2.5",`
- `dashboards/package.json` (43): `"typescript": "^5.8"` becomes `"typescript": "^6.0.3"`
- `tsconfig.json` (19), delete: `"baseUrl": ".",`
- `tsconfig.json` (21): `"@/*": ["dashboards/*"]` becomes `"@/*": ["./dashboards/*"]`

TypeScript 6 is needed because glass's types are written for it, and it no longer wants `baseUrl`. Your `vue-tsc` 2 runs on it without complaint.

Two tests open glass files by path:

- `tests/unit/school-grades/tokens.spec.ts` (336) reads `dist/components/button/styles.css`, now `dist/styles/button.css` (on `u/o95-r12-sci`)
- `tests/unit/school-grades/tokens.spec.ts` (346) is the same line (on `u/school-grades-sci`)
- `tests/unit/u-b8-demand-highlight-band.spec.ts` (16) reads `dist/handmark.css`, now `dist/styles/handmark.css`
- `tests/unit/u-b8-demand-highlight-band.spec.ts` (20): `--hm-band:light-dark` becomes `--hm-band:\s*light-dark`, since there's a space after the colon now

The Button line in that first test will want one more change, but it isn't 12.0.0's doing. 11.4 already rounds a Button by `var(--radius-control)`, and the test looks for half its height.

One thing changes under the keyboard. Your sliders' focus ring starts to show on a slider with two thumbs. You wrote it for every slider, but glass's rule for two thumbs was the heavier and drew its own over yours. In 12.0.0 your CSS wins over a part's wherever it loads:

- `dashboards/school-grades/styles/grades-controls.css` (162): `.slider-thumb:focus-visible {` is the rule, and it can stay as it is (on `u/o95-r12-sci`)
- `dashboards/school-grades/styles/grades-controls.css` (169) is the same rule (on `u/school-grades-sci`)

I compared eight pages of each branch on 11.4 and on 12.0.0, light on a wide screen and dark on a phone, the growth-weight page with its thin slider among them. Once the text face is in, they look the same. On a first visit they can differ: 11.4 sometimes left the page in the fallback for good, and 12.0.0 always ends in Plus Jakarta Sans, so a few labels in the dock come out 6 or 8 pixels wider than you may be used to.

The Plex preload in `dashboards/index.html` (117) keeps its path.

Thanks,
Mike

---

## value.js

Hi,

You get the most out of this one. In 12.0.0 the second glass sheet is gone, the fonts are plain files, and your plugin that deferred them has nothing left to do. The main stylesheet goes from 74 KB gzipped to 48 KB, and all of the CSS from 213 KB to 115 KB. Both `master` and `val-431` build with these lines:

- `demo/styles/foundation.css` (2), delete: `@import "tw-animate-css";`
- `demo/styles/foundation.css` (70), delete: `@import "@mkbabb/glass-ui/styles.css";`
- `demo/styles/foundation.css` (88), delete: `/*__GLASS_FONTS_DEFERRED__*/`
- `demo/app/main.ts` (36), add under `import "../styles/foundation.css";`: `import "@mkbabb/glass-ui/styles/fonts";`
- `vite.config.ts` (14), delete: `import { deferGlassFonts } from "./plugins/vite-defer-glass-fonts";`
- `vite.config.ts` (418, 436, 454): `, deferGlassFonts()` comes out of each plugin list
- `package.json` (119), delete: `"tw-animate-css": "^1.4.0",`

One more, for phones, and it isn't needed to build. The little needle on your channel thumbs is drawn in `::after`. On a touch screen glass keeps the thumb's touch target there, and the two have been pulling at each other: the needle sits at the thumb's edge today, and slides away from the thumb as the value goes up. Give it the other pseudo-element and it stays in the middle, with the whole touch target back:

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue` (408): `.channel-slider .slider-thumb::after {` becomes `.channel-slider .slider-thumb::before {`

Import the fonts from the script and not from `foundation.css`. You run Tailwind through PostCSS, which pastes an `@import` in place and leaves its font URLs pointing nowhere.

I loaded the page eight times fresh on each package. On yours the brand face never drew; on the new one it drew every time.

The test at `e2e/smoke/a11y-select-title.spec.ts` (525) reads `dist/components/slider/styles.css`, now `dist/styles/slider.css`, and `e2e/visual/capture.ts` (105) looks for inlined font data that isn't there any more.

Thanks,
Mike

---

## keyframes.js

Hi,

Nothing to change. `master` and `kf662` both build on glass 12.0.0 as they stand.

Keep the animation package. glass has stopped using it and won't ask for it, but your own markup still does, in `demo/components/instrument/pane/channel-controls/ChannelControls.vue` (321): `class: "animate-in`. So two lines stay:

- `package.json` (109): `"tw-animate-css": "^1.4.0",`
- `demo/styles/style.css` (2): `@import "tw-animate-css";`

The demo's CSS halves, from 207 KB gzipped to 104 KB, because the sheet you import in `demo/styles/fonts.css` (7), `@mkbabb/glass-ui/styles/fonts`, now points at font files instead of holding them. It also means a first visit always ends up in Plus Jakarta Sans. Before, one load in eight stayed in the fallback.

Thanks,
Mike

---

## fourier-analysis

Hi,

glass 12.0.0 drops the sidebar helpers. You're the only site that uses them, so I'd like them to live with you. Copy three files from glass's demo, `demo/stories/navigation/sidebar/` (`useSidebarState.ts`, `useTreeIndex.ts`, `types.ts`), into `web/src/components/paper/sidebar/`. They only need each other and Vue. Then:

- `web/src/components/paper/PaperView.vue` (12): `import { useSidebarState } from "@mkbabb/glass-ui/sidebar";` becomes `import { useSidebarState } from "./sidebar/useSidebarState";`
- `web/src/components/paper/paperToc.ts` (25): `import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar";` becomes `import type { GenericSidebarState } from "./sidebar/useSidebarState";`
- `web/src/style.css` (2), delete: `@import "tw-animate-css";`
- `web/package.json` (33), delete: `"tw-animate-css": "^1.4.0",`

`@import "@mkbabb/glass-ui/styles";` on line 3 stays. With those in, `master` and `f62g` both build, and the paper and its contents list look the same as today, light and dark.

Thanks,
Mike

---

## daraksha

Hi,

Four lines take daraksha to glass 12.0.0:

- `src/styles.css` (2), delete: `@import "tw-animate-css";`
- `test/glass-repro/dock-cutcap.css` (4), delete the same line, `@import "tw-animate-css";`, and the note above it
- `package.json` (38), delete: `"tw-animate-css": "1.4.0",`
- `src/pages/ColourPage.vue` (24), under `import { DockControl } from "@mkbabb/glass-ui/dock";` add `import "@mkbabb/glass-ui/styles/card";`

The last one is there because glass's Card used to be in the main stylesheet and now comes with the Card's own script. That page uses the Card's scrolling class, `card-scroll-host`, without drawing a Card, so it has to ask for the sheet.

Your font declarations already use the exported paths, `@mkbabb/glass-ui/fonts/`, and don't move. You could change one thing there: in `src/fonts.css` (9) `font-display: optional;` becomes `font-display: swap;`. glass has, since `optional` leaves some first visits in the fallback for good.

The theme tokens you read in `vite.config.ts` (73) are still where they were.

Thanks,
Mike

---

## gaggle

Hi,

Both dashboards build on glass 12.0.0. Your stylesheet drops from 178 KB gzipped to 65 KB, mostly because the fonts are separate files now.

On both branches:

- `dashboard/src/style.css` (2), delete: `@import "tw-animate-css";`
- `dashboard/src/style.css` (5), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `dashboard/package.json`, delete `"tw-animate-css": "1.4.0",` and make `"typescript": "5.9.3"` into `"typescript": "^6.0.3"`. That's lines 30 and 31 on `site-r-w6`, 26 and 27 on `tranche-c`.

And three more on the site branch:

- `dashboard/src/report/styles/kit.css` (2), delete: `@import "tw-animate-css";` (on `site-r-w6`)
- `dashboard/src/report/styles/kit.css` (9), delete: `@source "../../../node_modules/@mkbabb/glass-ui/dist";` (on `site-r-w6`)
- `dashboard/src/report/page/dock/ThemeButton.vue` (8), under `import { Moon, Sun } from "@lucide/vue";` add `import "@mkbabb/glass-ui/styles/dark-mode-toggle";` (on `site-r-w6`)

That last line matters. Your theme button wears glass's `dark-mode-toggle-button` class by hand, and without the sheet it shrinks from 44px to 20px. With it, every page I compared is the same to the pixel.

`styles` and `styles/fonts` stay on lines 3 and 4. The prototype folders have the same two lines if you still build them.

Thanks,
Mike

---

## Home Assistant

Hi,

This is the release that ends the pasting. glass 12.0.0's stylesheets carry their own utilities, so all 80 `@source` lines in `frontend/src/core/sheet.css` (68 to 147) go for good and hashed module names stop mattering to you. In exchange the part files have new paths, one file a part, and your tests and two of your scripts know the old ones by name, so this letter is long. I made every change below in a copy of `master` (`7fd65a64d`) and your own route check passed it both ways.

In `frontend/src/core/sheet.css`, where `…` is `../../node_modules/@mkbabb/glass-ui/dist`:

| line | now | 12.0.0 |
| --- | --- | --- |
| 22 | `@import "tw-animate-css";` | delete |
| 30 | `…/components/dock/styles/index.css` | `…/styles/dock.css` |
| 31 | `…/components/dock/styles/controls.css` | delete, it's in `dock.css` |
| 32 | `…/components/card/styles.css` | `…/styles/card.css` |
| 33 | `…/components/_shared/feedback/feedback-tone.css` | `…/styles/feedback-tone.css` |
| 34 | `…/components/_shared/feedback/dot-ring.css` | `…/styles/dot-ring.css` |
| 40 | `…/components/card/scroll.css` | delete, it's in `card.css` |
| 43 | `…/components/_shared/menu/menu.css` | `…/styles/menu.css` |
| 44 | `…/components/button/styles.css` | `…/styles/button.css` |
| 45, 46 | `…/components/tabs/styles/segmented.css`, `drag.css` | delete, the kit draws no tabs |
| 47 | `…/components/sheet/styles.css` | `…/styles/sheet.css` |
| 48 | `…/components/dialog/styles.css` | `…/styles/dialog.css` |
| 49 | `…/components/slider/styles.css` | `…/styles/slider.css` |
| 50 | `…/styles/components.css" layer(components)` | the same file without `layer(components)`, since it names its layers itself |
| 52 | `…/index.css` | `…/styles/avatar.css` |
| 53 | `…/switch.css` | `…/styles/switch.css` |
| 54 | `…/control.css` | `…/styles/field.css` |
| 55, 56 | `…/toggle-group.css`, `…/skeleton.css` | `…/styles/toggle-group.css`, `…/styles/skeleton.css` |
| 57 | `…/disclosure-context.css` | `…/styles/disclosure.css` |
| 58 to 65 | `…/checkbox.css`, `radio-group`, `separator`, `status-dot`, `label`, `labeled-field`, `progress`, `number-field` | `…/styles/` and the same name |
| 66 | `…/components/metric/styles.css` | `…/styles/metric.css` |
| new | | `…/styles/badge.css`, `…/styles/chip.css`, `…/styles/toast.css` |
| 68 to 147 | `@source "…/<module>.js";` | delete all 80 |

I drew the dashboard on both packages from the registry snapshot in your tests: home, climate, the schedule and each of the sixteen rooms, light and dark, with the first menus open. With motion on, every element came out the same. The doors, plants, presence and settings pages need the engine's own data to fill in, so I saw only their frames. Have a look at those four when you install it.

Two of your own rules start to work on the sliders, because your CSS wins over a part's in 12.0.0 where glass's heavier rule used to:

- `frontend/src/tiles/css/rooms.css` (98): `[data-tracking] .slider-range` turns the fill's spring off under a finger, so the fill sits where the finger is, as your note there says it should.
- `frontend/src/tiles/css/pages.css` (451): `.hp *,` and the lines after it stop every transition for someone who asks for less motion. A slider's fill used to keep a tenth of a second on its colour. It changes at once now.

Lines 23 to 29, 35 to 39, 41, 42 and 51 keep their paths. The three new files are parts you already draw, whose styles came in through the scan.

Three scripts follow the sheet. In `frontend/src/core/glass_css_route.ts`, the half of the check that compares `@source` lines has nothing left to compare:

- (38), delete: `const SOURCE = /@source` and the rest of the line
- (75 to 77), delete `sheetSources`, and (112 to 138), `sourceProblems` and `sourceBlock`
- (177 to 192), all of it becomes one line: `const problems = routeProblems(kept, imported, whole ? componentCss() : undefined);`
- (193): `this.error([...problems, ...paste].join("\n"))` becomes `this.error(problems.join("\n"))`

Keep the `@import` half. It's what found the three missing files.

The other two:

- `frontend/scripts/codegen-scale.ts` (34), drop `sheetSources` from the import
- `frontend/scripts/codegen-scale.ts` (226): `...[...sheetSources(sheet)].map((name) => join(dist, ` and the rest becomes `...readdirSync(dist).filter((f) => f.endsWith(".js")).map((f) => join(dist, f)),`. Module names aren't listed anywhere now, so it reads them all.
- `frontend/scripts/codegen-scale.ts` (223): `readNames(dist: string, sheet: string, ` loses its `sheet`
- `frontend/scripts/codegen-scale.ts` (246): `readNames(dist, sheet, files)` becomes `readNames(dist, files)`
- `frontend/scripts/residual_rem.ts` (50 to 62), from `under("components/dock")` on, names eleven parts by their old files. Each is now `files: ["styles/<part>.css"]`, with `styles/avatar.css` for the avatar and `styles/disclosure.css` for the collapsible. The tooltip's `styles/components.css` stays. `under` (43 to 47) has no caller after that, and `readdirSync` leaves the import on 18.

Then the tests, which is where most of the old paths are:

- `tests/frontend/unit/core/glass_css_route.test.ts` (19 to 22): `sheetImports,` is the last name left in the import
- `tests/frontend/unit/core/glass_css_route.test.ts` (37 to 44): `each @source line names a glass-ui module` turns around. Assert `expect(sheet).not.toMatch(/@source "[^"]*glass-ui/)` and keep line 43.
- `tests/frontend/unit/core/glass_css_route.test.ts` (50 to 53): `the Schedule's choice of form draws glass-ui's segmented tabs` goes. Nothing under `frontend/src` draws them today, and your route check refuses the tabs' sheet for that reason. If the Schedule gets them back, `styles/tabs.css` comes back with them.
- `tests/frontend/unit/core/glass_css_route.test.ts` (56): `["components/sheet/styles.css", "components/dialog/styles.css"]` becomes `["styles/sheet.css", "styles/dialog.css"]`
- `tests/frontend/unit/core/glass_css_route.test.ts` (60 to 65): `the root's own CSS (the avatar's) is in the sheet` keeps one assertion, `expect(imported.has("styles/avatar")).toBe(true);`, because the root loads no sheet of its own now
- `tests/frontend/unit/core/glass_css_route.test.ts` (90 to 112), delete both: `the scanned modules are exactly those shipped` and the one about pasting the block
- `tests/frontend/unit/core/glass_css_route.test.ts` (116): `components.has("switch")` becomes `components.has("styles/switch")`
- `tests/frontend/unit/core/glass_css_route.test.ts` (170): `(@(?:import|source) "[^"]+")` can be `(@import "[^"]+")`
- `tests/frontend/unit/core/glass_css_route.test.ts` (187): `/glass-ui's switch\.css ships/` becomes `/glass-ui's styles\/switch\.css ships/`
- `tests/frontend/unit/core/sheet_sources.test.ts` (30 to 51): `the scanned sources are the package's src and glass-ui modules` becomes one assertion, that `@source ".."` is the only source
- `tests/frontend/unit/r14/lights.test.ts` (175): `dist/styles/glass/liquid-fill.css` becomes `dist/styles/progress.css`

And the probe sheet:

- `tests/frontend/e2e/witness/r11/u7/probe.css` (7): `dist/components/dock/styles/index.css` becomes `dist/styles/dock.css`
- `tests/frontend/e2e/witness/r11/u7/probe.css` (8), delete: `@import "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";`
- `tests/frontend/e2e/witness/r11/u7/probe.css` (11), delete: `@source "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/*.js";`

Last, `frontend/package.json` (39) loses `"tw-animate-css": "1.4.0",`.

With all of it in, the build passes, and so do the route's tests, the sheet's, the rem list's and the lamp's. Run `node scripts/codegen-scale.ts` and `node scripts/codegen-theme.ts` once after the install, as for any glass release. Of the 1,805 unit tests in my copy, six fail after that. One wants the release number and one (`tests/frontend/unit/r15/motion.test.ts`) wants the press spring's old clock, 0.28s, which 11.4 made 0.12s. The other four are about my copy: a file git doesn't track there, and old files left in it. Biome will want to refold three lines.

Thanks,
Mike

---

## slides

Hi,

The slides move to glass 12.0.0 with these:

- `src/styles/index.css` (12), delete: `@import "tw-animate-css";`
- `src/styles/index.css` (15), delete: `@source "../../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (45), delete: `"tw-animate-css": "^1.4.0",`
- `package.json` (46): `"typescript": "^5.7.0"` becomes `"typescript": "^6.0.3"`
- `tsconfig.json` (19), delete: `"baseUrl": ".",`
- `tsconfig.json` (20): `"@/*": ["src/*"]` becomes `"@/*": ["./src/*"]`

The main stylesheet comes down from 68 KB gzipped to 39 KB.

You have a class of your own called `card` in the feedback deck. glass's Card used to style that name on every page, and your boxes were picking up its 150 ms fade on their border and shadow. They don't now. It's only visible if one of them changes while it's on screen; if you miss it, put a `transition` on your own `.card`.

Thanks,
Mike

---

## the invitation

Hi,

For the wedding site, 12.0.0 lets go of three imports and wants one name changed. I built both `refine` and `notes-1223`, and compared five pages of `refine` in light and dark: nothing moved.

Three lines go:

- `src/styles.css` (11), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";`
- `src/styles.css` (12), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";`
- `src/styles.css` (13), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";`

The Button and the dock bring those themselves now. Lines 5 to 10 stay as they are.

The name is `--card-fill`. glass's Card has a value of its own called that, and the Card now arrives with its stylesheet, which you had left out until today. Without a rename the leaves of the deck go transparent. Call yours `--leaf-fill`:

- `src/tokens.css` (23): `--card-fill: color-mix`
- `src/styles.css` (1447 and 2160): `var(--card-fill)`
- `src/parts/pictures.css` (25): `var(--card-fill)`

In the admin app:

- `admin/style.css` (4), delete: `@import "tw-animate-css";`
- `admin/style.css` (7), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `admin/style.css` (5) stays: `@import "@mkbabb/glass-ui/styles";` is what the page runs on

The three font addresses in `admin/style.css` (16, 24, 32), `../node_modules/@mkbabb/glass-ui/dist/fonts/`, still work. If you'd like the public path, that part becomes `@mkbabb/glass-ui/fonts/`.

Thanks,
Mike

---

## speedtest

Hi,

The fonts are what change for you in glass 12.0.0. They're ordinary files now and the sheet that declares them is 371 bytes, so the late-loading trick in `index.html` can retire. It has to, in fact: `?url` copies the sheet and not the files it names, and the text would stay in the fallback.

- `index.html` (274): `import fontsHref from "@mkbabb/glass-ui/styles/fonts?url";` becomes `import "@mkbabb/glass-ui/styles/fonts";`
- `index.html` (275 and 277), delete: `import { loadFonts } from "./src/fonts/loadFonts.ts";` and `loadFonts(fontsHref);`
- `src/design/tokens.css` (57): `"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;` becomes `var(--font-stack-text);`. The fallback faces have new names and that variable lists them.
- `src/design/index.css` (7), delete: `@import "tw-animate-css";`
- `package.json` (91), delete: `"tw-animate-css": "^1.4.0",`

The map's control panel reads a touch tighter. The text inside a glass disclosure has a leading of its own, 1.4, and your build never had it, so the panel took the page's 1.5. Now it gets it.

`loadFonts.ts` can go with them. All your CSS together is 102 KB gzipped, down from 201, and eight fresh phone visits out of eight drew the brand face, where it was six.

Thanks,
Mike

---

## parkway

Hi,

`npig/v3` builds on glass 12.0.0, coming straight from 10.1.4, once these are in:

- `src/style.css` (2), delete: `@import "tw-animate-css";`
- `src/style.css` (4), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (41), delete: `"tw-animate-css": "^1.2.5",`
- `package.json` (42): `"typescript": "~5.9.0"` becomes `"typescript": "^6.0.3"`

Line 3, `@import "@mkbabb/glass-ui/styles";`, is all the stylesheet needs. The opening page came out identical to 11.4, wide in light and phone-size in dark.

Thanks,
Mike

---

## Gregg

Hi,

You asked for the big stylesheet to come apart and for the text face to load properly. 12.0.0 does both. Your index sheet goes from 84 KB gzipped to 58 KB, a third less for the browser to read before the first frame. I should say that the first style pass itself hardly moved: 7.7 ms to 7.2 ms at 4x slowdown in one run of nine loads on this machine, and 8.7 to 7.5 in another. The parse gains under a millisecond. The rest of your boot frame is somewhere else.

- `src/style.css` (2), delete: `@import "tw-animate-css";`
- `src/style.css` (4), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (33), delete: `"tw-animate-css": "^1.2.5",`
- `package.json` (34): `"typescript": "~5.9.0"` becomes `"typescript": "^6.0.3"`

Your note over the two font faces (`src/style.css`, 7 to 13) says to delete them once glass ships `swap`. It does now. Take out both faces and the note, and import the sheet from your `src/main.ts` with `import "@mkbabb/glass-ui/styles/fonts";`. If you'd rather keep them, then in `src/style.css` (19 and 27) `../node_modules/@mkbabb/glass-ui/dist/fonts/` becomes `@mkbabb/glass-ui/fonts/`.

You can add a preload too. I looked for the WebKit problem your note mentions on glass's own demo, and with `crossorigin` on the link it fetched the file once.

Thanks,
Mike

---

## the wedding tracker

No letter. Its folder is closed to sessions and nothing was read or built there.
