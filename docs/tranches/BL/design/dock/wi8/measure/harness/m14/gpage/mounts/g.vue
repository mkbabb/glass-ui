<script setup lang="ts">
// MEASURE-14 part H.4 (RU-385 as amended M13-3): gregg's figure dock (w-greggfig), copied whole from the measure page
// (m13/dock-wi8.vue :1597-1612, its script :301-374 and its styles :1788-1794), on a page of its own beside the tree, so the
// same cell builds on v11.3.1's tree (no name the redesign added) and on the tip's. `?branch=1` attaches gregg's reduce
// branch (dockFold.ts :334-440, as the measure page restates it). The test ids are the measure page's.
import { ref, onMounted } from "vue";
import { GlassDock, DockControl, DockSeparator } from "@glass/components/dock";
import { ChevronDown, BarChart3, Table2 } from "@lucide/vue";
const q = new URLSearchParams(location.search);
const greggBranch = q.get("branch") === "1";
const greggChoice = ref("Week");
const greggView = ref("chart");
onMounted(() => { if (greggBranch) attachGreggReduce(() => document.querySelector<HTMLElement>("[data-testid=w-greggfig]")); });
function cssMs(v: string): number { const n = parseFloat(v); return Number.isFinite(n) ? (v.trim().endsWith("ms") ? n : n * 1000) : 0; }
function attachGreggReduce(el: () => HTMLElement | null): void {
    const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const probe = document.createElement("i"); probe.hidden = true; probe.style.transitionDelay = "var(--spring-dock-exit-duration)"; document.body.append(probe);
    const exitMs = cssMs(getComputedStyle(probe).transitionDelay) || 200; probe.remove();
    const ease = getComputedStyle(document.documentElement).getPropertyValue("--motion-ease-out").trim() || "ease-out";
    const LEAVING = "data-fold-leaving", EASING = "data-fold-easing";
    let restW = 0; let wasCollapsed: boolean | null = null; let runs: Animation[] = []; let unpin: (() => void) | undefined;
    const restLayer = new WeakMap<HTMLElement, { w: number; end: number }>();
    const readRest = (d: HTMLElement) => { const act = d.querySelector<HTMLElement>(".dock-layer.is-active"); if (!act || d.hasAttribute(EASING) || d.hasAttribute("data-morphing")) return; const a = act.getBoundingClientRect(); restLayer.set(act, { w: a.width, end: d.getBoundingClientRect().right - a.right }); };
    const startNow = (rs: Animation[]) => { const t = document.timeline.currentTime; if (t !== null) for (const r of rs) r.startTime = t; return rs; };
    const onFlip = () => {
        const d = el(); if (!d) return;
        const now = d.classList.contains("collapsed"); const flipped = wasCollapsed !== null && now !== wasCollapsed; wasCollapsed = now;
        if (!flipped || !restW || !d.isConnected) return;
        const from = restW;
        for (const r of runs) r.cancel(); runs = []; unpin?.();
        if (!reduce()) return;
        d.querySelectorAll(`[${LEAVING}]`).forEach((n) => n.removeAttribute(LEAVING));
        const to = d.getBoundingClientRect().width;
        const rs: Animation[] = [];
        if (Math.abs(to - from) >= 1) { const w = d.animate([{ inlineSize: `${from}px` }, { inlineSize: `${to}px` }], { duration: exitMs, easing: ease }); w.startTime = document.timeline.currentTime; rs.push(w); }
        const on = d.querySelector<HTMLElement>(now ? ".dock-layer--summary" : ".dock-layer--full");
        const off = d.querySelector<HTMLElement>(now ? ".dock-layer--full" : ".dock-layer--summary");
        const rest = off ? restLayer.get(off) : undefined; const onW = rest ? rest.w + (to - from) : 0;
        if (rs.length && rest && off && on && onW > 0) {
            d.setAttribute(EASING, "");
            Object.assign(off.style, { insetInlineStart: "auto", insetInlineEnd: `${rest.end}px`, inlineSize: `${rest.w}px` });
            Object.assign(on.style, { inlineSize: `${onW}px` });
            const hold = on.animate([{ translate: `${from - to}px 0` }, { translate: "0 0" }], { duration: exitMs, easing: ease }); hold.startTime = rs[0].startTime; rs.push(hold);
            const pinned = [on, off];
            unpin = () => { unpin = undefined; d.removeAttribute(EASING); requestAnimationFrame(() => readRest(d)); for (const p of pinned) Object.assign(p.style, { insetInlineStart: "", insetInlineEnd: "", inlineSize: "" }); };
            const ending = unpin; rs[0].finished.then(() => unpin === ending && ending(), () => {});
        }
        if (off) { off.setAttribute(LEAVING, ""); const r = off.animate([{ opacity: 1 }, { opacity: 0 }], { duration: exitMs, easing: ease, fill: "forwards" }); r.finished.then(() => { off.removeAttribute(LEAVING); r.cancel(); }, () => {}); rs.push(r); }
        if (on) rs.push(on.animate([{ opacity: 0 }, { opacity: 1 }], { duration: exitMs, easing: ease, fill: "backwards" }));
        runs = startNow(rs);
    };
    const go = () => {
        const d = el(); if (!d) return requestAnimationFrame(go);
        wasCollapsed = d.classList.contains("collapsed");
        new MutationObserver(onFlip).observe(d, { attributes: true, attributeFilter: ["class", "data-morphing"] });
        new ResizeObserver(() => { restW = d.getBoundingClientRect().width; readRest(d); }).observe(d);
    };
    go();
}

</script>
<template>
    <main class="g14-stage" data-story-stage>
        <div class="m12-gfig" data-testid="w-greggfig-row">
            <h3 class="m12-gfig__title" data-testid="w-greggfig-title">Visits per day, by week</h3>
            <GlassDock class="figure__dock dock--folds m12-gfig__dock" shape="pill" collapse="closed" expand-on="press" anchor="end" fit-content backdrop-mode="static" :collapsed-label="`Open the controls, set to ${greggChoice}`" data-testid="w-greggfig">
                <DockControl v-for="k in ['Day', 'Week', 'Weekday', 'Month']" :key="k" shape="tab" :active="greggChoice === k" :data-testid="`w-greggfig-${k}`" @click="greggChoice = k"><span class="dock-word">{{ k }}</span></DockControl>
                <template #collapsed>
                    <span class="dock-summary" data-testid="w-greggfig-face"><span class="dock-summary__words">{{ greggChoice }}</span><ChevronDown class="dock-summary__icon" aria-hidden="true" /></span>
                </template>
                <template #persistent-end>
                    <DockSeparator />
                    <div class="figure__views" role="group" aria-label="Visits: chart or table">
                        <DockControl :active="greggView === 'chart'" aria-label="Chart" @click="greggView = 'chart'"><BarChart3 /></DockControl>
                        <DockControl :active="greggView === 'table'" aria-label="Table" @click="greggView = 'table'"><Table2 /></DockControl>
                    </div>
                </template>
            </GlassDock>
        </div>
    </main>
</template>
<style>
.g14-stage { display: flex; flex-direction: column; inline-size: 100%; min-block-size: 100vh; }
.m12-gfig { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; inline-size: 100%; align-self: stretch; box-sizing: border-box; }
.m12-gfig__title { margin: 0; font-size: 1rem; }
.m12-gfig__dock { --dock-padding-block: 0.25rem; --dock-padding-inline: 0.375rem; }
.m12-gfig .glass-dock .dock-layer[data-fold-leaving] { visibility: visible; }
.m12-gfig .glass-dock[data-fold-easing] { overflow-x: clip; }
.m12-gfig .dock-summary { display: inline-flex; align-items: center; gap: 4px; padding-inline: 0.5rem; }
.m12-gfig .dock-summary__icon { inline-size: 14px; block-size: 14px; }
</style>
