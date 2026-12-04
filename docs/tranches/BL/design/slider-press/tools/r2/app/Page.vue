<script setup lang="ts">
// The press row's round 2 page (from the critic's round 1 page). Each slider is 300 px wide (the vertical one 12rem tall):
//   p  a scrubber at 40          r  a range at 20 to 70        d  a disabled scrubber at 40
//   v  a site's scrubber whose thumb paints the fill's colour (value.js, keyframes, fourier)
//   s  a spectrum                x  a vertical scrubber        k  a scrubber whose range colour
//                                                                a script changes at rest
//   m  a scrubber a script can disable while it is held
//   g  a site's scrubber whose thumb has a colour of its own (daraksha's paper disc on gold)
// ?dark=1 sets the dark scheme on the root.
import { reactive, ref } from "vue";
import { Slider } from "@glass/components/slider";

if (new URLSearchParams(window.location.search).get("dark") === "1") {
    document.documentElement.classList.add("dark");
}

type Log = { update: number; commit: number; grab: number; release: number };
declare global {
    interface Window {
        __cr: Record<string, Log>;
        __crSetTint: (c: string) => void;
        __crDisableM: (b: boolean) => void;
    }
}
window.__cr = {};
function log(name: string): Log {
    if (!window.__cr[name]) window.__cr[name] = { update: 0, commit: 0, grab: 0, release: 0 };
    return window.__cr[name];
}
const values = reactive<Record<string, number[]>>({ p: [40], r: [20, 70], d: [40], v: [40], s: [40], x: [40], k: [40], m: [40], g: [40] });
const tint = ref("oklch(0.6 0.2 25)");
const mOff = ref(false);
window.__crSetTint = (c: string) => (tint.value = c);
window.__crDisableM = (b: boolean) => (mOff.value = b);
function onUpdate(name: string, v: number[] | undefined) {
    if (!v) return;
    values[name] = [...v];
    log(name).update++;
}
const styleOf: Record<string, string> = {
    v: "--slider-range-bg: oklch(0.62 0.19 25); --slider-thumb-bg: var(--slider-range-bg)",
    s: "--glass-slider-track-background: linear-gradient(to right, red, blue)",
    g: "--slider-range-bg: oklch(0.55 0.11 75); --slider-thumb-bg: oklch(0.97 0.012 85)",
};
</script>

<template>
    <main style="padding: 24px 20px; display: flex; flex-direction: column; align-items: center">
        <p style="height: 400px; margin: 0">Above.</p>
        <section style="display: flex; flex-direction: column; gap: 36px; width: 300px">
            <div v-for="name in ['p', 'r', 'd', 'v', 'g', 's', 'k', 'm']" :key="name" :data-name="name" style="padding: 8px 0">
                <Slider
                    :model-value="values[name]"
                    :disabled="name === 'd' || (name === 'm' && mOff)"
                    :variant="name === 's' ? 'spectrum' : 'scrubber'"
                    :style="name === 'k' ? `--slider-range-bg: ${tint}` : styleOf[name]"
                    :aria-label="`Slider ${name}`"
                    @update:model-value="(v: number[] | undefined) => onUpdate(name, v)"
                    @value-commit="log(name).commit++"
                    @grab="log(name).grab++"
                    @release="log(name).release++"
                />
            </div>
            <div data-name="x" style="padding: 8px 0; height: 12rem">
                <Slider
                    :model-value="values.x"
                    orientation="vertical"
                    aria-label="Slider x"
                    @update:model-value="(v: number[] | undefined) => onUpdate('x', v)"
                />
            </div>
        </section>
        <p style="height: 1600px; margin: 0">Below.</p>
    </main>
</template>
