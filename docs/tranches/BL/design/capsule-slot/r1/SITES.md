# The dock's capsule, for the invitation and the tracker

Hi! GlassDock is getting a `#capsule` slot, lined up for glass-ui 11.2.0 (or the minor right after it, if it misses that cut). Seats you put in it sit inside the folded dock, and when the dock opens they split off into a small capsule of their own, half a rem past the dock's end; when it folds they merge back in. A press on a capsule seat counts as a press inside the dock, so the theme switch and the song never fold the dock or move it. The dock and its capsule are one toolbar under the dock's own `aria-label`, with one Tab stop between them, and the arrow keys cross the gap.

Here's what each site writes to move over.

## The invitation (`src/parts/SiteDock.vue`)

```vue
<nav class="site-dock" aria-label="Site" :data-wide="wide || undefined">
    <GlassDock
        ref="dock"
        fit-content
        collapse="open"
        :expand-on="coarse ? 'press' : 'hover'"
        backdrop-mode="static"
        shape="pill"
        aria-label="Cards, day and night, and the song"
        :collapsed-label="`Open the dock. On top: ${top.word}`"
    >
        <!-- the seat pill and the six card seats, as they are -->
        <template #collapsed><!-- as it is --></template>

        <template #capsule>
            <DarkModeToggle data-glass-dock-seat size="dock" class="theme-seat" :aria-label="label" />
            <DockControl class="song-seat" :aria-pressed="…" :aria-label="songLabel" @click="…"><!-- as it is --></DockControl>
        </template>
    </GlassDock>
    <span id="song-links" class="song-links" popover …><!-- as it is --></span>
</nav>
```

1. Put the theme switch and the song seat in the main dock's `#capsule`, as above, and delete the second `GlassDock` (`dock-actions`), the `.actions-seat` wrapper, and `holdCards` and `freeCards`.
2. Make the switch a direct child of the slot with `data-glass-dock-seat`, and drop the `.theme-wrap` span. Your theme turn can listen on the `<nav>` in the capture phase instead. The pair only takes the toolbar role and the name when every child of the run and of the capsule is a declared seat, and the span would keep it from doing that.
3. In `src/styles.css` (`@utility site-dock`), move the border, the background and the backdrop filter from `.glass-dock` to `.dock-plate`. That selector matches both bodies; left on `.glass-dock`, they'd paint one pill across the pair, gap included. Keep the box shadow on `.glass-dock`: it's the pair's one shadow.
4. Anchor `#song-links` to the `<nav>` or to the song seat, since `.actions-seat` goes away.
5. Pick where the pair sits. I'd hold the capsule still: keep the `.cards-seat` reserve sized to the open pair, and put the dock at its end with `justify-content: flex-end` on the row and `margin-inline: auto 0` on `.glass-dock`. The capsule then stays exactly where it is through a fold, as it does today, and the folded dock rests at the right end of the open footprint, beside it. If you'd rather have the folded dock centred, drop the reserve and `openW` with its `ResizeObserver`; the two seats will then travel to the folded dock, about 270 px at 1440 and 68 at 390.

## The tracker (`dashboard/src/components/NavDock.vue`)

```vue
<nav class="hq-dock" aria-label="Sections">
    <GlassDock
        ref="dock"
        class="hq-dock__shell"
        :collapse="false"
        fit-content
        aria-label="Sections, search and day or night"
    >
        <!-- the eight page seats, as they are -->
        <template #search><!-- as it is --></template>

        <template #capsule>
            <Tooltip :disabled="!isDesktop">
                <TooltipTrigger as-child>
                    <DockControl aria-label="Search" data-seat="search" @click="find?.toggle()"><!-- as it is --></DockControl>
                </TooltipTrigger>
                <TooltipContent side="top"><!-- as it is --></TooltipContent>
            </Tooltip>
            <DarkModeToggle data-glass-dock-seat size="dock" class="hq-sky" />
        </template>
    </GlassDock>
</nav>
```

1. Put the search seat, with its tooltip, and the `DarkModeToggle`, with `data-glass-dock-seat`, in the pages' dock's `#capsule`, and delete the second `GlassDock` (`hq-dock__side`) and its CSS rule.
2. The row's `gap` has nothing left to space, and `.hq-dock__shell`'s `margin-inline: 0` can go with it.
3. For the toolbar role and the one name, take out the `role="group"` div around the page seats, so every child of the run is a declared seat. Until then the dock works as it does now and claims no role.
4. Since a tap on the switch is now a press inside the dock, the phone can have its folding dock back if you want it (`collapse="open"` with `expand-on="press"`): the switch leaves the dock open and where it is.

Thanks,
Mike
