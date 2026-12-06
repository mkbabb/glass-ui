<script setup lang="ts">
// A plate revealed through useLiquidReveal (the public reveal) from one of two triggers. __m.play(i) reveals
// from trigger i, __m.conceal() conceals, __m.hide()/show() toggle v-show without a conceal, __m.mark()/stop()
// sample each frame's transform and opacity.
import { ref } from "vue";
import { useLiquidReveal } from "@glass/composables/motion";
const surface = ref<HTMLElement | null>(null);
const a = ref<HTMLElement | null>(null);
const b = ref<HTMLElement | null>(null);
const trigger = ref<HTMLElement | null>(null);
const shown = ref(true);
const { reveal, conceal } = useLiquidReveal(surface, { trigger });
let frames: { t: number; transform: string; opacity: string; vis: boolean }[] = [];
let sampling = false;
function sample() {
    if (!sampling) return;
    const el = surface.value!;
    frames.push({ t: performance.now(), transform: el.style.transform, opacity: getComputedStyle(el).opacity, vis: el.checkVisibility({ opacityProperty: true }) });
    requestAnimationFrame(sample);
}
window.__m = {
    play: (i: unknown) => {
        trigger.value = i === 1 ? b.value : a.value;
        reveal();
    },
    conceal: () => conceal(),
    hide: () => (shown.value = false),
    show: () => (shown.value = true),
    mark: () => {
        frames = [];
        sampling = true;
        requestAnimationFrame(sample);
    },
    stop: () => {
        sampling = false;
        return frames;
    },
};
</script>

<template>
    <div class="m-page" data-ready style="position: relative; min-block-size: 900px">
        <button ref="a" type="button" class="m-btn" style="position: absolute; left: 24px; top: 24px">A</button>
        <button ref="b" type="button" class="m-btn" style="position: absolute; left: 1100px; top: 700px">B</button>
        <div v-show="shown" ref="surface" class="glass-floating" data-surface-plate style="position: absolute; left: 500px; top: 300px; inline-size: 320px; block-size: 200px; border-radius: 16px">
            A plate that blooms from its trigger.
        </div>
    </div>
</template>
