<script setup lang="ts">
// The critic's round-2 page, one section per `which`:
//   glide-ltr, glide-rtl  a solid strip (ten red tabs, no padding) in a 320 px box, and below
//                         it a control: a plain 320 px scroller of the same red run with a
//                         fixed 16 px mask on itself. window.__crit.glide(px) scrolls both
//                         smoothly by the same distance from the inline start.
//   flip-ltr, flip-rtl    the same solid strip in a box whose width window.__crit.width(px)
//                         sets, to watch the overflow flip on and off.
//   cssdir                the solid strip in a box turned rtl by `direction: rtl` with no
//                         `dir` attribute anywhere.
import { onMounted, ref } from "vue";
import { SegmentedTabs } from "@glass/components/tabs";

const props = defineProps<{ which: string }>();
const [kind, dir] = props.which.split("-") as [string, "ltr" | "rtl" | undefined];
const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = labels.map((label, i) => ({ value: `t${i}`, label }));
const box = ref<HTMLElement | null>(null);
const control = ref<HTMLElement | null>(null);
const w = ref(kind === "flip" ? 1400 : 320);

declare global {
    interface Window {
        __crit?: Record<string, unknown>;
    }
}

onMounted(() => {
    window.__crit = {
        width: (px: number) => {
            w.value = px;
        },
        // One px a frame from `from` to `to`, recording each frame's state.
        sweep: (from: number, to: number) =>
            new Promise((done) => {
                const log: unknown[] = [];
                let px = from;
                const step = () => {
                    w.value = px;
                    requestAnimationFrame(() => {
                        const strip = box.value!.querySelector<HTMLElement>(".segmented-tabs")!;
                        const port = strip.querySelector<HTMLElement>(".segmented-tabs__port");
                        log.push({
                            px,
                            overflow: strip.hasAttribute("data-overflow"),
                            fadeEnd: port ? getComputedStyle(port).getPropertyValue("--fade-end") : null,
                            fadeStart: port ? getComputedStyle(port).getPropertyValue("--fade-start") : null,
                            mask: port ? getComputedStyle(port).maskImage !== "none" : null,
                        });
                        if (px === to) done(log);
                        else {
                            px += Math.sign(to - from);
                            step();
                        }
                    });
                };
                step();
            }),
        glide: (px: number) => {
            const strip = box.value!.querySelector<HTMLElement>(".segmented-tabs")!;
            const sign = getComputedStyle(strip).direction === "rtl" ? -1 : 1;
            strip.scrollTo({ left: sign * px, behavior: "smooth" });
            control.value?.scrollTo({ left: sign * px, behavior: "smooth" });
        },
        read: () => {
            const strip = box.value!.querySelector<HTMLElement>(".segmented-tabs")!;
            const port = strip.querySelector<HTMLElement>(".segmented-tabs__port");
            const r = strip.getBoundingClientRect();
            const c = control.value?.getBoundingClientRect();
            return {
                strip: { x: r.left, y: r.top, w: r.width, h: r.height, cw: strip.clientWidth, sl: strip.scrollLeft, sw: strip.scrollWidth },
                overflow: strip.hasAttribute("data-overflow"),
                fadeStart: port?.hasAttribute("data-fade-start") ?? null,
                fadeEnd: port?.hasAttribute("data-fade-end") ?? null,
                maskImage: port ? getComputedStyle(port).maskImage : null,
                maskPosition: port ? getComputedStyle(port).maskPosition : null,
                control: c ? { x: c.left, y: c.top, w: c.width, h: c.height, sl: control.value!.scrollLeft } : null,
                dirMatch: strip.matches(":dir(rtl)"),
                direction: getComputedStyle(strip).direction,
            };
        },
    };
});
</script>

<template>
    <section class="cr-section" :dir="kind === 'cssdir' ? undefined : dir">
        <div ref="box" class="cr-box" :style="{ width: `${w}px` }" :class="{ 'cr-cssrtl': kind === 'cssdir' }">
            <SegmentedTabs model-value="t0" :options="opts" class="cr-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="cr-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
        <div v-if="kind === 'glide'" ref="control" class="cr-control">
            <div class="cr-run">
                <span v-for="o in opts" :key="o.value" class="cr-solid cr-cell">{{ o.label }}</span>
            </div>
        </div>
    </section>
</template>

<style>
.cr-section {
    margin: 120px auto 0;
    width: fit-content;
    display: grid;
    gap: 24px;
}
.cr-box {
    display: flex;
}
.cr-cssrtl {
    direction: rtl;
}
.cr-paint .segmented-tab {
    padding: 0;
}
.cr-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: rgb(200 30 30);
    white-space: nowrap;
}
.cr-control {
    width: 320px;
    overflow-x: auto;
    scrollbar-width: none;
    mask-image: linear-gradient(to right, transparent 0, black 16px, black calc(100% - 16px), transparent 100%);
}
@media (prefers-reduced-motion: no-preference) {
    .cr-control,
    .cr-paint {
        scroll-behavior: smooth;
    }
}
.cr-run {
    display: flex;
    width: max-content;
}
</style>
