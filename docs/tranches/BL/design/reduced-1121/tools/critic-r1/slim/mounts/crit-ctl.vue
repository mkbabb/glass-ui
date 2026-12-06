<script setup lang="ts">
// Critic round 1, row 06: a utility-layer travel on two of the control family (a toggle item and an
// .interactive-item) and on a plain box. Under Reduce Motion the fallback layer holds each still on the
// base; the family's `transition-duration: revert-layer` reopens the utilities layer's clock.
import { ref } from "vue";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const on = ref(false);
window.__m = { move: () => (on.value = true) };
</script>

<template>
    <div class="m-page m-col" data-ready>
        <ToggleGroup type="single" aria-label="Arrangement">
            <ToggleGroupItem value="a" data-tg="a" class="cu-move" :class="{ 'cu-on': on }">By date</ToggleGroupItem>
            <ToggleGroupItem value="b" data-tg="b">By source</ToggleGroupItem>
        </ToggleGroup>
        <div class="interactive-item cu-move m-box" data-ii :class="{ 'cu-on': on }">A row</div>
        <div class="cu-move m-box" data-plain :class="{ 'cu-on': on }">A plain box</div>
    </div>
</template>

<style>
/* As a utility class does (Tailwind's `transition-transform duration-300 translate-y-6`). */
@layer utilities {
    .cu-move {
        transition-property: translate;
        transition-duration: 300ms;
        transition-timing-function: linear;
    }
    .cu-move.cu-on {
        translate: 0 24px;
    }
}
</style>
