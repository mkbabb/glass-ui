<script setup lang="ts">
import { DialogPortal } from "reka-ui";
import OverlayLayer from "./OverlayLayer.vue";

/**
 * Where a Dialog or a Sheet is drawn: the portal its contract names, and in it the layer,
 * raised while the surface is modal or over a modal one (`useOverlayLayer`). What opens
 * inside the surface is drawn in the same layer.
 */
defineOptions({ inheritAttrs: false });
defineProps<{
    to?: HTMLElement;
    forceMount?: boolean;
    /** Whether there is anything to draw. */
    present: boolean;
    raised: boolean;
}>();
</script>

<template>
    <DialogPortal :to="to" :force-mount="forceMount">
        <OverlayLayer v-if="present" :raised="raised" :to="to">
            <slot />
        </OverlayLayer>
    </DialogPortal>
</template>
