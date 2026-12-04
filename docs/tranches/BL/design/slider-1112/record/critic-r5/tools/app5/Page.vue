<script setup lang="ts">
// Critic r5 page, ?s=kf or ?s=kfdock: a scrub bound as keyframes.js binds one at its
// origin/master (demo/components/instrument/transport/TransportScrub.vue with
// demo/composables/useDragScrub.ts). A wrapper takes the press in the capture phase,
// captures the pointer on itself, and ends its gesture at window's pointerup or
// pointercancel for that pointer. Its input applies only during the gesture, and its
// commit only outside one. Outside a gesture a playback clock moves the model. kfdock
// puts the same scrub in an open dock, as keyframes' phone dock holds it.
import { onBeforeUnmount, ref } from "vue";
import { Slider } from "@glass/components/slider";
import { GlassDock } from "@glass/components/dock";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "kf";
if (params.get("dark") === "1") document.documentElement.classList.add("dark");

type Log = { update: number[][]; commit: number[][]; grab: number; release: number; start: number; end: string[] };
declare global { interface Window { __sl: Record<string, Log>; __model: () => number; __dockOpen: () => boolean | null } }
const log: Log = { update: [], commit: [], grab: 0, release: 0, start: 0, end: [] };
window.__sl = { k: log };

const t = ref(0.2);
const dragging = ref(false);
let active: number | null = null;
window.__model = () => t.value;
window.__dockOpen = () => {
    const dock = document.querySelector(".crit-dock");
    return dock ? dock.classList.contains("expanded") : null;
};

function onPointerDown(e: PointerEvent) {
    if (e.button !== 0 || active !== null) return;
    active = e.pointerId;
    dragging.value = true;
    log.start++;
    try {
        (e.currentTarget as Element | null)?.setPointerCapture(e.pointerId);
    } catch {
        /* as keyframes: the window listeners still end the gesture */
    }
}
function onEnd(e: PointerEvent) {
    if (e.pointerId !== active) return;
    active = null;
    dragging.value = false;
    log.end.push(e.type);
}
window.addEventListener("pointerup", onEnd);
window.addEventListener("pointercancel", onEnd);

const onInput = (v: number[] | undefined) => {
    if (!v) return;
    log.update.push([...v]);
    if (!dragging.value) return;
    t.value = v[0]!;
};
const onCommit = (v: number[]) => {
    log.commit.push([...v]);
    if (dragging.value) return;
    t.value = v[0]!;
};

// The clock: the model moves 0.01 every 100 ms outside a gesture; ?play=0 stops it.
const clock = params.get("play") === "0" ? 0 : window.setInterval(() => {
    if (dragging.value) return;
    t.value = Math.round(((t.value + 0.01) % 1) * 100) / 100;
}, 100);
onBeforeUnmount(() => window.clearInterval(clock));
</script>

<template>
    <main class="crit-page" :data-s="s">
        <div v-if="s === 'kf'" class="crit-row scrub-rail" @pointerdown.capture="onPointerDown">
            <Slider
                data-name="k"
                variant="scrubber"
                aria-label="Time"
                :min="0"
                :max="1"
                :step="0.01"
                :model-value="[t]"
                @update:model-value="onInput"
                @value-commit="onCommit"
                @grab="log.grab++"
                @release="log.release++"
            />
        </div>
        <div v-else class="crit-dockrow">
            <GlassDock class="crit-dock" collapse="open">
                <div class="crit-dockslider scrub-rail" @pointerdown.capture="onPointerDown">
                    <Slider
                        data-name="k"
                        variant="scrubber"
                        aria-label="Time"
                        :min="0"
                        :max="1"
                        :step="0.01"
                        :model-value="[t]"
                        @update:model-value="onInput"
                        @value-commit="onCommit"
                        @grab="log.grab++"
                        @release="log.release++"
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
