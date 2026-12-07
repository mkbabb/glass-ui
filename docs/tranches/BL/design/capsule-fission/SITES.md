# The dock's capsule hides when the dock folds: notes for the invitation, Home Assistant and atlas

Round 2. The version: 11.2.0 is out, so this ships in the first 11.2.x after it. That is 11.2.1 if it joins the 11.2.1 release still being put together, and 11.2.2 if 11.2.1 goes out first. Each letter says "the new version" for that one.

## The invitation (`src/parts/SiteDock.vue`, `src/styles.css`)

Hi,

The fission you asked for is built, and it ships in glass-ui's next 11.2.x release. Here's how `#capsule` now works:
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
3. Keep the dock centred as `refine` has it now: `.cards-seat` as a centring flex row, `margin-inline: 0` on `.cards-seat > .glass-dock`, and no `openW`, `ResizeObserver` or `:style` reserve.
4. Keep `#collapsed`. A dock with a capsule needs a folded face of its own, since the capsule is no longer part of it, and your card-on-top face is that face.
5. Leave `onDockClick` on the `<nav>` as it is. A press on the switch or the song is still a press inside the dock, so it never folds or moves the dock.
6. The song's popover needs one small addition. It's the browser's own popover (`popovertarget="song-links"`), so glass can't see it, and nothing holds the dock open while it's up. On a mouse, once the pointer leaves the dock for the popover, the dock folds after its idle wait (six seconds on 11.2.0) and the popover is left standing over a seat that's now hidden. The same happens today with the song in the run. Please pick one of these:
   - hold the dock open while the popover is up: on the popover's `toggle` event, call `dock.value?.keepOpen()` when it opens and `dock.value?.release()` when it closes;
   - or close it when the dock folds: watch the dock's `expanded` and call `hidePopover()` on `#song-links` when it turns false.
   I'd take the first: the visitor is still choosing a link, so the dock should stay put. glass-ui's own popovers, menus and tooltips on a capsule seat now close by themselves when the dock folds, so this is only for the browser's popover.
7. Run `scripts/check-public.mjs`. This change adds about 70 bytes gzipped to the dock's script and about 140 to its CSS. If it comes in 11.2.1, that release's other dock changes add about 0.6 KB more to the same chunk (the dock holding open under its own popovers, and the Reduce Motion fixes), so the dock grows by about 0.7 KB in all. Your all-JS figure was about 207.7 KB against the 208.5 KB cap, so it may only just fit; taking out the separator gives a little back. If it doesn't fit, the raise is for glass-ui's code, not the site's.

Focus works like this now: if a visitor's focus is on day and night or the song when the dock folds, it moves to the folded face (your card on top) before the capsule hides. Escape on either one folds the dock and puts focus there too. You can also delete the note in `design/owner-2026-12-06-2128/GLASS-CAPSULE.md` that says not to hide `.dock-capsule` with site CSS: glass hides it now.

Thanks,
Mike

## Home Assistant (`frontend/src/tiles/shell_dock.ts`)

Hi,

The capsule you asked for, hidden while the dock is folded, parting on open and fusing back on close, is built, and it ships in glass-ui's next 11.2.x release. It takes any number of seats. Here's what it does:
- **Folded,** the capsule is gone from the dock. The dock keeps no room for it, and its seats are hidden, out of the Tab order and out of what a screen reader hears. Your folded face (`foldedFace`) is the whole folded dock.
- **On open,** the capsule buds out of the dock's trailing end into a pill of its own, half a rem off the page seats, and its seats come in as it parts. On fold it runs back the same way, merges into the dock and hides. A fold that turns into an open halfway carries on from where the dock is.
- **With Reduce Motion on,** the seats fade in where they land and fade out where they stood.
- **A glass popover, menu or tooltip** opened from a capsule seat closes when the dock folds, including when your own `collapse()` folds it on a scroll or after the idle. Focus on a capsule seat, or inside what it opened, moves to the folded face first. Your People sheet is your own, so it behaves as it does today.

When the version is out, the faces and the gear can move from `persistent-end` into `capsule`:

```ts
h(GlassDock as Component, { /* as it is */ }, {
    default: () => seats(worded),
    collapsed: () => foldedFace(foldedPath(), alert.value),
    capsule: () => end(phone)
})
```

1. Bump `@mkbabb/glass-ui` from `11.1.4` to the new version.
2. In `end()`, drop the `DockSeparator` at the front, and its import if nothing else uses it. The gap between the dock and the capsule does that job now.
3. Keep `collapsed`. A dock with a capsule needs a folded face of its own, and yours is that face.
4. On a phone, please keep the faces in one seat, the stack of two you have now. The capsule keeps every seat whole, and when the run and the capsule outgrow the open dock, the run gives way and scrolls in what's left. I measured six people, each an `Avatar` in its own seat, at 390 px with a finger: the capsule takes 310 px, and the run is left a 56 px window that shows no whole page seat. At 1440 the same six fit with room to spare (the open dock is 646 px). With three seats at 390 the run keeps a 206 px window, about two seats. So one seat per person is fine on a computer, and on a phone the stack keeps the five page seats whole, as it does today.
5. Check your arrow keys (`dock_keys.ts`). When every child of the run and the capsule is a declared seat (`data-glass-dock-seat`), glass treats the dock and its capsule as one toolbar with one Tab stop, and the arrow keys cross the gap. Your own `rove` may now move focus a second time on the same key, so it may be able to go.
6. The mouse rule in `dock_fold.ts` that leaves the faces alone (it looks for `.dock-persistent` on the event's path) still finds them when the dock is open: the capsule's region keeps that class (`.dock-persistent.dock-capsule`). Folded, the capsule is hidden and takes no pointer, so a mouse over that end of the folded dock is over the folded face, and the dock opens as it does from any other part of it.
7. If any page has no residents and no gear, `end()` returns nothing, so leave the `capsule` slot out there, or the dock keeps an empty capsule.

Thanks,
Mike

## Atlas

Hi,

A heads-up on a default in glass-ui's dock, coming in the next 11.2.x release. Seats in the dock's `#capsule` slot are now hidden while the dock is folded: the folded dock keeps no room for them, and they're out of the Tab order and the accessibility tree. When the dock opens, the capsule buds out of its trailing end into a pill of its own, and when it folds, the capsule merges back in and hides. Before, the capsule's seats stayed on the folded face beside the summary. Under Reduce Motion they fade in place. A popover, menu or tooltip opened from a capsule seat now closes when the dock folds, as one opened from a run seat always has.

None of atlas's docks put anything in `#capsule`, so nothing on atlas changes. Your figure dock's `#persistent` seats stay on its folded face as they do today, and `data-persistent` is still set for them. If you ever move a seat into `#capsule`, give that dock a folded face of its own (a `collapsed` face or a persistent seat), since the capsule no longer counts as one.

Thanks,
Mike
