<script setup lang="ts">
// Critic r4 page, second build, one scenario per load, ?s=<scenario>:
//   grab   one slider whose press a site takes in the capture phase, waiting for the
//          release on window, as daraksha's dock scrubs do
//   dock   an open dock with one slider in it (the idle window under a resting finger)
import { reactive } from "vue";
import { Slider } from "@glass/components/slider";
import { GlassDock } from "@glass/components/dock";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "grab";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");

type Log = { update: number[][]; commit: number[][]; grab: number; release: number; press: number; end: string[] };
declare global { interface Window { __sl: Record<string, Log>; __dockOpen: () => boolean | null; } }
window.__sl = {};
function log(name: string): Log {
    if (!window.__sl[name]) window.__sl[name] = { update: [], commit: [], grab: 0, release: 0, press: 0, end: [] };
    return window.__sl[name];
}
const values = reactive<Record<string, number[]>>({ g: [50], d: [50] });
function onUpdate(name: string, v: number[] | undefined) {
    if (!v) return;
    values[name] = [...v];
    log(name).update.push([...v]);
}
function onEnd(e: Event) {
    log("g").end.push(e.type);
    window.removeEventListener("pointerup", onEnd);
    window.removeEventListener("pointercancel", onEnd);
}
function siteGrab() {
    log("g").press++;
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
}
window.__dockOpen = () => {
    const dock = document.querySelector(".crit-dock");
    return dock ? dock.classList.contains("expanded") : null;
};
</script>

<template>
    <main class="crit-page" :data-s="s">
        <div v-if="s === 'grab'" class="crit-row">
            <Slider
                data-name="g"
                :model-value="values.g"
                aria-label="g"
                @pointerdown.capture="siteGrab"
                @update:model-value="(v) => onUpdate('g', v)"
                @value-commit="(v: number[]) => log('g').commit.push([...v])"
                @grab="log('g').grab++"
                @release="log('g').release++"
            />
        </div>
        <div v-else class="crit-dockrow">
            <GlassDock class="crit-dock" collapse="open">
                <div class="crit-dockslider">
                    <Slider
                        data-name="d"
                        :model-value="values.d"
                        aria-label="d"
                        @update:model-value="(v) => onUpdate('d', v)"
                        @value-commit="(v: number[]) => log('d').commit.push([...v])"
                        @grab="log('d').grab++"
                        @release="log('d').release++"
                    />
                </div>
                <template #collapsed><span>Dock</span></template>
            </GlassDock>
        </div>
        <div style="block-size: 1600px"></div>
    </main>
</template>

<style>
.crit-page { padding: 24px 25px; background: var(--background); }
.crit-row { inline-size: 340px; padding-block: 12px; }
.crit-dockrow { padding-block: 40px; }
.crit-dockslider { inline-size: 240px; padding-inline: 12px; }
</style>
