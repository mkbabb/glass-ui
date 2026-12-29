<script setup lang="ts">
import { computed, useAttrs, type ButtonHTMLAttributes } from "vue";
import { GripVertical } from "@lucide/vue";

import { HitArea } from "../_shared/hit/HitArea";
import { useSortableItemContext } from "./context";

defineOptions({ inheritAttrs: false });

withDefaults(defineProps<{ type?: ButtonHTMLAttributes["type"] }>(), {
    type: "button",
});

const attrs = useAttrs();
const item = useSortableItemContext();
const accessibleLabel = computed(
    () => (attrs["aria-label"] as string | undefined) ?? `Reorder ${item.label.value}`,
);
</script>

<template>
    <!-- `.glass-drag-grabbable` is the SHARED rest affordance (grab cursor +
         `touch-action: none`), composed here rather than forked (src/styles/utilities/drag.css). -->
    <button
        data-engagement="dragged"
        v-bind="attrs"
        :type="type"
        class="sortable-handle glass-drag-grabbable"
        data-sortable-handle
        data-control-target
        :disabled="item.binding.disabled.value"
        :aria-label="accessibleLabel"
    >
        <!-- A bare handle shows the grip; a slotted glyph takes its place. -->
        <slot><GripVertical class="sortable-handle__grip" aria-hidden="true" /></slot>
        <HitArea />
    </button>
</template>
