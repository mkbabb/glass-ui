# Letters

These are drafts. Three sites have a set of options that would sit better on the new tile. Every other site with a ToggleGroup keeps its look, and none needs a letter: its rows of one-line options draw the same pixels as in 11.4.0. The one difference is that a group marked invalid fades to its red edge and back, where it used to switch. The invitation's reply form is the one place that marks a group invalid.

| Site | Ref read | What it holds |
| --- | --- | --- |
| keyframes.js | `kf662` `d1265c38`, 12-04 | two sets of tiles |
| value.js | `val-431` `8d68b2a4f`, 12-04 | one strip of pictures with names, one list of palettes; its other three groups are one-line |
| slides | `npig` `3cec2cb`, 11-09 | one column of two-part options |
| no letter: atlas, sci-report, fourier, gaggle, Home Assistant, the invitation, speedtest, parkway | read 12-23, refs in LANDING.md | one-line options, or a chart's columns (gaggle) |
| no ToggleGroup: daraksha, gregg | read 12-23 | |

No site passes `selected` to a Card or `shape="cell"` to a Chip.

---

## keyframes.js

Hi,

Glass's next minor has the tile you asked for: a ToggleGroup whose options hold more than one row. Nothing on your site changes when you take the release. You move to the tile by naming it, and here is what that looks like for your two sets.

The easing catalogue, `demo/components/EasingCatalogue/EasingCatalogue.vue`:

```vue
<ToggleGroup type="single" size="sm" shape="cell" class="specimen-grid-group" …>
    …
    <ToggleGroupItem v-for="item in group.items" :key="item.name" :value="item.name" class="specimen-tile" …>
```

- Line 117: `flex-col gap-1.5 px-2 py-2.5` can go. The tile brings a column and its padding; keep any of them you'd still like to set yourself.
- In `.specimen-tile` (line 1344), delete `border-radius`, `border`, `background`, `box-shadow`, `align-items` and `justify-content`. Keep `content-visibility` and its size.
- Delete the selected outline (lines 1443 to 1447) and its forced-colours twin (1471 to 1475). The tile draws a 2px perimeter that stays whole under `content-visibility`, and it's the focus ring's outline that your rule was replacing.
- `.specimen-grid-group` sets `padding: 2px 2px 1rem` (line 1267). Make the 2px `var(--focus-ring-reach)`, which is 4px, and the focus ring fits inside your drawer.

The spring presets, `demo/scenes/spring/SpringPhysicsFacet.vue`:

```vue
<ToggleGroup type="single" shape="cell" class="preset-grid grid w-auto max-w-none grid-cols-2"
    style="--selection-tone: var(--color-progress)" aria-label="Spring presets" …>
    …
    <ToggleGroupItem :value="t.preset.name" class="w-full min-w-0">
        <span class="text-small text-foreground capitalize">{{ t.preset.name }}</span>
    </ToggleGroupItem>
```

- Drop `p-0` from the group's classes, since it would take away the room the focus ring needs.
- Delete the whole `.preset-cell` block (lines 431 to 454). Your violet comes through `--selection-tone`; glass darkens it in light and lightens it in dark so the edge reads at 3:1.
- The tile reads its selection from the radio itself, so the Tooltip around each preset doesn't disturb it.

You'll notice three differences. Up and Down now go to the tile in the next row, where they did nothing before. The tile's edge at rest is firmer than your hairline, because it's drawn to be seen at 3:1. And the muted words inside a tile are a shade firmer, darker in light and lighter in dark, so they still read on the chosen fill.

You also asked for a way to hide EasingPicker's own preset list, so your catalogue is the only one. That isn't part of this change. The props the picker has today, `initial`, `playback`, `label` and `surface`, keep working as they do.

12.0.0 will remove a Card's `selected` and a Chip's `shape="cell"`. You use neither.

Thanks,
Mike

---

## value.js

Hi,

Glass's next minor has a tile: a ToggleGroup whose options hold more than one row. Your site looks the same when you take the release, and there's no line you have to change. Two places would sit well on it when you're ready.

The easing specimens, `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue`, are one choice of many built from separate Chips (lines 94 to 136), so each is its own tab stop. As a ToggleGroup they become one, the arrow keys walk them, and the curve and its name share a tile. This goes inside your FadingScroll, in place of the `strip-row` div:

```vue
<div ref="rowEl" class="strip-row">
    <ToggleGroup
        type="single"
        size="sm"
        shape="cell"
        class="contents"
        style="--selection-tone: var(--motion-accent)"
        aria-label="Easing curve specimens"
        :model-value="selectedId ?? ''"
        @update:model-value="pick"
    >
        <div v-for="fam in SPECIMEN_FAMILIES" :key="fam.family" class="strip-family">
            <span class="family-eyebrow" aria-hidden="true">{{ familyName(fam.family) }}</span>
            <div class="family-tiles">
                <ToggleGroupItem
                    v-for="tile in fam.tiles"
                    :key="tile.id"
                    :value="tile.id"
                    class="specimen-tile"
                    :aria-label="tile.id"
                    :title="tile.id"
                    :data-specimen="tile.id"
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

The `contents` class takes the group's own box away, so your `strip-row` still lays out the families, in one scrolling line or in the grid. `rowEl` and `data-specimen` stay where your scroll to the chosen curve looks for them, and `title` stays too.

In the script, import `ToggleGroup` and `ToggleGroupItem` from `@mkbabb/glass-ui/toggle-group` in place of `Chip`, import `SPECIMEN_TILES` beside `SPECIMEN_FAMILIES`, and put this where `onTileToggle` is (line 33):

```ts
function pick(id: unknown) {
    const tile = SPECIMEN_TILES.find((t) => t.id === id);
    if (tile) emit("select", tile);
}
```

In the styles:

- `.strip-row`, line 156: `padding: 2px` becomes `padding: var(--focus-ring-reach)`, which is 4px, so the scroller cuts no focus ring.
- `.specimen-cell` (lines 236 to 241): delete it. The tile is the column now.
- `.specimen-tile` (lines 242 to 251): replace the body with `align-items: center; min-inline-size: 2.75rem; box-shadow: none;`.
- `.specimen-tile[data-state="on"] .tile-glyph path` (line 282): keep it. The item still carries `data-state`.
- `.specimen-cell:has(> .specimen-tile[data-state="on"]) .tile-label` (line 286) becomes `.specimen-tile[data-state="on"] .tile-label`. Drop its `font-weight: 600`, which would widen the chosen tile and push its neighbours.
- `.specimen-cell:has(> .specimen-tile:hover) .tile-label` (line 290) becomes `.specimen-tile:hover .tile-label`.

Two of your tests read the old markup. In `e2e/smoke/views/gradient.spec.ts`, lines 450 and 451 look for a group of buttons, and the strip is now a set of radio buttons:

```ts
const strip = main.getByRole("radiogroup", { name: "Easing curve specimens" }).first();
await strip.getByRole("radio", { name: "steps", exact: true }).click();
```

In `e2e/smoke/ss8-b22-gradient-specimen.spec.ts`, lines 69 to 71 collect the wrapper that's gone. They become:

```ts
...[...s.querySelectorAll<HTMLElement>(".specimen-tile")]
    .filter((c) => c.getAttribute("data-state") !== "on")
    .map((c) => c.querySelector<HTMLElement>(".tile-label")!),
```

The flat-tile test further down that file (lines 111 to 130) stays as it is, and it's why `box-shadow: none` is in `.specimen-tile` above. A tile casts no shadow, but without that line its computed value is four clear shadows, where your test wants `none`.

One behaviour changes with it. An arrow key now applies a curve as it moves, because a set where one is chosen works like radio buttons. If you'd rather the arrows only move and Space or Enter applies, add `activation="manual"` to the group.

I made these changes in a copy of `val-431` on this release and ran your gradient, specimen and easing specs in Chromium. They pass, and so does your type check. (`gradient selector aurora` reads a file under `docs/` that my copy left out, so it failed there before the change and after it.) Beside today's strip, at 300 and 640 pixels wide, the families fall in the same places, the chosen tile scrolls into view, and the strip is a little shorter.

The saved palettes in the mixer, `demo/workbenches/mix/MixSourceSelector.vue` (lines 322 to 368), lay a clear button over each palette to select it. A `<ToggleGroup type="multiple" shape="cell">` with the palette inside each item does the same without the overlay. A tile is a button, so the chevron and its swatches need to stand beside it instead of inside. Because one press there can also change the mode, I'd do this one only if you're in that file anyway.

The palette cards in the browser aren't tiles. Each opens and holds its own controls, so they should stay as they are.

Set `--selection-tone` on a group to colour its chosen tile.

12.0.0 will remove a Card's `selected` and a Chip's `shape="cell"`. You use neither.

Thanks,
Mike

---

## slides

Hi,

Glass's next minor has a tile: a ToggleGroup whose options hold more than one row. Your decks look the same when you take the release, and there's nothing you have to change.

The bank of coded turns in the feedback-coder deck, `src/decks/feedback-coder/components/CodedTurnBank.vue`, is a set of tiles you've drawn by hand. If you'd like glass to draw them, add `shape="cell"` to the ToggleGroup on line 83 and set `--selection-tone: var(--m-cyan-ink)` on it. Then in `.turnbank__item` (line 141) delete the `border`, `border-radius`, `background`, `color`, `text-align`, `height` and `transition`, and delete the hover, focus and chosen rules after it (lines 161 to 175). Keep the grid, which puts the codes beside the text.

The bank is disabled whenever its slide isn't the active one. Today a disabled bank fades to half; as tiles its words stay at full strength and its edges turn dashed, so you may see that as the slide leaves. If you'd rather keep the fade, set `opacity: 0.5` on `.turnbank.is-inert`.

Two things improve with it. The chosen turn keeps its colour while its gloss is open, without the extra `is-on` class. And the focus ring keeps its whole outline inside the scrolling column.

Thanks,
Mike
