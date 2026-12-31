<script setup lang="ts">
import { type HTMLAttributes, getCurrentInstance, vShow } from "vue";
import { cn } from "../_shared/class-names";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();

// Markup from a server says that `v-show` or an inline `display: none` hides the header, so a
// bottom sheet's first frame keeps the grip's row. In a browser the sheet says it
// (`SheetContent.vue`).
const self = typeof document === "undefined" ? getCurrentInstance() : null;
const unshown =
    self?.vnode.dirs?.some(({ dir, value }) => dir === vShow && !value) ||
    /(?<![-\w])display"?:\s*"?none/.test(JSON.stringify(self?.attrs.style ?? ""));
</script>

<template>
    <!-- Layout is authored in `dialog/styles.css` off the named space rungs; the
         `sm:`-gated alignment flip is gone (a per-viewport alignment flip is on no
         series) and so is the `gap-y-1.5` literal. -->
    <div
        data-slot="dialog-header"
        :data-unshown="unshown ? '' : undefined"
        :class="cn(props.class)"
    >
        <slot />
    </div>
</template>
