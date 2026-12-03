<script setup lang="ts">
// The slider lane's page: one scenario per load, ?s=<scenario>.
//   filters   a Filters body: eight sliders (single and range) in a padded column, with
//             page content above and below so the page scrolls          rows 149, 152, M-15
//             minw=1 gives each slider a site's min-w-40 inside a 120 px wide cell
//   mount     sliders at 0, 50 and 100 mounted by `go()` (one at a time), each thumb's
//             box written per frame from the first frame after the insert   row 148
//             hidden=1 mounts them in a display:none box shown on the next frame
//   press     one slider at 50 across the page                             row 208
//   held      one slider at 20; the page samples fill and thumb per frame   row 150
//   disabled  a disabled slider and its tracked values                       row 219
//   loupe     a slider with `loupe`                                          row 204
//   track     the empty track (value 0 and a range) on a light warm ground   row 188
//   chip      a selected full-width Chip in a padless 300 px scroller          row 152
// Copied into <tree>/demo/__sl/ by build.sh; ?sl=1 boots it.
import { nextTick, reactive, ref } from "vue";
import { Slider } from "@glass/components/slider";
import { Chip } from "@glass/components/chip";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "filters";
const minw = params.get("minw") === "1";
const hidden = params.get("hidden") === "1";
const vertical = params.get("vertical") === "1";
const size = (params.get("size") ?? "md") as "sm" | "md" | "lg";
const dark = params.get("dark") === "1";
if (dark) document.documentElement.classList.add("dark");

type Log = { update: number[][]; commit: number[][]; grab: number; release: number };
declare global {
    interface Window {
        __sl: Record<string, Log>;
        __slGo?: (v: number) => Promise<void>;
        __slFrames?: Array<Record<string, number>>;
    }
}
window.__sl = {};
function log(name: string): Log {
    if (!window.__sl[name]) window.__sl[name] = { update: [], commit: [], grab: 0, release: 0 };
    return window.__sl[name];
}

const FILTERS = [
    { name: "f0", value: [30] },
    { name: "f1", value: [20, 70] },
    { name: "f2", value: [0] },
    { name: "f3", value: [100] },
    { name: "f4", value: [10, 90] },
    { name: "f5", value: [55] },
    { name: "f6", value: [0, 100] },
    { name: "f7", value: [45] },
];
const values = reactive<Record<string, number[]>>(
    Object.fromEntries(FILTERS.map((f) => [f.name, [...f.value]])),
);
function onUpdate(name: string, v: number[] | undefined) {
    if (!v) return;
    values[name] = [...v];
    log(name).update.push([...v]);
}

// row 148: mount on demand, one value per call, frames written from the insert on
const mounted = ref<number | null>(null);
const shown = ref(!hidden);
window.__slGo = async (v: number) => {
    window.__slFrames = [];
    mounted.value = null;
    shown.value = !hidden;
    await nextTick();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    mounted.value = v;
    await nextTick();
    const read = () => {
        const thumb = document.querySelector<HTMLElement>("#mount .slider-thumb");
        const root = document.querySelector<HTMLElement>("#mount .glass-slider");
        if (!thumb || !root) return null;
        const t = thumb.getBoundingClientRect();
        const r = root.getBoundingClientRect();
        return { t: performance.now(), left: t.left - r.left, width: t.width, rootW: r.width };
    };
    const first = read();
    if (first) window.__slFrames.push({ ...first, phase: 0 });
    if (hidden) {
        requestAnimationFrame(() => {
            shown.value = true;
        });
    }
    for (let i = 1; i <= 8; i++) {
        // phase i: read in frame i's animation callback, before its paint; phase i + 0.5:
        // read in the task after it, so what frame i painted
        await new Promise<void>((r) =>
            requestAnimationFrame(() => {
                const f = read();
                if (f) window.__slFrames!.push({ ...f, phase: i });
                setTimeout(() => {
                    const g = read();
                    if (g) window.__slFrames!.push({ ...g, phase: i + 0.5 });
                    r();
                }, 0);
            }),
        );
    }
};

// Chromium's layout-shift entries whose sources include a slider thumb
declare global {
    interface Window {
        __slShifts?: Array<{ t: number; value: number; thumbs: number }>;
    }
}
window.__slShifts = [];
try {
    new PerformanceObserver((list) => {
        for (const e of list.getEntries() as Array<PerformanceEntry & { value: number; sources?: Array<{ node?: Node }> }>) {
            const thumbs = (e.sources ?? []).filter((s) => (s.node as Element | undefined)?.classList?.contains("slider-thumb")).length;
            window.__slShifts!.push({ t: e.startTime, value: e.value, thumbs });
        }
    }).observe({ type: "layout-shift", buffered: true });
} catch {
    // no layout-shift entries in this engine
}
</script>

<template>
    <main class="sl-page" :data-s="s">
        <template v-if="s === 'filters'">
            <p class="sl-copy" v-for="i in 6" :key="'a' + i">
                Filters for the reading below. Swipe the page up and down over the sliders.
            </p>
            <section class="sl-filters" :class="minw && 'sl-narrow'">
                <div v-for="f in FILTERS" :key="f.name" class="sl-row">
                    <span class="sl-label">{{ f.name }}</span>
                    <Slider
                        :data-name="f.name"
                        :class="minw && 'min-w-40'"
                        :aria-label="f.name"
                        :model-value="values[f.name]"
                        :orientation="vertical ? 'vertical' : 'horizontal'"
                        :size="size"
                        @update:model-value="onUpdate(f.name, $event)"
                        @value-commit="log(f.name).commit.push([...$event])"
                        @grab="log(f.name).grab++"
                        @release="log(f.name).release++"
                    />
                </div>
            </section>
            <p class="sl-copy" v-for="i in 14" :key="'b' + i">
                More of the page under the filters, so a swipe has somewhere to go.
            </p>
        </template>

        <template v-else-if="s === 'mount'">
            <div id="mount" class="sl-mount" :style="{ display: shown ? 'block' : 'none' }">
                <Slider
                    v-if="mounted !== null"
                    :key="mounted"
                    aria-label="mounted"
                    :size="size"
                    :model-value="[mounted]"
                />
            </div>
        </template>

        <template v-else-if="s === 'press' || s === 'held'">
            <div class="sl-wide">
                <Slider
                    data-name="p"
                    aria-label="press"
                    :size="size"
                    :model-value="values.f0"
                    @update:model-value="onUpdate('f0', $event)"
                    @value-commit="log('f0').commit.push([...$event])"
                />
            </div>
        </template>

        <template v-else-if="s === 'disabled'">
            <div class="sl-wide">
                <Slider
                    data-name="d"
                    aria-label="disabled"
                    disabled
                    :size="size"
                    :model-value="values.f0"
                    @update:model-value="onUpdate('f0', $event)"
                />
            </div>
        </template>

        <template v-else-if="s === 'loupe'">
            <div class="sl-wide sl-loupe-host">
                <p class="sl-copy">Text near the slider, under the lens and the frost.</p>
                <Slider
                    data-name="l"
                    aria-label="loupe"
                    loupe
                    :size="size"
                    :model-value="values.f0"
                    @update:model-value="onUpdate('f0', $event)"
                />
                <p class="sl-copy">Text near the slider, under the lens and the frost.</p>
            </div>
        </template>

        <template v-else-if="s === 'track'">
            <div class="sl-warm">
                <Slider data-name="t0" aria-label="track at zero" :size="size" :model-value="[0]" />
                <Slider data-name="t1" aria-label="track range" :size="size" :model-value="[40, 60]" />
            </div>
        </template>

        <template v-else-if="s === 'chip'">
            <div id="chip-scroller" class="sl-chip-scroller">
                <Chip mode="selectable" :model-value="true" class="sl-chip-full">Selected, full width</Chip>
            </div>
            <div id="chip-scroller-off" class="sl-chip-scroller">
                <Chip mode="selectable" :model-value="false" class="sl-chip-full">Not selected</Chip>
            </div>
        </template>
    </main>
</template>

<style>
.sl-page {
    padding: 24px 16px;
    font: 15px/1.4 system-ui, sans-serif;
    color: var(--foreground);
}
.sl-copy {
    margin: 0 0 14px;
}
.sl-filters {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 0;
}
.sl-row {
    display: flex;
    align-items: center;
    gap: 12px;
}
.sl-label {
    flex: none;
    inline-size: 2.5rem;
}
.sl-narrow .sl-row {
    inline-size: 9rem;
}
.sl-mount,
.sl-wide {
    inline-size: min(100%, 600px);
    padding: 40px 24px;
}
.sl-warm {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px 24px;
    inline-size: min(100%, 600px);
    /* a light warm ground (fourier's paper) */
    background: oklch(0.96 0.02 80);
}
.sl-chip-scroller {
    inline-size: 300px;
    overflow-x: auto;
    padding: 0;
    margin-block: 24px;
}
.sl-chip-full {
    inline-size: 100%;
}
</style>
