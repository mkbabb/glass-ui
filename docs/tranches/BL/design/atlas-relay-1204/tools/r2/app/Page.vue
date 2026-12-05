<script setup lang="ts">
// Two scenes, one per load.
//   s=dock   atlas's figure dock as PlateDock builds it: an end-anchored horizontal GlassDock
//            (cockpit preset, closed collapse, hover open at 120 ms, plain run, static plate,
//            pill), two persistent seats (Table, Enlarge), a More face, and &tray=1|2 tray
//            seats. &preset=none drops the cockpit preset. &pin=0 drops atlas's pin of the
//            open inline pad to the folded pad (PlateDock.vue, "one value at rest and open").
//   s=sheet  atlas's phone detail sheet as EntityDetail builds it: a non-modal Dialog with a
//            bottom SheetContent, detents [0.5, 1] at 0.5, seated above a 72 px foot bar
//            (inset-block-end), with a fixed bar painted under it. #open opens it.
// __c.rec.start() films every frame until __c.rec.stop().
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { Dialog, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "dock";
const tray = Number(q.get("tray") ?? "1");
const preset = q.get("preset") ?? "cockpit";
const pin = q.get("pin") !== "0";
// &narrow=1: atlas's plate under 40rem (ChartFrame.css) sets the figure dock's gaps to 0.
const narrow = q.get("narrow") === "1";
const open = ref(false);
const dx = Number(q.get("dx") ?? "0");
const seats = Array.from({ length: 12 }, (_, i) => i + 1);
const detent = ref<number | null>(0.5);

const k2 = (x: number) => Math.round(x * 100) / 100;
const box = (el: Element | null) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return [k2(r.left), k2(r.top), k2(r.width), k2(r.height)];
};
function frame(t0: number) {
    const t = Math.round((performance.now() - t0) * 10) / 10;
    if (s === "dock") {
        const d = document.querySelector<HTMLElement>(".glass-dock");
        return {
            t,
            dock: box(d),
            folded: d?.classList.contains("collapsed") ?? null,
            morph: d?.hasAttribute("data-morphing") ?? null,
            table: box(document.querySelector('[data-c="table"]')),
            enlarge: box(document.querySelector('[data-c="enlarge"]')),
            more: box(document.querySelector('[data-c="more"]')),
        };
    }
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    return { t, plate: box(plate), present: !!plate };
}
let out: unknown[] = [];
let on = false;
let t0 = 0;
const marks: { t: number; what: string }[] = [];
const rec = {
    start() {
        out = [];
        marks.length = 0;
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
    mark(what: string) {
        marks.push({ t: Math.round((performance.now() - t0) * 10) / 10, what });
    },
    stop() {
        on = false;
        return { frames: out, marks: [...marks] };
    },
};
(window as unknown as { __c: unknown }).__c = { rec, open, frame: () => frame(performance.now()) };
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
    <main v-else-if="s === 'scroll'" class="c-scroll-page" :style="{ paddingInlineStart: `${100 + dx}px` }">
        <GlassDock
            orientation="horizontal"
            :collapse="false"
            anchor="start"
            collapsed-label="Tools"
            backdrop-mode="static"
            shape="pill"
            :data-preset="preset === 'cockpit' ? 'cockpit' : undefined"
            class="c-scroll-dock"
        >
            <template #persistent>
                <DockControl aria-label="Table" data-c="table"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1" fill="none" stroke="currentColor" /></svg></DockControl>
                <DockControl aria-label="Enlarge" data-c="enlarge"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 7V3h4M13 9v4H9" fill="none" stroke="currentColor" /></svg></DockControl>
            </template>
            <DockControl v-for="i in seats" :key="i" :aria-label="`Seat ${i}`" :data-c="`seat-${i}`"><svg class="c-g" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" /></svg></DockControl>
        </GlassDock>
    </main>
    <main v-else class="c-sheet-page">
        <button id="open" type="button" class="c-open" @click="open = true">Open</button>
        <p v-for="i in 30" :key="i" class="c-row">Row {{ i }} of the page under the sheet.</p>
        <div class="c-bar" data-c="bar"><span class="c-pill" /></div>
        <Dialog v-model:open="open" :modal="false">
            <SheetContent
                v-model:detent="detent"
                side="bottom"
                :detents="[0.5, 1]"
                class="c-sheet"
            >
                <DialogHeader><DialogTitle>Wake County</DialogTitle></DialogHeader>
                <div class="c-body"><p v-for="i in 12" :key="i">A line of the detail, {{ i }}.</p></div>
            </SheetContent>
        </Dialog>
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
.c-sheet-page { padding: 16px; }
.c-scroll-page { padding-block-start: 120px; }
.c-scroll-dock { max-inline-size: 300px; }
.c-open { padding: 12px 20px; }
.c-row { margin: 12px 0; }
.c-bar { position: fixed; inset-inline: 0; inset-block-end: 0; block-size: 72px; display: grid; place-items: center; pointer-events: none; z-index: 1; }
.c-pill { inline-size: 220px; block-size: 56px; border-radius: 28px; background: oklch(0.3 0.02 250 / 0.9); }
.c-sheet { inset-block-end: 72px; max-block-size: calc(100dvh - 72px); }
.c-body { padding: 8px 0; }
</style>
