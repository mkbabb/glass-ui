<script setup lang="ts">
// Critic round 4, row 07: c3-strip with its header left unnamed (no view-transition-name, no z-index), so its glass
// rides the root's pictures; the wrapper and its later sibling as in c3-strip.
// - A header named for good, positioned with a z-index of its own (fourier's `.app-header`), holding a glass
//   surface over a ground with detail behind it.
// - A named wrapper with no z-index whose z-indexed child overlaps a later positioned sibling.
// Only the body below changes on the route. `start` runs glass's `routeTransition({ nav: "route" })` and, once
// its animations exist, holds them at their first frame; `toEnd` holds them at their last; `finish` lets them
// end and waits two frames. The probe screenshots the header's glass and the overlap at each hold, and before
// and after.
import { nextTick, ref } from "vue";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
const page = ref(0);
let finished: Promise<void> | null = null;
const marked = () => document.documentElement.hasAttribute("data-glass-view-transition");
const vt = () =>
    document.getAnimations().filter((a) => ((a.effect as KeyframeEffect | null)?.pseudoElement ?? "").startsWith("::view-transition"));
const twoFrames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const names = () => ({
    hdr: getComputedStyle(document.querySelector(".c3-hdr")!).viewTransitionName,
    wrap: getComputedStyle(document.querySelector(".c3-wrap")!).viewTransitionName,
});
window.__m = {
    start: () =>
        new Promise((resolve) => {
            finished = routeTransition({
                nav: "route",
                mutate: async () => {
                    page.value++;
                    await nextTick();
                },
            }).finished;
            const t0 = performance.now();
            const tick = () => {
                const as = vt();
                if (as.length) {
                    for (const a of as) {
                        a.pause();
                        a.currentTime = 0;
                    }
                    void twoFrames().then(() =>
                        resolve({ held: as.map((a) => (a as CSSAnimation).animationName + (a.effect as KeyframeEffect).pseudoElement), marked: marked(), names: names() }),
                    );
                    return;
                }
                if (performance.now() - t0 > 500) return resolve({ held: [], marked: marked(), names: names() });
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }),
    toMid: async () => {
        for (const a of vt()) {
            const end = Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0);
            a.currentTime = end / 2;
        }
        await twoFrames();
        return { held: vt().length, marked: marked() };
    },
    toEnd: async () => {
        for (const a of vt()) {
            const end = Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0);
            a.currentTime = Math.max(0, end - 0.5);
        }
        await twoFrames();
        return { held: vt().length, marked: marked() };
    },
    finish: async () => {
        for (const a of vt()) a.finish();
        await finished;
        await twoFrames();
        return { marked: marked(), names: names(), page: page.value };
    },
};
</script>

<template>
    <div class="c3-ground" data-ready>
        <header class="c3-hdr"><div class="glass-floating c3-glass">Header</div></header>
        <div class="c3-wrap"><div class="c3-child"></div></div>
        <div class="c3-sib"></div>
        <section class="c3-body">Page {{ page }}, its words changed on each route</section>
    </div>
</template>

<style>
.c3-ground {
    min-height: 100vh;
    background: repeating-linear-gradient(90deg, rgb(210 30 30) 0 6px, rgb(30 30 210) 6px 12px);
}
.c3-hdr {
    position: relative;
    display: flex;
    padding: 16px;
}
.c3-glass {
    inline-size: 320px;
    block-size: 56px;
    border-radius: 16px;
    color: transparent;
}
.c3-wrap {
    position: relative;
    inline-size: 120px;
    block-size: 60px;
    margin: 16px;
    view-transition-name: c3-wrap;
}
.c3-child {
    position: absolute;
    inset: 0;
    z-index: 2;
    background: rgb(0 160 0);
}
.c3-sib {
    position: relative;
    z-index: 1;
    inline-size: 120px;
    block-size: 60px;
    margin: -76px 0 0 76px;
    background: rgb(230 200 0);
}
.c3-body {
    margin: 24px 16px;
    padding: 12px;
    background: white;
    color: black;
    inline-size: 400px;
}
</style>
