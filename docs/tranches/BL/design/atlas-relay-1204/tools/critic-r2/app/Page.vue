<script setup lang="ts">
// The round-2 critic's page. One scene per load.
//   s=dock  atlas's figure dock (the build seat's round-2 scene, copied): end-anchored, cockpit,
//           closed collapse, hover open at 120 ms, plain run, Table and Enlarge leading, More,
//           &tray=1|2, &preset=none, &narrow=1 (atlas's plate under 40rem: the gaps 0).
//   s=flip  an open dock (collapse false), start-anchored, Table and Enlarge leading, &n= seats
//           and a text chip as the last seat, in a host whose width the probe sets
//           (__c.setCap). &preset=none drops the cockpit preset, &plain=1 sets run="plain",
//           &closed=1 makes it a closed-collapse dock with a More face. __c.setChip(text) changes
//           the chip's text, so one seat changes its own width.
// Every window error event is kept in window.__errs.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "dock";
const tray = Number(q.get("tray") ?? "1");
const preset = q.get("preset") ?? "cockpit";
const pin = q.get("pin") !== "0";
const narrow = q.get("narrow") === "1";
const n = Number(q.get("n") ?? "6");
const plain = q.get("plain") === "1";
const closed = q.get("closed") === "1";
const cap = ref(Number(q.get("cap") ?? "2000"));
const chip = ref(q.get("chip") ?? "0:00");
const seats = Array.from({ length: n }, (_, i) => i + 1);
const dx = Number(q.get("dx") ?? "0");

const errs: string[] = [];
window.addEventListener("error", (e) => errs.push(String(e.message)));
(window as unknown as { __errs: string[] }).__errs = errs;

const k2 = (x: number) => Math.round(x * 100) / 100;
const box = (el: Element | null) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return [k2(r.left), k2(r.top), k2(r.width), k2(r.height)];
};
function frame(t0: number) {
    const t = Math.round((performance.now() - t0) * 10) / 10;
    const d = document.querySelector<HTMLElement>(".glass-dock");
    const run = document.querySelector<HTMLElement>(".glass-dock .dock-layer--full");
    return {
        t,
        dock: box(d),
        folded: d?.classList.contains("collapsed") ?? null,
        morph: d?.hasAttribute("data-morphing") ?? null,
        fits: d?.hasAttribute("data-run-fits") ?? null,
        table: box(document.querySelector('[data-c="table"]')),
        enlarge: box(document.querySelector('[data-c="enlarge"]')),
        more: box(document.querySelector('[data-c="more"]')),
        run: box(run),
        seat1: box(document.querySelector('[data-c="seat-1"]')),
        chip: box(document.querySelector('[data-c="chip"]')),
        scroll: run ? run.scrollLeft : null,
        errs: errs.length,
    };
}
let out: unknown[] = [];
let on = false;
let t0 = 0;
const rec = {
    start() {
        out = [];
        on = true;
        t0 = performance.now();
        const tick = () => {
            if (!on) return;
            out.push(frame(t0));
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        return true;
    },
    stop() {
        on = false;
        return { frames: out };
    },
};
(window as unknown as { __c: unknown }).__c = {
    rec,
    frame: () => frame(performance.now()),
    setCap: (px: number) => (cap.value = px),
    setChip: (text: string) => (chip.value = text),
};
</script>

<template>
    <main v-if="s === 'dock'" class="c-dock-page">
        <div class="c-plate">
            <div class="c-head">
                <span class="c-title">A figure</span>
                <div class="c-dock-seat" :class="{ 'c-pin': pin, 'c-narrow': narrow }">
                    <GlassDock
                        orientation="horizontal"
                        collapse="closed"
                        expand-on="hover"
                        :hover-intent="120"
                        run="plain"
                        anchor="end"
                        collapsed-label="Tools for a figure"
                        backdrop-mode="static"
                        shape="pill"
                        :data-preset="preset === 'cockpit' ? 'cockpit' : undefined"
                        class="c-dock"
                    >
                        <template #persistent>
                            <DockControl aria-label="Table" data-c="table"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1" fill="none" stroke="currentColor" /></svg></DockControl>
                            <DockControl aria-label="Enlarge" data-c="enlarge"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7V3h4M13 9v4H9" fill="none" stroke="currentColor" /></svg></DockControl>
                        </template>
                        <template #collapsed>
                            <span class="c-more" data-c="more"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="8" r="1" /><circle cx="8" cy="8" r="1" /><circle cx="12" cy="8" r="1" /></svg></span>
                        </template>
                        <DockControl aria-label="Download" data-c="download"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M5 7l3 3 3-3M3 13h10" fill="none" stroke="currentColor" /></svg></DockControl>
                        <DockControl v-if="tray > 1" aria-label="View data" data-c="view"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" fill="none" stroke="currentColor" /></svg></DockControl>
                    </GlassDock>
                </div>
            </div>
        </div>
    </main>
    <main v-else class="c-flip-page" :style="{ paddingInlineStart: `${100 + dx}px` }">
        <div class="c-host" :style="{ inlineSize: `${cap}px` }">
            <GlassDock
                orientation="horizontal"
                :collapse="closed ? 'closed' : false"
                anchor="start"
                collapsed-label="Tools"
                backdrop-mode="static"
                shape="pill"
                :run="plain ? 'plain' : undefined"
                :data-preset="preset === 'cockpit' ? 'cockpit' : undefined"
                class="c-flip-dock"
            >
                <template #persistent>
                    <DockControl aria-label="Table" data-c="table"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1" fill="none" stroke="currentColor" /></svg></DockControl>
                    <DockControl aria-label="Enlarge" data-c="enlarge"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7V3h4M13 9v4H9" fill="none" stroke="currentColor" /></svg></DockControl>
                </template>
                <template v-if="closed" #collapsed>
                    <span class="c-more" data-c="more"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="8" r="1" /><circle cx="8" cy="8" r="1" /><circle cx="12" cy="8" r="1" /></svg></span>
                </template>
                <DockControl v-for="i in seats" :key="i" :aria-label="`Seat ${i}`" :data-c="`seat-${i}`"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" /></svg></DockControl>
                <span class="c-chip" data-c="chip">{{ chip }}</span>
            </GlassDock>
        </div>
    </main>
</template>

<style>
.c-dock-page { padding: 120px 0 0; }
.c-plate { margin-inline-start: auto; inline-size: 720px; margin-inline-end: 40px; }
.c-head { display: flex; align-items: center; justify-content: space-between; min-block-size: 56px; }
.c-dock-seat { display: flex; justify-content: flex-end; min-inline-size: 44px; }
.c-dock { max-inline-size: 100%; }
.c-pin .c-dock.glass-dock:not(.vertical) { --dock-padding-inline: var(--dock-pad-collapsed, var(--dock-padding-block, 0.375rem)); }
.c-narrow .c-dock.glass-dock.glass-dock { --dock-layer-gap: 0px; --dock-run-gap: 0px; --dock-padding-inline: 0.25rem; }
.c-g { inline-size: 16px; block-size: 16px; min-inline-size: 16px; min-block-size: 16px; }
.c-more { display: inline-grid; place-items: center; inline-size: 100%; block-size: 100%; }
.c-flip-page { padding: 120px 0 0 100px; }
.c-host { display: block; }
.c-flip-dock { max-inline-size: 100%; }
.c-chip { display: inline-grid; place-items: center; padding-inline: 8px; font: 500 13px/1 system-ui, sans-serif; white-space: nowrap; }
</style>
