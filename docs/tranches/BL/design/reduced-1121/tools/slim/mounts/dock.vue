<script setup lang="ts">
// The reduced-motion lane's copy of the dock-rail round-17 critic's pdock mount (fourier's dock shape), with
// one param more: ps=<box-shadow>, a site's own unlayered rule on `.glass-dock .dock-plate`. The critic's:
//   vs=<box-shadow>  the site's own `:style` on GlassDock (`box-shadow: <vs>`), as a site
//                    writes `<GlassDock style="box-shadow: …">`; the root takes it through
//                    its attributes, so Vue writes it on each render of the dock;
//   vf=<filter>      the site's own `:style` on the trailing persistent seat (`filter: <vf>`).
// Either may end in `!important`, which Vue writes as the declaration's priority.
// fourier's AppDock shape: a centred collapsing horizontal pill with a trailing persistent
// seat (`#persistent-end`) and a border rim teleported into the dock's own box, plus a
// leading persistent seat. With fold=1 the dock is fixed over a 3000 px page, the rim reads
// the page's scroll, and a scroll down of more than 24 px folds the open dock, as AppDock
// does. Two site seats sit in the run:
//   [data-site-fade]  a site's unlayered `transition: opacity 144ms linear`;
//   .hd-name          daraksha HeadDock's name seat (a tab), with its unlayered reduced
//                     transition (background, colour, opacity at 144 ms) and its base-layer
//                     `transition-duration: 144ms !important`.
// run=marked puts `aria-current` on the first seat, so the run is marked. (The critic's copy:
// stripes=1 paints a striped page behind the dock, so its backdrop has something to blur.)
// veil=1 (round 4): daraksha's veil as it ships (src/veil/veil.css, origin/master 2ae018b), the
// state a film sets while it plays: the plate and the two seat regions at opacity 0 on their
// own 233 ms fade, and the dock's shadow off.
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";
import { Box, Home, Layers, Palette, Sparkles, Type, User } from "@lucide/vue";

const q = new URLSearchParams(location.search);
const marked = q.get("run") === "marked";
const fold = q.get("fold") === "1";
const stripes = q.get("stripes") === "1";
const veil = q.get("veil") === "1";
const vs = q.get("vs");
const vf = q.get("vf");
const dockStyle = vs ? `box-shadow: ${vs}` : undefined;
const ps = q.get("ps");
if (ps) {
    const tag = document.createElement("style");
    tag.textContent = `.glass-dock .dock-plate { box-shadow: ${ps}; }`;
    document.head.append(tag);
}
const seatStyle = vf ? `filter: ${vf}` : undefined;
const SEATS = [
    { id: "a", title: "Surfaces", icon: Layers },
    { id: "b", title: "Colour", icon: Palette },
    { id: "c", title: "Type", icon: Type },
    { id: "d", title: "Objects", icon: Box },
];
const d = useTemplateRef<InstanceType<typeof GlassDock>>("d");
const host = ref<HTMLElement | null>(null);
const faded = ref(false);
const dimmed = ref(false);
const scrolled = ref(0.6);
let foldFrom = 0;
const read = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    scrolled.value = max > 0 ? scrollY / max : 0;
    const dock = d.value;
    if (!dock?.expanded || scrollY < foldFrom) foldFrom = scrollY;
    else if (scrollY - foldFrom > 24) dock.collapse();
};
const rimValue = computed(() => scrolled.value);
(window as unknown as { __pd: unknown }).__pd = {
    expand: () => d.value?.expand(),
    collapse: () => d.value?.collapse(),
    fade: (on: boolean) => {
        faded.value = on;
    },
    dim: (on: boolean) => {
        dimmed.value = on;
    },
};
(window as unknown as { __m: unknown }).__m = (window as unknown as { __pd: unknown }).__pd;
onMounted(() => {
    host.value = document.querySelector<HTMLElement>("[data-testid=pd]");
    if (fold) addEventListener("scroll", read, { passive: true });
});
onBeforeUnmount(() => removeEventListener("scroll", read));
</script>

<template>
    <div class="pd-page" :class="{ 'pd-page--fold': fold, 'pd-page--stripes': stripes, 'controls-seat': veil, 'pd-veil': veil }" data-ready>
        <div class="pd-bar">
            <GlassDock ref="d" class="pd" :style="dockStyle" collapse="closed" expand-on="press" collapsed-label="Tools" data-testid="pd">
                <template #persistent>
                    <DockControl type="button" aria-label="Home" data-p="start"><Home class="h-4 w-4" aria-hidden="true" /></DockControl>
                </template>
                <template #collapsed>
                    <span class="pd-face" aria-hidden="true"><Layers class="h-4 w-4" /></span>
                </template>
                <DockControl
                    v-for="(s, i) in SEATS"
                    :key="s.id"
                    type="button"
                    :aria-label="s.title"
                    :aria-current="marked && i === 0 ? 'page' : undefined"
                    :data-seat="s.id"
                >
                    <component :is="s.icon" class="h-4 w-4" aria-hidden="true" />
                </DockControl>
                <DockControl type="button" aria-label="Motion" data-site-fade :class="{ 'site-faded': faded }">
                    <Sparkles class="h-4 w-4" aria-hidden="true" />
                </DockControl>
                <DockControl shape="tab" class="hd-name" :class="{ 'hd-dim': dimmed }" aria-label="Name">
                    <span>Name</span>
                </DockControl>
                <template #persistent-end>
                    <DockControl type="button" aria-label="Account" data-p="end" :style="seatStyle"><User class="h-4 w-4" aria-hidden="true" /></DockControl>
                </template>
            </GlassDock>
        </div>
        <Teleport v-if="host" :to="host">
            <ScrollProgressRim edge="border" :value="fold ? rimValue : 0.6" data-testid="pd-rim" />
        </Teleport>
    </div>
</template>

<style>
.pd-veil :is(.glass-dock > .dock-plate, .glass-dock > .dock-controls > :is(.dock-persistent, .dock-layers)) {
    opacity: 0;
}
.pd-veil .glass-dock {
    box-shadow: none;
}
.pd-veil :is(.glass-dock > .dock-plate, .glass-dock > .dock-controls > :is(.dock-persistent, .dock-layers)) {
    transition: opacity 233ms ease-out;
}
.pd-veil .glass-dock {
    transition: box-shadow 233ms ease-out;
}
.pd-page {
    min-block-size: 900px;
}
.pd-page--fold {
    min-block-size: 3000px;
}
.pd-bar {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 64px;
}
.pd-page--fold .pd-bar {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
}
.pd-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
.pd-page--stripes {
    background: repeating-linear-gradient(90deg, rgb(30 60 160) 0 6px, rgb(250 240 220) 6px 14px);
}
/* A site's own rule, unlayered. */
[data-site-fade] {
    transition: opacity 144ms linear;
}
[data-site-fade].site-faded {
    opacity: 0.2;
}
/* daraksha's HeadDock rules for its name seat, as it ships them. */
.pd .hd-name.hd-dim {
    color: rgb(200 30 30);
    opacity: 0.3;
}
@media (prefers-reduced-motion: reduce) {
    .pd .hd-name {
        transition:
            background-color 144ms ease-in-out,
            color 144ms ease-in-out,
            opacity 144ms ease-in-out;
    }
}
@layer base {
    @media (prefers-reduced-motion: reduce) {
        .pd .hd-name {
            transition-duration: 144ms !important;
        }
    }
}
</style>
