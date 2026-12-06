<script setup lang="ts">
// Critic round 2, row 07: a page's own `document.startViewTransition` with one translucent named element whose
// text changes, and no clock of its own. `run` reads the named group's two images and the root's each frame,
// and when the transition finishes. `route` runs glass's `routeTransition({ nav: "route" })` (fourier's call,
// no window named) and reads the same.
import { nextTick, ref } from "vue";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
import { frames, pseudo, vtActive, vtAnims } from "./frames";
const page = ref(0);
type VT = { finished: Promise<void> };
const P = ["opacity", "mix-blend-mode"];
const read = () => ({
    active: vtActive(),
    // A group the transition made has the box the UA gives it; one it did not make reads `auto`.
    cardGroup: pseudo("::view-transition-group(c2-card)", ["width"]),
    cardOld: pseudo("::view-transition-old(c2-card)", P),
    cardNew: pseudo("::view-transition-new(c2-card)", P),
    rootOld: pseudo("::view-transition-old(root)", P),
    anims: vtAnims(),
});
async function measure(start: () => Promise<void>) {
    const reading = frames(read, 400);
    await new Promise((r) => setTimeout(r, 40));
    const t0 = performance.now();
    let finishedAt = -1;
    void start().then(() => (finishedAt = +(performance.now() - t0).toFixed(1)));
    const rows = await reading;
    return { finishedAt, rows };
}
window.__m = {
    run: () =>
        measure(() =>
            (document as unknown as { startViewTransition: (f: () => void) => VT }).startViewTransition(() => {
                page.value++;
            }).finished,
        ),
    route: () =>
        measure(
            () =>
                routeTransition({
                    nav: "route",
                    mutate: async () => {
                        page.value++;
                        await nextTick();
                    },
                }).finished,
        ),
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-card c2-card">Page {{ page }}, with words that change</div>
    </div>
</template>

<style>
.c2-card {
    view-transition-name: c2-card;
    background: rgb(120 140 200 / 0.45);
}
</style>
