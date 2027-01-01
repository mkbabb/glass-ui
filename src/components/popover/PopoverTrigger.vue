<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import {
    HoverCardTrigger as RekaHoverCardTrigger,
    PopoverTrigger as RekaPopoverTrigger,
    Slot,
    injectPopoverRootContext,
} from "reka-ui";
import type { PrimitiveProps } from "../_shared/primitive";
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

/* The trigger names its content only while the content is open. reka's trigger writes
   `aria-controls` from its first render on: an empty value before the first open, and
   after a close the id of a panel that is no longer in the page. Its host takes the
   attribute from the element under it, whose own props win reka's merge, so the click arm
   renders that element here and states the attribute on it. */
const popoverRoot = injectPopoverRootContext(null);
const controls = computed(() =>
    popoverRoot?.open.value && popoverRoot.contentId ? popoverRoot.contentId : undefined,
);
</script>

<template>
    <RekaHoverCardTrigger
        data-engagement="disclosed"
        v-if="usesHoverRoot"
        v-bind="forwardedAttrs"
        as="button"
        :as-child="asChild"
        :class="props.class"
    >
        <slot />
    </RekaHoverCardTrigger>

    <RekaPopoverTrigger
        data-engagement="disclosed"
        v-else
        v-bind="forwardedAttrs"
        as="button"
        as-child
        :class="props.class"
    >
        <Slot v-if="asChild" :aria-controls="controls"><slot /></Slot>
        <button v-else type="button" :aria-controls="controls"><slot /></button>
    </RekaPopoverTrigger>
</template>
