# Corners and the Chip in 12.0.0: the sites

Read 2026-12-24 and again on 2026-12-28, each site read-only with `git grep` and `git show` at the refs in `tools/refs.txt`, and gregg's working tree. Every hit is in `readings/census.tsv`; the counts are in `LANDING.md`. `tools/letters.py` checks that each line a letter cites still holds what the letter says it does.

No letter goes to slides, which sets its own sizes on `:root` in `src/styles/deck.css` and names a removed class only in two comments (`src/deck/DeckSettings.vue`), or to gregg, which has no hit. The wedding tracker answers 401 to this session and its source is closed, so its note asks the wedding desk to look.

## atlas

<!-- atlas u/o95-r12-atlas -->

Hi atlas,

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

Thanks,
Mike

## sci-report

<!-- sci-report u/school-grades-sci -->

Hi sci,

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

Thanks,
Mike

## value.js

<!-- value.js val-431 -->

Hi value.js,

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

Thanks,
Mike

## keyframes.js

<!-- keyframes.js kf662 -->

Hi keyframes.js,

Glass 12.0.0 drops the corner names for single parts, and Tailwind's own radius sizes come back. You have five lines to look at.

- `demo/app/embed/EmbedCube.vue:442`: `var(--radius-panel, 12px)` becomes `var(--radius-surface)`. With the fallback there it would draw 12 px and never complain.
- `demo/scenes/cube/CubeTarget.vue:96` has `rounded-lg` and `demo/scenes/square/SquareScene.css:218` has `var(--radius-lg)`. Both go from 10 px to 8 px. For the corner they have now, write `rounded-surface` and `var(--radius-surface)`.
- `demo/scenes/cube/matrix-editor/MatrixEditor.vue:360` and `demo/scenes/spring/SpringPhysicsFacet.vue:473` read `var(--radius-xs, 4px)`, and that size is 2 px in Tailwind. `var(--radius-mark)` is the 4 px you have.

Thanks,
Mike

## fourier

<!-- fourier-analysis f62g -->

Hi fourier,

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

Thanks,
Mike

## daraksha

<!-- daraksha origin/master -->

Hi daraksha,

One block changes for you in Glass 12.0.0. Tailwind's `--shadow-sm` and `--shadow-md` are Tailwind's own again, and those are a flat black that takes no notice of your `--shadow-color`. The shadows you have now are called `--glass-shadow-wash` and `--glass-shadow-quiet`.

In `src/styles.css`, `var(--shadow-sm)` becomes `var(--glass-shadow-wash)` at `:36`, `:39`, `:42`, `:43`, `:45`, `:46` and `:47`, and `var(--shadow-md)` becomes `var(--glass-shadow-quiet)` at `:44`.

Your frames read `--radius-xl`, and it's still 12 px, so they need nothing.

Thanks,
Mike

## gaggle

<!-- gaggle tranche-c -->

Hi gaggle,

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

Thanks,
Mike

## Home Assistant

<!-- hassio-config master -->

Hi Home Assistant,

Glass 12.0.0 sets every corner from three tokens, and the Chip's `mode` becomes booleans. Here's what that touches in the dashboard.

The Chip:

- `frontend/src/tiles/chip.ts:35`: `"data-mode": "selectable"` becomes `"data-selectable": ""`. Without it a lit chip has no band.
- `shape: "pill"` is gone from the Chip. In `frontend/src/tiles/chip.ts:19` the type becomes `"icon" | "rounded"`, and `frontend/src/tiles/capsule.ts:57` passes `"rounded"`. The capsule sets its own stadium in `rows.css`, so it looks the same. The tests that pass `"pill"` are `tests/frontend/unit/r13/library_parts.test.ts:161` and `:162` and `tests/frontend/e2e/witness/r13/board/u2_marks.ts:71`. That last file also draws Glass's own Chip: at `tests/frontend/e2e/witness/r13/board/u2_marks.ts:127` its shape is `"icon" | "pill"`, which becomes `"icon" | "rounded"`, and at `:131` `mode: "selectable"` becomes `selectable: true`.

The corners:

- `frontend/src/styles/scale.css` is written by its script, so please run `node scripts/codegen-scale.ts` again after the upgrade. `--radius` at `:125` should come out as `--radius-surface: 10px`, and `--radius-strip` at `:129` should be gone. If the surface line doesn't appear, your 14 px root draws plates at 8.75 px.
- `--radius-button` becomes `--radius-control` at `frontend/src/tiles/css/rooms.css:79` and `frontend/scripts/theme_ha.ts:183`, and `rounded-button` becomes `rounded-control` at `tests/frontend/e2e/gates/fixtures/tap_probe.ts:29`.

The shadows:

- `frontend/src/tiles/css/slide.css:191`: `var(--shadow-sm)` becomes `var(--glass-shadow-wash)`.
- `frontend/src/styles/tokens.css:172` sets `--shadow-md` for the switch's thumb. The thumb reads `--glass-shadow-quiet` now, so set that one. `frontend/scripts/gates/library_reach.ts:331` and `:334` and `tests/frontend/unit/r13/library_parts.test.ts:195` look for the old name.

And `frontend/src/core/sheet.css:132` sources `useBarShape-CmP35Z8o.js`, a file that no longer ships. The names in that list have a hash in them and change with every release, so the whole list wants writing again.

Thanks,
Mike

## The invitation

<!-- wedding refine -->

Hi invitation,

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

Thanks,
Mike

## speedtest

<!-- speedtest glass-10.1 -->

Hi speedtest,

The Chip changes in Glass 12.0.0, and your survey uses it. In `src/components/survey/SurveyField.vue`, `mode="selectable"` becomes `selectable` at `:91`, `:110` and `:120`, and `shape="pill"` goes at `:92`, `:111` and `:121`.

Without the pill they draw a 6 px corner like your other controls. If you'd rather keep the round ends, add this class to the two rows that hold them, at `:86` and `:107`:

```html
class="flex flex-wrap gap-2 pt-1 [--radius-control:var(--radius-stadium)]"
```

Tailwind's own sizes come back too:

- `rounded-lg` goes from 10 px to 8 px at `src/components/dashboard/SubnetAddDialog.vue:26` and `src/components/dashboard/charts/DistributionChart.vue:24`. `rounded-surface` keeps what you have.
- `src/components/dashboard/composables/useEChartsTheme.ts:176`: `var(--shadow-md)` becomes `var(--glass-shadow-quiet)`, so the chart's tooltip keeps Glass's shadow.

Thanks,
Mike

## parkway

<!-- parkway npig/v3 -->

Hi parkway,

One change for you in Glass 12.0.0: the Chip's `mode` becomes booleans. In `src/components/board/PlacesPane.vue`, `mode="selectable"` becomes `selectable` at `:140` and `:155`.

Thanks,
Mike

## The wedding desk, for the tracker

Hi wedding desk,

Glass 12.0.0 sets every corner from three tokens and changes the Chip. I can't see the tracker's source, so could you search it for these before you upgrade?

- `mode="selectable"`, `mode="removable"` or `mode="action"` on a Chip: write `selectable`, `removable` or `action`. In a stylesheet, `[data-mode="selectable"]` becomes `[data-selectable]`.
- `shape="pill"` on a Chip: delete it, or set `--radius-control: var(--radius-stadium)` on the row to keep the round ends.
- `--radius-button`, `--radius-tab`, `--radius-strip` or `--radius-bar`: write `--radius-control`. For `--radius-badge` it's `--radius-mark`, and for `--radius-panel`, `--radius-dialog` and plain `--radius` it's `--radius-surface`.
- `rounded` or `rounded-lg`: they go from 10 px to 4 px and 8 px. `rounded-surface` keeps 10 px.

If none of those turn up, there's nothing to change.

Thanks,
Mike
