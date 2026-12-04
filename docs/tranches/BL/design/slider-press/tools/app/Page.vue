<script setup lang="ts">
// The press row's page: a scrubber at 40 (p), a range at 20 to 70 (r) and a disabled
// scrubber at 40 (d), each 300 px wide, with page content above and below so a swipe can
// scroll the page. ?dark=1 sets the dark scheme on the root.
import { reactive } from "vue";
import { Slider } from "@glass/components/slider";

if (new URLSearchParams(window.location.search).get("dark") === "1") {
    document.documentElement.classList.add("dark");
}

type Log = { update: number[][]; commit: number[][]; grab: number; release: number };
declare global {
    interface Window {
        __sp: Record<string, Log>;
    }
}
window.__sp = {};
function log(name: string): Log {
    if (!window.__sp[name]) window.__sp[name] = { update: [], commit: [], grab: 0, release: 0 };
    return window.__sp[name];
}
const values = reactive<Record<string, number[]>>({ p: [40], r: [20, 70], d: [40] });
function onUpdate(name: string, v: number[] | undefined) {
    if (!v) return;
    values[name] = [...v];
    log(name).update.push([...v]);
}
</script>

<template>
    <main style="padding: 24px 20px; display: flex; flex-direction: column; align-items: center">
        <p style="height: 520px; margin: 0">Above.</p>
        <section style="display: flex; flex-direction: column; gap: 40px; width: 300px">
            <div
                v-for="name in ['p', 'r', 'd']"
                :key="name"
                :data-name="name"
                style="padding: 8px 0"
            >
                <Slider
                    :model-value="values[name]"
                    :disabled="name === 'd'"
                    :aria-label="`Slider ${name}`"
                    @update:model-value="(v: number[] | undefined) => onUpdate(name, v)"
                    @value-commit="(v: number[]) => log(name).commit.push([...v])"
                    @grab="log(name).grab++"
                    @release="log(name).release++"
                />
            </div>
        </section>
        <p style="height: 1600px; margin: 0">Below.</p>
    </main>
</template>
