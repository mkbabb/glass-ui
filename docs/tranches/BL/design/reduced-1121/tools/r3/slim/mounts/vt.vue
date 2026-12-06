<script setup lang="ts">
// View transitions: a list re-rank through `startViewTransition` (each row a `gl-list-item`), and a route
// change through `routeTransition` ("zoom" from a card into a page, and back by "collapse"). The probe reads
// the transition's animations and each frame's root snapshot opacity.
import { nextTick, ref } from "vue";
import { startViewTransition } from "@glass/composables/motion/core/useViewTransition";
import { routeTransition } from "@glass/composables/motion/route/useRouteTransition";
const rows = ref(["Alder", "Birch", "Cedar", "Dogwood"]);
const page = ref<"list" | "detail">("list");
const card = ref<HTMLElement | null>(null);
let last: { transitioned?: boolean } = {};
window.__m = {
    rerank: () => {
        const r = startViewTransition(() => {
            rows.value = [...rows.value].reverse();
            return nextTick();
        });
        last = { transitioned: r.transitioned };
        return last;
    },
    zoom: () => {
        routeTransition({
            nav: "zoom",
            source: card.value,
            target: () => document.querySelector<HTMLElement>("[data-route-window]"),
            mutate: async () => {
                page.value = "detail";
                await nextTick();
            },
        });
    },
    // Round 3: the zoom as an engine with the callback API and no transition types runs it (Safari 18.0 and
    // 18.1): the wrapper's type probe answers no, so it calls `startViewTransition` with a bare callback.
    zoomCb: () => {
        const supports = CSS.supports;
        CSS.supports = ((...a: [string, string?]) =>
            a[0].includes("active-view-transition-type") ? false : (supports as (...x: unknown[]) => boolean).apply(CSS, a)) as typeof CSS.supports;
        try {
            window.__m.zoom();
        } finally {
            CSS.supports = supports;
        }
    },
    back: () => {
        routeTransition({
            nav: "collapse",
            source: document.querySelector<HTMLElement>("[data-route-window]"),
            target: () => card.value,
            mutate: async () => {
                page.value = "list";
                await nextTick();
            },
        });
    },
    last: () => last,
};
</script>

<template>
    <div class="m-page" data-ready>
        <template v-if="page === 'list'">
            <ul class="m-list">
                <li v-for="r in rows" :key="r" class="m-row" :style="{ 'view-transition-name': `row-${r}`, 'view-transition-class': 'gl-list-item' }" :data-row="r">{{ r }}</li>
            </ul>
            <div ref="card" class="m-card" data-card>A card that opens a page</div>
        </template>
        <section v-else class="m-detail" data-route-window>
            <h2>The page the card opened</h2>
            <p>Its body text, at the page's size.</p>
        </section>
    </div>
</template>
