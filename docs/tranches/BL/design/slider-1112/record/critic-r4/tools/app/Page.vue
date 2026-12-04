<script setup lang="ts">
// Critic r4 page (the round-2 critic's page, with `hov` added), one scenario per load, ?s=<scenario>:
//   hov    one default slider and one spectrum slider (the hover guard)
//   one    one slider at 50 (the second finger, the slide's start, the swipe, the tap)
//   vjs    one slider and one range, with value.js's delegated lock when vjs=1
//   ends2  close and far ranges in each direction, inversion and orientation (M-15)
//   loupe  one slider with `loupe` (219's veil and lens close)
import { reactive } from "vue";
import { Slider } from "@glass/components/slider";
import { attachTouchIntent } from "./vjsTouchIntent";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "one";
const vjs = params.get("vjs") === "1";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");

type Log = { update: number[][]; commit: number[][]; grab: number; release: number };
declare global { interface Window { __sl: Record<string, Log>; } }
window.__sl = {};
function log(name: string): Log {
    if (!window.__sl[name]) window.__sl[name] = { update: [], commit: [], grab: 0, release: 0 };
    return window.__sl[name];
}
type F = { name: string; value: number[]; orientation?: "horizontal" | "vertical"; inverted?: boolean; dir?: "ltr" | "rtl"; loupe?: boolean; variant?: "scrubber" | "spectrum" };
const ONE: F[] = [{ name: "o", value: [50] }];
const VJS: F[] = [{ name: "v0", value: [50] }, { name: "v1", value: [20, 70] }];
const LOUPE: F[] = [{ name: "l", value: [50], loupe: true }];
const HOV: F[] = [{ name: "o", value: [50] }, { name: "sp", value: [50], variant: "spectrum" }];
const ENDS: F[] = [];
for (const [orientation, inverted, dir] of [
    ["horizontal", false, "ltr"], ["horizontal", true, "ltr"], ["horizontal", false, "rtl"],
    ["horizontal", true, "rtl"], ["vertical", false, "ltr"], ["vertical", true, "ltr"],
] as const)
    for (const v of [[45, 50], [95, 100], [0, 5], [30, 70]])
        ENDS.push({ name: `${orientation[0]}${inverted ? "i" : ""}${dir === "rtl" ? "r" : ""}-${v.join("-")}`, value: v, orientation, inverted, dir });
const all = s === "hov" ? HOV : s === "vjs" ? VJS : s === "ends2" ? ENDS : s === "loupe" ? LOUPE : ONE;
const values = reactive<Record<string, number[]>>(Object.fromEntries(all.map((f) => [f.name, [...f.value]])));
function onUpdate(name: string, v: number[] | undefined) {
    if (!v) return;
    values[name] = [...v];
    log(name).update.push([...v]);
}
if (s === "vjs" && vjs) {
    attachTouchIntent(document, { match: '.glass-slider:not([data-orientation="vertical"])' });
    const style = document.createElement("style");
    style.textContent = '.glass-slider:not([data-orientation="vertical"]) { touch-action: pan-y; }';
    document.head.append(style);
}
</script>

<template>
    <main class="crit-page" :data-s="s">
        <div :class="s === 'ends2' ? 'crit-grid' : ''">
            <div v-for="f in all" :key="f.name" :class="f.orientation === 'vertical' ? 'crit-vcell' : 'crit-row'">
                <Slider
                    :data-name="f.name"
                    :model-value="values[f.name]"
                    :aria-label="f.name"
                    :orientation="f.orientation ?? 'horizontal'"
                    :inverted="f.inverted ?? false"
                    :dir="f.dir ?? 'ltr'"
                    :loupe="f.loupe ?? false"
                    :variant="f.variant ?? 'scrubber'"
                    @update:model-value="(v) => onUpdate(f.name, v)"
                    @value-commit="(v: number[]) => log(f.name).commit.push([...v])"
                    @grab="log(f.name).grab++"
                    @release="log(f.name).release++"
                />
            </div>
        </div>
        <div style="block-size: 1600px"></div>
    </main>
</template>

<style>
.crit-page { padding: 24px 25px; background: var(--background); }
.crit-row { inline-size: 340px; padding-block: 12px; }
.crit-grid { display: flex; flex-wrap: wrap; gap: 8px 40px; }
.crit-vcell { block-size: 200px; inline-size: 60px; display: flex; justify-content: center; padding-block: 12px; }
.crit-vcell .glass-slider { height: 200px; }
</style>
