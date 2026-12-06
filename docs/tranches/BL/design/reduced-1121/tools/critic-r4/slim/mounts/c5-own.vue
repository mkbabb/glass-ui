<script setup lang="ts">
// Critic round 4, row 07: a page's own rule for a named picture that moves (a rise, written with no
// reduced-motion guard), crossed by glass's `startViewTransition`. `start` holds the transition's animations at
// their first frame, `toMid` at their middle, `toEnd` at their last; each returns the new picture's computed
// translate and opacity, and the animations running on it.
import { nextTick, ref } from "vue";
import { startViewTransition } from "@glass/composables/motion/core/useViewTransition";
const page = ref(0);
let finished: Promise<void> | null = null;
const vt = () =>
    document.getAnimations().filter((a) => ((a.effect as KeyframeEffect | null)?.pseudoElement ?? "").startsWith("::view-transition"));
const twoFrames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const read = () => {
    const n = getComputedStyle(document.documentElement, "::view-transition-new(c5-card)");
    return {
        translate: n.translate,
        opacity: n.opacity,
        anims: vt().map((a) => `${(a as CSSAnimation).animationName}${(a.effect as KeyframeEffect).pseudoElement}@${Math.round(Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0))}`),
    };
};
const hold = async (at: (end: number) => number) => {
    for (const a of vt()) a.currentTime = at(Number((a.effect as KeyframeEffect).getComputedTiming().endTime ?? 0));
    await twoFrames();
    return read();
};
window.__m = {
    start: () =>
        new Promise((resolve) => {
            const r = startViewTransition(async () => {
                page.value++;
                await nextTick();
            });
            finished = r.finished;
            const t0 = performance.now();
            const tick = () => {
                const as = vt();
                if (as.length) {
                    for (const a of as) {
                        a.pause();
                        a.currentTime = 0;
                    }
                    void twoFrames().then(() => resolve({ transitioned: r.transitioned, ...read() }));
                    return;
                }
                if (performance.now() - t0 > 500) return resolve({ transitioned: r.transitioned, anims: [] });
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
        return { page: page.value };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="c5-card">Card {{ page }}</div>
    </div>
</template>

<style>
.c5-card {
    inline-size: 220px;
    block-size: 120px;
    padding: 16px;
    border-radius: 16px;
    background: rgb(200 120 90);
    view-transition-name: c5-card;
}
/* The page's own rule for its card's pictures: a rise, unlayered, with no reduced-motion guard. */
::view-transition-new(c5-card) {
    animation: c5-rise 300ms ease both;
}
::view-transition-old(c5-card) {
    animation: c5-sink 300ms ease both;
}
@keyframes c5-rise {
    from {
        translate: 0 40px;
        opacity: 0;
    }
}
@keyframes c5-sink {
    to {
        translate: 0 -40px;
        opacity: 0;
    }
}
</style>
