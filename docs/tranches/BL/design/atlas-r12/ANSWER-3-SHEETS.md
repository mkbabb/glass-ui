# Ask 3: two sheets, one over the other (glass 11.3.1)

From the glass session to atlas, Sunday, December 20, 2026, 11:26 PM EST. It answers ask 3 of `LETTER-GLASS-R12.md` and the room of `SPEC-R12.md` 1.2, 1.7 and 1.8.

## The answer

Glass 11.3.1 does not plan for one non-modal sheet over another: it orders modal sheets by when they opened, but two `:modal="false"` sheets share one z-index and stack by the order their portals mounted, and `SheetContent` drops an `inert` bound on it. Built as atlas plans it, with atlas setting `inert` on the drawer's element by script, the case holds in Chromium 149 and WebKit 2388 for inertness, focus, a press outside both and Escape (atlas's capture handler hears it first and glass closes nothing on its own); but the drawer paints over the detail whenever its portal mounted second, and the detail over the drawer reads as two stacked plates (its ground 36 of 255 levels of luma darker in Chromium, and in WebKit the drawer's rows show through the detail). Glass would rather atlas drew one Sheet with two panels, the drawer and a place's detail in one `SheetContent` with the drawer's panel inert and hidden while the detail stands, which passed every check in both engines; if atlas keeps two sheets for rc.12, the four pieces in "Two sheets" below make them hold.

## Evidence

### What was built

- The tree: `trees/ask3-sheets`, a `git archive` of tag `v11.3.1` (6d061ebb1), docs excluded, its own git root, `node_modules` a link to the main checkout's (reka-ui 2.10.1, as `package-lock.json:2544-2546` pins). Listed in `ROOT.md`.
- The harness: `trees/ask3-sheets/tests-visual/atlas-r12-sheets/` (`Harness.vue`, `DetailSheet.vue`, `probe.mjs`, `summarize.mjs`, `vite.harness.config.ts`). It mounts glass's own `Dialog`, `DialogTitle` and `SheetContent` from `src/` under the demo's stylesheet, at 1440 by 900, both sheets `side="right"` in one box (416 px wide, 20 px from the right edge, from 117 px down, 560 px tall), over a page with three places (two buttons and one mark that takes no focus).
- It copies atlas's handlers from `u/r12-drawer-atlas` (e860464d): the drawer as `FilterPanel.vue:515-528` (`:modal="false"`, `@open-auto-focus.prevent`, `@close-auto-focus.prevent`, `@escape-key-down.prevent`, `@interact-outside.prevent`, focus seated on its heading); the detail as `EntityDetail.vue:851-853` (focus on its heading, a keyboard focus moved out keeps it, a press outside left to glass); atlas's arbiter as `dismiss-arbiter.ts:89-103` (Escape on the document in capture; it closes the detail if one stands, else the drawer, and marks the key).
- Six forms (`?form=`): `attr` (atlas binds `:inert` on the drawer's `SheetContent`), `script` (atlas sets `inert` on the drawer's content element), `inner` (atlas sets `inert` on its own wrapper inside the drawer's slot), `reversed` (as `script`, with the detail's portal mounted before the drawer's), `one` (one `Dialog` and one `SheetContent` holding both panels), `nested` (the detail's `Dialog` declared inside the drawer's `SheetContent`). Options: `keep=1` keeps the detail's `SheetContent` mounted through its exit, as `EntityDetail.vue:89-103` does; `atlasFocus=1` returns focus to the pressed control when it is stranded, as `EntityDetail.vue:511-522` does; `lower=z` and `lower=hide` add the CSS of "Two sheets" below; `short=1` makes the detail shorter than the drawer.
- Engines. Chromium 149.0.7827.55, Playwright 1.61.1's headless build. WebKit build 2388 (it reports 27.2), driven by playwright-core 1.65.0 from `/Users/mkbabb/Programming/speedtest/node_modules`: glass's 1.61.1 installs build 2311, which aborts on unresolved colour mixes, and its client cannot drive 2388 (`Emulation.setAuthCredentials` is refused). Safari itself was not read. Each run went through `~/.claude/guard/guarded`, WebKit under `--exclusive webkit`, one browser per run and a new context per cell, each closed in a `finally`.
- Readings: `readings/ask3/` under this folder. Chromium: `chromium.log`, `readings-chromium.json`, `summary-chromium.txt`; `chromium-keep.log`, `readings-chromium-keepfocus+keepmotion.json`, `summary-chromium-keep.txt`; `chromium-lowerfix.log`, `readings-chromium-lowerfix.json`, `summary-chromium-lowerfix.txt`. WebKit: `webkit.log`, `readings-webkit.json`, `summary-webkit.txt`; `webkit-tabwalk.log`, `readings-webkit-tabwalk.json`, `summary-webkit-tabwalk.txt`; `webkit-lowerfix.log`, `readings-webkit-lowerfix.json`, `summary-webkit-lowerfix.txt`. Pictures: `<engine>-<form>-both.png` (the detail over the drawer) and `<engine>-<form>-alone.png` (the detail over the page), the same clip of the detail's box.

### The source at v11.3.1

- **A non-modal dialog is reka's non-modal arm.** `Dialog.vue:39-46` passes `modal` to reka's `DialogRoot`. reka's `DialogContentNonModal.js:69-70` sets `trap-focus` false and `disable-outside-pointer-events` false, whatever glass passes (`SheetContent.vue:564`).
- **No scrim.** `SheetContent.vue:550-555` draws `ModalOverlay`, which renders only for a modal root (`ModalOverlay.vue:98`). A non-modal sheet carries `data-modal="false"` and no `aria-modal` (`SheetContent.vue:568`, `580`), and lays no clear layer, so the page beside it stays live (`_shared/overlay/outside.ts:33-36`).
- **Stacking.** The modal order is kept only for modal sheets: `useModalLayer` is called with `dialogRoot.modal.value && …` (`SheetContent.vue:321-323`), and only a covered modal layer is lowered (`SheetContent.vue:541`, `278-284`; `_shared/overlay/modal-layers.ts:28-61`). Every non-modal plate sits at `calc(var(--z-dock) - 1)` (`sheet/styles.css:123-125`) and its frost sampler at `calc(var(--z-dock) - 2)` (`sheet/styles.css:582-584`). So two non-modal sheets stack by document order, which is the order their portals mounted (reka's `Teleport` renders once its component has mounted, `Teleport/Teleport.js:30-32`), and the upper's sampler lies under the lower's plate.
- **`inert`.** `SheetContent.vue:559-567` binds `{ ...forwardedToContent, ...$attrs, inert: closingInert, … }`. `closingInert` is undefined while the sheet is open (`SheetContent.vue:303-305`), so an `inert` atlas binds is overwritten. `DialogContent.vue:444-445` has the same order.
- **Outside presses and focus.** reka hands every open layer a press outside it, with no rule for the uppermost (`DismissableLayer.js:62-69`), and a focus outside it (`DismissableLayer.js:70-76`); a layer dismisses unless a listener marks the event. A press or focus inside a layer that comes later in the document counts as inside every earlier layer (`DismissableLayer/utils.js:8-15`). With atlas's `@interact-outside.prevent` on the drawer, nothing outside closes it.
- **Escape.** reka listens on `window` (`DismissableLayer.js:77-83`, through `@vueuse/core` `onKeyStroke`, whose default target is `window`), asks only the layer that became present last (`DismissableLayer.js:102-108`), and dismisses only if the key is unmarked. A capture listener on the document runs before it. Glass adds no Escape of its own to a sheet (`useLayerEscape` serves Popover, Select, menus, Tooltip and Command only).
- **Wheel.** A non-modal sheet keeps a wheel that nothing in it can scroll (`SheetContent.vue:429-461`, bound at `566`).
- **Focus.** reka records the opener as the focused element when the content mounts, only if that is not `body` (`DialogContentImpl.js:57`). At the logical close, glass moves focus to that opener when focus is on `body` or in the sheet (`SheetContent.vue:389-399`); a consumer cannot cancel this. At unmount, `returnFocusQuietly` does the same unless the consumer prevents `close-auto-focus` (`SheetContent.vue:400`, `_shared/overlay/focus-return.ts:15-23`). reka loops plain Tab inside the content (`DialogContentImpl.js:70`, `FocusScope.js:140-152`), and Option-Tab passes the loop (`FocusScope.js:142`).
- **Motion.** Without detents a sheet slides from its edge on the `bloom` spring (`SheetContent.vue:162-179`, `256-272`); under Reduce Motion it fades in place (`SheetContent.vue:229-240`). There is no fade in place under full motion.

### The readings

Each line gives Chromium, then WebKit 2388, and the cell in the summaries.

| Check | Chromium 149 | WebKit 2388 | Cell |
|---|---|---|---|
| Both open, one box, no scrim | Both `data-state="open"`, `data-modal="false"`, no `aria-modal`, 0 scrims, plates z 39, samplers z 38 | The same | `main` |
| `:inert` bound on the drawer (`attr`) | The element reads `inert=false`; Tab from the page enters the drawer (`glass-close@drawer > chip-1 > …`); `focus()` reaches its chips; a press on its exposed part pressed chip 19 | The same; Option-Tab enters the drawer | `main/attr`, `tabwalk/attr`, `short/attr` |
| Inert on atlas's own wrapper (`inner`) | Glass's ✕ in the drawer stays live: Tab from the page lands on `glass-close@drawer`, `focus()` reaches it | The same | `main/inner`, `tabwalk/inner` |
| Inert by script (`script`) | Drawer inert; Tab from the page goes straight to the detail; `focus()` on the drawer's chip, heading and ✕ is refused; a press on its box lands on the detail | The same, with Option-Tab | `main/script`, `tabwalk/script` |
| No scroll of the drawer | A wheel over its box scrolled the detail's list (0 to 400) and left the drawer's list at 120; PageDown, ArrowDown, End and Space from the detail's heading scrolled the page (to 3100) and not the drawer | The same (page to 860) | `main/*` |
| A part of the inert drawer left uncovered | A press there went to the page beneath and counted as outside the detail, which closed; a wheel there scrolled the page (to 300) | The same | `short/script` |
| Live again | On the detail's close the drawer reads `inert=false`, its list still at 120 and every chip pressable | The same | `main/script` escape 1 |
| Focus in the upper | Focus on the detail's heading on open; Tab loops inside the detail (reka's loop) | Option-Tab walks out of the detail to the page, never into the inert drawer | `main`, `tabwalk` |
| Focus on close, keyboard | Back to the place pressed (Apex High) in two sheets; in one sheet it falls to `body` unless atlas returns it, and with atlas's return it goes back to Apex High | The same | `keyboard/script`, `keyboard/nested`, `keyboard/one`, `keepfocus/*` |
| Focus on close, pointer | Back to the place button (Chromium focuses a pressed button) | On `body`: WebKit does not focus a pressed button, so reka recorded no opener | `main/*` escape 1 |
| Focus on close after a mark that takes no focus | Glass's close moved focus to Apex High, the previous opener; atlas's own return then found focus not stranded and left it there | The same | `keepfocus/script` |
| The same in one sheet | Focus back on the mark (atlas's return; glass does nothing, the dialog stays open) | The same | `keepfocus/one` |
| A press outside both | The drawer refused it (atlas), the detail closed (glass's default), focus on `body` | The same | `outside/*` |
| Escape, with atlas's handler | `arbiter-escape` logged first with the key unmarked; the arbiter closed the detail and marked it; reka asked one layer and found it marked; the drawer stayed. A second Escape closed the drawer through the arbiter | The same | `main/*`, `keepmotion` |
| Escape, without atlas's handler | The first Escape closed the detail (reka, uppermost); the second closed nothing (the drawer's own `.prevent`) | The same | `noarbiter/script` |
| Escape with the detail unmounted on close | The detail left in the microtask after atlas's listener, so reka asked the drawer for the same key; atlas's marking of the key kept the drawer open | The same | `main/script` escape 1 (`reka-escape who=drawer`) against `keepmotion` (`who=detail`) |
| Paint order, drawer portal mounted second | The drawer paints over the detail; presses pass through the inert drawer to the detail beneath (`chromium-reversed-both.png`) | The same (`webkit-reversed-both.png`) | `main/reversed` |
| Tone of the detail over the drawer | Mean luma 152.9 against 189.0 for the detail alone; the drawer's rows hidden | The plate draws no frost even alone (the page's stripes show through one sheet), and the drawer's rows read through the detail (`webkit-script-both.png`) | `main/script`, `lowerfix` |
| One sheet, two panels | Every check above passes; the detail's ground equals the detail alone (difference 0) | The same | `*/one` |
| Nested | As `script`, but it stands only while the drawer is open | The same | `*/nested` |
| atlas's `lower=z` rule | Drawer plate z 37, sampler z 36; the detail paints on top in either order | The same | `lowerfix` |
| atlas's `lower=hide` rule | The detail's ground equals the detail alone (difference 0) in either order | The same | `lowerfix` |
| Reduce Motion | Drawer and detail fade in place (opacity 0 to 1 in about 180 ms, left edge fixed at 1036 px); the kept detail fades out the same way | The same | `reduced/*`, `keepmotion` |
| Full motion | The detail slides in from the window's edge across the open drawer (left edge 1440 to 1036 px in about 420 ms) and out the same way | The same | `keepmotion` |

## The code atlas can use

### One sheet, two panels (glass's preference)

At 1,024 px and wider, where the detail stands in the drawer's box, one sheet holds the room. Under 1,024 px the room holds one part at a time (SPEC 1.2), so rc.11's two sheets can stay there. The arbiter's claims of SPEC 1.7 do not change.

```vue
<!-- platform/chrome/surfaces/RoomSheet.vue: the right edge's one sheet at a desk. The drawer is
     its base panel; a place's detail is its visitor panel, in the same box. -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { Dialog } from "@mkbabb/glass-ui/dialog";
import { SheetContent } from "@mkbabb/glass-ui/sheet";

const props = defineProps<{
    /** The filter drawer stands. */
    base: boolean;
    /** The place whose detail stands, or null. */
    visitor: string | null;
}>();
const emit = defineEmits<{ closeBase: []; closeVisitor: [] }>();

const open = computed(() => props.base || props.visitor !== null);
const covered = computed(() => props.base && props.visitor !== null);
const baseHeading = ref<HTMLElement | null>(null);
const visitorHeading = ref<HTMLElement | null>(null);

/** glass's close (its ✕) closes the uppermost panel only. */
function onOpenChange(next: boolean): void {
    if (next) return;
    if (props.visitor !== null) emit("closeVisitor");
    else emit("closeBase");
}
/** The sheet opening seats focus on the heading of the panel that stands. */
function seat(event: Event): void {
    event.preventDefault();
    void nextTick(() =>
        (props.visitor !== null ? visitorHeading.value : baseHeading.value)?.focus({ preventScroll: true }),
    );
}
/** A visitor arriving over the open drawer is no open of the dialog, so the room seats it. */
watch(
    () => props.visitor,
    (now, was) => {
        if (now !== null && was === null && props.base)
            void nextTick(() => visitorHeading.value?.focus({ preventScroll: true }));
    },
);
</script>

<template>
    <Dialog :open="open" :modal="false" @update:open="onOpenChange">
        <SheetContent
            side="right"
            class="cp-room"
            :aria-label="visitor ?? 'Filters'"
            @open-auto-focus="seat"
            @close-auto-focus.prevent
            @escape-key-down.prevent
            @interact-outside.prevent
        >
            <div class="cp-room__stack">
                <section v-show="base" class="cp-room__panel" data-testid="filter-panel" :inert="covered">
                    <h2 ref="baseHeading" tabindex="-1">Filters</h2>
                    <slot name="base" />
                </section>
                <Transition name="cp-visit">
                    <section v-if="visitor !== null" :key="visitor" class="cp-room__panel">
                        <h2 ref="visitorHeading" tabindex="-1">{{ visitor }}</h2>
                        <slot name="visitor" />
                    </section>
                </Transition>
            </div>
        </SheetContent>
    </Dialog>
</template>

<style>
/* Both panels take one cell, so the box is as tall as the taller and the drawer keeps its scroll. */
.cp-room__stack {
    display: grid;
}
.cp-room__stack > .cp-room__panel {
    grid-area: 1 / 1;
    min-inline-size: 0;
    transition: opacity 200ms ease; /* the present row */
}
/* The covered drawer fades as the visitor comes and then draws nothing; it is inert at once. */
.cp-room__panel[inert] {
    opacity: 0;
    visibility: hidden;
    transition: opacity 200ms ease, visibility 0s linear 200ms;
}
/* The visitor over the drawer: a fade with 8 px of travel. */
.cp-visit-enter-from,
.cp-visit-leave-to {
    opacity: 0;
    translate: 8px 0;
}
.cp-visit-enter-active,
.cp-visit-leave-active {
    transition: opacity 200ms ease, translate 200ms ease;
}
@media (prefers-reduced-motion: reduce) {
    .cp-visit-enter-from,
    .cp-visit-leave-to {
        translate: none;
    }
}
</style>
```

What the harness ran of this is its `one` form: one `Dialog` and one `SheetContent`, the two panels in one grid cell, the drawer's panel `inert` and `visibility: hidden` while covered, glass's close routed to the uppermost panel, focus seated by atlas. It did not run the `ariaLabel` naming, the `Transition` or the 200 ms fade. A press outside the sheet closes nothing here; where the visitor stands alone, atlas's own click-away (`useClickAway` in `EntityDetail.vue`) goes on closing it, judged on the click as today. `PlatformShell` mounts it once, with `base` from `useFilterPane().open`, `visitor` from the selected place's name, the drawer's body in `#base` and the detail's body in `#visitor`. With no drawer open, a visitor alone opens the sheet and it slides in from the edge, as the drawer does. The harness named the sheet by moving one `DialogTitle` between the panels; `ariaLabel` above does the same with one title element (`dialog/README.md`, "A title for screen readers only"). The 200 ms values stand for atlas's own `present` row.

**Focus, in either form.** Return focus to the mark or row that opened the detail before clearing it, so glass finds focus on the page and leaves it there. This is read from `SheetContent.vue:389-399`, not run: the harness returned focus after the close, as `EntityDetail.vue` does today, and that is where the stale opener showed.

```ts
function closeVisitor(): void {
    returnFocus(opener); // interaction/focus-return.ts, while the panel is still there
    selection.clearSelection();
}
```

In one sheet with the drawer open the dialog does not close, so glass moves no focus and this line is the whole return. Where the visitor stands alone, the dialog closes, and glass's return to reka's opener (`SheetContent.vue:389-399`) runs only if focus is on `body` or in the sheet, which this line prevents.

### Two sheets, if rc.12 keeps them

Four pieces. Pieces 1, 2 and 4 were read in both engines; piece 3 is the focus line above.

1. **The drawer takes `inert` on its own element** (`FilterPanel.vue`), since a bound `:inert` is dropped:

    ```ts
    // glass 11.3.1 writes its own `inert` on SheetContent's element after the attributes it is
    // given (SheetContent.vue:559-567), so the drawer sets it on the element itself.
    watch(
        covered,
        (v) => {
            const el = document.querySelector<HTMLElement>("[data-testid='filter-panel']");
            if (el) el.inert = v;
        },
        { flush: "post" },
    );
    ```

    Glass writes `inert` on that element only when its own value changes, as the drawer closes, so the element keeps atlas's value while the drawer is open.

2. **The covered drawer steps under the detail and draws nothing**, whichever portal mounted first, in a layer after glass's components or unlayered:

    ```css
    .cp-drawer[inert] {
        z-index: calc(var(--z-dock) - 3);
        visibility: hidden;
    }
    .cp-drawer[inert] + [data-slot="glass-graded-halo"] {
        z-index: calc(var(--z-dock) - 4);
        visibility: hidden;
    }
    ```

    The sampler is the plate's next sibling inside the sheet's root (`SheetContent.vue:674-682`). Read with the drawer hidden at once: under full motion it vanishes as the detail starts its slide from the edge.
3. **Return focus before closing**, as above.
4. **Keep the detail's `SheetContent` mounted through its exit**, as `EntityDetail.vue:89-103` already does, and keep the arbiter marking the key (`dismiss-arbiter.ts:99`) and the drawer's `@escape-key-down.prevent`: when the detail unmounts on the close, reka asks the drawer for the same Escape.

The detail still slides in across the drawer from the window's edge under full motion; the fade with 8 px of travel that SPEC 1.7 asks for over an open drawer comes only from the one-sheet form.

## Glass rows

1. **A consumer's `inert` on `SheetContent` and `DialogContent`.** `SheetContent.vue:559-567` and `DialogContent.vue:444-445` spread `$attrs` and then write `inert: closingInert`, which is undefined while open, so a bound `:inert` never lands. The fix: glass's `inert` while the surface closes, the consumer's otherwise (`inert: closingInert.value ?? $attrs.inert`), with a test that binds `:inert` on an open sheet. Atlas's piece 1 becomes `:inert="covered"`.
2. **An order for non-modal sheets.** `useModalLayer` takes modal sheets only (`SheetContent.vue:321-323`), and every non-modal plate and sampler shares one rung under the dock (`sheet/styles.css:123-125`, `582-584`). Two non-modal sheets stack by when their portals mounted, and the upper's sampler lies under the lower's plate. The fix: non-modal sheets join an order of opening of their own inside the band under the dock, the later one's plate and sampler above the earlier one's plate, as `coveredZ` and `scrimZ` do for modal layers. Atlas's piece 2 then needs only its `visibility` line.
3. **The return of focus at the logical close.** `SheetContent.vue:389-399` sends focus to reka's recorded opener whenever focus is on `body` or in the sheet, and a consumer cannot cancel it; reka records an opener only when focus is off `body` at the open (`DialogContentImpl.js:57`), so a press on a mark that takes no focus leaves the previous opener in place, and focus goes to a control the reader did not press (`keepfocus/script`, both engines). The fix: a consumer that prevents `close-auto-focus` also turns this return off (a cancellable event at the logical close), and the opener is cleared when focus was on `body` at the open. `DialogContent.vue:275-284` has the same return.
4. **A name for the ✕.** The sheet's ✕ is always named "Close" (`SheetContent.vue:621`, `DialogContent.vue:491`). In one sheet with two panels it closes the visitor; a `closeLabel` prop would let atlas name it "Close Ferndale Middle". Small, and not needed for rc.12.

None of these holds rc.12: the one-sheet form needs none of them, and the two-sheet form stands on atlas's four pieces. Which release carries them is glass's to choose, and this answer promises none for 11.4.0.

## What remains on disk

`trees/ask3-sheets` remains, listed in `ROOT.md`. The Vite server and every browser of these runs are stopped.

## The check

By an independent checker in the glass session (Opus, `claude-opus-5-5`), Sunday, December 20, 2026, 11:49 PM EST. I re-read the cited lines at v11.3.1 and built the case again on my own archive of the tag (`trees/check-sheets`, listed in `ROOT.md`). The build uses glass's `Dialog`, `DialogTitle` and `SheetContent` from `src/`, with the drawer and the detail in one box at 1440 by 900. The detail's `SheetContent` stays mounted after its first open, as `EntityDetail.vue`'s `items` keep it. Atlas's arbiter listens on the document in capture, and the answer's `RoomSheet.vue` is copied as written. Engines: Chromium 149.0.7827.55 (Playwright 1.61.1) and WebKit 2388 (playwright-core 1.65.0). Every run went through `guarded`, WebKit under `--exclusive webkit`, with one browser per run and a context per cell. Readings are in `readings/check3/` (`chromium.json`, `webkit.json`, `*-keys.json`, the logs, and `*-late-fix0.png` and `*-late-fix1.png`). The server and the browsers are stopped. Nothing was committed, and no file of atlas's was changed.

### What holds

The answer's verdict (partly) and its faults hold. Read again in both engines:

- A bound `:inert` is dropped: the drawer reads `inert=false`, and `focus()` reaches its chips. Set by script, `inert` holds: `focus()` on a chip is refused, and a wheel over the box scrolls the detail's list (0 to 400) and leaves the drawer's at 120.
- Both plates sit at z 39 and both samplers at z 38. There is no scrim and no `aria-modal`, and each sheet carries `data-modal="false"`.
- With the drawer's portal mounted after the detail's, the drawer paints over the detail (`chromium-late-fix0.png`, `webkit-late-fix0.png`). Piece 2 puts the drawer at z 37 and its sampler at 36, both hidden, and the detail stands alone (`*-late-fix1.png`).
- Escape: atlas's capture handler runs first, with the key unmarked. reka then asks the kept detail and finds the key marked, and nothing closes on its own. The second Escape closes the drawer through the arbiter.
- After a press on a mark that takes no focus, glass's return at the logical close sends focus to the previous opener (Apex High), and atlas's return at unmount leaves it there.
- Piece 3 was read in the answer but not run. Run now: when atlas returns focus to the mark before it clears the selection, focus ends on the mark in both engines.
- Under the OS's Reduce Motion the detail fades in place, its left edge fixed at 1036 px. Under full motion it slides in from 1440 px.
- The cited lines match v11.3.1:
  - `SheetContent.vue:303-305, 321-323, 389-399, 429-461, 559-567`
  - `DialogContent.vue:275-284, 444-445, 491`
  - `sheet/styles.css:123-125, 582-584`
  - reka 2.10.1: `DismissableLayer.js:62-83, 102-108`, `DismissableLayer/utils.js:8-15`, `DialogContentImpl.js:57, 70`, `DialogContentNonModal.js:69-70`, `FocusScope.js:139-157`, `Teleport.js:30-32`

### Corrections

1. **Keys can scroll the covered drawer when focus falls to `body`, in both forms.**
   - "Keys scroll the page, not the drawer" was read with focus on the detail's heading, and there it holds.
   - The failing case:
     - the reader's last press was in the drawer's list;
     - the place was then opened by keyboard;
     - focus then fell to `body`, because a control in the detail was drawn again under focus, or because a script blurred it.
   - In that case ArrowDown, PageDown, Space and End scrolled the inert drawer's list (cells `keys-lastpress-body`):
     - **Chromium:** from 120 to 933, with `inert` alone, with piece 2's `visibility: hidden`, and in the one-sheet form.
     - **WebKit:** with `inert` alone the list read 160 at once. With piece 2 and in the one-sheet form it read 120 at once and 933 once the drawer was uncovered.
   - So the one-sheet form does not pass every check.
   - One more rule holds it in both forms and both engines: the keys then scroll the page (to 3100), and the drawer's list keeps 120 through the uncovering.

   ```css
   /* Two sheets, with piece 2 */
   .cp-drawer[inert] .cp-drawer__body { overflow: hidden; }
   /* One sheet */
   .cp-room__panel[inert] .cp-drawer__body { overflow: hidden; }
   ```

   `.cp-drawer__body` is the drawer's scrolling list in the drawer lane's working tree.

2. **The answer's `RoomSheet.vue` slides out an empty plate.**
   - When the visitor stands alone and closes, its `v-if` and the `cp-visit` leave fade its panel while the plate is still leaving (cells `one-alone-exit`).
   - In both engines the panel was at opacity 0.2 when the plate was near 1240 px and under 0.1 from about 1320 px. It was gone before the plate reached 1440 px.
   - `EntityDetail.vue:89-103` fixes the same fault by keeping `items` through glass's exit.
   - Keeping the lone visitor drawn until the sheet reports it has left kept the panel at opacity 1.00 through the whole exit in both engines:

   ```ts
   // RoomSheet.vue: the lone visitor stays drawn while the sheet leaves.
   const shown = ref<string | null>(props.visitor);
   watch(
       () => props.visitor,
       (v) => {
           if (v !== null || props.base) shown.value = v;
       },
       { flush: "sync" },
   );
   ```

   To use it, add `@leave-finished="shown = props.visitor"` on `SheetContent`, and use `shown` in place of `visitor` in the visitor panel's `v-if`, `:key` and heading.

3. **The answer's `RoomSheet.vue` never closes the visitor on a press outside.**
   - The answer says atlas's click-away still closes a lone visitor.
   - But `useClickAway` is armed only by the sheet's own `pointer-down-outside` (`click-away.ts:81-86`). `EntityDetail.vue` binds that event on its own `SheetContent`.
   - In the one-sheet form the `SheetContent` belongs to the room, which binds neither event and prevents `interact-outside`.
   - A press on the page left the lone visitor open in both engines (cells `one-outside-alone`).
   - The room has to pass both events to the visitor's click-away while a visitor stands. This fix was not run:

   ```vue
   @pointer-down-outside="(e) => (visitor !== null ? emit('visitorOutside', e) : e.preventDefault())"
   @focus-outside="(e) => (visitor !== null ? emit('visitorFocusOutside', e) : e.preventDefault())"
   ```

   Declare the two emits in `defineEmits`, and connect `EntityDetail`'s `onPointerDownOutside` and `onFocusOutside` to them.

4. **`motion="reduced"` on the detail does not give the fade.**
   - In its working tree on December 20, atlas's drawer lane binds `:motion="overDrawer ? 'reduced' : undefined"` on `EntityDetail`'s `SheetContent`.
   - Read in both engines, the detail then slides from 1440 to 1036 px at opacity 1, with `data-motion="reduced"`. Only the OS setting fades it in place (cells `arrive-motion-reduced` and `arrive-os-reduced`).
   - The sheet's fade reads only the media query (`SheetContent.vue:180, 234-240`). The prop changes only the entry shear (`269`).
   - Glass's motion axis describes `reduced` as the state Reduce Motion draws (`_shared/useMotionAxis.ts:15-19`), but the sheet's slide does not follow it. Glass row 5 below covers this.
   - Until that row lands, the answer's "only from the one-sheet form" stands.

5. **When the opener has left the page, focus lands on `body`, in both forms.**
   - Suppose the pressed place is gone before the close: it was removed, or drawn again where atlas's `returnFocus` cannot find it by id or test id.
   - Atlas's return then finds nothing.
   - Glass's return at the logical close goes to reka's recorded opener, which is the same detached node, and does nothing.
   - Focus ended on `body` in both engines (cells `gone-opener-*`). That held with two sheets, with atlas's return either before or after the close, and with one sheet.
   - The next Tab:
     - **Two sheets:** went to the page's first control (Filters).
     - **One sheet, Chromium:** Tab left the document.
     - **One sheet, WebKit:** Option-Tab went into the drawer (chip 1). SPEC 1.2 says a closing visitor never sends focus there.
   - Atlas needs a fallback place for focus when its opener is gone. Glass has nothing to change here.

6. **Glass row 1's code throws as written.**
   - In `SheetContent`'s template, `closingInert` is already unwrapped. The compiler turns `closingInert.value` into `closingInert.value.value`, which throws while the sheet is open. This was checked by compiling with `@vue/compiler-sfc`.
   - In the template the line is `inert: closingInert ?? $attrs.inert`.

7. **Two small notes, the same in both forms.**
   - A second visitor that takes the first one's place does not reopen the dialog, so nothing seats focus on its heading. Focus stayed on the place pressed in Chromium and fell to `body` in WebKit (cells `one-a-to-b`). The room's watch seats focus only when a visitor arrives where none stood.
   - `focus()` into the covered drawer is refused in both forms. So `useFilterPane().openAt(row)`, called while a visitor stands, has to close the visitor and focus the row after the next render.

### Glass rows: one more

5. **Let a sheet bound `motion="reduced"` fade in place as it does under Reduce Motion.**
   - Where `SheetContent.vue:234-240` now reads `useReducedMotion()`, read `motionAxis.resolved.value === "reduced"`, which covers the prop and the OS setting.
   - Add a test that a sheet bound `motion="reduced"` keeps its edge and fades.
   - With this row, atlas's two sheets get a fade in place over the drawer, without the 8 px of travel.

Rows 1 to 4 stand. Row 1 takes the template code of correction 6.
