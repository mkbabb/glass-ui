<script setup lang="ts">
// Round 4's witness cell (build seat). ?am=r4-sheet:
//   atlas's phone route at 390 (lv-atlas, DataDialog.vue and SourceDataBrowser.vue): a door
//   opens <Dialog> with a bottom SheetContent at detents [1]. Its browser section is atlas's
//   grid (toolbar, provenance line, DataTable, the note's rows `auto auto minmax(0, 1fr)`);
//   the DataTable is responsive, role=grid and fit, with atlas's useVirtualWindow over 2,000
//   rows of 12 columns through viewportRef and rowRef, and the note's step-5 card rules with
//   its 8 px gap. heavy=1 is atlas's first open: the browser arrives 100 ms after the click
//   (atlas loads it with defineAsyncComponent) and its setup runs a 90 ms task (it walks
//   every row), a 120 ms task lands 250 ms into the rise, and another 40 ms into the close.
// __r4Start() samples every frame after its rendering update (a task posted from the rAF
// callback): the Sheet's top and height, the projection, the rows mounted, and `rc`, the
// main-thread time from the frame's callback to that task. __r4Errors holds every error
// event the window hears (the ResizeObserver loop notice among them).
import { computed, defineAsyncComponent, defineComponent, h, ref, shallowRef, watch } from "vue";
import { SpringProgress } from "@mkbabb/keyframes.js";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { springPreset } from "@glass/composables/motion/spring/springPresets";
import { motionTempo } from "@glass/composables/motion/core/motionTempo";
import { useVirtualWindow, type VirtualItem } from "./atlas/useVirtualWindow";

declare global {
    interface Window {
        __r4Start?: () => void;
        __r4Stop?: () => unknown[];
        __r4Peek?: () => { n: number; tail: unknown[] };
        __r4Errors?: { at: number; message: string }[];
        __r4Tasks?: { at: number; ms: number }[];
        __r4Bound?: Record<string, number>;
        __r4Virtual?: () => Record<string, unknown>;
        __r4Leaves?: number;
    }
}

const params = new URLSearchParams(window.location.search);
const heavy = params.get("heavy") === "1";
const FRAME = 1000 / 60;

window.__r4Errors = [];
window.addEventListener("error", (event) => {
    window.__r4Errors!.push({ at: Math.round(performance.now()), message: String(event.message ?? event) });
});
window.__r4Tasks = [];
function busy(ms: number): void {
    const start = performance.now();
    while (performance.now() - start < ms) {
        /* a long task */
    }
    window.__r4Tasks!.push({ at: Math.round(start), ms: Math.round(performance.now() - start) });
}

const open = ref(false);
window.__r4Leaves = 0;
const onLeaveFinished = () => (window.__r4Leaves = (window.__r4Leaves ?? 0) + 1);
watch(open, (now) => {
    if (heavy) setTimeout(() => busy(120), now ? 250 : 40);
});

const keys = ["name", ...Array.from({ length: 11 }, (_, i) => `f${i + 1}`)];
const columns: DataTableColumn[] = keys.map((key, i) => ({
    key: `item.${key}`,
    label: i === 0 ? "District" : `Figure ${i}`,
    width: i === 0 ? "var(--source-lead-col, 16rem)" : "max(9rem, calc(7ch + 1.5rem + 1px))",
    rowHeader: i === 0,
    align: i === 0 ? "left" : "right",
}));
type SRow = Record<string, unknown> & { _id: string };
const rows: SRow[] = Array.from({ length: 2000 }, (_, r) => {
    const row: SRow = { _id: `s${r}`, name: `District ${r + 1}` };
    for (const k of keys.slice(1)) row[k] = ((r + 1) * 97) % 100003;
    return row;
});
const viewport = shallowRef<HTMLElement | null>(null);
const virtual = useVirtualWindow<SRow, string>({
    items: rows,
    viewport,
    key: (row) => row._id,
    estimateSize: 42,
    gap: 8,
});
const items = computed<VirtualItem<SRow, string>[]>(() => [...virtual.items.value]);
const observers = new Map<string, () => void>();
function rowRef(element: HTMLElement | null, row: VirtualItem<SRow, string>): void {
    observers.get(row.key)?.();
    observers.delete(row.key);
    if (element) observers.set(row.key, virtual.observe(row.key, element));
}
const rowAttrs = (row: VirtualItem<SRow, string>) => ({
    class: "source-browser__row",
    "aria-rowindex": row.index + 2,
    style: { transform: `translateY(${row.top}px)` },
});
window.__r4Virtual = () => ({
    total: virtual.totalSize.value,
    items: virtual.items.value.length,
    first: virtual.items.value[0]?.index ?? null,
    last: virtual.items.value.at(-1)?.index ?? null,
});

const Toolbar = () =>
    h("div", { class: "sci-toolbar" }, [
        h("button", { type: "button" }, "All rows"),
        h("button", { type: "button" }, "By year"),
        h("button", { type: "button" }, "CSV"),
        h("button", { type: "button" }, "JSON"),
    ]);
// The browser section, as atlas's SourceDataBrowser renders it.
const Browser = defineComponent({
    setup() {
        if (heavy) busy(90);
        return () =>
            h("section", { class: "source-browser data-dialog__body", "aria-label": "Every district" }, [
                h(Toolbar),
                h("p", { class: "sci-line" }, "Source. 2,000 rows."),
                h(DataTable, {
                    class: "source-browser__table",
                    style: { "--source-total-size": `${virtual.totalSize.value}px` },
                    columns,
                    rows: items.value,
                    role: "grid",
                    ariaLabel: "Every district rows",
                    ariaRowCount: virtual.ariaRowCount.value + 1,
                    getRowId: (row: VirtualItem<SRow, string>) => row.key,
                    getRowAttrs: rowAttrs,
                    rowRef,
                    viewportRef: (el: HTMLElement | null) => (viewport.value = el),
                    responsive: true,
                    fit: true,
                }),
            ]);
    },
});
const LateBrowser = defineAsyncComponent(
    () => new Promise<typeof Browser>((resolve) => setTimeout(() => resolve(Browser), 100)),
);
const Body = heavy ? LateBrowser : Browser;

// ── the sampler ──────────────────────────────────────────────────────────────────────
const r2 = (v: number) => Math.round(v * 100) / 100;
function read(): Record<string, unknown> {
    const sheet = document.querySelector('[data-slot="sheet-content"]') as HTMLElement | null;
    if (!sheet) return { gone: true };
    const r = sheet.getBoundingClientRect();
    return {
        top: r2(r.top),
        h: r2(r.height),
        o: Number(getComputedStyle(sheet).opacity),
        heads: document.querySelectorAll("thead th").length,
        cards: !!document.querySelector(".data-table-cards"),
        mounted: document.querySelectorAll(".data-table-card, tbody tr").length,
    };
}
let sampling = false;
let samples: unknown[] = [];
window.__r4Start = () => {
    samples = [];
    sampling = true;
    const channel = new MessageChannel();
    let frameAt = 0;
    let frameCount = 0;
    let callbackAt = 0;
    channel.port1.onmessage = () =>
        samples.push({ ft: r2(frameAt), fc: frameCount, rc: r2(performance.now() - callbackAt), ...read() });
    const loop = (ft: number) => {
        callbackAt = performance.now();
        frameAt = ft;
        frameCount += 1;
        channel.port2.postMessage(0);
        if (sampling) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};
window.__r4Stop = () => {
    sampling = false;
    return samples;
};
window.__r4Peek = () => ({ n: samples.length, tail: samples.slice(-12) });

// The largest step one 60 Hz frame of a row's spring makes, as a share of its travel.
function springStep(row: "bloom" | "dock"): number {
    const { response, dampingFraction } = springPreset(row);
    const spring = new SpringProgress({
        response: response * motionTempo(),
        dampingFraction,
        initial: 1,
        settleThreshold: 1e-3,
        velocitySettleThreshold: 1e-3,
        respectReducedMotion: false,
    });
    spring.target = 0;
    let previous = 1;
    let max = 0;
    for (let i = 0; i < 1200 && !spring.settled; i++) {
        const next = spring.tickDt(FRAME);
        max = Math.max(max, Math.abs(next - previous));
        previous = next;
    }
    return max;
}
window.__r4Bound = { bloom: springStep("bloom"), dock: springStep("dock") };
</script>

<template>
    <main class="am-page">
        <button id="opener" type="button" class="am-opener" style="left: 24px; top: 120px" @click="open = true">
            View data
        </button>
        <Dialog :open="open" @update:open="(v: boolean) => (open = v)">
            <SheetContent
                side="bottom"
                :detents="[1]"
                class="data-dialog data-dialog--sheet"
                @leave-finished="onLeaveFinished"
            >
                <DialogHeader class="data-dialog__head">
                    <DialogTitle class="data-dialog__title">The rows behind the figure</DialogTitle>
                    <DialogDescription class="sr-only">The rows behind this figure.</DialogDescription>
                </DialogHeader>
                <component :is="Body" />
            </SheetContent>
        </Dialog>
    </main>
</template>

<style>
.am-page {
    padding: 16px;
}
.am-opener {
    position: fixed;
    inline-size: 160px;
    block-size: 40px;
    border: 1px solid currentColor;
    border-radius: 8px;
    background: transparent;
}
/* atlas's DataDialog plate and the note's step 1 (DataDialog.vue, SourceDataBrowser.vue). */
.data-dialog--sheet {
    padding-block-end: calc(var(--space-family) + env(safe-area-inset-bottom, 0px));
}
.source-browser {
    display: grid;
    gap: 0.75rem;
    min-inline-size: 0;
}
.data-dialog__body {
    min-block-size: 0;
    grid-template-rows: auto auto minmax(0, 1fr);
}
.sci-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
}
.sci-toolbar button {
    min-block-size: 44px;
    padding-inline: 0.75rem;
}
.sci-line {
    margin: 0;
}
/* The note's step 5. */
.source-browser__table .data-table-card-list {
    position: relative;
    block-size: var(--source-total-size);
}
.source-browser__table .source-browser__row {
    position: absolute;
    inset-block-start: 0;
    inline-size: 100%;
}
</style>
