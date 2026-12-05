<script setup lang="ts">
// A hover dock (collapse="closed", the defaults) between two plain buttons. The page logs
// each leave, focus leave, Escape, outside press and fold of the dock with its time, and
// the dock's width on every frame after a fold starts.
import { onMounted, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

type Mark = { kind: string; t: number };
const log: { marks: Mark[]; widths: number[] } = { marks: [], widths: [] };
(window as unknown as { __log: typeof log }).__log = log;
const dockRef = useTemplateRef<InstanceType<typeof GlassDock>>("dock");

onMounted(() => {
    const root = (dockRef.value?.$el ?? null) as HTMLElement | null;
    if (!root) return;
    const mark = (kind: string) => log.marks.push({ kind, t: performance.now() });
    root.addEventListener("mouseleave", () => mark("leave"));
    root.addEventListener("focusout", (e) => {
        const to = (e as FocusEvent).relatedTarget;
        if (!(to instanceof Node && root.contains(to))) mark("focusout");
    });
    window.addEventListener("keydown", (e) => e.key === "Escape" && mark("escape"), true);
    window.addEventListener("pointerdown", (e) => !root.contains(e.target as Node) && mark("outside"), true);
    let open = root.classList.contains("expanded");
    new MutationObserver(() => {
        const now = root.classList.contains("expanded");
        if (now === open) return;
        open = now;
        mark(now ? "open" : "fold");
        if (now) return;
        log.widths = [];
        const t0 = performance.now();
        const step = () => {
            log.widths.push(root.getBoundingClientRect().width);
            if (performance.now() - t0 < 1200) requestAnimationFrame(step);
        };
        step();
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
});
</script>

<template>
    <div class="linger-page" data-ready>
        <button id="before" type="button">Before</button>
        <GlassDock ref="dock" data-testid="dock" collapsed-label="Tools">
            <template #collapsed>
                <span class="linger-face" aria-hidden="true">≡</span>
            </template>
            <DockControl type="button" aria-label="Bold">B</DockControl>
            <DockControl type="button" aria-label="Italic">I</DockControl>
            <DockControl type="button" aria-label="Underline">U</DockControl>
            <DockControl type="button" aria-label="Link">L</DockControl>
        </GlassDock>
        <button id="after" type="button">After</button>
    </div>
</template>

<style scoped>
.linger-page {
    display: flex;
    gap: 48px;
    align-items: center;
    padding: 120px 64px;
    min-block-size: 100vh;
}
.linger-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
