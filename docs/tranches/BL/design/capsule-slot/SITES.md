# The dock's capsule, for the invitation and the tracker

Hi! GlassDock is getting a `#capsule` slot, lined up for glass-ui 11.2.0 (or the minor right after it, if it misses that cut). Seats you put in it sit inside the folded dock, and when the dock opens they split off into a small capsule of their own, half a rem past the dock's end; when it folds they merge back in. A press on a capsule seat counts as a press inside the dock, so the theme switch and the song never fold the dock or move it. When every seat in the dock and the capsule is a declared seat, the two are one toolbar under the dock's own `aria-label`, with one Tab stop between them, and the arrow keys cross the gap. With Reduce Motion on, the two bodies and their shadow fade between the folded and open shapes instead of moving, and the plate's tint eases across that fade, in the static backdrop mode too.

Here's what each site writes to move over.

## The invitation (`src/parts/SiteDock.vue`)

```vue
<nav class="site-dock" aria-label="Site" :data-wide="wide || undefined" @click.capture="onDockClick">
    <span ref="cardsSeat" class="cards-seat" :style="openW ? { minInlineSize: `${openW}px` } : undefined">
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
    </span>
    <span id="song-links" class="song-links" popover …><!-- as it is --></span>
</nav>
```

1. Put the theme switch and the song seat in the main dock's `#capsule`, as above, and delete the second `GlassDock` (`dock-actions`), the `.actions-seat` wrapper, and `holdCards` and `freeCards`.
2. Make the switch a direct child of the slot with `data-glass-dock-seat`, and drop the `.theme-wrap` span. The pair only takes the toolbar role and the name when every child of the run and of the capsule is a declared seat, and the span would keep it from doing that. Your theme turn moves up to the `<nav>` in the capture phase. There it hears every click in the dock, so it has to check that the click came from the switch before it stops anything; without that check it would turn the theme and swallow the press for every card seat too:

   ```ts
   function onDockClick(event: MouseEvent) {
       if (!(event.target instanceof Element) || !event.target.closest(".theme-seat")) return;
       event.stopPropagation();
       event.preventDefault();
       turnTheme();
   }
   ```

3. In `src/styles.css` (`@utility site-dock`), take the border, the background colour, the backdrop filter and the `border-radius: 999px` off `.glass-dock`. The dock's own pill corner rounds both bodies; a radius of yours on `.glass-dock` is inherited by the capsule's plate and scaled down with it, so the open dock's seam end comes out square. The border goes to the dock's own edge tokens, still on `.glass-dock`. The dock then draws it on both bodies, and the two edges where they meet fade in with the rounding corners as it opens and out as it folds:

   ```css
   & .glass-dock {
       /* the rest as it is, less the border, the background colour, the backdrop filter and the border-radius */
       --dock-plate-expanded-border: var(--rule);
       --dock-plate-collapsed-border: var(--rule);
       --dock-plate-border-width: 1px;
   }
   ```

   The background colour and the backdrop filter can simply go. With `backdrop-mode="static"` the dock paints its own opaque plate in your `--card`, which is your `--plate`, with its veil on top, and that plate already covers them. I checked: the plate looks the same by day and by night with them and without them. Left on `.glass-dock`, they'd show in the gap as one pill across the pair. Moved onto `.dock-plate`, they'd turn the opaque plate see-through. The one change you'll see is the edge. Today the dock's own faint edge sits just inside your gilt rule; after this the rule is the only edge, drawn on the plate itself, and the dock comes out 2 px shorter.

   Please don't put a `border` or `border-color` on `.dock-plate`: it wins over the dock's edge, and the seam would show as a 1 px line at full strength from the first frame of every expand to the last frame of every fold. Keep the box shadow, and its dark twin, on `.glass-dock`: it's the pair's one shadow. If you ever do style the plates, write `.glass-dock .dock-plate`, which reaches both; `.glass-dock > .dock-plate` reaches only the dock's own, since the capsule's sits one level down. And if you ever want a rule only for the dock with its capsule, `.glass-dock[data-capsule]` finds it.
4. Anchor `#song-links` to the `<nav>` or to the song seat, since `.actions-seat` goes away.
5. Pick where the pair sits. I'd hold the capsule still: keep the `.cards-seat` reserve, which `openW` now sizes to the open pair, and change `margin-inline: 0` on `.cards-seat > .glass-dock` to `margin-inline: auto 0`. The seat is a flex row already, so that auto margin takes its free space and the dock sits at its end. The capsule then stays exactly where it is through a fold, as it does today, and the folded dock rests at the right end of the open footprint, beside it. If you'd rather have the folded dock centred, drop the reserve and `openW` with its `ResizeObserver`; the two seats will then travel to the folded dock, about 270 px at 1440 and 68 at 390.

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
2. The row's `gap` has nothing left to space, and `.hq-dock__shell`'s `margin-inline: 0` can go with it. If your NavDock puts a `border-radius` on `.glass-dock`, drop it too: the dock's own pill corner rounds both bodies, and a radius of yours is inherited by the capsule's plate and squares the open dock's seam end.
3. The `role="group"` div around the page seats is yours to keep or take out, and it decides how the page seats size and take focus. The dock's open-seat rule, which widens the current seat to the run's open width and eases each seat's width, reaches only the run's own children. Inside your `display: contents` group the page seats aren't the run's children, so the rule passes them by, which is why each seat is its own words wide today, as your comment says.
   - **Keep it**, and nothing on the page seats changes: each stays its words' width whichever page is current, and each keeps its own Tab stop. The search and the switch share one Tab stop in the capsule. The pair claims no toolbar role, as your dock claims none today.
   - **Take it out**, and every child of the run is a declared seat, so the pair becomes one toolbar under the dock's `aria-label`, with one Tab stop, and the arrow keys cross from the pages to the search and the switch. The cost is on the page seats: from 1120 px up the current page's seat takes the run's open width whatever its word. On a test page with your words that was 136 px, so "The day" grew from 110 px to 136, and "Photographer" narrowed from 152 px to 136, with its word running out past the seat. Below 1120 px your `--dock-open-pitches: 1` already holds the current seat to one seat's width.
4. Since a tap on the switch is now a press inside the dock, the phone can have its folding dock back if you want it (`collapse="open"` with `expand-on="press"`): the switch leaves the dock open and where it is. The slot fixes only the second of the two reasons your comment in `NavDock.vue` gives for `:collapse="false"`, though. `collapse="open"` still folds the dock by itself about six seconds after the pointer and focus leave it, so if the dock should never fold, keep `:collapse="false"`.

Thanks,
Mike
