<script setup lang="ts">
// Critic round 3, row 07: a page's own `document.startViewTransition` (a named card) begun while a transition
// glass started is still running its update (held 300 ms). `run` reads, every frame: the mark on <html>, the
// card's computed name, whether the card has a group, and the transitions' animations.
import { ref } from "vue";
import { startViewTransition } from "@glass/composables/motion/core/useViewTransition";
import { frames, pseudo, vtAnims } from "./frames";
const page = ref(0);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
type VT = { finished: Promise<void> };
window.__m = {
    run: async () => {
        const card = document.querySelector<HTMLElement>(".c3-card")!;
        const reading = frames(
            () => ({
                marked: document.documentElement.hasAttribute("data-glass-view-transition"),
                cardName: getComputedStyle(card).viewTransitionName,
                cardGroup: pseudo("::view-transition-group(c3-card)", ["width"]),
                anims: vtAnims(),
            }),
            600,
        );
        await sleep(40);
        let release!: () => void;
        const held = new Promise<void>((r) => (release = r));
        const t0 = performance.now();
        let glassDone = -1;
        let ownDone = -1;
        void startViewTransition(async () => {
            await held;
        }).finished.then(() => (glassDone = +(performance.now() - t0).toFixed(1)));
        await sleep(60);
        const ownAt = +(performance.now() - t0).toFixed(1);
        void (document as unknown as { startViewTransition: (f: () => void) => VT })
            .startViewTransition(() => {
                page.value++;
            })
            .finished.then(() => (ownDone = +(performance.now() - t0).toFixed(1)));
        setTimeout(release, 300);
        const rows = await reading;
        return { ownAt, ownDone, glassDone, rows };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-card c3-card">Card {{ page }}</div>
    </div>
</template>

<style>
.c3-card {
    view-transition-name: c3-card;
    background: rgb(120 140 200 / 0.45);
}
</style>
