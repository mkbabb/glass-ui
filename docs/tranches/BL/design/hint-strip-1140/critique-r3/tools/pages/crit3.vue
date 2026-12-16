<script setup lang="ts">
// The critic's round-3 page: the solid strip (ten red tabs, no padding) in a 320 px box,
// so it overflows at rest.
//   which = ltr | rtl   the section's `dir`
//           css         `direction: rtl` on the section, no `dir` anywhere
//           none        no `dir` and no `direction` (ltr)
// window.__c3:
//   read()                    the strip and its port
//   turn(how, to, n)          in a frame's rAF, sets the section's `dir` (how "attr") or
//                             its CSS `direction` (how "css") to `to`, then reads the state
//                             after that frame's paint and after each of the next n - 1
//                             (a message posted from each rAF runs after that frame renders)
//   reshow(hideMs, n)         hides the box (v-show), shows it again after hideMs in a
//                             frame's rAF, and reads after that frame and the next n - 1
//   reattach(hideMs, n)       the same, but takes the box out of the document and puts it
//                             back, as a cached <KeepAlive> view does
// The box is 320 px wide (the strip overflows at rest), or `w` px from the query.
import { ref } from "vue";
import { onMounted } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";

const props = defineProps<{ which: string }>();
const boxWidth = Number(new URLSearchParams(window.location.search).get("w") ?? 320);
const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = labels.map((label, i) => ({ value: `t${i}`, label }));
const box = ref<HTMLElement | null>(null);
const dirAttr = ref<string | undefined>(props.which === "ltr" || props.which === "rtl" ? props.which : undefined);
const cssDir = ref<string | undefined>(props.which === "css" ? "rtl" : undefined);
const shown = ref(true);
const runs: number[] = [];

declare global {
    interface Window {
        __c3?: Record<string, unknown>;
    }
}

function read() {
    const strip = box.value!.querySelector<HTMLElement>(".segmented-tabs")!;
    const port = strip.querySelector<HTMLElement>(".segmented-tabs__port");
    const cs = port ? getComputedStyle(port) : null;
    const mask = cs ? cs.maskImage || (cs as unknown as { webkitMaskImage: string }).webkitMaskImage : "none";
    const direction = getComputedStyle(strip).direction;
    const feather = port?.hasAttribute("data-feather") ?? false;
    const rtlAttr = port?.hasAttribute("data-rtl") ?? false;
    const overflow = strip.hasAttribute("data-overflow");
    const r = strip.getBoundingClientRect();
    return {
        t: performance.now(),
        overflow,
        feather,
        rtlAttr,
        direction,
        // The window runs one way and the scroll the other: the strip draws from the wrong end.
        mismatch: !!port && feather && overflow && (direction === "rtl") !== rtlAttr,
        mask: !!mask && mask !== "none",
        maskPosition: cs ? cs.maskPosition || (cs as unknown as { webkitMaskPosition: string }).webkitMaskPosition : "",
        fadeStartAttr: port?.hasAttribute("data-fade-start") ?? false,
        fadeEndAttr: port?.hasAttribute("data-fade-end") ?? false,
        fadeStart: cs ? parseFloat(cs.getPropertyValue("--fade-start")) || 0 : 0,
        fadeEnd: cs ? parseFloat(cs.getPropertyValue("--fade-end")) || 0 : 0,
        scrollLeft: strip.scrollLeft,
        max: strip.scrollWidth - strip.clientWidth,
        rect: { x: r.x, y: r.y, w: r.width, h: r.height },
        runs: runs.length,
    };
}

// Reads after the paint of this frame and of the next n - 1.
function afterFrames(n: number, first: () => void): Promise<ReturnType<typeof read>[]> {
    return new Promise((done) => {
        const log: ReturnType<typeof read>[] = [];
        let k = 0;
        const tick = () => {
            if (k === 0) first();
            const ch = new MessageChannel();
            ch.port1.onmessage = () => {
                log.push(read());
                k++;
                if (k < n) requestAnimationFrame(tick);
                else done(log);
            };
            ch.port2.postMessage(0);
        };
        requestAnimationFrame(tick);
    });
}

onMounted(() => {
    const port = box.value!.querySelector<HTMLElement>(".segmented-tabs__port");
    port?.addEventListener("transitionrun", (e) => {
        if (e.target === port) runs.push(performance.now());
    });
    window.__c3 = {
        read,
        turn: (how: "attr" | "css", to: "ltr" | "rtl", n: number) =>
            afterFrames(n, () => {
                if (how === "attr") dirAttr.value = to;
                else cssDir.value = to;
            }),
        reshow: async (hideMs: number, n: number) => {
            shown.value = false;
            await new Promise((r) => setTimeout(r, hideMs));
            return afterFrames(n, () => {
                shown.value = true;
            });
        },
        reattach: async (hideMs: number, n: number) => {
            const el = box.value!;
            const parent = el.parentNode!;
            const next = el.nextSibling;
            el.remove();
            await new Promise((r) => setTimeout(r, hideMs));
            return afterFrames(n, () => {
                parent.insertBefore(el, next);
            });
        },
    };
});
</script>

<template>
    <section class="c3-section" :dir="dirAttr" :style="cssDir ? { direction: cssDir } : undefined">
        <div v-show="shown" ref="box" class="c3-box" :style="{ width: `${boxWidth}px` }">
            <SegmentedTabs model-value="t0" :options="opts" class="c3-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="c3-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
    </section>
</template>

<style>
.c3-section {
    margin: 120px auto 0;
    width: fit-content;
}
.c3-box {
    display: flex;
}
.c3-paint .segmented-tab {
    padding: 0;
}
.c3-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: rgb(200 30 30);
    white-space: nowrap;
}
</style>
