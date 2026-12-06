<script setup lang="ts">
// Critic round 1, row 07: daraksha's dress crossing as it ships (src/veil/film/film.css and Layer.vue's
// `dissolve`, origin/master 2ae018b): a native startViewTransition under Reduce Motion with
// [data-veil-swap="place"], a fixed film layer named `film`, the root pair's own fades let through by an
// `!important` in `@layer base`.
import { ref } from "vue";
const page = ref(0);
window.__m = {
    swap: () => {
        const html = document.documentElement;
        html.dataset.veilSwap = "place";
        const vt = (document as unknown as { startViewTransition: (f: () => void) => { finished: Promise<void> } }).startViewTransition(() => {
            page.value++;
        });
        void vt.finished.finally(() => delete html.dataset.veilSwap);
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-card" data-card>Page {{ page }}</div>
        <div class="vd-film" data-film>film</div>
    </div>
</template>

<style>
.vd-film {
    position: fixed;
    inset: auto 0 0 auto;
    inline-size: 120px;
    block-size: 80px;
    background: rgb(200 30 30 / 0.8);
    view-transition-name: film;
}
:root[data-veil-swap]::view-transition-group(*) {
    animation-duration: 377ms;
}
:root[data-veil-swap]::view-transition-old(*) {
    display: none;
}
:root[data-veil-swap]::view-transition-new(*) {
    animation: none;
}
:root[data-veil-swap="place"]::view-transition-image-pair(root) {
    isolation: isolate;
}
:root[data-veil-swap="place"]::view-transition-old(root) {
    display: block;
    animation: vd-out 377ms cubic-bezier(0.4, 0, 0.2, 1) both;
    mix-blend-mode: plus-lighter;
}
:root[data-veil-swap="place"]::view-transition-new(root) {
    animation: vd-in 377ms cubic-bezier(0.4, 0, 0.2, 1) both;
    mix-blend-mode: plus-lighter;
}
@layer base {
    @media (prefers-reduced-motion: reduce) {
        :root[data-veil-swap="place"]::view-transition-old(root) {
            animation: vd-out 377ms cubic-bezier(0.4, 0, 0.2, 1) both !important;
        }
        :root[data-veil-swap="place"]::view-transition-new(root) {
            animation: vd-in 377ms cubic-bezier(0.4, 0, 0.2, 1) both !important;
        }
    }
}
@keyframes vd-out {
    to {
        opacity: 0;
    }
}
@keyframes vd-in {
    from {
        opacity: 0;
    }
}
</style>
