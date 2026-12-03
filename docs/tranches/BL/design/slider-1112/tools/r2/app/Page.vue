<script setup lang="ts">
// The slider lane's round-2 page (from the round-1 critic's): one scenario per load, ?s=<scenario>.
//   ends    two-value ranges whose ends sit close (M-15's targets, 149's thumb press)
//   vjs     one slider and one range, with value.js's delegated touch-intent install on
//           the document when vjs=1 (its origin/master file, copied unchanged)
//   place   thumbs at 0, 30 and 100 for each variant, orientation, inversion and dir
import { reactive } from "vue";
import { Slider } from "@glass/components/slider";
import { attachTouchIntent } from "./vjsTouchIntent";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "ends";
const vjs = params.get("vjs") === "1";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");

type Log = { update: number[][]; commit: number[][]; grab: number; release: number };
declare global {
    interface Window {
        __sl: Record<string, Log>;
    }
}
window.__sl = {};
function log(name: string): Log {
    if (!window.__sl[name]) window.__sl[name] = { update: [], commit: [], grab: 0, release: 0 };
    return window.__sl[name];
}

const ENDS = [
    { name: "e0", value: [45, 50] },
    { name: "e1", value: [40, 55] },
    { name: "e2", value: [35, 60] },
    { name: "e3", value: [10, 90] },
    { name: "e4", value: [95, 100] },
    { name: "e5", value: [0, 5] },
];
const VJS = [
    { name: "v0", value: [50] },
    { name: "v1", value: [20, 70] },
];
const PLACE: Array<{
    name: string;
    value: number[];
    variant: "scrubber" | "spectrum";
    orientation: "horizontal" | "vertical";
    inverted: boolean;
    dir: "ltr" | "rtl";
}> = [];
for (const variant of ["scrubber", "spectrum"] as const)
    for (const [orientation, inverted, dir] of [
        ["horizontal", false, "ltr"],
        ["horizontal", true, "ltr"],
        ["horizontal", false, "rtl"],
        ["horizontal", true, "rtl"],
        ["vertical", false, "ltr"],
        ["vertical", true, "ltr"],
    ] as const)
        for (const v of [0, 30, 100])
            PLACE.push({
                name: `${variant[1]}-${orientation[0]}${inverted ? "i" : ""}${dir === "rtl" ? "r" : ""}-${v}`,
                value: [v],
                variant,
                orientation,
                inverted,
                dir,
            });

const all = s === "ends" ? ENDS : s === "vjs" ? VJS : PLACE;
const values = reactive<Record<string, number[]>>(
    Object.fromEntries(all.map((f) => [f.name, [...f.value]])),
);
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
        <template v-if="s === 'ends' || s === 'vjs'">
            <div v-for="f in all" :key="f.name" class="crit-row">
                <Slider
                    :data-name="f.name"
                    :model-value="values[f.name]"
                    :aria-label="f.name"
                    @update:model-value="(v) => onUpdate(f.name, v)"
                    @value-commit="(v: number[]) => log(f.name).commit.push([...v])"
                    @grab="log(f.name).grab++"
                    @release="log(f.name).release++"
                />
            </div>
            <div style="block-size: 1600px"></div>
        </template>
        <template v-else>
            <div class="crit-grid">
                <div
                    v-for="f in PLACE"
                    :key="f.name"
                    class="crit-cell"
                    :data-o="f.orientation"
                >
                    <Slider
                        :data-name="f.name"
                        :model-value="values[f.name]"
                        :aria-label="f.name"
                        :variant="f.variant"
                        :orientation="f.orientation"
                        :inverted="f.inverted"
                        :dir="f.dir"
                    />
                </div>
            </div>
        </template>
    </main>
</template>

<style>
.crit-page {
    padding: 24px 25px;
    background: var(--background);
}
.crit-row {
    inline-size: 340px;
    padding-block: 12px;
}
.crit-grid {
    display: grid;
    grid-template-columns: repeat(3, 200px);
    gap: 16px;
}
.crit-cell {
    inline-size: 200px;
    display: flex;
    justify-content: center;
}
</style>
