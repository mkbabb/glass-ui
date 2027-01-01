<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import { cn } from "../_shared/class-names";
import { fixedHostAttrs } from "../_shared/primitive";
import { useMenuPart } from "./context";

export interface DropdownMenuItemProps {
    disabled?: boolean;
    /** Text used by the menu's typeahead engine when slot text is not sufficient. */
    textValue?: string;
    inset?: boolean;
    class?: HTMLAttributes["class"];
}

export interface DropdownMenuItemEmits {
    /** Cancel this event to keep the menu open. */
    select: [event: Event];
}

defineOptions({ name: "DropdownMenuItem", inheritAttrs: false });

const props = withDefaults(defineProps<DropdownMenuItemProps>(), {
    disabled: false,
    inset: false,
});
const emit = defineEmits<DropdownMenuItemEmits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => fixedHostAttrs(attrs));
const ItemComp = useMenuPart("Item");

/* The row for the page the reader is on (`aria-current="page"`, or `ariaCurrent` from a
   render function) takes no choice: the menu closes as on any pick and sends no `select`,
   so a nav menu does not reload the page it is already on. */
function onSelect(event: Event): void {
    if ((attrs["aria-current"] ?? attrs.ariaCurrent) === "page") return;
    emit("select", event);
}
</script>

<template>
    <component
        data-engagement="pressed"
        :is="ItemComp"
        v-bind="forwardedAttrs"
        as="div"
        :disabled="disabled"
        :text-value="textValue"
        data-slot="menu-item"
        :data-inset="inset ? '' : undefined"
        :class="cn('menu__item interactive-item glass-menu-row', props.class)"
        @select="onSelect"
    >
        <slot />
    </component>
</template>
