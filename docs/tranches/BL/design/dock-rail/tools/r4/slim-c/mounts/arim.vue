<script setup lang="ts">
// The critic's host-rule rim page: two border rims, each in a rounded 56 px host, whose value
// the page sets at once through window.__ar.set(v) (a route's reset or a re-measure, with no
// wheel or touch). The first carries atlas's DockProgressRim rules as atlas ships them, an
// unlayered `transition: opacity` on the rim's own root; the second carries none.
import { ref } from "vue";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";

const value = ref(0.2);
(window as unknown as { __ar: unknown }).__ar = {
    set: (v: number) => {
        value.value = v;
    },
};
</script>

<template>
    <div class="ar-page" data-ready>
        <div class="ar-host">
            <ScrollProgressRim class="dock-progress-rim" edge="border" :value="value" data-testid="ar-atlas" />
        </div>
        <div class="ar-host">
            <ScrollProgressRim edge="border" :value="value" data-testid="ar-plain" />
        </div>
    </div>
</template>

<style>
.ar-page {
    display: grid;
    gap: 24px;
    padding: 48px;
}
.ar-host {
    position: relative;
    block-size: 56px;
    border-radius: 9999px;
}
/* atlas's DockProgressRim.vue, as it ships its rules (unlayered). */
.dock-progress-rim {
    --scroll-progress-rim-ink: var(--hero-ink, var(--foreground));
    --scroll-progress-rim-stroke: 1.5px;
    transition: opacity var(--spring-present-duration) var(--ease-out);
}
@media (prefers-reduced-motion: reduce) {
    .dock-progress-rim {
        transition: none;
    }
}
</style>
