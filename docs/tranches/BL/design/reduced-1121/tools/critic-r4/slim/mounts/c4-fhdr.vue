<script setup lang="ts">
// Round 4, row 07: fourier's header as it ships (AppDock.vue): named for good, positioned with a z-index, its
// own rules for its pictures under a `route` (old not shown, new and group not animated), holding a glass
// surface whose width differs between the two pages. `start`, `toMid`, `toEnd` and `finish` hold glass's
// `routeTransition({ nav: "route" })` as c3-strip does; the probe shoots the header at each hold.
import { nextTick, ref } from "vue";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
const page = ref(0);
let finished: Promise<void> | null = null;
const marked = () => document.documentElement.hasAttribute("data-glass-view-transition");
const vt = () =>
    document.getAnimations().filter((a) => ((a.effect as KeyframeEffect | null)?.pseudoElement ?? "").startsWith("::view-transition"));
const twoFrames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const pics = () => {
    const html = document.documentElement;
    const o = getComputedStyle(html, "::view-transition-old(app-header)");
    const n = getComputedStyle(html, "::view-transition-new(app-header)");
    return { oldDisplay: o.display, oldAnim: o.animationName, newAnim: n.animationName, newOpacity: n.opacity };
};
const hold = async (at: (end: number) => number) => {
    for (const a of vt()) a.currentTime = at(Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0));
    await twoFrames();
    return { held: vt().length, marked: marked(), pics: pics() };
};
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
                        resolve({ held: as.map((a) => (a as CSSAnimation).animationName + (a.effect as KeyframeEffect).pseudoElement), marked: marked(), pics: pics() }),
                    );
                    return;
                }
                if (performance.now() - t0 > 500) return resolve({ held: [], marked: marked(), pics: pics() });
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }),
    toMid: () => hold((end) => end / 2),
    toEnd: () => hold((end) => Math.max(0, end - 0.5)),
    finish: async () => {
        for (const a of vt()) a.finish();
        await finished;
        await twoFrames();
        return { marked: marked(), page: page.value };
    },
};
</script>

<template>
    <div class="c4-ground" data-ready>
        <header class="c4-hdr"><div class="glass-floating c4-dock" :style="{ inlineSize: page % 2 ? '420px' : '260px' }">Dock</div></header>
        <section class="c4-body">Page {{ page }}, its words changed on each route</section>
    </div>
</template>

<style>
.c4-ground {
    min-height: 100vh;
    background: repeating-linear-gradient(90deg, rgb(210 30 30) 0 6px, rgb(30 30 210) 6px 12px);
}
.c4-hdr {
    position: relative;
    z-index: 30;
    display: flex;
    padding: 16px;
    view-transition-name: app-header;
}
.c4-dock {
    block-size: 56px;
    border-radius: 16px;
    color: transparent;
}
.c4-body {
    margin: 24px 16px;
    padding: 12px;
    background: white;
    color: black;
    inline-size: 400px;
}
/* fourier's rules, as AppDock.vue ships them (unscoped, unlayered). */
html:active-view-transition-type(route)::view-transition-group(app-header) {
    animation: none;
}
html:active-view-transition-type(route)::view-transition-old(app-header) {
    display: none;
}
html:active-view-transition-type(route)::view-transition-new(app-header) {
    animation: none;
}
@supports not selector(:active-view-transition-type(route)) {
    ::view-transition-group(app-header) {
        animation: none;
    }
    ::view-transition-old(app-header) {
        display: none;
    }
    ::view-transition-new(app-header) {
        animation: none;
    }
}
</style>
