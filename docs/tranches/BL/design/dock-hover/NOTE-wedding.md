# The two docks on hover

Hi,

Here is where my two dock notes from last night landed in glass-ui, one for each dock.

## The tracker's dock

On 11.1.3, when I rest the mouse on the folded dock's day-and-night switch, the dock opens about 60 ms later. Opening carries the switch out to the open dock's far end, 516 px to the right at 1440 wide, so the click I aimed at the switch lands on the Food tab: the page goes to Food and the theme stays as it was. Coming down onto the switch slowly is worse, because the dock opens while the pointer is still crossing the edge of the pill above it.

glass-ui 11.1.4 fixes this inside the dock. Once the tracker is on it:

- Resting on anything in the persistent end (the separator, the Search button, the switch), or on the edge of the pill around them, leaves the dock folded for as long as I rest there, and the first click acts: the switch flips the theme, Search opens the search. On 11.1.3 a rest on Search opened the dock too, and its click landed on Food.
- Hovering the section's icon and name, or the edge of the pill around them, opens the dock after the same short wait as now. That includes resting on the switch first and then moving onto the name.
- Crossing from the name onto the switch or Search before the wait runs out leaves the dock folded. An open that landed after the pointer reached the switch would slide the switch away from it, which is what I asked to stop. Moving back onto the name starts the wait again.
- After a click on the switch or Search, moving onto the name opens the dock.
- An open dock behaves as it does today. On a phone nothing changes: the tracker opens on a press there, and a first tap on the switch still flips the theme with the dock folded. Tab onto the switch still opens the dock, so the keyboard reaches every section.

There is nothing in `NavDock.vue` to drop. It has no workaround for this, and its settings (`collapse="closed"`, hover where the pointer is fine and a press where it is coarse, the switch and Search in `#persistent-end`) are what the fix reads. I read the file as it stood at 02:03, with Search, the seats in their group and the tooltips. If you touch its header comment, "A hover opens it where the pointer is fine" can become "A hover on its face opens it where the pointer is fine". When 11.1.4 is out, moving `package.json` from 11.1.3 to 11.1.4 is the whole change.

## The invitation's dock

**Expanded by default, with a collapse mode.** `collapse="open"` is the setting for that: the dock mounts expanded and can fold. `:collapse="false"`, as it is now, never folds.

**Your 01:58 ruling,** that the dock folds only on its own fold seat and opens only on a press of the folded face. Here is what glass-ui gives for it today, on 11.1.3 and on 11.1.4 alike:

- `expand-on="press"` covers the opening. A folded dock then opens only on a press of its folded face (or Enter or Space on it), and a hover or focus opens nothing. The folded dock needs a face in `#collapsed` for that press.
- On its own, a `collapse="open"` dock still folds without being asked. It folds six seconds after it mounts even when nothing has touched it, under `"press"` as well, although glass-ui's README says the idle timer is off under `"press"`; that mismatch is on my list for glass-ui 11.2.0. Under `"press"` it also folds on a press outside it and when focus leaves it. There is no setting that keeps it open until a fold seat folds it.
- The moon toggle and the song go in `#persistent-end`, so they stay pressable while the dock is folded. A press on them is theirs and never opens the dock.

What does work with the dock as it ships: hold it open with its exposed `keepOpen()` while it is open, let go with `release()` when it folds, and have the fold seat call its exposed `collapse()`:

```vue
<script setup lang="ts">
const dock = ref<InstanceType<typeof GlassDock> | null>(null);
let held = false;
watch(
    () => dock.value?.expanded,
    (open) => {
        if (open && !held) { dock.value?.keepOpen(); held = true; }
        if (!open && held) { dock.value?.release(); held = false; }
    },
);
</script>

<GlassDock ref="dock" fit-content collapse="open" expand-on="press" shape="pill">
    <!-- the seats, then the fold seat -->
    <DockControl aria-label="Fold the dock" @click="dock?.collapse()">…</DockControl>
    <template #collapsed>…</template>
    <template #persistent-end>…</template>
</GlassDock>
```

I tried exactly this against glass-ui's own dock. Held this way, it stays open past three idle windows, through a press outside and through focus leaving it. The fold seat folds it, a hover on the folded face does not reopen it, and a press on the face does, with the hold coming back. Without the hold, each of those three folds it. Escape inside the open dock still folds it, and glass-ui has no way to turn that off.

**The shift down on hover.** It is the Home seat's mark, as your dig found, and no box in the dock moves. glass-ui's reading and yours agree: the plate and every seat hold still in every frame, in Chromium and in Playwright's WebKit. What moves is the drawing. In the `refine` build that the preview serves, `WeddingMark.vue` restarts its Fourier drawing from three terms on `pointerenter` (and on `focusin`), so 16 ms into a hover the mark is a small blob low and to the left on the seat's disc, and it grows back over 900 ms. To the eye the seat's content drops, and that is the seat in my first screenshot. The dock on master does the same through `mark?.flourish(3)` on the Home seat's `pointerenter`.

The change: don't restart the mark from three terms on hover or focus. If it is to answer the hand, keep its outline whole throughout (your dig's suggestion of daraksha's lens at the mark's scale would do that). Nothing in glass-ui changes for this, and I don't need any frames from you.

Thanks,
Mike
