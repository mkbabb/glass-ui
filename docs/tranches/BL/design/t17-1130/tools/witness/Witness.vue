<script setup lang="ts">
// The lane's witness cells. Each reads the same markup on the base and on the cure; a
// module the base lacks is loaded by glob, so the page builds on both and the cell
// records what it found.
import { onMounted, ref, shallowRef } from "vue";
import { Blob, BLOB_CONFIG_DEFAULTS } from "@glass/components/blob";
import { Card } from "@glass/components/card";
import { Constellation } from "@glass/components/constellation";
import { useScrollProgress } from "@glass/composables/motion/core";

const props = defineProps<{ cell: string }>();
const dark = document.documentElement.classList.contains("dark");
const w = window as unknown as Record<string, unknown>;

// ── marks ──
const markMods = import.meta.glob("../src/components/text-mark/index.ts");
const TextMark = shallowRef<unknown>(null);
const markLoaded = ref(false);
onMounted(async () => {
    const load = markMods["../src/components/text-mark/index.ts"];
    if (load) TextMark.value = ((await load()) as { TextMark: unknown }).TextMark;
    markLoaded.value = true;
    w.__drawn = 0;
});
const onDrawn = () => ((w.__drawn as number)++);

// ── depth ──
const STOPS = {
    light: ["oklch(0.84 0.06 250)", "oklch(0.88 0.05 244)", "oklch(0.93 0.035 238)"],
    dark: ["oklch(0.24 0.08 268)", "oklch(0.27 0.09 262)", "oklch(0.30 0.08 256)"],
};
const stops = STOPS[dark ? "dark" : "light"];
const blobConfig = {
    ...BLOB_CONFIG_DEFAULTS,
    color: { ...BLOB_CONFIG_DEFAULTS.color, paletteStops: stops, satelliteColors: stops.slice(1) },
    surface: {
        ...BLOB_CONFIG_DEFAULTS.surface,
        ...(dark ? { rimColor: "#2b3350", rimStrength: 0.06, specStrength: 0.04 } : {}),
    },
};

// ── constellation ──
const field = ref<{ pause?: () => void; resume?: () => void; field: { nodes: unknown[] } } | null>(null);
const count = ref(24);
const link = ref(132);
onMounted(() => {
    w.__constellation = {
        pause: () => field.value?.pause?.(),
        resume: () => field.value?.resume?.(),
        hasPause: () => typeof field.value?.pause === "function",
        nodes: () => field.value?.field.nodes.length ?? -1,
        setCount: (n: number) => (count.value = n),
    };
});

// ── scroller ──
const scroller = ref<HTMLElement | null>(null);
const progress = useScrollProgress({ scroller } as never);
</script>

<template>
    <main v-if="cell === 'mark'" class="mark-cell" :data-loaded="markLoaded">
        <p class="m112"><span id="u-class" class="mark-underline">4,485</span></p>
        <p class="m28"><span id="c-class" class="mark-underline mark-clear">by program</span></p>
        <p class="m28"><span id="s-class" class="mark-underline">by program</span></p>
        <p class="m48"><mark id="h-class" class="mark-highlight">Wake County</mark></p>
        <template v-if="TextMark">
            <p class="m85">
                Schools at <component :is="TextMark" id="u-draw" @drawn="onDrawn">4,485</component> sites
            </p>
            <p class="m48">
                <component :is="TextMark" id="h-draw" shape="highlight" @drawn="onDrawn">Wake County</component>
            </p>
        </template>
    </main>

    <main v-else-if="cell === 'depth'" class="depth-page">
        <header class="depth hero" data-depth-scene="title">
            <h1 class="hero-title"><span id="behind" data-depth="behind">Liquid</span> <span id="front" data-depth="front">glass</span></h1>
            <Blob id="figure" data-depth="figure" data-depth-lag class="hero-blob" :color="stops[0]" :config="blobConfig" />
        </header>
        <section class="prose"><p v-for="i in 12" :key="i">Body text sits at the page's own rate and takes no depth.</p></section>
        <figure class="depth plate-figure" data-depth-scene="caption">
            <div id="frame" data-depth="figure" class="frame"><div id="picture" data-depth-lag="within" class="picture" /></div>
            <Card id="caption" as="figcaption" data-depth="front" surface="opaque" class="caption">The picture trails inside its frame.</Card>
        </figure>
        <section class="prose"><p v-for="i in 12" :key="i">The page ends on body text.</p></section>
    </main>

    <main v-else-if="cell === 'constellation'" class="field-cell">
        <Constellation ref="field" class="field" seed="witness" :count="count" :link="link" :pointer-reactive="false" />
    </main>

    <main v-else-if="cell === 'scroller'" class="scroller-cell">
        <div id="scroller" ref="scroller" class="scroller">
            <div class="tall" />
        </div>
        <output id="progress" :data-progress="progress">{{ progress }}</output>
    </main>
</template>

<style>
.mark-cell p { margin: 0.25em 1rem; }
.m112 { font-size: 112px; font-weight: 800; line-height: 1.2; }
.m85 { font-size: 85px; font-weight: 800; line-height: 1.2; }
.m48 { font-size: 48px; font-weight: 600; line-height: 1.3; }
.m28 { font-size: 28px; font-weight: 700; line-height: 1.4; }
.depth-page { padding-block-end: 30vh; }
.hero { max-inline-size: 72rem; min-block-size: 100svh; margin-inline: auto; }
.hero-title { font-weight: 700; letter-spacing: -0.02em; }
.hero-blob {
    --depth-figure: 46cqi;
    --blob-shadow-ambient: 0 0 0 transparent;
    --blob-shadow-contact: 0 0 0 transparent;
    --blob-shadow-hover: 0 0 0 transparent;
    --blob-shadow-contact-hover: 0 0 0 transparent;
}
.prose { max-inline-size: 36rem; margin: 0 auto; padding: 10vh 1rem; line-height: 1.6; }
.plate-figure { max-inline-size: min(44rem, 100% - 2rem); margin: 0 auto 4rem; }
.frame { border-radius: var(--radius-card, 1.25rem); }
.picture { background: linear-gradient(160deg, oklch(0.55 0.08 250), oklch(0.8 0.06 70)); }
.caption { padding: 0.75rem 1rem; }
.field-cell .field { inline-size: 640px; block-size: 400px; }
.scroller { block-size: 300px; inline-size: 300px; overflow-y: auto; }
.tall { block-size: 1200px; }
</style>
