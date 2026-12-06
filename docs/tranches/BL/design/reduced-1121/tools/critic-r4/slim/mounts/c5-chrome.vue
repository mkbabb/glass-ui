<script setup lang="ts">
// Critic round 4, row 07: a persistent rail named with glass's `gl-route-chrome` class (glass's own demo shell names its
// rail and footer so), crossed by glass's `routeTransition({ nav: "route" })`. `start` returns every view-transition
// animation's name, pseudo-element and duration once they exist.
import { nextTick, ref } from "vue";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
const page = ref(0);
let finished: Promise<void> | null = null;
const vt = () =>
    document.getAnimations().filter((a) => ((a.effect as KeyframeEffect | null)?.pseudoElement ?? "").startsWith("::view-transition"));
window.__m = {
    start: () =>
        new Promise((resolve) => {
            finished = routeTransition({ nav: "route", mutate: async () => { page.value++; await nextTick(); } }).finished;
            const t0 = performance.now();
            const tick = () => {
                const as = vt();
                if (as.length) return resolve({ anims: as.map((a) => `${(a as CSSAnimation).animationName}${(a.effect as KeyframeEffect).pseudoElement}@${Math.round(Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0))}`) });
                if (performance.now() - t0 > 500) return resolve({ anims: [] });
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }),
    toMid: async () => ({}),
    toEnd: async () => ({}),
    finish: async () => { await finished; return { page: page.value }; },
};
</script>

<template>
    <div class="m-page" data-ready>
        <nav class="c5-rail" style="view-transition-name: c5-rail; view-transition-class: gl-route-chrome">Rail {{ page % 2 ? "B" : "A" }}</nav>
        <section>Page {{ page }}</section>
    </div>
</template>

<style>
.c5-rail { inline-size: 200px; block-size: 48px; padding: 12px; border-radius: 12px; background: rgb(90 140 200); }
</style>
