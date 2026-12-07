# The dock's capsule hides when the dock folds: notes for the invitation and atlas

## The invitation (`src/parts/SiteDock.vue`, `src/styles.css`)

Hi,

The fission you asked for is built and lined up for glass-ui 11.2.0-rc.6, or 11.2.1 if 11.2.0 goes out first. Here's how `#capsule` now works:
- **Folded,** the capsule is gone from the dock. The dock keeps no room for it, and day and night and the song are hidden, out of the Tab order and out of what a screen reader hears. The folded dock is your card on top and nothing else.
- **On open,** the capsule buds out of the dock's right end into its own little pill, half a rem off the cards: its corners round, the gap opens, and the two seats come in as it parts.
- **On fold,** it runs back the same way, merges into the dock and hides. A fold that turns into an open halfway carries on from where the dock is, with no jump.
- **With Reduce Motion on,** the two seats fade in where they land and fade out where they stood, without travelling.
- **A centred dock** stays centred through all of it. You don't need a reserve or a hold-still seat.

When the version is out, please move day and night and the song back into the capsule:

```vue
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

    <template #capsule>
        <DarkModeToggle data-glass-dock-seat size="dock" class="theme-seat" :aria-label="label" />
        <DockControl class="song-seat" ...><!-- as it is --></DockControl>
    </template>

    <template #collapsed><!-- the card on top, as it is --></template>
</GlassDock>
```

1. Bump `@mkbabb/glass-ui` from `11.2.0-rc.5` to the new version.
2. Move the `DarkModeToggle` and the song's `DockControl` out of the run and into `<template #capsule>`, as above. Delete the `DockSeparator` in front of them, and its import if nothing else uses it: the gap between the dock and the capsule now does that job.
3. Keep the dock centred as `refine` has it now: `.cards-seat` as a centring flex row, `margin-inline: 0` on `.cards-seat > .glass-dock`, and no `openW`, `ResizeObserver` or `:style` reserve. If you start from the `capsule-rc5` branch instead, drop those there too.
4. Keep `#collapsed`. A dock with a capsule needs a folded face of its own, since the capsule is no longer part of it, and your card-on-top face is that face.
5. Leave `onDockClick` on the `<nav>` as it is. A press on the switch or the song is still a press inside the dock, so it never folds or moves the dock.
6. Please check the song's popover on the new version. I tested glass-ui's own popover on a capsule seat: it opens on its seat, the dock stays open while it's up, and Escape closes it. Yours is the browser's own popover, anchored in `styles.css`, so open it from the song seat (it shows when the player can't load) and make sure it sits above the seat and the dock stays open under it.
7. Run `scripts/check-public.mjs`. The dock's script grows by about 70 bytes gzipped and its CSS by about 140, and your all-JS figure was 207.4 KB against a 207.5 KB cap. Taking out the separator may give a little of that back.

Focus works like this now: if a visitor's focus is on day and night or the song when the dock folds, it moves to the folded face (your card on top) before the capsule hides. Escape on either one folds the dock and puts focus on the folded face. You can also delete the note in `design/owner-2026-12-06-2128/GLASS-CAPSULE.md` that says not to hide `.dock-capsule` with site CSS: glass hides it now.

Thanks,
Mike

## Atlas

Hi,

A heads-up on a default in glass-ui's dock, coming in 11.2.0-rc.6 (or 11.2.1 if 11.2.0 goes out first). Seats in the dock's `#capsule` slot are now hidden while the dock is folded: the folded dock keeps no room for them, and they're out of the Tab order and the accessibility tree. When the dock opens, the capsule buds out of its trailing end into a pill of its own, and when it folds, the capsule merges back in and hides. Before, the capsule's seats stayed on the folded face beside the summary. Under Reduce Motion they fade in place.

None of atlas's docks put anything in `#capsule`, so nothing on atlas changes. Your figure dock's `#persistent` seats stay on its folded face as they do today, and `data-persistent` is still set for them. If you ever move a seat into `#capsule`, give that dock a folded face of its own (a `collapsed` face or a persistent seat), since the capsule no longer counts as one.

Thanks,
Mike
