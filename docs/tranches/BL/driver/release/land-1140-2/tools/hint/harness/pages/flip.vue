<script setup lang="ts">
// Round 3's flip page: the solid strip (ten red tabs, no padding) in a box whose width
// window.__flip.width(px) sets, one section per `which`:
//   ltr, rtl     the section's `dir`
//   css          rtl by a CSS `direction` on the section, no `dir` anywhere
//   turn         ltr at first; window.__flip.turn(how) turns the section rtl while the
//                strip stands still, by its `dir` attribute ("attr") or by a CSS
//                `direction` ("css")
// window.__flip.read() reads the strip and the port; frames(n) reads n frames from now,
// one a frame; sweep(from, to) moves the box one px a frame and reads each frame.
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";

const props = defineProps<{ which: string }>();
const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = labels.map((label, i) => ({ value: `t${i}`, label }));
const box = ref<HTMLElement | null>(null);
const w = ref(props.which === "turn" ? 320 : 1400);
const dirAttr = ref<string | undefined>(props.which === "ltr" || props.which === "rtl" ? props.which : props.which === "turn" ? "ltr" : undefined);
const cssRtl = ref(props.which === "css");

declare global {
    interface Window {
        __flip?: Record<string, unknown>;
    }
}

const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
function read() {
    const strip = box.value!.querySelector<HTMLElement>(".segmented-tabs")!;
    const port = strip.querySelector<HTMLElement>(".segmented-tabs__port");
    const cs = port ? getComputedStyle(port) : null;
    const mask = cs ? cs.maskImage || (cs as unknown as { webkitMaskImage: string }).webkitMaskImage : "none";
    const r = strip.getBoundingClientRect();
    return {
        t: performance.now(),
        px: w.value,
        overflow: strip.hasAttribute("data-overflow"),
        feather: port?.hasAttribute("data-feather") ?? false,
        rtlAttr: port?.hasAttribute("data-rtl") ?? false,
        direction: getComputedStyle(strip).direction,
        mask: !!mask && mask !== "none",
        fadeStart: cs ? parseFloat(cs.getPropertyValue("--fade-start")) || 0 : 0,
        fadeEnd: cs ? parseFloat(cs.getPropertyValue("--fade-end")) || 0 : 0,
        scrollLeft: strip.scrollLeft,
        max: strip.scrollWidth - strip.clientWidth,
        rect: { x: r.x, y: r.y, w: r.width, h: r.height },
        tabs: [...strip.querySelectorAll<HTMLElement>(".segmented-tab")].map((b) => b.offsetLeft),
    };
}

onMounted(() => {
    window.__flip = {
        read,
        width: (px: number) => {
            w.value = px;
        },
        turn: (how: "attr" | "css") => {
            if (how === "attr") dirAttr.value = "rtl";
            else cssRtl.value = true;
        },
        frames: async (n: number) => {
            const log = [];
            for (let i = 0; i < n; i++) {
                await frame();
                log.push(read());
            }
            return log;
        },
        sweep: async (from: number, to: number) => {
            const log = [];
            for (let px = from; ; px += Math.sign(to - from)) {
                w.value = px;
                await frame();
                log.push(read());
                if (px === to) break;
            }
            return log;
        },
    };
});
</script>

<template>
    <section class="fl-section" :dir="dirAttr" :style="cssRtl ? { direction: 'rtl' } : undefined">
        <div ref="box" class="fl-box" :style="{ width: `${w}px` }">
            <SegmentedTabs model-value="t0" :options="opts" class="fl-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="fl-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
    </section>
</template>

<style>
.fl-section {
    margin: 120px auto 0;
    width: fit-content;
}
.fl-box {
    display: flex;
}
.fl-paint .segmented-tab {
    padding: 0;
}
.fl-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: rgb(200 30 30);
    white-space: nowrap;
}
</style>
