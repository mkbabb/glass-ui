<script lang="ts">
import type { Direction } from "../_shared/primitive";

export interface DropdownMenuProps {
    /** Logical reading direction for roving focus and submenu keys. */
    dir?: Direction;
    /** Whether opening the menu makes outside content inert (and locks page scroll
     *  through reka's lock). Default `false`: with a mouse the page stays operable and
     *  scrolls; on touch the open menu holds the page still. Either way, on touch a tap
     *  beside the menu closes it without pressing the page. */
    modal?: boolean;
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state when the menu is uncontrolled. */
    defaultOpen?: boolean;
    /** Grow from what was pressed: the plate lies over the glass that holds its trigger,
     *  corner on corner, and that glass is the plate; closed, it goes back into it. `side` on
     *  the content is the way it grows and `align` the corner it shares; the two offsets are
     *  not read. A trigger in a dock grows with nothing written, unless this is `false`. */
    grow?: boolean;
    /**
     * What the menu grows from and goes back into, in place of its trigger and with `grow` or
     * without: an element, a rect in viewport coordinates, or a function that finds either. It
     * still opens where its trigger or its anchor places it. It is read at the open and again at
     * the close. The element is kept away while the plate covers the whole of it, and stays where
     * it is when the plate rests beside it. One that is out of view leaves the menu to fade where it
     * stands. `null` says nothing on the page opened it: a fade in place.
     */
    origin?: OriginSource;
}

export interface DropdownMenuEmits {
    "update:open": [value: boolean];
}
</script>

<script setup lang="ts">
import { DropdownMenuRoot as RekaDropdownMenuRoot } from "reka-ui";
import { useDirection } from "../../composables/dom/useDirection";
import { provideMenuFamily } from "./context";
import { CLICK_MENU_FAMILY } from "./family-click";
import { provideGrow } from "../_shared/overlay/grow";
import type { OriginSource } from "../_shared/overlay/origin";
import { installPress } from "../../composables/motion/engage/engageMarks";

defineOptions({ name: "DropdownMenu", inheritAttrs: false });

const props = withDefaults(defineProps<DropdownMenuProps>(), {
    defaultOpen: undefined,
    /* Non-modal by default (U/B7 D-2). A modal menu takes reka's scroll lock, which
       writes `overflow: hidden` onto `body`; under a root whose overflow is not
       `visible` that makes `body` the scroll container, every sticky ancestor drops
       to its in-flow position and the menu follows its trigger off screen. An action
       menu needs neither that lock nor the inert page; on touch it holds the page
       through the root lock instead (`useOverlayOutside`). Pass `modal` for a menu that
       must make the page inert. */
    modal: false,
    open: undefined,
    grow: undefined,
});
const emit = defineEmits<DropdownMenuEmits>();
defineSlots<{ default?: () => unknown }>();
const direction = useDirection();

/* A button-anchored menu. The region-anchored menu is `ContextMenu`, a separate root,
   so this root bundles reka's DropdownMenu family alone (U/B7c C3-3). */
provideMenuFamily(CLICK_MENU_FAMILY);
provideGrow(() => props.grow, () => props.origin);

installPress();
</script>

<template>
    <RekaDropdownMenuRoot
        data-slot="menu"
        data-menu-trigger="click"
        :open="open"
        :default-open="defaultOpen ?? false"
        :dir="dir ?? direction"
        :modal="modal"
        @update:open="emit('update:open', $event)"
    >
        <slot />
    </RekaDropdownMenuRoot>
</template>
