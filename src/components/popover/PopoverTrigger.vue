<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import {
    HoverCardTrigger as RekaHoverCardTrigger,
    PopoverTrigger as RekaPopoverTrigger,
} from "reka-ui";
import type { PrimitiveProps } from "../_shared/primitive";
import { injectHoverCardRootContext } from "reka-ui";
import { noteControls } from "./noteKeyboard";
import { usePopoverUnion } from "./popoverContext";

export interface PopoverTriggerProps {
    /** Merge trigger behavior into one interactive child. */
    asChild?: PrimitiveProps["asChild"];
    class?: HTMLAttributes["class"];
}

defineOptions({ name: "PopoverTrigger", inheritAttrs: false });

const props = withDefaults(defineProps<PopoverTriggerProps>(), {
    asChild: false,
});
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const forwardedAttrs = computed(() => {
    const { as: _as, reference: _reference, ...forwarded } = attrs;
    return props.asChild ? forwarded : { ...forwarded, type: "button" };
});
const union = usePopoverUnion();
const usesHoverRoot = computed(() => union?.usesHoverRoot.value ?? false);

/* THE NOTE ARM's way in (U/ST G-06, noteKeyboard.ts): Tab on the trigger of an open
   hover note enters the note's first control instead of passing it by; with the note
   closed, Tab goes on as usual. */
const hoverRoot = injectHoverCardRootContext(null);
function onNoteKeydown(event: KeyboardEvent): void {
    if (event.key !== "Tab" || event.shiftKey || !usesHoverRoot.value) return;
    if (!union?.note.value || !hoverRoot?.open.value) return;
    const content = document.querySelector<HTMLElement>(`[data-popover-note="${union.noteId}"]`);
    const first = noteControls(content)[0];
    if (!first) return;
    event.preventDefault();
    first.focus();
}
</script>

<template>
    <RekaHoverCardTrigger
        v-if="usesHoverRoot"
        v-bind="forwardedAttrs"
        as="button"
        :as-child="asChild"
        :class="props.class"
        @keydown="onNoteKeydown"
    >
        <slot />
    </RekaHoverCardTrigger>

    <RekaPopoverTrigger
        v-else
        v-bind="forwardedAttrs"
        as="button"
        :as-child="asChild"
        :class="props.class"
    >
        <slot />
    </RekaPopoverTrigger>
</template>
