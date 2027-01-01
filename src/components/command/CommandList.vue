<script setup lang="ts">
import { computed, inject, onMounted, ref, useAttrs } from "vue";
import { unrefElement } from "@vueuse/core";
import {
    ComboboxContent as RekaComboboxContent,
    injectComboboxRootContext,
    injectDialogRootContext,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { provideRowList } from "../_shared/menu/rowList";
import { useDockParticipation, useOverlayLayer } from "../_shared/overlay";
import type { FocusOutsideEvent, PointerDownOutsideEvent } from "../_shared/interaction";
import type { ComboboxListEmits } from "../_shared/selection";
import { COMMAND_STANDS } from "./register";
import type { CommandListProps } from "./types";

/* ESCAPE IS THE LAYER'S. This component used to hold a provide/inject channel back to
 * CommandDialog whose only job was calling `dismiss()` on Escape — a second
 * dismissal path racing the dismissable layer reka already mounts, in a component
 * that is itself inside reka's Dialog. It is gone, with `dialogContext.ts`. The list
 * takes its Escape before the page's listeners and closes through the combobox root,
 * the channel reka's own dismissal uses, so a CommandDialog's host still closes the
 * dialog (`_shared/overlay/layer.ts`). `escapeKeyDown` is still emitted first, so a
 * consumer that wants to intervene calls `preventDefault()` on the real event. */
defineOptions({ name: "CommandList", inheritAttrs: false });

const props = withDefaults(defineProps<CommandListProps>(), { surface: "glass" });
const emit = defineEmits<ComboboxListEmits>();
const attrs = useAttrs();
const forwardedAttrs = computed(() => ({ ...attrs }));
provideRowList();

/* The third stampless surface (with the hint and the submenu). A dock-anchored
   command palette's own list read as foreign DOM to the dock's click-away, so
   scrolling the list could collapse the dock under it. */
const dock = useDockParticipation();

/* A palette inside a dialog closes with the dialog, and reka unmounts a closed combobox's
   list at once, so the rows left in the dialog's first exit frame and the plate fell to
   its input. Once the dialog it sits in has closed, the list stays mounted, and the
   dialog's own exit takes it away with the plate. */
const dialogRoot = injectDialogRootContext(null);
const leaving = computed(() => (dialogRoot ? !dialogRoot.open.value : false));

/* A palette opens with its chosen row in view. reka scrolls to that row when the palette
   itself opens, but a list that mounts already open (a CommandDialog's palette, an inline
   one) first scrolls its FIRST row into view as its rows register, then highlights the
   chosen row without a scroll. So in the frame it first paints, after reka's mount work,
   the list brings the checked row inside its padding at the nearest edge: no animation,
   no focus moved, and no scroll but its own. */
const listRef = ref();
const comboboxRoot = injectComboboxRootContext(null);

/* THE PAGE STAYS READABLE BESIDE THE LIST. reka marks everything outside an open combobox
   `aria-hidden`, and an inline palette is open for as long as it is on the page, so a
   screen reader lost the rest of the page. A dialog that holds a palette hides the page
   itself. reka's list watches the root's element for this and only this; given one that is
   not a ref, it hides nothing, and every other reader of the element still has it. */
if (comboboxRoot) {
    const root = comboboxRoot.parentElement;
    comboboxRoot.parentElement = {
        get value() {
            return root.value;
        },
    } as typeof root;
}

/* The list is named by its field, unless the site names it. */
const listName = computed(() => {
    if (attrs["aria-label"] || attrs["aria-labelledby"]) return undefined;
    const input = comboboxRoot?.inputElement.value;
    return input?.getAttribute("aria-label") || input?.labels?.[0]?.textContent?.trim() || input?.placeholder || undefined;
});
/* A PALETTE THAT STANDS IN THE PAGE KEEPS ITS LIST. reka takes a press beside the list, and
 * the focus a Sheet moves as it opens, for a dismissal; the list then left the page and only
 * typing brought it back. The site's listeners hear both first. Escape and a pick do close
 * it, and `update:open` says so, but its rows stay where they stand. Inside a Sheet, a Dialog
 * or a Popover, Escape closes that one, and at the first press. */
const stands = inject(COMMAND_STANDS, () => false);
function onInteractOutside(event: PointerDownOutsideEvent | FocusOutsideEvent): void {
    emit("interactOutside", event);
    if (stands()) event.preventDefault();
}
const layer = useOverlayLayer({
    role: "menu",
    raised: () => false,
    stands,
    open: () => comboboxRoot?.open.value ?? false,
    element: () => unrefElement(listRef),
    emit: (event) => emit("escapeKeyDown", event),
    outside: (event) => {
        emit("pointerDownOutside", event);
        onInteractOutside(event);
    },
    close: () => comboboxRoot?.onOpenChange(false),
});
onMounted(() => {
    requestAnimationFrame(() => {
        const list = unrefElement(listRef);
        if (list instanceof HTMLElement && list.isConnected) revealChecked(list);
    });
});

function revealChecked(list: HTMLElement): void {
    const row = list.querySelector<HTMLElement>('[role="option"][data-state="checked"]');
    const box = list.getBoundingClientRect();
    if (!row || !box.height || !list.offsetHeight) return;
    // An entrance may scale the list while it mounts; its scroll is in its own pixels.
    const scale = box.height / list.offsetHeight;
    const style = getComputedStyle(list);
    const rect = row.getBoundingClientRect();
    const above = (rect.top - box.top) / scale - parseFloat(style.paddingTop);
    const below = (rect.bottom - box.bottom) / scale + parseFloat(style.paddingBottom);
    if (above < 0) list.scrollTop += above;
    else if (below > 0) list.scrollTop += below;
}
</script>

<template>
    <!-- The list is the scroll port and the fade port, one element: the feather lies over
       its own pad (styles.css), and the rows pass under it. The `role="presentation"`
       wrapper div that used to sit inside is gone: it named nothing, and an extra
       node between a listbox and its options is a node the a11y tree has to walk. -->
    <RekaComboboxContent
        ref="listRef"
        :aria-label="listName"
        v-bind="{ ...forwardedAttrs, ...dock.portalAttrs.value }"
        data-slot="command-list"
        :disable-outside-pointer-events="false"
        :force-mount="leaving || stands() || undefined"
        :data-surface="props.surface"
        :class="cn('command__list fading-scroll fading-scroll--y', props.class)"
        @escape-key-down="layer.onEscapeKeyDown"
        @pointer-down-outside="emit('pointerDownOutside', $event)"
        @focus-outside="emit('focusOutside', $event)"
        @interact-outside="onInteractOutside"
    >
        <slot />
    </RekaComboboxContent>
</template>
