# 11.5.0's letters, one a site

For after the tag: they say 11.5.0 is out. They are `land-libminor/SITES.md`'s, with the new corners, the flat glass, the lens and the dark toggle added, and read again at each site's newest commit on 31 December 2026. `python3 -I tools/letters.py` checks each file, line and count against that commit (`readings/letters.txt`). Parkway gets no letter, and the letter for slides goes to atlas. Which sites were built on this tarball is in LANDING.md; the others were last built on 11.5.0 before the corners, and their letters say so.

| Site | Read at | glass | keyframes.js |
| --- | --- | --- | --- |
| atlas | `u/updates-1231-atlas` `376f12a8` | 11.4.2 | 6.6.1 |
| sci-report | `u/updates-1231-sci` `08388d1bf`, `u/school-grades-r14` `d1ffae92d` | 11.4.2 | 6.6.1 |
| value.js | `origins-1231` `994257cd1` | 11.4.2 | ^6.6.1 |
| keyframes.js | `origin/master` `fa3914fe` | 11.4.2 | its own |
| fourier | `f62g` `7f7cee1`; `ship-1230` `69dd870` | 11.4.1; 11.1.0 | 6.6.1; 6.3.0 |
| daraksha | `presses-1231` `525847f` | 11.4.2 | 6.6.1 |
| gaggle | `site-r-w6` `8630d298`; `tranche-c` `221b6606` | 11.3.1; 11.0.0 | 6.5.0 |
| Home Assistant | `master` `86d05c625` | 11.3.1 | 6.5.0 |
| slides (goes to atlas) | `npig` `3cec2cb` | 10.1.4 | 6.2.1 |
| the invitation | `refine` `c8969f3` | 11.2.2 | 6.4.0 |
| the wedding tracker | not readable; its deployed site asks for a sign-in | the 11.1 line |  |
| speedtest | `glass-10.1` `4af04ba0` | 11.0.1 | 6.5.0 |
| gregg | its working tree | 11.1.0 | 6.5.0 |

---

## atlas

Hi,

You're on glass 11.4.2. 11.5.0 is out, it removes nothing, and atlas builds on it from `376f12a8` without an edit. The filter drawer wants one from you on a phone.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

You asked for most of that, and you've been drawing it yourself, so you should see little of it. In `elevation.css` the cleared rims and shadows (40, 41 and 44 to 52) are glass's own values now, and so are the four corners in `radius.css` (32, 33, 34 and 41). They can go when you like. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. Your charts still settle on `onFlipSettled`, a frame later than they did, so watch one turn of a page with a map on it.

**The drawer.** A Sheet and a Dialog keep 20px of padding at every width now, where they dropped to 12 under 768px. `FilterPanel.vue` pulls its scrollers out by that amount with `--space-family` (683, 684, 701 and 703), which still steps down. Write `--pad-room` in all four and the scrollbar stays on the drawer's edge. The foot of the sheet at 600 wants it too, and so do the feet in `DataDialog.vue` (204) and `GlossaryDialog.vue` (223) if you'd like them to match the sides.

Two of your tests hold the text of those lines, `o1123-16-filter-scroll-bar.spec.ts` (22 and 23) and `dp1-filter-drawer.spec.ts` (16), so give them `--pad-room` in the same edit.

**Tests.** When I last ran your unit suite on it, before the new corners went in, besides the two that name your glass version, `glass-pin.spec.ts` and `glass-contract.spec.ts`, three went red:

- `w6-appendix-floor.spec.ts` (39) reads glass's sheet for `--type-small: clamp(0.875rem,`. The step still starts at 14px, but it's written `clamp( calc(0.875*var(--ui-base-size,1rem)),` now.
- `check1-stat-row-buttons.spec.ts` (26) and `dp2-case.spec.ts` (259) match a button's tag with its attributes in a set order. Glass writes one more on a trigger, `data-engagement`, and the order has changed. The buttons are the same.

I didn't run your browser suites. `FilterPanel.drawer.browser.spec.ts` (418) wants the drawer's head 12px from the top on a phone, and it's 20 at every width now.

**What you'll see.**

- Menus, popovers and hints on glass's own plate are denser in both themes, so their words hold over a map. A highlighted menu row is a warm amber. Your panes keep the strength you gave them, since you set your own ink and base.
- A Select's edge is the Input's. The three places in `containers.css` (163, 169 and 187) where you clear the control's fill keep it clear.
- Page titles are bigger on a phone: `--type-display-1` starts at 32.9px, where it started at 25.9. Look for one that now takes another line.
- The dataset picker in `DataViewerRoute.vue` is as wide as its value. Add `w-full` if you want it full.
- On touch a labelled Button is its own size, 50px at the default, where it was held to 44.
- The words on your quiet Buttons, in light, and on a toggle that's off read `--muted-foreground-strong`. `color.css` sets `--muted-foreground` (301 and 367) and not that one, so set the pair beside it if you want them in your ink.
- The phone sheets land where they're thrown and don't run past.
- Your titles stay at 600, because `type.css` sets them. Take those three lines out if you'd like glass's new regular weight.

**What you can drop.** Captions are 14px or more at every width, so `--reading-caption` in `PlateReading.vue` and the two rules around line 244 can go, with `check3-reading-caption-floor.spec.ts`, which looks for them. The `--type-caption-floor` line you wrote in `type.css` (88) can go too, as its comment says, with `caption-floor.spec.ts`.

If you'd like the browser's find to open a closed panel, `:unmount-on-hide="false"` on the Collapsible in `SelectionSetPane.vue`, `FilterRow.vue` or `SelectionDrilldownPanel.vue` does it. Without it they work as they do today.

In high-contrast mode a selected part has its 2px edge inside its box and no longer grows. `ChartFrame.css` (52) and `PlateFilterChips.vue` (474) draw marks of their own there, so check that the two don't land on the same element.

Thanks,
Mike

---

## sci-report

Hi,

You're on glass 11.4.2, on `u/updates-1231-sci` and on `u/school-grades-r14`. 11.5.0 is out and removes nothing. I read both branches for this letter and haven't built either on it.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

School grades sets its own corners, so they stay as you have them: 4px on the first branch, and 22, 20 and 8 on r14. Those last three are where glass's are now, so its radius lines can go when that branch lands. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

**One line for your sheet.** School grades gives its controls the card through `--glass-plate-quiet` in `grades-tokens.css` (236, and 257 on the r14 branch). Controls don't read that any more, so put this beside it:

`--control-surface-bg: var(--grades-card);`

Without it your Selects take glass's cream field fill where they're white today. A toggle that's off has no fill at all now. If you want one there, set the same name on the item itself.

**One class.** With a mouse a Select's button takes no block padding from your CSS, unless a class such as `h-auto` leaves its height to its words. The map key's title in `year/map/MapLegend.vue` (94) wraps on a narrow key, and its 4px above and below would go. Add `h-auto` beside its `w-auto` and it stays as it is.

**Two tests need a line.**

- `n7-critical-css-caption-floor.spec.ts` looks in glass's sheet for `--type-caption-floor: 0.875rem` (42) and expects it back from your build (44). It's still 14px, written `calc(0.875*var(--ui-base-size,1rem))`.
- `n30-scroll-10-ecf-window-values.browser.spec.ts` (58) reads the text of `--type-title` as a number and multiplies by 16. That text is an expression now. Put the token on an element's `font-size` and read that, the way `tool-layout.browser.spec.ts` reads its row gap.

**What you'll see.**

- Light cards and menus are warm paper, dark menus are denser, and a highlighted row is amber.
- Menu and Select rows are 32px tall under a mouse, where they were 44. On touch they're still 44.
- A Dialog or a Sheet on a phone has 20px of padding, where it had 12, the enlarged map in `ToolBody.vue` among them.
- A segmented control's labels are the size of a button's, and under 640px each tab is at least 44px both ways. You have a lot of these, so look at the ones with four or more choices at 390.
- A page title in `--type-display-1` starts at 32.9px on a phone, where it was 25.9.
- The words on your quiet Buttons, in light, and on a toggle that's off read `--muted-foreground-strong`. The grades tokens (`grades-tokens.css`, 187, and 206 on r14) and the VFT tokens (`vft-tokens.css`, 52) set only `--muted-foreground`, so add the strong one if you want those words in that ink.

**What you can delete, if you like.**

- `--dropdown-text-secondary: max(14px, …)` in `PlaceField.vue` (1157) and in both `SearchField.vue` files. Glass holds that at 14px now.
- `keepInBox` in `GradesTable.vue` (146) and its `@focusin` (156). The arrow keys, Home and End now scroll a table's row into view, clear of its header, and glass reads the `scroll-margin-block` you have at 223. Keep `keepKeyed` in `SchoolsTable.vue`: it clears your control row and the bar at a phone's foot, which glass can't see.
- The `@media (pointer: fine)` rule in `grades-controls.css` that gives a slider's thumb its 24px. `explore-seats.spec.ts` checks for it at 564.
- Most of `RouteReference.vue`. With `:unmount-on-hide="false"` on its Collapsible the closed region stays in the page and opens for a link, a text fragment or the browser's find. Then `force-mount`, the `v-show`, `targetInside`, `revealHash` and the `hashchange` listener can go. Try an appendix link from a fresh load before you drop the `onMounted` call. Without the attribute the file works as it does today.

The five selects in `EcfFilter.vue` are 44px by `min-h-[44px]` and would still cut a value when a reader doubles the text. `h-auto min-h-[44px] pointer-coarse:min-h-[50px]` keeps the heights they have, 44px under a mouse and 50px under a finger, and lets them grow. The one in /speedtest's `SurveyChapter.vue` is the same.

I'd told you a setting for glass's drawn size would come with 12.0.0. It's in this one, `:root { --ui-base-size: 16px }`, and your root is 16px already, so you can leave it out.

`npm ci` stops, because `package.json` asks for atlas 7.0.0 and that one asks for glass 10.1.6. `npm ci --legacy-peer-deps` gets past it until the new atlas is named there.

Thanks,
Mike

---

## value.js

Hi,

You're on glass 11.4.2 on `origins-1231`, and 11.1.0 on `master`. 11.5.0 is out, it removes nothing, and your demo builds on it from `origins-1231`. The grey light plate you've been waiting to lose is gone: in light a plate is your own card at `.892` to `.972`. That needs one change from you, and there are three smaller ones.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. Your embed's own view transition (`EmbedApp.vue`) still carries its flip, as it does today.

**Your ink picker, in the same commit as the version.** `demo/color-session/ink.ts` chooses a pane's ink against its own copy of glass's plate, `PRODUCER_VEIL`, and the copy still describes the grey one. Over a dark colour in light it would pick a cream ink for what is now paper. I read a field's words at 1.05:1 there. In `PRODUCER_VEIL`:

- the light ink becomes your card, `hsl(30 85% 97%)`;
- the light base becomes `0.972`;
- in light the floating rung is `Math.min(base + step, 0.892)`. The dark numbers stay for a menu and a popover. A Card in dark is your `--card` at 97% now, so the resting rung there takes that.

Two tests describe the old plate: `test/ink-real-composite.test.ts` from line 86, where the light `--glass-veil-ink` is now `var(--card)` and wants resolving before you parse it, and `test/ink.test.ts` near 141.

**Four selects.** A Select is as wide as its value now, unless it's in a LabeledField. The four in `AuroraPane.vue` (188, 208, 222 and 236) sit beside a plain Label, so add `w-full`.

**Increase Contrast.** `foundation.css` raises your pane's muted pair (1095 and 1096) and leaves the strong one where `shell.css` sets it (342). The words of a quiet Button in light, and of a toggle that's off, read the strong one now. Add these beside the two you have:

```css
--muted-foreground-strong: color-mix(in oklab, var(--ink-muted), var(--ink-primary) 76.4%);
--on-glass-muted-strong: color-mix(in oklab, var(--ink-muted), var(--ink-primary) 76.4%);
```

**One test.** `--type-display-1` starts at `--type-title` on a phone, 32.9px where it was 25.9. `o10-type-locks.spec.ts` (181) expects it to equal `--type-heading` at 390, so compare it with the title there. `PaneHeader.vue` holds that step by hand in `--pane-title-size`, and `var(--type-display-1)` alone gives it now. `header.css` (87) grows with it.

**What you'll see.**

- Your primary Buttons are a honey plate in light, further off the page than the cream secondary ones, and take more warm in dark. There are four: `VersionHistoryDrawer.vue` (86), `ImageEyedropper.vue` (66 and 127) and `MixConfigBar.vue` (131).
- Your quiet Buttons, 26 of them, read the stronger ink in light, so their words are a shade darker.
- Titles, headings, card titles and `SpaceCode` go to regular weight, badges and primary Buttons to 500. `ColorNutritionLabel` reads the same tokens, so look at it first.
- The status chip's dot is about a third of its colour, except for an error. `--feedback-state-strength: 100%` on the chip brings it back.
- Dialogs and the version sheet have 20px of padding on a phone, where they had 12. Menu rows are 32px under a mouse and 44 on touch.
- EasingPicker draws only the curve you're editing, and `:presets="false"` hides its list, which I think you wanted beside your own catalogue.
- In a right-to-left page a Slider turns, and the ramp `ComponentSliders.vue` lays on its track doesn't. If you show those sliders in one, turn the ramp or give the slider `dir="ltr"`.

**The first view you hydrate.** `isDark` from `useGlobalDark` now says what the server drew, and turns to the visitor's theme as the component mounts, so on a dark first view what `useAtmosphere.ts` computes from it runs twice. If you ever pass a theme value to a pane that hydrates later, call `useGlobalDark` inside the pane instead.

**A tile, when you're ready.** A ToggleGroup can hold options of more than one row now, and your easing specimens in `EasingSpecimenStrip.vue` would sit well on it: one tab stop, arrow keys between them, and the curve and its name in one tile. It goes inside your FadingScroll, in place of the `strip-row` div:

```vue
<div ref="rowEl" class="strip-row">
    <ToggleGroup
        type="single" size="sm" shape="cell" class="contents"
        style="--selection-tone: var(--motion-accent)"
        aria-label="Easing curve specimens"
        :model-value="selectedId ?? ''"
        @update:model-value="pick"
    >
        <div v-for="fam in SPECIMEN_FAMILIES" :key="fam.family" class="strip-family">
            <span class="family-eyebrow" aria-hidden="true">{{ familyName(fam.family) }}</span>
            <div class="family-tiles">
                <ToggleGroupItem
                    v-for="tile in fam.tiles" :key="tile.id" :value="tile.id"
                    class="specimen-tile" :aria-label="tile.id" :title="tile.id" :data-specimen="tile.id"
                >
                    <svg class="tile-glyph" viewBox="0 0 1 1" aria-hidden="true">
                        <path :d="tile.glyph" vector-effect="non-scaling-stroke" />
                    </svg>
                    <span class="tile-label" aria-hidden="true">{{ tile.label }}</span>
                </ToggleGroupItem>
            </div>
        </div>
    </ToggleGroup>
</div>
```

In the script, take `ToggleGroup` and `ToggleGroupItem` from `@mkbabb/glass-ui/toggle-group` in place of `Chip`, import `SPECIMEN_TILES`, and put this where `onTileToggle` is (33):

```ts
function pick(id: unknown) {
    const tile = SPECIMEN_TILES.find((t) => t.id === id);
    if (tile) emit("select", tile);
}
```

In the styles:

- `.strip-row` (156): `padding: 2px` becomes `padding: var(--focus-ring-reach)`, 4px, so the scroller cuts no ring. In the same edit the container's `26.5rem` (168) becomes `26.75rem`, or the two tracks stop fitting between 424 and 427px and go uneven.
- Delete `.specimen-cell` (236 to 241).
- `.specimen-tile` (242 to 251) becomes `align-items: center; min-inline-size: 2.75rem; box-shadow: none;`.
- Keep the glyph's rule at 282. The label's at 286 becomes `.specimen-tile[data-state="on"] .tile-label`, without its `font-weight: 600`, and the one at 290 `.specimen-tile:hover .tile-label`.

In `e2e/smoke/views/gradient.spec.ts` (450 and 451) the group becomes a `radiogroup` and the button a `radio`. In `ss8-b22-gradient-specimen.spec.ts` (69 to 71) collect `.specimen-tile` and read `data-state` off it. An arrow key then applies a curve as it moves. If you'd rather it only moved, add `activation="manual"` to the group.

Two of your class strings come out different, and neither looks it: `overflow-hidden` in `ImageEyedropper.vue` (24) and `line-clamp-none` in `ColorSpaceSelector.vue` (37) now replace the part's own.

Thanks,
Mike

---

## keyframes.js

Hi,

You're on glass 11.4.2. 11.5.0 is out and removes nothing. The demo built on it from `kf662` before the new corners went in, and glass's floor, keyframes.js 6.6.1, is behind you already. I haven't built today's `master` on it. The mobile pane wants two small edits.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

Glass's dark toggle, the one in your dock, is a gold star by day and a gold crescent by night. `--toggle-tone: var(--foreground)` on the dock draws both in your ink. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

**The pane.** A Sheet's padding is 20px at every width, where it dropped to 12 under 768px, and it has a name, `--pad-room`. You subtract it as `--space-family`, which still drops. Change it in `ControlsPaneWrapper.css` (86) and in the page gutter in `layout.css` (291), and the stage's cards and the sheet's keep their shared edge. `page-gutter.test.ts` holds the old name for both, at 53 and 103.

**What you'll see.**

- Light docks, cards and menus are warm paper. A Select and an Input beside each other are one field, and the highlighted menu row is amber.
- Your two primary Buttons go to weight 500, and so do the initials in the menu. The share one (`SharePopover.vue`, 60) is a honey plate in light, further off the page than a secondary, and takes more warm in dark. "Clear & reload" (`MbabbMenu.vue`, 305) keeps its red, and in dark its words get lighter as you hover or press it, so they stay readable.
- Your quiet Buttons, 16 of them, have darker words in light: they read `--muted-foreground-strong`, where they read `--muted-foreground`.
- Headings, dialog titles and card titles are regular weight, to match the display weight you set. Menu rows are 32px under a mouse and 44 on touch.
- Scene swaps go from 210ms to 370 on the curve of glass's other entrances. You read `--route-lateral-clock` and `--route-lateral-spring` for your list items, so the pills and the scene still land together. A swap with `--route-direction: 0` slides in from the right now, where it happened in place.
- The controls pane lands where you flick it. The z-index field grows about 6% in height while one of its step buttons is held.
- EasingPicker draws only the curve being edited, and each preset has its curve beside its name. `:presets="false"` leaves the list out, so your catalogue can be the only one.

**The tile you asked for.** A ToggleGroup's options can hold more than one row. Nothing changes until you name it.

In `EasingCatalogue.vue`, put `shape="cell"` on the group. Then:

- `flex-col gap-1.5 px-2 py-2.5` can go from the item (117).
- In `.specimen-tile` (1344) delete `border-radius`, `border`, `background`, `box-shadow`, `align-items` and `justify-content`. Keep `content-visibility` and its size.
- Delete the selected outline (1443 to 1447) and its forced-colours twin (1470 to 1474).
- The drawer's `padding: 2px 2px 1rem` (1267) takes `var(--focus-ring-reach)` for the 2px, which is 4px, so the ring fits.

In `SpringPhysicsFacet.vue`:

```vue
<ToggleGroup type="single" shape="cell"
    class="preset-grid grid w-auto max-w-none grid-cols-2 items-stretch"
    style="--selection-tone: var(--color-progress)" aria-label="Spring presets" …>
    …
    <ToggleGroupItem :value="t.preset.name" class="preset-cell w-full min-w-0">
```

Keep `preset-cell` on the item and `items-stretch` on the group, because your tests look for both. Delete the `.preset-cell` rules (441 to 464). Three lines of `spring-heatmap-reversibility.test.ts` read those rules, and these take their place:

- 677: `expect(src).toMatch(/<ToggleGroup\s[^>]*shape="cell"/);`
- 678: `expect(src).toMatch(/--selection-tone:\s*var\(--color-progress\)/);`
- 687: `expect(style).not.toMatch(/\.preset-cell[^{]*\{[^}]*outline/);`

I made those changes in a copy and ran the nine test files that read either component. All 95 tests pass, as they do without the change, and the demo builds.

Up and Down then move to the tile in the next row, the tile's edge at rest is firmer than your hairline, and its quieter words are a shade darker in light and lighter in dark.

`:unmount-on-hide="false"` on a layer or a Collapsible lets the browser's find open it. A layer keeps its body in the page already, so there it costs nothing.

Thanks,
Mike

---

## fourier

Hi,

You're on glass 11.4.1 and keyframes.js 6.6.1 on `f62g`, and on 11.1.0 and 6.3.0 on `ship-1230`. 11.5.0 is out, and it removes nothing. The web app builds on it from `f62g`. A few of your touch rules were written round the old sizes.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

Your sun and moon are your own drawing and stay as they are. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. The glyph's morph starts from your own click, so it isn't held back by that.

**To change.**

- `coarse-pointer.spec.ts`, 102 and 103, expect the text of `--control-floor` and `--touch-target` to be `2.75rem`. Both are expressions now, so take the two out. The next two read the same tokens as lengths and still get 44px.
- `NotFoundCard.vue`: delete the `@media (pointer: coarse)` block that sets `--text-link-box`, since the link is `--control-h-sm` on touch too, and set `--card-pad` to `--pad-room` to keep 20px on a phone.
- `HarmonicLevelGrid.vue`: add `margin-block: 0` to `.grid-svg`. The tiles are Buttons stacked by your own CSS, and without it the drawing sits against its label.
- The switches in `ExportModal.vue` are horizontal, and a horizontal field now stacks when the field itself is under 576px wide. Your dialog is 512 at its widest, so each label sits above its switch on every screen. For side by side, make the dialog about 620px wide or use a Label and a Switch.

**Two things you asked for.**

- The tier numerals can be read. On your admin banner the featured one goes from 1.38:1 to 5.06:1 and the saved one from 2.45:1 to 5.02:1 in light, so both pairs can leave `producer-held.json`.
- Your basis colours can come back to the configurator: `:style="{ '--toggle-tint': basis.color }"` on each ToggleGroupItem colours the pressed item's fill and words, and the words read at 4.5:1 or better in both themes.

**What you'll see.**

- Your primary Buttons change the most: there are 14, in 12 files. In light each is a honey plate, further off the page than a secondary one, and in dark it takes more of the warm. They go to weight 500 too. The red ones in `AdminUserList.vue`, `GalleryView.vue` and a destructive `ConfirmDialog.vue` stay red, and in dark their words get lighter as you hover or press them.
- Your quiet Buttons, 39 of them, have darker words in light.
- Light docks, cards and menus are warm paper where they were grey.
- Every Metric loses its capitals and its bold mono numbers. The label is an ordinary sentence, and the number is in the text face with figures that line up. Your contrast and readout specs name Metric's parts, so run those first.
- Titles, card headings and the configurator's labels are regular weight.
- `--type-display-1` starts at 32.9px on a phone, where it was 25.9: that's the title on the morph, paper, visualization and not-found pages. Dialogs have 20px of padding there, where they had 12.

If you ever want the focus ring closer or further out, `--focus-ring-offset` is 2px unless you set it. `GalleryCard.vue` (284) and `GalleryDraftsSection.vue` (150) write that 2px by hand and could read it.

One new thing I'd use: `:unmount-on-hide="false"` on the Collapsible in `PaperTocTree.vue`. Someone who searches the paper for a word then finds it in a folded part of the contents, and that part opens.

Thanks,
Mike

---

## daraksha

Hi,

You're on glass 11.4.2 and keyframes.js 6.6.1 on `presses-1231`, and on 11.1.4 on `master`. 11.5.0 is out and removes nothing. The site built and prerendered on it before the new corners went in. Two places want an edit.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

Glass's own dark toggle is yours now: the star that turns, draws in its points and is carved into a crescent, in gold. `ThemeControl.vue` has the hint and the framed slices, so keep it, or use glass's inside it. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

In `src/styles.css` you point your docks, menus and stamps at `--shadow-sm`, which draws nothing now (from line 37). If you want a little shadow under them still, write it out there.

**The docks.** `ControlsSeat.vue` (203) and `SiteDock.vue` (258) set `--glass-veil-dock: var(--glass-veil-base)`. That base is `0.972` in light now, which makes them almost solid. Use this:

`--glass-veil-dock: min(var(--glass-veil-base), var(--glass-bound));`

Dark keeps today's `0.18`, and light gets `0.892`. `e2e/dock.spec.ts` checks that the rung is at least the base and under 0.5. In light, check that it's at least `--glass-bound`, and keep the 0.5 for dark.

**The colour drawer.** `PickerDrawer.vue` (150) takes 0.75rem off the Sheet's padding, which it reads as `--space-family`. That still drops to 12px on a phone, while the Sheet keeps 20 at every width. Use `--pad-room` there and the plate lines up with Close.

**What you'll see.** Light plates are warm paper, and dark popovers are denser, so their words hold over a bright picture. The warm glow behind a dark popover is gone. Surfaces that fade in rise half a rem and fade, with no squash and no blur, so the `--lq-stretch-*` lines in `Gloss.vue` say what glass does by itself. Captions read 14px between 768 and 1257px wide, where they shrank to about 13. Menu rows are 32px under a mouse and 44 on touch.

A glass part inside one of your `dir="rtl"` blocks runs right to left by itself now. At the moment those blocks hold only words.

Your crossing keeps its own names and its own 382ms; glass has one page clock now, `--route-page-clock` at 370ms with `--route-page-exit-clock` at 222, if you'd rather follow it.

In high-contrast mode the current surah in `Contents.vue` (73), the picked choices in `TextSeat.vue` (92 and 104), and the current swatch and plate in `ColourPage.vue` (264) and `PortraitsGallery.vue` (103) have their edge inside their own box.

Thanks,
Mike

---

## gaggle

Hi,

You're on glass 11.3.1 and keyframes.js 6.5.0. 11.5.0 is out, removes nothing, and needs keyframes.js 6.6.1. The new site and the dashboard on `tranche-c` both built on it before the new corners went in. The report's popup and one script want an edit.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

The toggle that looked like a cog is gone. Glass's is a gold star by day and a gold crescent by night, and that's what the dashboard on `tranche-c` will show. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. The new site already draws that star itself, and your `toggle.ts` says what goes when glass has its own: it does now, so point that line at `@mkbabb/glass-ui/dark-mode-toggle` when you like. Until then `theme.ts` crosses the page itself, and glass keeps out of it.

Most of the flat block in `tokens.css` (from 138) is glass's own now: the rims, the dock's shadow and every soft one can go. Keep `--shadow-modal` and the cartoon ones, which glass still draws as hard stamps, and `--border-hairline`, a fine line of its own.

**The popup.** A Dialog keeps 20px of padding at every width, where it dropped to 12 under 768px. `popup.css` places Copy link beside glass's Close with `--space-family` (200, 201 and 215), which still drops, so on a phone the two would sit 8px apart in height. Change the three to `--pad-room`, and line 76 with them, which leaves the room for that row.

**The palette script.** `glassVeil()` in `dashboard/scripts/check/palette.mjs` reads a plain `oklch()` for `--glass-veil-ink`, and in light that's `var(--card)` now, so it stops with "no plain --glass-veil-ink". Read `--card` from glass's `color-radius.css` for the light ink, and cap the light rung at 1.

**What you'll see.**

- Light glass is warm paper, and solid behind a Dialog. The kit's `--glass-veil-base: 1` keeps its cards, sheets, menus and dock solid in both themes.
- The Button on a state plate (`StatePlate.vue`, 14 and 15) is a honey plate in light, further off the page than a secondary, takes more warm in dark, and is a shade lighter in weight. Your quiet Buttons have darker words in light.
- The Metrics lose their capitals, and the numbers leave the bold mono face for the text face.
- Status dots are about a third of their colour, errors aside. `--feedback-state-strength: 100%` on a lamp brings it back.
- The ledger's sort select is as wide as its value, so add `w-full` if it should fill. The item, feed and popup sheets land on their stop, even off a hard throw.
- In the ledger and your other tables with rows to select, the arrow keys, Home and End bring the focused row into view. Glass reads the `scroll-padding-block-start` you set on the page.
- `--type-display-1` starts at 32.9px on a phone, where it was 25.9: the title in `Head.vue` and the figure in `data.css` (367).

One new thing I'd turn on: `:unmount-on-hide="false"` on the Collapsible in `Plate.vue`. A reader who searches for a phrase then finds it in a closed method note, and the note opens.

Thanks,
Mike

---

## Home Assistant

Hi,

You're on glass 11.3.1 and keyframes.js 6.5.0. 11.5.0 is out, it removes nothing, and it's the one you've been waiting for: glass can be told what size to draw itself. The cards built on it before the new corners went in, once `core/sheet.css` had the new file names, which your build prints. keyframes.js goes to 6.6.1.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

Your panes keep their own rim, since `tiles/css/glass.css` sets it (14 and 15). Take those two lines out if you'd like glass's single even edge there too. For 11.3's corners in the shadow root, the lines in MIGRATION.md go on `:host`. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

**Run `npm run theme`, in the same change.** Your theme file is written from glass's tokens, and it still holds the old dark veil ink. Your own surfaces set theirs in `tiles/css/glass.css`, but anything still drawn from the theme's could come out nearly black in light.

**The size.** `:host { --ui-base-size: 16px; }` gives every size glass sets in rem its 16px value under your 14px root, the dock included, and Tailwind's spacing inside glass's parts too. In `scale.css` it takes the place of everything above "The dashboard's settings through glass-ui's own hooks" (161). The rest of the file is yours and stays: put the line at the top, and look after the file by hand from here. `codegen-scale.ts`, `gates/scale_drift.ts` and `residual_rem.ts` can then go, with the two scripts in `package.json` (26 and 29) and the gate's place in `gates` (30). These tests read them:

- `gates/scale_drift.test.ts` and `gates/residual_rem.test.ts` go with their scripts.
- `r13/shell.test.ts` imports `SETTINGS` (11 and 171).
- `r14/lights_look.test.ts` imports `LENGTHS` and the generator (12, 78, 83 and 84). It can look for the lengths in the file.
- `tiles/glyph_sizes.test.ts` runs the generator (10, and 55 to 58) for the three icon sizes, which are glass's own now.
- `board_sheets.component.ts` expects the dock's 40 and 44px on `:host` (24 to 27). It can expect `--ui-base-size` there.
- `gates/bundle_allowance.ts` holds the file's allowance, `R12U1bScale` (129 and 416), and `gates/bundle_budget.test.ts` names it (112 and 169).

Your own Tailwind spacing follows the line too, so a `p-4` of yours goes from 14px to 16. Write out a length that should stay as it is, `p-[1rem]`, and don't restate `--spacing`, because glass's parts read it with you.

**Closing.** A Dialog and a Sheet leave without the long frame Safari showed. Glass was adding an element beside each one as it closed, and your whole shadow root was restyled for it. On your page the longest frame of a close went from 195ms to 53 in a WebKit build.

**Padding.** A Dialog and a Sheet keep 20px at every width, as `--pad-room`. `--space-family` still steps down. Use `--pad-room` in `tiles/css/sheet.css` for the height of `.sheet-frame` (74 and 78) and the margins and padding of `.sheet-body` (108 to 110), where `--sheet-foot` (103) can lose its `max()`. Leave the frame's two and a dialog between 601 and 768px wide comes out 16px too tall. `u7_reads.ts` (160) reads `--card-pad` as a number, and it isn't a plain length any more, so read the card's computed padding there.

**Your glass.** `tiles/css/glass.css` sets its own inks and strengths now, and 11.5.0 leaves every one of them alone, so your panes, menus and sheets should stay as they are. I read that in the two sheets and haven't drawn your pages on it. The faces in the dock (`tabs.css`, 286) are the one place that takes a strength from glass, `--glass-plate-wash`, so look at those once.

**A tablet with no graphics.** Glass can paint itself as solid cards, but the script for it can't reach into a shadow root. Your `glass-solid` theme does that job. If you'd rather switch it from the page with `--glass-level: 0`, set it on the host, or give your shadow sheet this line after glass's CSS, since the WebKit you run stops the page's value at the host:

`@layer properties { :host { --glass-level: inherit } }`

**A home that reads right to left.** Glass's parts take the page's direction now, and Home Assistant turns its page for a language that reads that way. A Slider there turns, and what you lay under it doesn't:

- The Temperature rail's track runs `to right` (`hues.ts`, 103 and 124, laid on by `light_sheet.ts`, 104 to 106), so the thumb would stand on the wrong warmth.
- `pages/hours/HoursBar.ts` places its stretches by `left` (97 and 101) and picks an end from `clientX` (42 to 57), so a thumb would be drawn where the bar takes the press for another hour.
- The band for heat and cool together fills from warm to cold with `to right` (`pages_home.css`, 314), so each end would wear the other's colour.

`dir="ltr"` on the three keeps them right. If nobody at home uses such a language, you'll see nothing.

**What you'll see.** Menu rows are 32px under a mouse and 44 on touch. A primary Button (`PlanSheet.ts`, 156, `AskSheet.ts`, 34, and `timesheet.ts`, 277) stands further off the card than a secondary one, honey in light and warmer in dark, unless your own colours reach it. The words of a quiet Button in light, and of a toggle that's off, read `--muted-foreground-strong`, which your bridge in `styles/tokens.css` doesn't carry: it has the plain one (14). The minutes fields grow about 6% in height while a step button is held. The phone sheets land on their stop.

Your captions stay as they are, since you set their floor (`scale.css`, 30). Glass's own is 14px at every width now. The folds in `RuleBody.ts` and `PlanSheet.ts` could let the browser's find reach what's closed: pass `unmountOnHide: false`.

Thanks,
Mike

---

## slides

Hi,

You're on glass 10.1.4 and keyframes.js 6.2.1. 11.5.0 is out, and the slides built on it straight from there, with keyframes.js 6.6.1, before the new corners went in. It arrives with everything since 10.1.4, so read the 11.0.0 section of MIGRATION.md first. From 11.5.0 itself there's one thing to change, for an iPhone.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

The dark toggle is a gold star by day and a gold crescent by night. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

**The iPhone.** Your paper's two washes on `<body>` (`src/styles/deck.css`, 356) fade to clear, and on an iPhone the words would change theme a moment before the paper does. Keep `background: var(--background)` on `<body>` and draw the two gradients on `body::before` with `position: fixed; inset: 0; z-index: -1`, and the page turns as one.

Your decks paint their own cards, tiles and gear menu, so none of those move. These do:

- In light the dock goes from a thin grey wash to paper, in your own card colour. Over a dark slide it stays dark and thin.
- The locked-deck dialog is solid in light and has 20px of padding on a phone. Its Unlock button (`DeckGate.vue`, 70) is a honey plate in light, warmer in dark, and weight 500.
- The highlighted row in the gear menu is a warm amber.
- A toggle that's off has no fill or frame. In the Parkway deck the words on the modes that are off read `--muted-foreground-strong`, and `theme.css` (55) sets only `--muted-foreground`. Set the strong one too for your blue-grey.
- In that deck the Expand and Collapse buttons are nearly solid over the map in light. `--glass-veil-quiet: 0.10` on `.slide.npig`, in light only, gives today's back.

**The bank of coded turns** in the feedback-coder deck, `CodedTurnBank.vue`, is a set of tiles you drew by hand, and glass has a tile now. To let it draw them, put `shape="cell"` on the ToggleGroup (83) with `--selection-tone: var(--m-cyan-ink)`. Then in `.turnbank__item` (141) delete `border`, `border-radius`, `background`, `color`, `text-align`, `height` and `transition`, and the hover, focus and chosen rules after it (161 to 175). Keep the grid.

Three things change with it:

- Left and Right choose the turn before or after. The bank is vertical, so today only Up and Down do.
- The bank is disabled whenever its slide isn't the active one. Today it fades to half. As tiles its words stay at full contrast and its edges turn dashed, so you may see that as the slide leaves. `opacity: 0.5` on `.turnbank.is-inert` keeps the fade.
- The chosen turn keeps its colour while its gloss is open, without the `is-on` class, and the focus ring keeps its whole outline in the scrolling column.

Thanks,
Mike

---

## the invitation

Hi,

You're on glass 11.2.2 and keyframes.js 6.4.0. 11.5.0 is out, removes nothing, and needs keyframes.js 6.6.1. The pages prerendered and built on it before the new corners went in. I ran the page build alone and left the two sync steps out, so nothing touched the reply form. It sends the same fields under the same names.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

On the invitation the line that kept your buttons' ends round (`src/styles.css`, 321) isn't needed any more, because a Button keeps the corner of its one row by itself.

**The admin's day and night switch needs an edit, in the same commit as the version.** You hide glass's drawing and draw your own star and crescent on `.theme::before` and `.theme::after` (`admin/App.vue`, 208 and 209). Glass now draws the button's hover plate on that same `::before` and keeps it clear until a pointer comes, so your star would vanish by day. The short way is to let glass draw it, since its toggle is a gold star and a gold crescent now: delete the glyph rules from 205 on, and set `--toggle-tone` on `.theme` to your gilt. To keep your own, add this to the `.theme::before` rule:

`position: static; z-index: auto; opacity: 1; scale: 1;`

The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. Your pages make their own crossing in `src/theme.ts`, and glass keeps out of it.

**One line, if you want it.** On the reply form, the answers a guest hasn't picked read `--muted-foreground-strong` now. So do your quiet Buttons in light, the eight outside the admin: the dock's "Not now", the pop-ups' close and zoom, and the one on the photos page among them. `src/styles.css` (111) sets only `--muted-foreground` to your quiet ink. `--muted-foreground-strong: var(--ink-quiet)` beside it keeps them as they are, the way the admin already does.

**What a guest will see.** Next to nothing. Your fields, popups and buttons carry their own colours. A glass menu or hint is warmer and denser, with 32px rows under a mouse and the same 44 on touch. If someone opens the site in the dark, the parts that depend on the theme take the right state as the page wakes, where one could keep what the server had drawn.

**In the admin.** Card titles go to regular weight, and badges and the primary Button to 500. The primary Button keeps your wine and gold fill. The status dots on the replies page are about a third of their colour, with errors as red as before. The answers in a segmented control are the size of a button's words, and under 640px each tab is at least 44px both ways, so glance at that row on a phone. Captions keep the 15px you set (`admin/style.css`, 126). The panes keep the strength you gave them.

If you'd like the browser's find to open the right fold, `:unmount-on-hide="false"` on the Accordions in `DraftsCard.vue` and `MessageCard.vue` does it.

Thanks,
Mike

---

## the wedding tracker

Hi,

The tracker is on glass's 11.1 line. 11.5.0 is out. I can't open its source and the site asks for a sign-in, so this is what the release changes and not something I saw.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

The dark toggle is a gold star by day and a gold crescent by night. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it. If you draw your own glyphs over glass's toggle, the way the invitation's admin does, tell me before you move: one of them sits where glass now draws the button's hover, and I'll send the line.

Nothing is removed or renamed. Light glass is warm paper where it was grey, and dark menus are denser. A primary Button is a honey plate in light, further off the page than a secondary, and warmer in dark. Titles are regular weight, menu rows are 32px under a mouse, a Dialog has 20px of padding on a phone, and a Select is as wide as its value unless it's in a LabeledField or says `w-full`.

If anything in your own styles sets a glass colour, tell me and I'll send the exact line. It needs keyframes.js 6.6.1. If the build complains, send me the first error.

Thanks,
Mike

---

## speedtest

Hi,

You're on glass 11.0.1 and keyframes.js 6.5.0. 11.5.0 is out and removes nothing. speedtest built on it as it stands, with keyframes.js at 6.6.1, before the new corners went in. Five of your selects want a class.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

The dark toggle in your settings is a gold star by day and a gold crescent by night. The theme turns in one 200ms crossfade of the whole page, and `isDark` changes with it, a frame after you write it.

**The selects.** A Select is as wide as its value now. These have no width of their own and would shrink, so give each `w-full`:

- `ResultsFilters.vue`, 59 and 115
- `SubnetAddDialog.vue`, 44 and 57
- `SurveyField.vue`, 65

**What you'll see.**

- Metric has the one voice you asked for: a sentence in regular weight, the number in the text face with figures that line up, and the unit close to it whatever its length. Any face or weight you still set on one can go. A number that should look like code can come through `#value`.
- Light glass is warm paper, your instrument chassis with it. For the thinner one, set `--glass-veil-chassis: 0.06` and `--glass-veil-ink: oklch(0.28 0.035 70)` on `.instrument-chassis`, in light only.
- Your primary Buttons, six of them, are a honey plate in light, further off the page than a secondary, and warmer in dark. They go to weight 500, and so do the badges. Titles go to regular.
- The Live and Test toggle in the admin has a stronger ink on the side that's off, and no fill there. Your quiet Buttons, 14 of them, take that ink in light too, your own `--fg-on-glass-strong`.
- In the results table (`ResultsTable.vue`) the arrow keys, Home and End bring the row they move to into view. The focus used to go off the screen in a long list.
- On touch the small Buttons in `DashboardMapControls.vue` (the `h-7` and `h-9` ones, at 54, 85, 123 and 154) go from 44px tall to 50, their own size there. `h-7 min-h-7` holds one lower, and it keeps a 44px target round it.
- Dialogs and the result sheet have 20px of padding on a phone, where they had 12. The timeline's marks are 24px on touch, each with a 44px target, so the rail takes less height.
- The map's sheet lands on its stop, even off a hard throw.

**The keyboard.** Your two tables have a ContextMenu on their rows, and Shift+F10 opens it now, at whatever has focus, through the same event as a right press. The address field's list no longer hides the rest of the survey from a screen reader.

**What you can drop.** Glass's Input sets `aria-invalid` itself when the browser's check fails, so `useUserInvalidAria`, its `bind` and the two hooks round it in `AdminLoginView.vue` can go.

This comes with every minor since 11.0.1.

Thanks,
Mike

---

## gregg

Hi,

You're on glass 11.1.0 and keyframes.js 6.5.0. 11.5.0 is out, it removes nothing, and gregg type-checked and built on it with keyframes.js 6.6.1, before the new corners went in. You don't have to change a line.

**The new look.** Buttons, toggles, tabs and badges are capsules, a field's corner is 16px, a card's and a menu's 20, and a dialog's 28. Nothing casts a soft shadow or paints a lit edge now, and each surface has one even line. A chosen tab or toggle is a flat warm tint with its word a little heavier. A focused field shows one line where it showed two, and a segmented control's mark lifts under a finger or a mouse as a small lens and follows it. MIGRATION.md has the line that brings back each corner, edge and shadow, and `:lens="false"` keeps the old drag.

Your notes ask for a dark toggle that reads as light and dark. Glass's is a gold star and a gold crescent now, so `DarkModeToggle` can take your own glyph's place in `PageDock.vue`. The page also turns by itself in one 200ms crossfade, so `themeTurn.ts` can go with it. If you keep it, glass stays out of its way.

**What you'll see.**

- Your heat plate, state thread and home strip use Metric. Its labels stop being capitals, its numbers go from bold mono to the regular text face, and the unit sits right beside the number. If a strip was laid out round the old width, check it once.
- The menus in the dock, the hearing figure, the calendar and the step filter have 32px rows under a mouse, where they had 44, so they open a good deal shorter. On touch they're still 44.
- Menus and hints are denser, and a highlighted row is amber. Your panes keep the strength you set.

**A plate for text over a chart.** On your ChartTip, `--glass-veil-tier: var(--glass-bound);` holds the page's ink, its quieter inks and the error red at 4.5:1 over any mark, light or dark. Check a series name written in its line's colour.

`:unmount-on-hide="false"` on the Collapsible in `FindingsTable.vue` lets a search of the page find a word in a folded row and open it. Every row's text is then built with the page, so leave it off if the table gets long.

Thanks,
Mike
