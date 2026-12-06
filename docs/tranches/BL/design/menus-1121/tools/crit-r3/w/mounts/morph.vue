<script setup lang="ts">
// The critic's morph cell: a plate revealed from one of two triggers through useElementMorph with the
// page's real tokens (preset bloom). window.__m.play(i) plays from trigger i; __m.frames() returns the
// per-frame transform and opacity since the last mark.
import { ref } from "vue";
import { useElementMorph } from "@glass/composables/motion";
const surface = ref<HTMLElement | null>(null);
const a = ref<HTMLElement | null>(null);
const b = ref<HTMLElement | null>(null);
const source = ref<HTMLElement | null>(null);
const morph = useElementMorph(surface, { source, destination: "self", preset: "bloom" });
let frames: { t: number; transform: string; opacity: string }[] = [];
let sampling = false;
function sample() {
    if (!sampling) return;
    const el = surface.value!;
    frames.push({ t: performance.now(), transform: el.style.transform, opacity: el.style.opacity });
    requestAnimationFrame(sample);
}
window.__m = {
    play: (i: unknown) => {
        source.value = i === 1 ? b.value : a.value;
        morph.play();
    },
    mark: () => {
        frames = [];
        sampling = true;
        requestAnimationFrame(sample);
    },
    stop: () => {
        sampling = false;
        return frames;
    },
    duration: () => morph.measurement.value?.durationMs ?? null,
    playing: () => morph.playing.value,
};
</script>

<template>
    <div class="m-page" data-ready style="position: relative; min-block-size: 900px">
        <button ref="a" type="button" class="m-btn" style="position: absolute; left: 24px; top: 24px">A</button>
        <button ref="b" type="button" class="m-btn" style="position: absolute; left: 1100px; top: 700px">B</button>
        <div ref="surface" class="glass-floating" data-surface-plate style="position: absolute; left: 500px; top: 300px; inline-size: 320px; block-size: 200px; border-radius: 16px">
            A plate that blooms from its trigger.
        </div>
    </div>
</template>
