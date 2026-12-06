<script setup lang="ts">
// Critic round 2, row 07: keyframes' page change as it ships (demo/app/transition/useSceneTransition.ts and
// App.vue, origin/master fae4b7c4). Under Reduce Motion it is a native view transition typed `kf-page`, every
// element unnamed, the new page's image held at 0 and faded in by WAAPI over 160 ms on `--ease-out` once the
// transition is ready, the old one left at full strength beneath it. With motion it is typed `lateral kf-page`.
// `run` reads both root snapshots each frame.
import { nextTick, ref } from "vue";
import { frames, pseudo, vtActive, vtAnims } from "./frames";
const page = ref(0);
type VT = { ready: Promise<void>; finished: Promise<void> };
type Doc = Document & { startViewTransition: (a: unknown) => VT };
const PROPS = ["opacity", "mix-blend-mode"];
window.__m = {
    run: async () => {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const types = reduced ? ["kf-page"] : ["lateral", "kf-page"];
        const typed = CSS.supports("selector(:active-view-transition-type(kf-page))");
        const reading = frames(
            () => ({
                active: vtActive(),
                old: pseudo("::view-transition-old(root)", PROPS),
                new: pseudo("::view-transition-new(root)", PROPS),
                anims: vtAnims(),
            }),
            420,
        );
        await new Promise((r) => setTimeout(r, 40));
        const update = async () => {
            page.value++;
            await nextTick();
        };
        const doc = document as Doc;
        const t0 = performance.now();
        const vt = typed ? doc.startViewTransition({ update, types }) : doc.startViewTransition(update);
        if (reduced) {
            void vt.ready.then(() => {
                const ease = getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim() || "ease-out";
                document.documentElement.animate([{ opacity: 0 }, { opacity: 1 }], {
                    pseudoElement: "::view-transition-new(root)",
                    duration: 160,
                    easing: ease,
                    fill: "both",
                });
            });
        }
        let finishedAt = -1;
        void vt.finished.then(() => (finishedAt = +(performance.now() - t0).toFixed(1)));
        const rows = await reading;
        return { typed, reduced, finishedAt, rows };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-card c2-kf-card">Scene {{ page }}</div>
        <div class="m-box">A dock the two scenes share</div>
    </div>
</template>

<style>
.c2-kf-card {
    background: rgb(160 110 200 / 0.7);
}
@media (prefers-reduced-motion: reduce) {
    :root:active-view-transition-type(kf-page) * {
        view-transition-name: none !important;
    }
    :root:active-view-transition-type(kf-page)::view-transition-new(root) {
        opacity: 0;
    }
}
</style>
