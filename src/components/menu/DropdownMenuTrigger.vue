<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import { injectDropdownMenuRootContext } from "reka-ui";
import type { PrimitiveProps } from "../_shared/primitive";
import { fixedHostAttrs } from "../_shared/primitive";
import { cn } from "../_shared/class-names";
import { isMac } from "../../composables/keyboard/useKeyboardShortcuts";
import { useMenuFamily } from "./context";

export type DropdownMenuTriggerAction = "click" | "pointerdown";

export interface DropdownMenuTriggerProps {
    /** Merge trigger behavior into one interactive child. */
    asChild?: PrimitiveProps["asChild"];
    disabled?: boolean;
    /** Open on pointerdown for dock controls while preserving keyboard click. */
    action?: DropdownMenuTriggerAction;
    class?: HTMLAttributes["class"];
}

defineOptions({ name: "DropdownMenuTrigger", inheritAttrs: false });

const props = withDefaults(defineProps<DropdownMenuTriggerProps>(), {
    action: "click",
    asChild: false,
    disabled: false,
});
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => {
    const forwarded = fixedHostAttrs(attrs);
    return props.asChild ? forwarded : { ...forwarded, type: "button" };
});
const family = useMenuFamily();
const TriggerComp = family.parts.Trigger;
const root = injectDropdownMenuRootContext(null);

let suppressTrailingClick = false;

function onPointerDown(event: PointerEvent): void {
    if (
        props.action !== "pointerdown" ||
        family.trigger !== "click" ||
        !root ||
        props.disabled ||
        event.button !== 0 ||
        event.ctrlKey
    )
        return;

    suppressTrailingClick = true;
    root.onOpenToggle();
    if (root.open.value) event.preventDefault();
}

/* A CONTEXT MENU OPENS FROM THE KEYBOARD. Shift+F10 is the key for it, and macOS sends no
   `contextmenu` for it (nor for a PC keyboard's menu key), so the trigger sends the same
   event the pointer does, at the foot of the element that has focus: the menu opens there,
   and a handler the site has on `contextmenu` hears it too. */
function onKeydown(event: KeyboardEvent): void {
    if (family.trigger !== "context" || props.disabled || event.defaultPrevented) return;
    const asks = (event.key === "F10" && event.shiftKey) || (isMac && event.key === "ContextMenu");
    if (!asks || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    const from = event.target as HTMLElement;
    const box = from.getBoundingClientRect();
    from.dispatchEvent(
        new MouseEvent("contextmenu", {
            bubbles: true,
            cancelable: true,
            composed: true,
            clientX: box.left,
            clientY: box.bottom,
        }),
    );
}

function onClickCapture(event: MouseEvent): void {
    if (!suppressTrailingClick) return;
    suppressTrailingClick = false;
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopImmediatePropagation();
}
</script>

<template>
    <component
        data-engagement="disclosed"
        :is="TriggerComp"
        v-bind="forwardedAttrs"
        as="button"
        :as-child="asChild"
        :disabled="disabled"
        :class="cn('menu__trigger', props.class)"
        data-slot="menu-trigger"
        @keydown="onKeydown"
        @pointerdown.capture="onPointerDown"
        @pointercancel.capture="suppressTrailingClick = false"
        @click.capture="onClickCapture"
    >
        <slot />
    </component>
</template>
