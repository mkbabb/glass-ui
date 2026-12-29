# 12.0.0: what each site changes

The five lanes' letters, gathered by site. Each part is the lane's own text, read at the refs its lane names, without its greeting and signature. The last stage writes the letters from this once every lane is on the branch. Until then nothing here is sent.

Changed since the lanes closed: keyframes.js keeps both feathers on and takes one off a landed row by its width, value.js's inset ring rests at its inset, atlas has six more Popovers to look at, and Home Assistant has the reason its sheets keep clear of the toolbar and one more line on its Chip board.

## atlas

### Stylesheets, fonts and the package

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

### Names that leave

HandMark leaves in Glass 12.0.0, and TextMark takes over. It's in every release since 11.3.0, so you can make this change before you upgrade. TextMark draws the underline with the browser's own text decoration, so there's no path to measure, and it draws in by itself when it comes into view.

In all four files the import becomes `import { TextMark } from "@mkbabb/glass-ui/text-mark"`, and `trigger` goes:

- `src/charts/frame/PlateReading.vue:16` and `:95`: `<TextMark v-if="lead.mark" :draw="false">{{ lead.mark }}</TextMark>`.
- `src/editorial/DashboardHero.vue:52` and `:456-459`: `<TextMark class="dashboard-hero__mark">…</TextMark>`, with the span inside it as it is.
- `src/editorial/EssayTitle.vue:25`, `:77` and `:78`: `<TextMark>{{ picked?.marked }}</TextMark>`, twice.
- `src/editorial/CrownFigure.vue:36` and `:150-152`: the caption is a flex column, and a mark that is itself a flex item stands drawn without drawing in. So the class moves to a span around it:

```vue
<span v-if="unit" class="crown-figure__unit"><TextMark>{{ unit }}</TextMark></span>
```

At `src/design/tokens/color.css:670`, `--hm-ink: var(--hero-ink)` becomes `--mark-ink: var(--hero-ink)`. The sci dashboards set the same token on one page, so please land it with theirs.

`src/charts/glyph/InkStroke.vue:12` imports the pen itself (`handLine`, `handRing`, `strokeRibbon`, `Point`), and that has no successor. Copy `src/components/handmark/stroke.ts` from Glass's v11.4.0 tag next to InkStroke and import from there. Its one import is `mulberry32`, and you already have that in `src/motion/seededVariety.ts`.

Your tests that look for the old mark:

- The two browser specs read the page while the mark is drawing, and for that moment TextMark holds a second copy of the words inside itself, with the same class. So both wait for the mark to rest first. This line does it, with `vi` added to the import from `vitest`:

  ```ts
  await vi.waitFor(() => expect(host.querySelector('.mark-underline:not([data-ink="rest"])')).toBeNull(), { timeout: 2000 });
  ```

  - `tests/browser/editorial/EssayTitle.browser.spec.ts`: add it after the two frames at `:19`. At `:49` and `:57`, `.hm` becomes `.mark-underline`. A title with no mark passes the wait at once.
  - `tests/browser/editorial/DashboardHero.mark.browser.spec.ts`: it replaces the 200 ms at `:37`, with `host!`. At `:38` and `:60`, `.hm` becomes `.mark-underline`, and the check on `data-shape` at `:40` goes, since the class says it.
- `tests/component/editorial/fold-a1.spec.ts:10-20` and `tests/component/editorial/w-lift-primitives.spec.ts:14-23`: delete the mock and its comment, and `vi` from the import, which nothing else in either file uses. TextMark renders on the server as it is.
- `fold-a1.spec.ts:43`: `--hm-ink` becomes `--mark-ink`. `:44` can go.
- `fold-a1.spec.ts:54`: the import it matches becomes `import \{ TextMark \} from "@mkbabb\/glass-ui\/text-mark";`.
- `fold-a1.spec.ts:60` looks for `hm`, or for `data-shape="underline"`, beside `crown-figure__unit`. With the class on a span around the mark, it becomes:

  ```ts
  expect(html).toMatch(/class="crown-figure__unit"[^>]*>\s*<span class="[^"]*\bmark-underline\b/);
  ```
- `fold-a1.spec.ts:108`: `<HandMark trigger="in-view">` becomes `<TextMark>`.

`hm[-_]` in the list of Glass's prefixes at `tests/unit/laws/glass-contract.spec.ts:328` matches nothing from here on, so it can go too.

### The scroll edge, the bar and the strip

One thing in Glass 12.0.0 shows in your Find panel. A Command's list now fades its two edges over its own padding, with a feather up to 12px wide that never moves. Your list sets `padding: 0.25rem 0.5rem 0.5rem` (`src/platform/chrome/dock/components/DockSearchPalette.vue:287`), so its rows are whole at rest as they are today, and the fade is 4px at the top and 8px at the bottom. That's a tighter edge than the 16px it fades over now.

You can leave it. If you'd like a softer edge, change that line to `padding: 0.75rem 0.5rem`; the first group then starts 8px lower and the list ends 4px higher.

Your `useScrollChrome` in `Dock.vue` is your own and doesn't change. Your tab strips look the same, and a press or the arrow keys choose.

### Corners and the Chip

<!-- atlas u/o95-r12-atlas -->

Two things change for you in Glass 12.0.0: the Chip's `mode` becomes booleans, and the corner names for single parts go, so three tokens set every corner.

In `src/charts/frame/PlateFilterChips.vue`:

- `mode="removable"` becomes `removable` at `:185` and `:222`, and `mode="action"` becomes `action` at `:199`, `:228` and `:231`.
- `:311` becomes `.plate-chips__chip[data-removable]`.
- `:393`, the finger's row, has `.plate-chips__chip[data-mode]`, which would match nothing. It becomes `.plate-chips__chip:is([data-removable], [data-action])`.
- A Chip now fades out before it sends `@remove`. Your row already has a leave of its own, and the chip's `transition` at `:303` and `:307` has no `opacity` in it, so the chip would vanish in one frame first. Please add this rule beside `:311`. Your leave then plays as it does today, and the event comes at once:

```css
:where(.plate-chips__chip[data-leaving]) {
    opacity: 1;
    scale: none;
}
```

Please keep the `:where()` and leave the rule outside any `@layer`. The attribute stays on the chip while your leave plays, and a rule with no weight can't get in the way if you ever fade the chip itself.

In the filter drawer, `mode="selectable"` becomes `selectable` at `src/filter/ui/RangeFacet.vue:263` and `:289`. In its styles, `[data-mode="selectable"]` becomes `[data-selectable]` at `src/filter/ui/RangeFacet.vue:391`, `src/filter/ui/drawer/FacetRow.vue:270`, `:281`, `:284` and `:287`, and in the test at `tests/component/filter/ui/r12-drawer-repair.spec.ts:184`.

For the corners, `src/design/tokens/radius.css:29` and `:35` can go: the panels read `--radius-surface` and the toast's button reads `--radius-control`. You don't need a line for `--radius-control`: Glass sets it to 6 px, the same as your plate control. In `tests/unit/design/radius-audit.spec.ts:89`, which checks that `radius.css` sets a list of surface roles, take out `"panel"`. In `src/contract/theme.ts:203-205`, take out `--radius-bar`, `--radius-strip`, `--radius-tab`, `--radius-badge`, `--radius-button`, `--radius-panel` and `--radius-dialog`, and the same in `tests/unit/contract/theme-facility.spec.ts:120-122`. The test at `tests/unit/platform/u-b7-glass-shape-tokens.spec.ts:19` looks for `--radius-bar` in Glass, so that line goes too.

The sci themes set some of the names you'd be taking out of that list, and their test checks against it. Please land the two together.

### Overlays

glass-ui 12 draws a menu, list, popover or hint inside the enlarged figure it was opened
from, so two of your workarounds can go. `src/charts/frame/ChartFrame.css:525` lifts every
popper on the page to `var(--z-fullscreen, 150)` while a figure is enlarged. The token is
removed; the fallback keeps the rule harmless, but delete it, since it also flattens a hint
over a list to one level.

A Dialog now marks the Escape that closes it, so the empty Escape shortcut in
`src/filter/ui/DataDialog.vue:125` and `src/interaction/GlossaryDialog.vue:98` has nothing
left to claim. `src/platform/interaction/dismiss-arbiter.ts:96` already returns on a handled
key and needs no change. `src/platform/chrome/dock/components/DockSearchPalette.vue:246`
looks for the focus veil inside the scrim; it has stood beside it for several releases, so the
rule hides nothing.

Would you look at `src/interaction/HoverCard.vue:1837` with a Dialog open? The card goes to
`body`, and a modal Dialog is now over everything there. And
`src/platform/chrome/dock/components/DockControlSeat.vue:214` sets no width: a Popover is as
wide as its content from now on, up to 21rem. Six more set none, or only a largest one:
`src/filter/ui/drawer/FacetRow.vue:183`, `src/filter/ui/RouteScopeLine.vue:54`,
`src/charts/legend/LegendTierSeat.vue:157`, `src/interaction/FigureNote.vue:66`, and
`src/charts/frame/PlateDock.vue:516` and `:567`. Look at `FacetRow.vue` first, since its list holds a
search field: a field is as wide as its plate, so the plate needs a `min-width`.

## sci-report

### Stylesheets, fonts and the package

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

### Names that leave

HandMark leaves in Glass 12.0.0. TextMark replaces it, and it's already in the version you're on if that's 11.3.0 or later. You have one mark:

- `dashboards/home/HomeView.vue:17`: `import { TextMark } from "@mkbabb/glass-ui/text-mark";`
- `:45`: `<TextMark style="--mark-ink: var(--ncsu-red)">get online</TextMark>`. The underline is the default shape, and it draws in on its own.
- `:134`: `.home__lede :deep(.hm)` becomes `.home__lede :deep(.mark-underline)`.

At `dashboards/sci/DashboardBody.vue:300`, `--hm-ink: var(--foreground)` becomes `--mark-ink: var(--foreground)`. That one colours atlas's marks, so land it with the atlas version that sets `--mark-ink`.

Then the tests:

- `tests/browser/hf15-r2-design.browser.spec.ts:66` reads `.hm-ink`, a path that no longer exists. Select `.mark-underline` there, and at `:75` read its `textDecorationColor` in place of `fill`. That mark stands from the start, so there's nothing to wait for.
- `tests/unit/u-dp5-sci.spec.ts:24` and `tests/unit/u-fold-s1.spec.ts:196` match the `<HandMark …>` tag; match `<TextMark style="--mark-ink: var(--ncsu-red)">`.
- `tests/unit/u-b8-demand-highlight-band.spec.ts:16-23` reads Glass's `dist/handmark.css` and `dist/handmark.js`, which are gone. Delete those checks. At `:31` count `<TextMark` tags with `shape="highlight"`.
- `tests/unit/u-b4-plate-chase.spec.ts:125-126` can go; it looks for props of a part that no longer exists.

### The scroll edge, the bar and the strip

Glass 12.0.0 changes how a FadingScroll fades. Its feathers no longer move with the scroll: the port pads itself by 1rem on each side that feathers and reaches out by the same 1rem, so a chip at rest is whole and one that has scrolled fades as it passes under.

- **The every-year table**, `dashboards/svf/tool/table/EveryYearTable.vue:73`. The scroller's `clientWidth` now includes the 1rem under the end feather, so the focus year could come to rest there. Read the clear width instead: `const clear = sc.clientWidth - parseFloat(getComputedStyle(sc).paddingInlineEnd);`, and use `clear` for both `sc.clientWidth`s on that line.
- **The two chip strips.** Each starts just after its field's search icon, and a scrolled chip would fade over the icon. Put `--fade-scroll-width: 0.5rem` on `.svf-search__chips` (`dashboards/svf/tool/docks/SearchField.vue:268`) and on `.edd-place__chips` (`dashboards/eddiediff/tool/row/PlaceField.vue:793`).
- **The year strip**, `dashboards/svf/tool/aside/map/YearTimeline.vue`, centres a year with `clientWidth` and uses it to tell whether the new To is in view. It now includes the padding on both sides, so a year could stand 1rem off centre, or count as in view with its last 2rem faded or cut off. At `:186`, and again above `:218`, read `const s = getComputedStyle(el); const clear = el.clientWidth - parseFloat(s.paddingInlineStart) - parseFloat(s.paddingInlineEnd);` and use `clear` for `el.clientWidth` at `:186`, `:218` and `:219`. The strip is already sized to its years, so the last one clears the end feather. If the phone page has less than a 1rem gutter there, add `margin-inline: 0` and `box-sizing: border-box` to `.svf-strip__port.fading-scroll` at `:305`.

The head and body of the table still scroll together: both ports take the same room at their end.

### Corners and the Chip

<!-- sci-report u/school-grades-sci -->

In Glass 12.0.0 three tokens set every corner, and the Chip's `mode` becomes booleans. Both touch your two themes.

The corners first. These lines name tokens that are gone, and all of them can be deleted:

- `dashboards/eddiediff/styles/eddiediff-tokens.css:69`, `:70`, `:72`, `:73`, `:75`, `:76` and `:78`.
- `dashboards/school-grades/styles/grades-tokens.css:202`, `:203`, `:205`, `:207`, `:209`, `:212` and `:213`.

Your `--radius-control`, `--radius-mark` and `--radius-surface` do their work. One thing looks different: a button whose label wraps draws the control's corner now, where `--radius-bar` gave it the surface's 10 px. The list of names in `tests/unit/eddiediff/tokens.spec.ts:68-70` loses `strip`, `tab`, `button`, `badge`, `panel`, `dialog` and `bar`. So does the table in `tests/unit/school-grades/tokens.spec.ts`, at `:222`, `:223`, `:225`, `:227`, `:229`, `:232` and `:233`; it checks itself against Atlas's list, name for name. Atlas is taking the same names out of its list of allowed ones, so please land yours with theirs.

At `dashboards/school-grades/styles/grades-controls.css:196`, `--shadow-md` becomes `--glass-shadow-quiet`. That's the name the switch's thumb reads now.

Then the Chip:

- `mode="removable"` becomes `removable` at `dashboards/svf/tool/docks/SearchField.vue:216`, `dashboards/svf/tool/docks/ToolDocks.vue:320` and `dashboards/eddiediff/tool/row/PlaceField.vue:646`.
- `[data-mode="selectable"]` becomes `[data-selectable]` at `dashboards/school-grades/styles/grades-controls.css:106`, `:109`, `:125`, `:130` and `:531`, and in `tests/unit/school-grades/tokens.spec.ts:328` and `:332`.

A Chip now fades out before it sends `@remove`, about 0.12 s after the click. Your chips in both search fields and in the tool's dock already have a leave of their own, so please keep yours with this rule. The event then comes at once, and `removeChip` moves the focus when it always did:

```css
:where(
    .edd-place__chip[data-leaving],
    .svf-search__chip[data-leaving],
    .svf-docks__chips .glass-chip[data-leaving]
) {
    opacity: 1;
    scale: none;
}
```

Please keep the `:where()`. The attribute stays on a chip while your own leave plays, and in the tool's dock and its search field that leave fades the chip itself (`dashboards/svf/tool/docks/ToolDocks.vue:492` and `dashboards/svf/tool/docks/SearchField.vue:368`). A rule with any weight would hold those chips at full opacity until they vanish. `:where()` has none, so your fades win. The rule goes outside any `@layer`, where it still beats Glass's own, and one unscoped stylesheet can hold it for all three files.

Your unit tests that press a remove button need no change. I ran `owed.spec.ts`, `polish.spec.ts`, `repair-s1.spec.ts` and `repair-r1.spec.ts` on `u/school-grades-sci` with the new Chip and all 79 pass. That includes the two places in `tests/unit/eddiediff/owed.spec.ts`, `:356` and `:365`, that wait a single `nextTick`: where there is no fade to wait for, the event comes inside that tick. A new test in a real browser should wait for the pick to go, since the fade does run there on a chip without the rule.

### Overlays

One change in glass-ui 12 to look at on your side: a Popover is as wide as its content, up to
21rem, where it was always 21rem. The ones I would open are
`dashboards/svf/report/ReportBody.vue:259`, `dashboards/svf/tool/aside/map/YearDock.vue:203`
and `:217`, and `dashboards/svf/tool/docks/TableDock.vue:113`. If one comes out too narrow, give its
class a width. Your search lists set their own already.

The enlarged map (`dashboards/svf/tool/ToolBody.vue:438`) now stops short of the screen's top
and bottom and scrolls inside; set `max-height: none` on `.svf-tool__enlarged` if it should
fill the screen. Your charts' own `data-reveal-kind` and `data-grades-reveal` are untouched.

## value.js

### Stylesheets, fonts and the package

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

### Names that leave

A few Glass names you read leave in 12.0.0.

**The focus ring is an outline now**, and `--focus-ring-shadow` goes. Six rules draw it, each with an `outline: none` beside it. In five of them, swap the pair for:

```css
outline: var(--focus-ring-width) solid var(--focus-ring-color);
outline-offset: var(--focus-ring-offset);
```

- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:409-410`
- `demo/picker/debug/PointerDebugOverlay.vue:219-220`. This one is inset, so its offset is `calc(-1 * var(--focus-ring-width))`. The header is Glass's `CollapsibleTrigger`, which already carries a clear outline 2px outside its box at rest, so give the element the inset at rest as well, or the ring travels inwards as it appears: `.debug-header { outline-offset: calc(-1 * var(--focus-ring-width)); }`.
- `demo/picker/display/ColorComponentDisplay/ColorComponentDisplay.vue:247-248`
- `demo/shared/ui/ColorSpaceSelector.vue:460-461`. Keep the `border-radius`; the outline follows it.
- `demo/workbenches/gradient/GradientVisualizer/GradientEasingEditor.vue:375-376`

The sixth, at `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:316-322`, eases its ring in and out. An outline only eases if it's already there at rest, in a clear colour, so the plane carries it all the time and focus changes the colour alone. Both rules there become:

```css
.spectrum-picker {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
    transition: outline-color var(--duration-fast) var(--ease-standard);
}
.spectrum-picker:focus-visible {
    outline-color: var(--focus-ring-color);
}
@media (forced-colors: active) {
    .spectrum-picker:not(:focus-visible) { outline-style: none; }
}
```

The last rule is for forced colours, where the browser can paint a clear outline in a system colour.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

Your `--focus-ring-color` still sets the colour of all of them. Anywhere the ring's box is cut by a parent that clips, use the inset offset. The ring is 4px outside the edge in all, where the shadow's glow reached 8.

**A Button no longer writes `--glass-btn-press-t`.** `demo/shared/ui/SwatchButton.vue:175` reads it for the wet edge. A second number beside your `--swatch-hover` does the same job:

```css
@property --swatch-press { syntax: "<number>"; inherits: false; initial-value: 0; }
.swatch-button:active :deep(.watercolor-swatch[data-variant="solid"]) { --swatch-press: 1; }
```

At `:175` read `max(var(--swatch-hover), var(--swatch-press))`, and add `--swatch-press var(--duration-fast) var(--ease-standard)` to the transition below it, so the edge wets and dries in place of jumping.

This follows a mouse, a touch and the space bar. Glass's number also ran on Enter, and a browser sets no `:active` for that key, so an Enter press no longer wets the edge. The comment at `:150-154` says there's no `:active`; it changes with the code.

**`--ease-cartoon-punch` goes.** `demo/palettes/inspector/PaletteInspector.vue:531` reads `var(--spring-present)`. The strip lands without overshooting.

The other mentions of these names, `.glass-capsule-hover` and HandMark among them, are in comments and can go when you're next in those files.

### The scroll edge, the bar and the strip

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

### Corners and the Chip

<!-- value.js val-431 -->

In Glass 12.0.0 three tokens set every corner, and the names for single parts go. The Chip's `mode` becomes booleans too.

`--radius-panel` becomes `--radius-surface`, and `rounded-panel` becomes `rounded-surface`:

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:29`
- `demo/picker/debug/PointerDebugOverlay.vue:175`
- `demo/scenes/about/SpaceCode.vue:142`, `demo/scenes/about/SpaceMix.vue:271` and `demo/scenes/about/SpaceRoad.vue:172`. These have a fallback of 0.75rem, so they'd go to 12 px without a word.
- `demo/shared/ui/ActionFeedback.vue:8`
- `demo/styles/foundation.css:453` and `demo/styles/utils.css:241`
- `demo/workbenches/extract/ImageDropZone.vue:12`, `:14` and `:41`, with the test at `demo/test/extract/image-drop-zone.test.ts:77`
- `demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:27`

`--radius-button` at `demo/picker/debug/PointerDebugOverlay.vue:328` becomes `--radius-control`.

Tailwind's own sizes come back as well. `rounded-lg` goes from 10 px to 8 px at `demo/palettes/browser/search/MiniColorPicker.vue:10` and `demo/workbenches/gradient/GradientVisualizer/GradientCodeEditor.vue:120`, and so does `var(--radius-lg)` at `demo/palettes/browser/card/CurrentPaletteEditor.vue:342`. The bare `rounded` at `demo/scenes/about/markdown/Markdown.vue:356` goes from 10 px to 4 px. If you like them as they are, write `rounded-surface` and `var(--radius-surface)`. At `demo/app/embed/EmbedPicker.vue:113`, `var(--shadow-sm)` becomes `var(--glass-shadow-wash)`, so the card keeps Glass's soft shadow.

For the Chip, `mode="selectable"` becomes `selectable` at `demo/palettes/browser/search/SearchFilterBar.vue:53`, `demo/palettes/browser/search/TagChipSet.vue:21` and `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:113`. Your tests look for `button[data-mode=selectable]` at `demo/test/palettes/checkbox-contract.test.ts:40` and `demo/test/palettes/ss8-b10-browse.test.ts:217`; that's `button[data-selectable]` now.

### Overlays

Two lines stop compiling cleanly in glass-ui 12: `DialogContent` has no `scroll` any more,
because every Dialog fits the screen and scrolls. Please delete it at
`demo/palettes/browser/dialog/FlagReportDialog.vue:14` and
`demo/palettes/browser/dialog/MigratePalettesDialog.vue:14`.

A Popover now takes its content's width, up to 21rem. `demo/palettes/browser/search/SearchFilterBar.vue:30`,
`demo/palettes/browser/search/TagEditPopover.vue:14` and `demo/shell/dock/ActionButton.vue:48`
set none, so have a look at the three. The comment at
`demo/picker/debug/PointerDebugOverlay.vue:162` says `--z-toggle` is 999; it is `--z-max` now.

That overlay will sit under an open Dialog. If you want it on top, make it a native popover:
`popover="manual"` on the `Collapsible`, `showPopover()` when it mounts and again, after a
`hidePopover()`, each time a Dialog opens. The browser gives a popover its own box, so put this
ahead of `.debug-overlay`'s rule at `:155`:

```css
:where(.debug-overlay[popover]) {
    inset: auto; width: auto; height: auto; margin: 0; padding: 0;
    border: 0; overflow: visible; background: none; color: inherit;
}
```

## keyframes.js

### Stylesheets, fonts and the package

Nothing to change. `master` and `kf662` both build on glass 12.0.0 as they stand.

Keep the animation package. glass has stopped using it and won't ask for it, but your own markup still does, in `demo/components/instrument/pane/channel-controls/ChannelControls.vue` (321): `class: "animate-in`. So two lines stay:

- `package.json` (109): `"tw-animate-css": "^1.4.0",`
- `demo/styles/style.css` (2): `@import "tw-animate-css";`

The demo's CSS halves, from 207 KB gzipped to 104 KB, because the sheet you import in `demo/styles/fonts.css` (7), `@mkbabb/glass-ui/styles/fonts`, now points at font files instead of holding them. It also means a first visit always ends up in Plus Jakarta Sans. Before, one load in eight stayed in the fallback.

### Names that leave

Four small changes for Glass 12.0.0.

**The focus ring is an outline**, and `--focus-ring-shadow` leaves. In each of these, drop `outline: none` and the `box-shadow` for:

```css
outline: var(--focus-ring-width) solid var(--focus-ring-color);
outline-offset: var(--focus-ring-offset);
```

- `demo/styles/design-idioms.css:112-115`, your `.kf-focus-ring`
- `demo/scenes/spring/SpringHeatmap.vue:799-802`
- `demo/components/instrument/timeline/components/SequenceLanes.vue:343-346`. Here the ring is on the ball inside, so the `outline: none` at `:341` stays.

`test/demo/instrument/playback-ribbon-contract.test.ts:624` matches the old `box-shadow` line. Its pattern becomes `/outline:\s*var\(--focus-ring-width\) solid var\(--focus-ring-color\)/`.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

**`--ease-cartoon-punch` leaves.** `demo/scenes/spring/SpringPhysicsFacet.vue:532` reads `var(--spring-present)`.

**`.glass-capsule-hover` leaves.** Delete it from the class list at `demo/components/instrument/pane/channel-controls/EasingField.vue:40`. It hasn't painted anything there.

Your `EasingCurve` in `EasingSidebar.vue` keeps working as it is: you pass neither `travel`, which leaves, nor `progress`.

### The scroll edge, the bar and the strip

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

Then please look at two places at 1440 and 390: that the row the drawer's fold cuts still shows its 0.75rem, and the rail, which has changes of its own below.

Three more ports have less than 1rem of room, so the feather would be cut or would run over a neighbour. Add `[--fade-scroll-width:0.5rem]` to each one's classes:

- the matrix rows, `demo/scenes/cube/matrix-editor/MatrixEditor.vue:54`, and the spring's sliders, `demo/scenes/spring/SpringPhysicsFacet.vue:97`: both sit in a ConfiguratorLayer, whose body clips 8px past its content;
- the shortcut list, `demo/app/dock/menu/KeyboardShortcutsModal.vue:144`, which stands 12px under the dialog's header, and 8px on a phone.

Your `--fade-scroll-width: 0px` at the drawer's peek (`ControlsPaneWrapper.css:109`) still draws a hard edge, and now gives up the room as well.

**The rail's landed edges.** Glass's new edge would undo your fold landings if you only took the release, so this part is worth doing with it. You bind `fadeEnd` and `fadeStart` to the landed edges at `ControlsPaneWrapper.vue:117-118` and `:176`, and at `demo/scenes/spring/SpringPhysicsFacet.vue:100-101`. A side's room now comes and goes with its feather, so each switch would move the ribbon and the rows by the feather's width in one frame. Keep `useFoldLanding.ts` and its `footed` and `headed` sets, leave both props out, and take the feather off by its width, which leaves its room:

```vue
:style="{
    '--fade-end': edges.footed.has(key) ? '0px' : undefined,
    '--fade-start': edges.headed.has(key) ? '0px' : undefined,
}"
```

`key` is `String(host.animation.id)` at `:117`, `host.name` at `:176`, and `'spring-physics'` in the facet, on `rail?.footed` and `rail?.headed`. In the two bound objects it goes in as `style: { … }`, on the FadingScroll's side of the condition.

Three lines go with it:

- In `ControlsPaneWrapper.css`, in the desktop `.controls-surface` rule at `:209`: `--fade-scroll-width: 0.5rem;` and `margin-block: 0;`. The port fills its frame from edge to edge, so without the margin it would reach 1rem over the frame's top and behind the ribbon. The first row then starts 8px lower than today, and the ribbon keeps its 8px under a landed row and under the last one.
- In the spring facet's port, `mb-0` beside the `[--fade-scroll-width:0.5rem]` above.
- In `useFoldLanding.ts:74`, `ROW_MAX_FADES` becomes 12. It measures a row in feathers, 96px at the old width, and at 0.5rem a 6 would take your taller rows for figures and let the fold cut their words.

I ran your `useFoldLanding.ts` as it stands on `master`, with that one number changed, on a port of the rail's shape at four heights, in Chromium and Playwright's WebKit. Every row a fold lands on is whole, at the top and at the end, the ribbon stands 8px under it, and nothing moves as a feather goes or comes back at the first scroll. I haven't run the site itself with this in, so please look at Controls, Physics and a Sequence at 1440 once it is.

Any probe that reads `--fade-end` to learn whether more is below should compare `scrollTop` with `scrollHeight`.

The catalogue's strip-or-Select measure (`EasingCatalogue.vue:282-299`) reads the same `scrollWidth`. We held it to 11.4.0's at nine widths across the point where the strip overflows, and it turns where it did.

### Corners and the Chip

<!-- keyframes.js kf662 -->

Glass 12.0.0 drops the corner names for single parts, and Tailwind's own radius sizes come back. You have five lines to look at.

- `demo/app/embed/EmbedCube.vue:442`: `var(--radius-panel, 12px)` becomes `var(--radius-surface)`. With the fallback there it would draw 12 px and never complain.
- `demo/scenes/cube/CubeTarget.vue:96` has `rounded-lg` and `demo/scenes/square/SquareScene.css:218` has `var(--radius-lg)`. Both go from 10 px to 8 px. For the corner they have now, write `rounded-surface` and `var(--radius-surface)`.
- `demo/scenes/cube/matrix-editor/MatrixEditor.vue:360` and `demo/scenes/spring/SpringPhysicsFacet.vue:473` read `var(--radius-xs, 4px)`, and that size is 2 px in Tailwind. `var(--radius-mark)` is the 4 px you have.

### Overlays

In glass-ui 12 please delete `scroll` at `demo/app/dock/menu/KeyboardShortcutsModal.vue:91`;
every Dialog fits the screen, and a tall one scrolls. The note above it at `:44` names
`useSpringMount`, which is gone, and so does `test/physics/spring-settle-exact.test.ts:8`.

Your Escape shortcut that stops the animation
(`demo/components/instrument/transport/composables/useControlsKeyboardShortcuts.ts:94`) no
longer runs on the key that closes a Dialog. Before, closing the shortcuts panel with Escape
could reset the transport too.

## fourier

### Stylesheets, fonts and the package

glass 12.0.0 drops the sidebar helpers. You're the only site that uses them, so I'd like them to live with you. Copy three files from glass's demo, `demo/stories/navigation/sidebar/` (`useSidebarState.ts`, `useTreeIndex.ts`, `types.ts`), into `web/src/components/paper/sidebar/`. They only need each other and Vue. Then:

- `web/src/components/paper/PaperView.vue` (12): `import { useSidebarState } from "@mkbabb/glass-ui/sidebar";` becomes `import { useSidebarState } from "./sidebar/useSidebarState";`
- `web/src/components/paper/paperToc.ts` (25): `import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar";` becomes `import type { GenericSidebarState } from "./sidebar/useSidebarState";`
- `web/src/style.css` (2), delete: `@import "tw-animate-css";`
- `web/package.json` (33), delete: `"tw-animate-css": "^1.4.0",`

`@import "@mkbabb/glass-ui/styles";` on line 3 stays. With those in, `master` and `f62g` both build, and the paper and its contents list look the same as today, light and dark.

### Names that leave

Nothing to change for these removals. Glass's own copies of `dftFromPoints`, `partialSumAt` and `positionsAt` go in 12.0.0, along with the `./fourier-math` entry, so `@mkbabb/fourier` is the one place that maths lives. You already use it directly.

The Configurator's single column changes in 12.0.0: in a short one the stage now gives way to the controls. Your phone and rail layouts set their own rows over Glass's, so they keep the boxes they have.

Your two `EasingCurve` plots (`MorphPhaseConfig.vue:109` and `AnimationControls.vue:328`) draw as before. The comment at `web/src/style.css:595` names `--focus-ring-shadow`, which also leaves; the ring is an outline now.

### The scroll edge, the bar and the strip

FadingScroll's feather is a fixed edge in 12.0.0: no animation, no listener. The port pads itself by the feather's width and reaches out of its place by the same amount. All three of your ports need a change: two set padding of their own on the axis they scroll, and the third has close neighbours.

- **The rendered series**, `web/src/components/equation/EquationResult.vue:157`. In `.eq-scroll-region`, replace `padding: 0.5rem 1rem 1rem` with `padding-block: 0.5rem 1rem`, and add `margin-inline: 0` and `box-sizing: border-box`. The port then pads each side by your 2rem feather. In the `[data-dense]` rule, `padding: 0` becomes `padding-block: 0`.
- **The curve legend**, `web/src/components/equation/convergence/ConvergenceLegend.vue:71`. Add `--fade-scroll-width: 0.5rem`, `margin-block: 0` and `box-sizing: border-box` to `.legend-overlay`; your 0.5rem of padding is then exactly the feather's room. In `.legend-overlay--wrapped`, `padding: 0` becomes `padding-inline: 0`, and `max-height: 4.5rem` becomes `5.5rem` if you want the same two rows.
- **The coefficient list**, `web/src/components/shared/CoefficientsSpectrum.vue:148`. It stands 4px under its column heads and 8px over "Show more", so it shouldn't reach out. Make its classes `my-0 max-h-[300px] [--fade-scroll-width:0.5rem]`. The 300px now measures the rows alone, and they rest 8px further in at each end.

Your two SegmentedTabs strips look the same, and a press or the arrow keys choose.

### Corners and the Chip

<!-- fourier-analysis f62g -->

In Glass 12.0.0 three tokens set every corner: `--radius-mark`, `--radius-control` and `--radius-surface`. The names for single parts go, and Tailwind's own sizes come back.

These read a name that's gone, and would draw a square corner:

- `--radius-panel` becomes `--radius-surface` at `web/src/components/equation/ConvergencePlot.vue:873`, `web/src/components/equation/EquationView.vue:994` and `:1029`, `web/src/components/paper/PaperTocDrawer.vue:336` and `web/src/components/paper/PaperWindowSection.vue:205`.
- `--radius` becomes `--radius-surface` at `web/src/components/visualization/ContourEditorCanvas.vue:942`.
- `--radius-badge` becomes `--radius-mark` at `web/src/components/paper/PaperView.vue:733`.
- `--radius-button` becomes `--radius-control` at `web/src/components/paper/search/PaperSearchDropdown.vue:265`.

These still work and draw a different size. The second name keeps the corner you have:

- 10 px to 8 px: `--radius-lg` at `web/src/components/paper/PaperTocBar.vue:453` and `web/src/components/paper/PaperTocTree.vue:193` and `:207`, and `rounded-lg` at `web/src/components/paper/PaperWindowSection.vue:113`. Use `--radius-surface` and `rounded-surface`.
- 4 px to 2 px: `--radius-xs` at `web/src/components/equation/EquationView.vue:1051` and `web/src/components/paper/search/PaperSearchInput.vue:158`, and `rounded-e-xs` at `web/src/components/shared/CoefficientsSpectrum.vue:179` and `:181`. Use `--radius-mark` and `rounded-e-mark`.
- 10 px to 4 px: the bare `rounded` at `web/src/components/admin/AdminUserList.vue:636`. Use `rounded-surface`.

Your end-to-end tests ask the page for the same names: `web/e2e/f-w13-radius.spec.ts:66`, `web/e2e/f-w14u-eq.spec.ts:254` and `web/e2e/f-w14v-u4.spec.ts:285` read `--radius-panel`, `web/e2e/f-w14u-paper.spec.ts:183` reads `--radius-button`, and `web/e2e/f-w14-residuals.spec.ts:68` reads `--radius-lg`. Please change those with the lines they check.

### Overlays

Four edits for glass-ui 12. `DialogContent`'s `scroll` is gone, since every Dialog now fits
the screen and scrolls: `web/src/components/gallery/GalleryCardModal.vue:120`,
`web/src/components/visualization/ExportModal.vue:93` and, as `:scroll="false"`,
`web/src/components/visualization/FullscreenViewer.vue:119`. Your `max-height: none` there
still wins, so the viewer keeps the whole screen.

Your equation panel (`web/src/components/visualization/EquationPanel.vue:57`) needs no change.
It still hears Escape before the fullscreen viewer round it and marks the key, so the panel
closes and the viewer stays. Please keep that listener on `document`: a Dialog now takes the
key before any `window` listener hears it. The note above it says glass marks nothing; it does
from 12 on.

The search panel borrows glass's menu look by writing `data-reveal="menu"`
(`web/src/components/paper/search/PaperSearchDropdown.vue:191`). Write
`data-glass-reveal="menu"`, or it loses its width, height limit and entrance. The check at
`web/e2e/f-w14-uia-r2.spec.ts:200` looks for the old name.

The fullscreen viewer can lose two workarounds: a menu or a hint opened in a Dialog is drawn
inside it and above it, so the raised `--z-tooltip` and `--z-popover` on `:root` and
`keepOwnMenuPresses` have nothing left to do. The filters popover at
`web/src/components/gallery/GallerySearchBar.vue:140` holds full-width selects and sets no
width of its own; a Popover is now as wide as its content, so please give it one.

## daraksha

### Stylesheets, fonts and the package

Four lines take daraksha to glass 12.0.0:

- `src/styles.css` (2), delete: `@import "tw-animate-css";`
- `test/glass-repro/dock-cutcap.css` (4), delete the same line, `@import "tw-animate-css";`, and the note above it
- `package.json` (38), delete: `"tw-animate-css": "1.4.0",`
- `src/pages/ColourPage.vue` (24), under `import { DockControl } from "@mkbabb/glass-ui/dock";` add `import "@mkbabb/glass-ui/styles/card";`

The last one is there because glass's Card used to be in the main stylesheet and now comes with the Card's own script. That page uses the Card's scrolling class, `card-scroll-host`, without drawing a Card, so it has to ask for the sheet.

Your font declarations already use the exported paths, `@mkbabb/glass-ui/fonts/`, and don't move. You could change one thing there: in `src/fonts.css` (9) `font-display: optional;` becomes `font-display: swap;`. glass has, since `optional` leaves some first visits in the fallback for good.

The theme tokens you read in `vite.config.ts` (73) are still where they were.

### Names that leave

Nothing to change here. Glass stops declaring `--focus-ring-shadow` in 12.0.0, and you declare your own at `src/styles.css:124`, so your rings stay as they are. If you'd like them to match Glass's, which are outlines now, put the `focus-ring` class on the element.

The check at `e2e/dock.spec.ts:121` that no `.glass-loupe` appears will always pass from here on, so you can delete it.

### Corners and the Chip

<!-- daraksha origin/master -->

One block changes for you in Glass 12.0.0. Tailwind's `--shadow-sm` and `--shadow-md` are Tailwind's own again, and those are a flat black that takes no notice of your `--shadow-color`. The shadows you have now are called `--glass-shadow-wash` and `--glass-shadow-quiet`.

In `src/styles.css`, `var(--shadow-sm)` becomes `var(--glass-shadow-wash)` at `:36`, `:39`, `:42`, `:43`, `:45`, `:46` and `:47`, and `var(--shadow-md)` becomes `var(--glass-shadow-quiet)` at `:44`.

Your frames read `--radius-xl`, and it's still 12 px, so they need nothing.

### Overlays

`DialogContent` has no `scroll` in glass-ui 12; every Dialog fits the screen, and a tall
one scrolls. Please drop it at `src/portraits/PortraitsGallery.vue:92`, and take `scroll: true` out
of the object at `src/veil/pages/Leaf.vue:70`. The sheet half of that line stays as it is.

Popovers are as wide as their content now, up to 21rem. `src/palette/StopCard.vue:20` holds
photographs and sets none, so it is the one I would check. `.veil-lock` already sizes itself.

A popover now closes when the focus goes into a frame on the page. Your lock
(`src/veil/Lock.vue:184`) stays open while a word is tried, because `hold` is asked first and
prevents it. At rest it reads the press's target (`:83`), which is then the frame, so the lock
closes.

## gaggle

### Stylesheets, fonts and the package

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

### Names that leave

Two things leave in Glass 12.0.0 that you use.

**MetricStack and MetricRow.** `dashboard/src/roles/total/NowView.vue:157-159` uses them for the narrow split by tier. The 12.0.0 migration guide has the two components and their stylesheet, about 60 lines in all. Copy them into `dashboard/src/parts/`, and at `:11` import only `Metric` from Glass and the pair from there. The rows draw exactly as they do now.

**`--focus-ring-shadow`.** In `dashboard/proto/F3/style.css`, the spine's ring eases in and out, so it becomes an outline that's there at rest in a clear colour. In `.spine`, these three lines take the place of the `outline: none` at `:44` and the transition at `:45`:

```css
outline: var(--focus-ring-width) solid transparent;
outline-offset: var(--focus-ring-offset);
transition: outline-color var(--duration-instant) var(--ease-out);
```

At `:48`, `box-shadow: var(--focus-ring-shadow)` becomes `outline-color: var(--focus-ring-color)`, and the longer `transition-duration` at `:49` stays. Then add this after the rule, since forced colours paint a clear outline:

```css
@media (forced-colors: active) {
    .spine:not(:focus-visible) { outline-style: none; }
}
```

The offset token is new since 11.4, so make this change with the upgrade and not before it.

### The scroll edge, the bar and the strip

You took glass's FadingScroll out of the day strip because its scroll-driven animations never stopped (`dashboard/proto/F0/DayStrip.vue:10`). You were right, and 12.0.0 cures it: the feather is now a fixed mask. Nothing animates, nothing listens to the scroll, and nothing is written while the strip moves, which we counted in Chromium at every frame of a full scroll.

If you'd like the faded ends back, wrap the columns in `<FadingScroll axis="x">`. It needs 1rem clear on each side of the strip; if the strip runs to the edge of its plate, add `margin-inline: 0`.

### Corners and the Chip

<!-- gaggle tranche-c -->

Two changes in Glass 12.0.0 reach the dashboard.

The Chip's `mode` becomes booleans, so `mode="selectable"` becomes `selectable` at `dashboard/src/components/ItemFilters.vue:22`, `:32` and `:45`.

Tailwind's own radius sizes come back, and its `--radius-xs` is 2 px where Glass's was 4 px. For the corner you have now, write `--radius-mark` at `dashboard/src/components/ItemMark.vue:89`, `dashboard/src/components/Term.vue:37`, `dashboard/src/views/GaggleView.vue:160`, `dashboard/src/views/PlanColumn.vue:71`, `dashboard/src/views/PlanView.vue:320` and `:406`, and `dashboard/src/views/gaggle/AlertsView.vue:213`.

<!-- gaggle site-r-w6 -->

The report has one more on `site-r-w6`. `--radius-button` is gone, and `--radius-control` takes its place, at `dashboard/src/report/styles/plate.css:14`. The prototypes read it too:

- `dashboard/proto/F5/style.css:230`
- `dashboard/proto/F6/style.css:156`, `:222` and `:416`
- `dashboard/proto/M/style.css:514` and `:531`
- `dashboard/proto/R/kit/PickedPlate.vue:204`, `dashboard/proto/R/kit/Skeleton.vue:49` and `dashboard/proto/R/kit/press/plate.css:10`
- `dashboard/proto/kit/PickedPlate.vue:199`, `dashboard/proto/kit/Skeleton.vue:49` and `dashboard/proto/kit/press/plate.css:10`
- `dashboard/proto/kit/Specimen.vue:813`, `:902`, `:925` and `:932`

### Overlays

One thing in glass-ui 12 will show on the report's popup. A modal Dialog is drawn over
everything on the page, whatever its `z-index`, and your card's ghosts fly over the popup
from a layer at `z-index: calc(var(--z-modal, 140) + 1)`
(`dashboard/src/report/shared/Canvas.vue:227`). They would pass under it. As a native popover the
layer stands on top again. In `layerOf` (`dashboard/src/report/motion/forms.ts:68`), before it
returns:

```ts
if (kind === "top" && "showPopover" in el) {
    el.popover = "manual";
    if (el.matches(":popover-open")) el.hidePopover();
    el.showPopover();
}
```

The browser gives a popover its own box, shrunk to its content, which for this layer is
nothing, so undo it ahead of the `.r-morph--top` rule:

```css
:where(.r-morph--top) {
    inset: auto; width: auto; height: auto; margin: 0; padding: 0;
    border: 0; overflow: visible; background: none; color: inherit;
}
```

I tried your rule with that reset, and the layer fills the screen over an open Dialog as it does
today. `dashboard/src/report/page/Tip.vue:113` and
`dashboard/src/report/page/dock/DockSearch.vue:133` also draw into `body`; if either can show
over the popup, it needs the same.

`dashboard/src/shell/Dock.vue:142` is a Popover with no width set. It will be as wide as its
rows from now on, which I think suits it. The `scroll` on your sheet
(`dashboard/src/report/page/PopupHost.vue:130`) stays.

## Home Assistant

### Stylesheets, fonts and the package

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

### Names that leave

Two removals in Glass 12.0.0 reach you.

**The focus ring is an outline**, and `--focus-ring-shadow` goes. The rule is the unset rail's, at `frontend/src/tiles/css/device.css:106-108`. Glass's slider track eases its outline's colour by itself, and a spectrum track has no outline at rest, so an outline added only on focus would show in the text's colour for a moment. Give the track a clear one at rest and change the colour alone:

```css
.rail[data-variant="spectrum"][data-unset] .slider-track {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
}
.rail[data-variant="spectrum"][data-unset]:has(:focus-visible) .slider-track {
    outline-color: var(--focus-ring-color);
}
@media (forced-colors: active) {
    .rail[data-variant="spectrum"][data-unset]:not(:has(:focus-visible)) .slider-track { outline-style: none; }
}
```

The ring fades in and out over a tenth of a second, where the shadow came and went at once.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

**The Slider's `loupe` goes.** It has done nothing since 11.4.0: a held slider shows its expanded view and puts nothing on the body. Two tests still expect the old veil and lens:

- `tests/frontend/component/core/unstyled.component.ts:104-133` holds a slider with `loupe: true` and expects three spans on the body. Append a span of your own with the class `glass-focus-veil` and check that the detector reports it.
- `tests/frontend/e2e/witness/r11/u7/rails_probe.ts:178-181` uses a bare slider to prove its detector sees a veil. Mount that same span as the control. The reads after it still hold, and they should find nothing.

The metric stylesheet you import at `frontend/src/core/sheet.css:66` loses the rules for MetricStack and MetricRow, and your own MetricRow in `quick.ts` doesn't use them. That sheet also moves to a new path in 12.0.0; my note about stylesheets has the line. The comment at `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5` names `.glass-capsule-hover`, which is gone too.

### The scroll edge, the bar and the strip

Three of the stylesheets you import are smaller in 12.0.0 and keep their paths: `scroll-driven.css`, `scroll-choreography.css` and `scroll-chrome.css` (`frontend/src/core/sheet.css:38`, `:39` and `:41`). Nothing your frontend draws reads what left them. The parts' own sheets, `card/scroll.css` and `tabs/styles/drag.css` among them, move to new paths in the same release; the note on stylesheet paths gives each line.

One line to delete: `--scroll-cascade-rise: 20px` at `frontend/src/styles/scale.css:90`. The recipe that read it is gone. If you ever want tiles to appear as they scroll in, `v-latch` from `@mkbabb/glass-ui/motion-core` does it, and `--scroll-reveal-rise` sets how far they travel.

`--fade-scroll-width: 16px` at `:13` still means the same thing.

Two small things as you move. Your `@source` line for glass's `useScrollChrome` chunk (`frontend/src/core/sheet.css:141`) carries a build hash, which changes with the release. And the note at `frontend/src/tiles/dock_fold.ts:26` takes its 116 px from `collapseRangePx`, an option that's gone; the distance is now yours alone, and your fold doesn't read glass's.

### Corners and the Chip

<!-- hassio-config master -->

Glass 12.0.0 sets every corner from three tokens, and the Chip's `mode` becomes booleans. Here's what that touches in the dashboard.

The Chip:

- `frontend/src/tiles/chip.ts:35`: `"data-mode": "selectable"` becomes `"data-selectable": ""`. Without it a lit chip has no band.
- `shape: "pill"` is gone from the Chip. In `frontend/src/tiles/chip.ts:19` the type becomes `"icon" | "rounded"`, and `frontend/src/tiles/capsule.ts:57` passes `"rounded"`. The capsule sets its own stadium in `rows.css`, so it looks the same. The tests that pass `"pill"` are `tests/frontend/unit/r13/library_parts.test.ts:161` and `:162` and `tests/frontend/e2e/witness/r13/board/u2_marks.ts:71`. That last file also draws Glass's own Chip: at `tests/frontend/e2e/witness/r13/board/u2_marks.ts:127` its shape is `"icon" | "pill"`, which becomes `"icon" | "rounded"`, at `:131` `mode: "selectable"` becomes `selectable: true`, and the call at `:155` passes `"rounded"` where it has `"pill"`.

The corners:

- `frontend/src/styles/scale.css` is written by its script, so please run `node scripts/codegen-scale.ts` again after the upgrade. `--radius` at `:125` should come out as `--radius-surface: 10px`, and `--radius-strip` at `:129` should be gone. If the surface line doesn't appear, your 14 px root draws plates at 8.75 px.
- `--radius-button` becomes `--radius-control` at `frontend/src/tiles/css/rooms.css:79` and `frontend/scripts/theme_ha.ts:183`, and `rounded-button` becomes `rounded-control` at `tests/frontend/e2e/gates/fixtures/tap_probe.ts:29`.

The shadows:

- `frontend/src/tiles/css/slide.css:191`: `var(--shadow-sm)` becomes `var(--glass-shadow-wash)`.
- `frontend/src/styles/tokens.css:172` sets `--shadow-md` for the switch's thumb. The thumb reads `--glass-shadow-quiet` now, so set that one. `frontend/scripts/gates/library_reach.ts:331` and `:334` and `tests/frontend/unit/r13/library_parts.test.ts:195` look for the old name.

And `frontend/src/core/sheet.css:132` sources `useBarShape-CmP35Z8o.js`, a file that no longer ships. The names in that list have a hash in them and change with every release, so the whole list wants writing again.

### Overlays

glass-ui 12 removes `useSpringMount`, and `frontend/src/core/sheet.css:149` names its built
file as a source. That list is of 11.3's files, so it needs regenerating with the new version
anyway.

The better news is for the cards: a Dialog or Sheet opened inside a card now stands over the
whole screen, where a card that clips or scales used to crop it. The kit's own layer
(`frontend/src/core/define.ts:107`) is still where everything goes. If you keep
`--overlay-max-block` at `min(384px, 60dvh)` (`frontend/src/styles/scale.css:18`), a long hint
stops at 60 % of a short screen; glass's own value is now 24rem and lets it use the room it
has.

`frontend/src/tiles/css/sheet.css` keeps your sheets clear of HA's toolbar and the pinned dock,
because glass's modals stood under both (the note at `:29`). That reason ends with this release: a
modal is in the browser's top layer, over everything on the page. The room can go when you like, or
stay if you prefer the look.

## The invitation

### Stylesheets, fonts and the package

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

### Names that leave

One change for Glass 12.0.0, in two files. `MetricStack` and `MetricRow` leave Glass, and `admin/pages/MessagesPage.vue:77-80` and `admin/pages/RepliesPage.vue:96-99` each use them for the small ledger beside the big count.

The 12.0.0 migration guide has both components and their stylesheet. Copy the three files into `admin/parts/`, then in `MessagesPage.vue:10` and `RepliesPage.vue:9` import `Metric` from Glass and the other two from `../parts/`. The ledgers look exactly the same.

### Corners and the Chip

<!-- wedding refine -->

Two small edits for Glass 12.0.0.

In `src/styles.css:325`, `--radius-bar` is gone. It was there because a wide button could turn from a pill into a 12 px corner between visits, and Glass no longer does that: a button has one corner whatever its size. That corner is 6 px by default, so to keep the round ends, the rule becomes:

```css
.button {
    --radius-control: var(--radius-stadium);
}
```

The comment above it, about the 12 px corner, can go.

In `admin/style.css:119`, `--radius` becomes `--radius-surface`, and `--radius-dialog` at `:121` can go, since nothing reads it now. The one token rounds the admin's dialogs, sheets, menus and hints, all at 14 px. Without the change they'd be 10 px. On the 11.2.2 you run, the dialogs are 28 px; to keep them there, add:

```css
[data-slot="dialog-content"] {
    --radius-surface: 1.75rem;
}
```

### Overlays

In the admin, please delete `scroll` from the reply editor's Dialog
(`admin/parts/ReplyEditor.vue:67`) when you take glass-ui 12. It fits the screen and scrolls
without it.

`src/menu-leave.ts:593` and `src/extras/page.ts:194` hear Escape on `document`, before a Dialog
marks it, but each looks for an open overlay first, so they work as they are. The theme's dimming veil (`src/theme.ts:71`) sits at the highest
`z-index` there is, but an open Dialog is now above any `z-index`, so a theme change with one
open dims the page and not the Dialog.

## speedtest

### Stylesheets, fonts and the package

The fonts are what change for you in glass 12.0.0. They're ordinary files now and the sheet that declares them is 371 bytes, so the late-loading trick in `index.html` can retire. It has to, in fact: `?url` copies the sheet and not the files it names, and the text would stay in the fallback.

- `index.html` (274): `import fontsHref from "@mkbabb/glass-ui/styles/fonts?url";` becomes `import "@mkbabb/glass-ui/styles/fonts";`
- `index.html` (275 and 277), delete: `import { loadFonts } from "./src/fonts/loadFonts.ts";` and `loadFonts(fontsHref);`
- `src/design/tokens.css` (57): `"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;` becomes `var(--font-stack-text);`. The fallback faces have new names and that variable lists them.
- `src/design/index.css` (7), delete: `@import "tw-animate-css";`
- `package.json` (91), delete: `"tw-animate-css": "^1.4.0",`

The map's control panel reads a touch tighter. The text inside a glass disclosure has a leading of its own, 1.4, and your build never had it, so the panel took the page's 1.5. Now it gets it.

`loadFonts.ts` can go with them. All your CSS together is 102 KB gzipped, down from 201, and eight fresh phone visits out of eight drew the brand face, where it was six.

### Names that leave

Nothing breaks for you in this set of removals. Two comments name things that leave in Glass 12.0.0: `--focus-ring-shadow` at `src/design/tokens.css:813`, where the ring is an outline now, and HandMark at `src/features/speedtest/ui/CompleteBadge.vue:40`, which TextMark replaces.

### The scroll edge, the bar and the strip

Two things in the survey change with 12.0.0, both in `src/components/survey/SurveyWizard.vue`.

`[data-scroll-reveal]` is gone. Delete it from the scroller at `:87`, import `vLatch` from `@mkbabb/glass-ui/motion-core`, and put `v-latch` on the step's body, the block under the sticky header. The body then rises 6 px and fades in as it arrives. Leave it off the header, which has to stay pinned. The notes at `:64-84` and `:625-645` about the old reveal can go too.

FadingScroll's feather no longer moves with the scroll. It's a fixed edge, and at the top it would lie over your sticky header, so add `:fade-start="false"` to the scroller at `:85`. At the bottom the feather reaches 1rem past the scroller's place, and your card clips there, so also add `my-0 box-border` to its classes. The bottom then fades inside the card, over 1rem of room, and the step's body ends 1rem above the card's foot instead of on it.

Keep `card-scroll-host`: the header's shrink needs it. Its own moving fade steps aside on a FadingScroll, so nothing on the scroller animates as it scrolls.

### Corners and the Chip

<!-- speedtest glass-10.1 -->

The Chip changes in Glass 12.0.0, and your survey uses it. In `src/components/survey/SurveyField.vue`, `mode="selectable"` becomes `selectable` at `:91`, `:110` and `:120`, and `shape="pill"` goes at `:92`, `:111` and `:121`.

Without the pill they draw a 6 px corner like your other controls. If you'd rather keep the round ends, add this class to the two rows that hold them, at `:86` and `:107`:

```html
class="flex flex-wrap gap-2 pt-1 [--radius-control:var(--radius-stadium)]"
```

Tailwind's own sizes come back too:

- `rounded-lg` goes from 10 px to 8 px at `src/components/dashboard/SubnetAddDialog.vue:26` and `src/components/dashboard/charts/DistributionChart.vue:24`. `rounded-surface` keeps what you have.
- `src/components/dashboard/composables/useEChartsTheme.ts:176`: `var(--shadow-md)` becomes `var(--glass-shadow-quiet)`, so the chart's tooltip keeps Glass's shadow.

## parkway

### Stylesheets, fonts and the package

`npig/v3` builds on glass 12.0.0, coming straight from 10.1.4, once these are in:

- `src/style.css` (2), delete: `@import "tw-animate-css";`
- `src/style.css` (4), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (41), delete: `"tw-animate-css": "^1.2.5",`
- `package.json` (42): `"typescript": "~5.9.0"` becomes `"typescript": "^6.0.3"`

Line 3, `@import "@mkbabb/glass-ui/styles";`, is all the stylesheet needs. The opening page came out identical to 11.4, wide in light and phone-size in dark.

### Corners and the Chip

<!-- parkway npig/v3 -->

One change for you in Glass 12.0.0: the Chip's `mode` becomes booleans. In `src/components/board/PlacesPane.vue`, `mode="selectable"` becomes `selectable` at `:140` and `:155`.

### Overlays

When you move to glass-ui 12, `src/components/stage/DepthPlate.vue:132` writes
`data-reveal="overlay"` to borrow glass's entrance, and so does
`src/components/stage/FocusLayer.vue:1006`. Write `data-glass-reveal="overlay"` at both.
`overlay` is what `glass-reveal` does with no name given, so neither card would look different
in the meantime.

Your page keys (`src/lib/keys.ts:128`) look for an open overlay before they act on Escape, so
they need nothing.

## gregg

### Stylesheets, fonts and the package

You asked for the big stylesheet to come apart and for the text face to load properly. 12.0.0 does both. Your index sheet goes from 84 KB gzipped to 58 KB, a third less for the browser to read before the first frame. I should say that the first style pass itself hardly moved: 7.7 ms to 7.2 ms at 4x slowdown in one run of nine loads on this machine, and 8.7 to 7.5 in another. The parse gains under a millisecond. The rest of your boot frame is somewhere else.

- `src/style.css` (2), delete: `@import "tw-animate-css";`
- `src/style.css` (4), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (33), delete: `"tw-animate-css": "^1.2.5",`
- `package.json` (34): `"typescript": "~5.9.0"` becomes `"typescript": "^6.0.3"`

Your note over the two font faces (`src/style.css`, 7 to 13) says to delete them once glass ships `swap`. It does now. Take out both faces and the note, and import the sheet from your `src/main.ts` with `import "@mkbabb/glass-ui/styles/fonts";`. If you'd rather keep them, then in `src/style.css` (19 and 27) `../node_modules/@mkbabb/glass-ui/dist/fonts/` becomes `@mkbabb/glass-ui/fonts/`.

You can add a preload too. I looked for the WebKit problem your note mentions on glass's own demo, and with `crossorigin` on the link it fetched the file once.

### Names that leave

Three Glass parts you use leave in 12.0.0. Each has a way across, and most of it takes code away.

**HandMark becomes TextMark** (`@mkbabb/glass-ui/text-mark`, in 11.3.0 and later). The import changes at `src/components/Section.vue:3` and `src/sections/HeroSection.vue:3`, to `import { TextMark } from "@mkbabb/glass-ui/text-mark"`. It's the browser's own underline, so it stops where the words stop, breaks around a descender, and follows the text through a resize. That retires most of what you built around the old stroke.

In `src/components/Section.vue`, `:110` becomes:

```vue
<TextMark v-if="marked" :shape="shape"><Whole :text="parts[1]" /></TextMark
```

with `--mark-ink: var(--focal-ink)` on `.statement__mark`. At `:140-141`, set `--mark-band` on `.statement__mark` with the value you give `--hm-band` now. Then these can go: the import at `:6` and `src/components/handMarkRefit.ts` with it, `markWeight` (the default weight follows the type), `midLine` and its clip, and `lowMark` with the rules at `:182-187`.

In `src/sections/HeroSection.vue`, `:178`, your `.hero-word` is an `inline-block`, and a text decoration doesn't reach into one. So the mark goes inside the word:

```vue
<span class="hero-word"><component :is="marked ? TextMark : 'span'" v-bind="marked ? { style: '--mark-ink: var(--focal-ink)' } : {}">…</component></span>
```

The two rules at `:271-276` go, and so does the refit at `:6` and `:104`. The comma's tail in 4,485 now breaks the rule instead of touching it.

**useLiquidReveal becomes useElementMorph**, same subpath. In `src/figures/where/PlaceDetail.vue:3` and `:73`:

```ts
const { play: reveal } = useElementMorph(body, {
    source,
    destination: "self",
    preset: menuSpring.name as "bloom",
    channels: { opacity: true, blur: 4 },
});
```

It's the same motion, frame for frame, and your box in `placeSource` stays.

**MetricStack and MetricRow** go too, since a stack of readings is really a page's own grid. If you'd like to keep them as they are, copy the two small files and their stylesheet from the 12.0.0 migration guide into `src/components/` and change the import at `src/figures/where/HomeStrip.vue:5`. The markup at `:165-169` and your `@container metric-stack` rule at `:265` then work unchanged.

### Overlays

One selector for glass-ui 12: `.glass-overlay-plate[data-reveal="menu"]` at `src/style.css:311`
becomes `.glass-overlay-plate[data-glass-reveal="menu"]`. Without it the menus go back to
clear glass and to the larger type.

Your dock's Escape listener (`src/components/dockFold.ts:457`) looks for an open overlay before
it folds, so it needs nothing.

## slides

### Stylesheets, fonts and the package

The slides move to glass 12.0.0 with these:

- `src/styles/index.css` (12), delete: `@import "tw-animate-css";`
- `src/styles/index.css` (15), delete: `@source "../../node_modules/@mkbabb/glass-ui/dist";`
- `package.json` (45), delete: `"tw-animate-css": "^1.4.0",`
- `package.json` (46): `"typescript": "^5.7.0"` becomes `"typescript": "^6.0.3"`
- `tsconfig.json` (19), delete: `"baseUrl": ".",`
- `tsconfig.json` (20): `"@/*": ["src/*"]` becomes `"@/*": ["./src/*"]`

The main stylesheet comes down from 68 KB gzipped to 39 KB.

You have a class of your own called `card` in the feedback deck. glass's Card used to style that name on every page, and your boxes were picking up its 150 ms fade on their border and shadow. They don't now. It's only visible if one of them changes while it's on screen; if you miss it, put a `transition` on your own `.card`.

### Overlays

Good news from glass-ui 12: it no longer writes `data-reveal` on its menus and popovers, so
your deck owns that name outright. The `:where(.slide)` you added at `src/styles/deck.css:1014`
to stop the deck's rule hiding the gear menu can go if you like; nothing breaks if it stays.
Your own `v-reveal` (`src/deck/reveal.ts`) is unaffected by glass dropping its copy.

`src/deck/LiveFrame.vue:150` hears Escape from a framed page. A menu open in that frame now
closes when you click outside the frame, too, and when you switch to another window.

## The wedding tracker

### Stylesheets, fonts and the package

No letter. Its folder is closed to sessions and nothing was read or built there.

### Names that leave

I can't read the tracker's source from here, so here's what to search for before it moves to Glass 12.0.0.

- `MetricStack` or `MetricRow`: copy the two components and their stylesheet from the 12.0.0 migration guide into `admin/parts/` and import them from there.
- `--focus-ring-shadow`: draw the ring as an outline, `outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset);`. If the rule has a transition for the ring, use the form in the guide that rests on a clear outline, or it will stop easing. Make this one with the upgrade, since the offset token is new.
- `HandMark` or `handmark`: use `TextMark` from `@mkbabb/glass-ui/text-mark`.
- `--ease-cartoon-punch`: use `--spring-present`.
- `glass-capsule-hover` or `--glass-btn-press-t`: delete them.

If none of those turn up, there's nothing to do.

### The scroll edge, the bar and the strip

Glass 12.0.0 removes a few names, and I can't read the tracker's source from here. Would you search it for `data-scroll-reveal`, `scroll-cascade`, `useFadingScroll` and `<FadingScroll`?

If the first two turn up, replace them with `v-latch` on each row that should appear as it scrolls in, imported from `@mkbabb/glass-ui/motion-core`. `useFadingScroll` becomes the `<FadingScroll>` component. A `<FadingScroll>` you already have needs 1rem clear at each end it fades, or a margin of 0 there.

If none turn up, there's nothing to do.

### Corners and the Chip

Glass 12.0.0 sets every corner from three tokens and changes the Chip. I can't see the tracker's source, so could you search it for these before you upgrade?

- `mode="selectable"`, `mode="removable"` or `mode="action"` on a Chip: write `selectable`, `removable` or `action`. In a stylesheet, `[data-mode="selectable"]` becomes `[data-selectable]`.
- `shape="pill"` on a Chip: delete it, or set `--radius-control: var(--radius-stadium)` on the row to keep the round ends.
- `--radius-button`, `--radius-tab`, `--radius-strip` or `--radius-bar`: write `--radius-control`. For `--radius-badge` it's `--radius-mark`, and for `--radius-panel`, `--radius-dialog` and plain `--radius` it's `--radius-surface`.
- `rounded` or `rounded-lg`: they go from 10 px to 4 px and 8 px. `rounded-surface` keeps 10 px.

If none of those turn up, there's nothing to change.
