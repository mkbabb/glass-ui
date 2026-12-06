<script setup lang="ts">
// Round 3: glass's `routeTransition({ nav: "route" })` (fourier's call) over a page with nothing named, beside
// c2-named's `route`, which has one unclocked named group. `route` reads the root's old image each frame and
// when the transition finishes.
import { nextTick, ref } from "vue";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
import { frames, pseudo, vtActive, vtAnims } from "./frames";
const page = ref(0);
const P = ["opacity", "mix-blend-mode"];
window.__m = {
    route: async () => {
        const reading = frames(() => ({ active: vtActive(), rootOld: pseudo("::view-transition-old(root)", P), anims: vtAnims() }), 400);
        await new Promise((r) => setTimeout(r, 40));
        const t0 = performance.now();
        let finishedAt = -1;
        void routeTransition({
            nav: "route",
            mutate: async () => {
                page.value++;
                await nextTick();
            },
        }).finished.then(() => (finishedAt = +(performance.now() - t0).toFixed(1)));
        const rows = await reading;
        return { finishedAt, rows };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-card">Page {{ page }}, with words that change</div>
    </div>
</template>
