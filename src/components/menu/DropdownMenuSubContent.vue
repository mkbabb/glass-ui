<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import type { DismissableContentEmits } from "../_shared/interaction";
import { overlayContentAttrs, useDockParticipation, useSheetWidth } from "../_shared/overlay";
import { useMenuFamily, useMenuPart } from "./context";

export interface DropdownMenuSubContentProps {
    sideOffset?: number;
    alignOffset?: number;
    class?: HTMLAttributes["class"];
}

export interface DropdownMenuSubContentEmits extends DismissableContentEmits {
    entryFocus: [event: Event];
}

defineOptions({ name: "DropdownMenuSubContent", inheritAttrs: false });

const props = withDefaults(defineProps<DropdownMenuSubContentProps>(), {
    sideOffset: 0,
    alignOffset: 0,
});
const emit = defineEmits<DropdownMenuSubContentEmits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => {
    const {
        side: _side,
        align: _align,
        loop: _loop,
        ...forwarded
    } = attrs;
    return forwarded;
});
const SubContentComp = useMenuPart("SubContent");
const PortalComp = useMenuPart("Portal");
// It leaves with its menu and takes nothing then (`_shared/overlay/leaving-popper.ts`).
const menuRoot = useMenuFamily().injectRoot();

/* A SUBMENU IS A PORTALLED ROOT TOO, and it emitted no dock stamp at all — so
   opening a submenu inside a dock-owned menu read as "the pointer left the
   dock". Same seam as its parent; the family cannot have two answers. */
const dock = useDockParticipation();
/* A dock menu's submenu at sheet width wears its menu's firm plate. */
const sheetWidth = useSheetWidth(() => menuRoot?.open.value ?? false);
const firm = computed(() => sheetWidth.value && "data-glass-dock-portal" in dock.portalAttrs.value);
const contentAttrs = computed(() =>
    overlayContentAttrs({
        role: "menu",
        slot: "menu-sub-content",
        dock: dock.portalAttrs.value,
        class: props.class,
    }),
);
</script>

<template>
    <!-- Submenus share the content portal so scroll clipping cannot hide them. -->
    <component :is="PortalComp">
        <component
            :is="SubContentComp"
            v-bind="{ ...forwardedAttrs, ...contentAttrs }"
            :side-offset="sideOffset"
            :align-offset="alignOffset"
            :avoid-collisions="true"
            :data-plate="firm ? 'firm' : undefined"
            :inert="menuRoot?.open.value ? undefined : ''"
            @escape-key-down="emit('escapeKeyDown', $event)"
            @pointer-down-outside="emit('pointerDownOutside', $event)"
            @focus-outside="emit('focusOutside', $event)"
            @interact-outside="emit('interactOutside', $event)"
            @open-auto-focus="emit('openAutoFocus', $event)"
            @close-auto-focus="emit('closeAutoFocus', $event)"
            @entry-focus="emit('entryFocus', $event)"
        >
            <slot />
        </component>
    </component>
</template>
