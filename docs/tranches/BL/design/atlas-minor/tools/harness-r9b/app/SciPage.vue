<script setup lang="ts">
// The SCI critic's cells, round 2. ?am=<mode>:
//   sci-atlas      atlas's DataDialog structure at 1440 (lv-atlas da0528f): <Dialog :open> with
//                  its content under v-if="entry", where `open` is `entry != null` and `entry`
//                  comes from ?browse= (pushed by the door, popped by history.back() on close,
//                  read back on popstate, as useViewParams does). The door hands its element as
//                  :origin, as the note's step 7 asks. hold=1 keeps the entry mounted until the
//                  content's leave-finished.
//   sci-fit        a fit DataTable (20 columns: a 16rem lead, 19 at 139 px) in a 1202 x 480 host,
//                  mounted by __sciMount(); __sciCols() swaps in atlas's next grain (new keys,
//                  wider figure columns); __sciWidth(w) sizes the host.
//   sci-sheet      atlas's phone route at 390: a door opens <Dialog> with a bottom SheetContent at
//                  detents [1]; the browser section (toolbar, provenance line, DataTable) uses the
//                  note's grid rows; the DataTable is responsive, role=grid, fit, with atlas's
//                  useVirtualWindow over 2,000 rows of 12 columns through viewportRef and rowRef,
//                  and the note's step-5 card rules with its 8 px gap.
//   sci-interrupt  a Dialog grown from a button (512 px plate): the probe closes it during the
//                  entrance and opens it again during the exit.
// Samplers: __sciStart(kind) records, on each animation frame, a reading taken in the rAF
// callback ("pre") and one taken in a task posted from it, which runs after that frame's
// rendering update (style, layout, ResizeObserver delivery, paint) and so reads what the frame
// painted ("post").
import { computed, h, ref, shallowRef, watch } from "vue";
import { SpringProgress } from "@mkbabb/keyframes.js";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { springPreset } from "@glass/composables/motion/spring/springPresets";
import { readExitClock } from "@glass/composables/motion/spring/exitClock";
import { motionTempo } from "@glass/composables/motion/core/motionTempo";
import { useVirtualWindow, type VirtualItem } from "./atlas/useVirtualWindow";

declare global {
    interface Window {
        __sciMount?: () => void;
        __sciCols?: () => void;
        __sciWidth?: (w: number) => void;
        __sciStart?: (kind: string) => void;
        __sciStop?: () => { pre: unknown[]; post: unknown[] };
        __sciLeave?: number;
        __sciBound?: Record<string, number | null>;
        __sciVirtual?: () => Record<string, unknown>;
    }
}

const params = new URLSearchParams(window.location.search);
const mode = params.get("am") ?? "sci-atlas";
const hold = params.get("hold") === "1";
const FRAME = 1000 / 60;

// ── samplers ─────────────────────────────────────────────────────────────────────────
function readPlate(): Record<string, unknown> {
    const el = document.querySelector('[data-slot="dialog-content"]') as HTMLElement | null;
    if (!el) return { gone: true };
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity) };
}
function readTable(): Record<string, unknown> {
    const vp = document.querySelector(".data-table-viewport, .table-container") as HTMLElement | null;
    const heads = document.querySelectorAll("thead th").length;
    const lead = document.querySelector("thead th") as HTMLElement | null;
    return {
        heads,
        cards: !!document.querySelector(".data-table-cards"),
        sw: vp?.scrollWidth ?? null,
        cw: vp?.clientWidth ?? null,
        lead: lead ? +lead.getBoundingClientRect().width.toFixed(1) : null,
        hostW: document.getElementById("host")?.getBoundingClientRect().width ?? null,
    };
}
function readSheet(): Record<string, unknown> {
    const sheet = document.querySelector('[data-slot="sheet-content"]') as HTMLElement | null;
    const r = sheet?.getBoundingClientRect();
    return {
        ...readTable(),
        sheetTop: r ? +r.top.toFixed(1) : null,
        sheetH: r ? +r.height.toFixed(1) : null,
        mounted: document.querySelectorAll(".data-table-card, tbody tr").length,
    };
}
const readers: Record<string, () => Record<string, unknown>> = {
    plate: readPlate,
    table: readTable,
    sheet: readSheet,
};
let on = false;
let pre: unknown[] = [];
let post: unknown[] = [];
window.__sciStart = (kind: string) => {
    const read = readers[kind];
    pre = [];
    post = [];
    on = true;
    const channel = new MessageChannel();
    let frameAt = 0;
    channel.port1.onmessage = () => post.push({ ft: +frameAt.toFixed(1), ...read() });
    const loop = (ft: number) => {
        frameAt = ft;
        pre.push({ ft: +ft.toFixed(1), ...read() });
        channel.port2.postMessage(0);
        if (on) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};
window.__sciStop = () => {
    on = false;
    return { pre, post };
};
(window as unknown as { __sciPeek: () => unknown }).__sciPeek = () => ({
    pre: pre.length,
    post: post.length,
    tail: post.slice(-10),
});

// ── the clocks' bounds, as the builder's page computes them ──────────────────────────
function springStep(row: "panel" | "present"): number {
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
function exitStep(row: "panel" | "present", stretch = 1): number | null {
    const clock = readExitClock(row, false, stretch);
    if (!clock) return null;
    const dk = FRAME / clock.ms;
    let max = 0;
    for (let k = 0; k < 1; k += 0.0005) max = Math.max(max, clock.ease(Math.min(1, k + dk)) - clock.ease(k));
    return max;
}
window.__sciBound = {
    panel: springStep("panel"),
    present: springStep("present"),
    panelExit: exitStep("panel"),
    presentExit: exitStep("present", 1.5),
};

// ── sci-atlas: atlas's DataDialog structure ──────────────────────────────────────────
const readBrowse = () => new URLSearchParams(window.location.search).get("browse");
const browse = ref<string | null>(readBrowse());
window.addEventListener("popstate", () => (browse.value = readBrowse()));
const entry = computed(() => (browse.value ? { id: browse.value } : null));
const held = shallowRef<{ id: string } | null>(null);
watch(entry, (e) => {
    if (e) held.value = e;
});
const isOpen = computed(() => entry.value != null);
const mountedEntry = computed(() => (hold ? held.value : entry.value));
const opener = shallowRef<HTMLElement | null>(null);
window.__sciLeave = 0;
function door(event: MouseEvent): void {
    opener.value = event.currentTarget as HTMLElement;
    const url = new URL(window.location.href);
    url.searchParams.set("browse", "fig-1");
    window.history.pushState(null, "", url);
    browse.value = "fig-1";
}
function onAtlasOpenChange(next: boolean): void {
    if (!next && browse.value) window.history.back();
}
function onLeave(): void {
    window.__sciLeave = (window.__sciLeave ?? 0) + 1;
    if (hold && !entry.value) held.value = null;
}

// ── sci-interrupt ────────────────────────────────────────────────────────────────────
const plainOpen = ref(false);
function plainDoor(event: MouseEvent): void {
    opener.value = event.currentTarget as HTMLElement;
    plainOpen.value = true;
}

// ── sci-fit ──────────────────────────────────────────────────────────────────────────
function makeColumns(keys: string[], figure: string): DataTableColumn[] {
    return keys.map((key, i) => ({
        key,
        label: i === 0 ? "District" : `Measure ${key}`,
        width: i === 0 ? "16rem" : figure,
        rowHeader: i === 0,
        align: i === 0 ? "left" : "right",
    }));
}
const fitKeysA = ["name", ...Array.from({ length: 19 }, (_, i) => `m${i + 1}`)];
const fitKeysB = ["name", ...Array.from({ length: 16 }, (_, i) => `m${i + 4}`), "y1", "y2"];
const fitCols = shallowRef(makeColumns(fitKeysA, "139px"));
const fitRows = Array.from({ length: 120 }, (_, r) => {
    const row: Record<string, unknown> = { _id: `r${r}`, name: `District ${r + 1}` };
    for (const k of [...fitKeysA, "y1", "y2"].slice(1)) row[k] = ((r + 1) * 37 * k.length) % 10007;
    return row;
});
const fitOn = ref(false);
const hostW = ref(1202);
window.__sciMount = () => (fitOn.value = true);
window.__sciCols = () => (fitCols.value = makeColumns(fitKeysB, "160px"));
window.__sciWidth = (w: number) => (hostW.value = w);

// ── sci-sheet: atlas's phone route, virtualized cards ────────────────────────────────
const sheetOpen = ref(false);
const sheetKeys = ["name", ...Array.from({ length: 11 }, (_, i) => `f${i + 1}`)];
const sheetColumns: DataTableColumn[] = sheetKeys.map((key, i) => ({
    key: `item.${key}`,
    label: i === 0 ? "District" : `Figure ${i}`,
    width: i === 0 ? "var(--source-lead-col, 16rem)" : "max(9rem, calc(7ch + 1.5rem + 1px))",
    rowHeader: i === 0,
    align: i === 0 ? "left" : "right",
}));
type SRow = Record<string, unknown> & { _id: string };
const sheetRows: SRow[] = Array.from({ length: 2000 }, (_, r) => {
    const row: SRow = { _id: `s${r}`, name: `District ${r + 1}` };
    for (const k of sheetKeys.slice(1)) row[k] = ((r + 1) * 97) % 100003;
    return row;
});
const sViewport = shallowRef<HTMLElement | null>(null);
const sVirtual = useVirtualWindow<SRow, string>({
    items: mode === "sci-sheet" ? sheetRows : [],
    viewport: sViewport,
    key: (row) => row._id,
    estimateSize: 42,
    gap: 8,
});
const sItems = computed<VirtualItem<SRow, string>[]>(() => [...sVirtual.items.value]);
const sObservers = new Map<string, () => void>();
function sRowRef(element: HTMLElement | null, row: VirtualItem<SRow, string>): void {
    sObservers.get(row.key)?.();
    sObservers.delete(row.key);
    if (element) sObservers.set(row.key, sVirtual.observe(row.key, element));
}
const sAttrs = (row: VirtualItem<SRow, string>) => ({
    class: "source-browser__row",
    "aria-rowindex": row.index + 2,
    style: { transform: `translateY(${row.top}px)` },
});
window.__sciVirtual = () => ({
    total: sVirtual.totalSize.value,
    items: sVirtual.items.value.length,
    first: sVirtual.items.value[0]?.index ?? null,
    last: sVirtual.items.value.at(-1)?.index ?? null,
});
const Toolbar = () =>
    h("div", { class: "sci-toolbar" }, [
        h("button", { type: "button" }, "All rows"),
        h("button", { type: "button" }, "By year"),
        h("button", { type: "button" }, "CSV"),
        h("button", { type: "button" }, "JSON"),
    ]);
</script>

<template>
    <main class="am-page">
        <template v-if="mode === 'sci-atlas'">
            <button id="opener" type="button" class="am-opener" style="left: 40px; top: 60px" @click="door">
                View data
            </button>
            <Dialog :open="isOpen" :origin="opener" @update:open="onAtlasOpenChange">
                <DialogContent
                    v-if="mountedEntry"
                    class="am-room data-dialog--dialog"
                    :data-browse="mountedEntry.id"
                    @leave-finished="onLeave"
                >
                    <DialogHeader>
                        <DialogTitle>The rows behind the figure</DialogTitle>
                        <DialogDescription class="sr-only">The rows behind this figure.</DialogDescription>
                    </DialogHeader>
                    <p>Loading the rows…</p>
                </DialogContent>
            </Dialog>
        </template>

        <template v-if="mode === 'sci-interrupt'">
            <button id="opener" type="button" class="am-opener" style="left: 40px; top: 60px" @click="plainDoor">
                Open the data
            </button>
            <Dialog :open="plainOpen" :origin="opener" @update:open="(v: boolean) => (plainOpen = v)">
                <DialogContent class="am-dialog">
                    <DialogHeader>
                        <DialogTitle>The rows behind the figure</DialogTitle>
                        <DialogDescription>Every district, every year.</DialogDescription>
                    </DialogHeader>
                    <p>A plate that grows from the button and returns there.</p>
                </DialogContent>
            </Dialog>
        </template>

        <div v-if="mode === 'sci-fit'" id="host" :style="{ inlineSize: `${hostW}px`, blockSize: '480px' }">
            <DataTable v-if="fitOn" :columns="fitCols" :rows="fitRows" fit aria-label="Every district" />
        </div>

        <template v-if="mode === 'sci-sheet'">
            <button id="opener" type="button" class="am-opener" style="left: 24px; top: 120px" @click="sheetOpen = true">
                View data
            </button>
            <Dialog :open="sheetOpen" @update:open="(v: boolean) => (sheetOpen = v)">
                <SheetContent side="bottom" :detents="[1]" class="data-dialog data-dialog--sheet">
                    <DialogHeader class="data-dialog__head">
                        <DialogTitle class="data-dialog__title">The rows behind the figure</DialogTitle>
                        <DialogDescription class="sr-only">The rows behind this figure.</DialogDescription>
                    </DialogHeader>
                    <section class="source-browser data-dialog__body" aria-label="Every district">
                        <Toolbar />
                        <p class="sci-line">Source. 2,000 rows.</p>
                        <DataTable
                            class="source-browser__table"
                            :style="{ '--source-total-size': `${sVirtual.totalSize.value}px` }"
                            :columns="sheetColumns"
                            :rows="sItems"
                            role="grid"
                            aria-label="Every district rows"
                            :aria-row-count="sVirtual.ariaRowCount.value + 1"
                            :get-row-id="(row: VirtualItem<SRow, string>) => row.key"
                            :get-row-attrs="sAttrs"
                            :row-ref="sRowRef"
                            :viewport-ref="(el: HTMLElement | null) => (sViewport = el)"
                            responsive
                            fit
                        />
                    </section>
                </SheetContent>
            </Dialog>
        </template>
    </main>
</template>

<style>
/* atlas's DataDialog plate and the note's step 1 (DataDialog.vue, SourceDataBrowser.vue). */
.data-dialog--dialog {
    grid-template-rows: auto minmax(0, 1fr);
    overflow: hidden;
}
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
