<script setup lang="ts">
// Round 3's witness cells (build seat), with round 4's per-frame time `rc` in the sampler. ?am=<mode>:
//   r3-dialog  atlas's DataDialog structure (lv-atlas da0528f): <Dialog :open> whose content
//              sits under v-if, `open` is `entry != null`, and `entry` comes from ?browse=,
//              pushed by the door and popped by history.back() on close, read back on
//              popstate (useViewParams' popParam). hold=0 renders from the live entry (atlas
//              today); hold=1 renders from the last entry until leave-finished, as the note
//              asks. phone=1 is the 390 route: a bottom SheetContent at detents [1]. The door
//              hands its element to the view, which keeps it as `origin` until the leave ends.
//              window.__r3Tick records, at each popstate, whether the plate is in the page in
//              the close's own tick (after Vue's flush) and at the next frame.
//   r3-fold    a fit DataTable in a 480 px host: a 16rem lead and 19 figure columns at
//              `fig` px (w= host width). layout=atlas gives it atlas's table layout (each row
//              its own fixed table, rows placed by atlas's useVirtualWindow over 300 rows, a
//              lead that wraps) with the note's step 3 widths. __r3Width(w) sizes the host;
//              __r3Fig(px) re-declares every figure column's width, as a grain switch that
//              changes figureCh does (same keys). __r3Start() samples every frame after its
//              rendering update; __r3Boxes() reads every header cell and the first rows' cells.
import { computed, h, nextTick, ref, shallowRef, watch, type FunctionalComponent } from "vue";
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
import { motionTempo } from "@glass/composables/motion/core/motionTempo";
import { readExitClock } from "@glass/composables/motion/spring/exitClock";
import { useVirtualWindow, type VirtualItem } from "./atlas/useVirtualWindow";

declare global {
    interface Window {
        __r3Tick?: { atPop: boolean; afterFlush: boolean | null; nextFrame: boolean | null; url: string }[];
        __r3Leaves?: number;
        __r3Width?: (w: number) => void;
        __r3Fig?: (px: number) => void;
        __r3Start?: (kind: string) => void;
        __r3Stop?: () => unknown[];
        __r3Peek?: () => { n: number; tail: unknown[] };
        __r3Boxes?: () => unknown;
        __r3Bound?: Record<string, number | null>;
    }
}

const params = new URLSearchParams(window.location.search);
const mode = params.get("am") ?? "r3-dialog";
const hold = params.get("hold") === "1";
const phone = params.get("phone") === "1";
const layout = params.get("layout") ?? "glass";
const FRAME = 1000 / 60;

// ── the dialog: atlas's structure ───────────────────────────────────────────────────
const readBrowse = () => new URLSearchParams(window.location.search).get("browse");
const browse = ref<string | null>(readBrowse());
const plateSel = phone ? '[data-slot="sheet-content"]' : '[data-slot="dialog-content"]';
const platePresent = () => !!document.querySelector(plateSel);
window.__r3Tick = [];
window.__r3Leaves = 0;
window.addEventListener("popstate", () => {
    browse.value = readBrowse();
    const record = { atPop: platePresent(), afterFlush: null as boolean | null, nextFrame: null as boolean | null, url: window.location.search };
    window.__r3Tick!.push(record);
    void nextTick(() => (record.afterFlush = platePresent()));
    requestAnimationFrame(() => (record.nextFrame = platePresent()));
});
const entry = computed(() => (browse.value ? { id: browse.value, title: "The rows behind the figure" } : null));
const open = computed(() => entry.value != null);
/** The view the plate shows: the live entry while open, the last one through the exit. */
const shown = shallowRef(entry.value);
watch(entry, (e) => {
    if (e) shown.value = e;
});
const mountedEntry = computed(() => (hold ? shown.value : entry.value));
/** The door's element, handed over at its click (data-view.ts in the note). */
const door = shallowRef<HTMLElement | null>(null);
const origin = shallowRef<HTMLElement | null>(null);
watch(open, (isOpen) => {
    if (!isOpen) return;
    origin.value = door.value;
    door.value = null;
});
function openFromDoor(event: MouseEvent): void {
    door.value = event.currentTarget as HTMLElement;
    const url = new URL(window.location.href);
    url.searchParams.set("browse", "fig-1");
    window.history.pushState(null, "", url);
    browse.value = "fig-1";
}
function onOpenChange(next: boolean): void {
    if (!next && browse.value) window.history.back();
}
function onLeaveFinished(): void {
    window.__r3Leaves = (window.__r3Leaves ?? 0) + 1;
    if (!open.value) {
        shown.value = null;
        origin.value = null;
    }
}

// ── the fold ─────────────────────────────────────────────────────────────────────────
const hostW = ref(Number(params.get("w") ?? "1100"));
const fig = ref(Number(params.get("fig") ?? "139"));
window.__r3Width = (w: number) => (hostW.value = w);
window.__r3Fig = (px: number) => (fig.value = px);
const keys = ["name", ...Array.from({ length: 19 }, (_, i) => `m${i + 1}`)];
const words = ["North", "Riverside", "Valley", "County", "Unified", "School", "District", "of", "the", "Lower", "Cape", "Fear", "Consolidated", "Public", "Charter", "Academy"];
const nameOf = (r: number) => {
    const n = 3 + ((r * 7) % 5);
    return Array.from({ length: n }, (_, i) => words[(r * 3 + i * 5) % words.length]).join(" ") + ` ${r + 1}`;
};
type FRow = Record<string, unknown> & { _id: string };
const foldRows: FRow[] = Array.from({ length: layout === "atlas" ? 300 : 120 }, (_, r) => {
    const row: FRow = { _id: `r${r}`, name: nameOf(r) };
    for (let i = 1; i < keys.length; i++) row[keys[i]] = ((r + 1) * 37 * i) % 10007;
    return row;
});
const CellText: FunctionalComponent<{ value?: unknown; row?: unknown }> = (props) =>
    h("span", { class: "source-browser__cell-text", title: String(props.value ?? "") }, String(props.value ?? "—"));
CellText.props = ["value", "row"];
const atlasCells = layout === "atlas";
const prefix = atlasCells ? "item." : "";
const foldColumns = computed<DataTableColumn[]>(() =>
    keys.map((key, i) => ({
        key: `${prefix}${key}`,
        label: i === 0 ? "District" : `Measure ${i}`,
        width: i === 0 ? "var(--source-lead-col, 16rem)" : `${fig.value}px`,
        rowHeader: i === 0,
        align: i === 0 ? "left" : "right",
        class: atlasCells ? (i === 0 ? "source-browser__cell" : "source-browser__cell source-browser__cell--figure") : undefined,
        headerClass: atlasCells ? (i === 0 ? "source-browser__head" : "source-browser__head source-browser__cell--figure") : undefined,
        component: atlasCells ? CellText : undefined,
    })),
);
const fViewport = shallowRef<HTMLElement | null>(null);
const fVirtual = useVirtualWindow<FRow, string>({
    items: mode === "r3-fold" && atlasCells ? foldRows : [],
    viewport: fViewport,
    key: (row) => row._id,
    estimateSize: 42,
});
const fItems = computed<VirtualItem<FRow, string>[]>(() => [...fVirtual.items.value]);
const fObservers = new Map<string, () => void>();
function fRowRef(element: HTMLElement | null, row: VirtualItem<FRow, string>): void {
    fObservers.get(row.key)?.();
    fObservers.delete(row.key);
    if (element) fObservers.set(row.key, fVirtual.observe(row.key, element));
}
const fAttrs = (row: VirtualItem<FRow, string>) => ({
    class: "source-browser__row",
    "aria-rowindex": row.index + 2,
    style: { transform: `translateY(${row.top}px)` },
});
const folded = ref<string[]>([]);

// ── samplers: each frame, read after its rendering update ─────────────────────────────
const r1 = (v: number) => Math.round(v * 100) / 100;
function readPlate(): Record<string, unknown> {
    const el = document.querySelector(plateSel) as HTMLElement | null;
    if (!el) return { gone: true };
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity) };
}
function readFold(): Record<string, unknown> {
    const vp = document.querySelector('[data-slot="table-container"]') as HTMLElement | null;
    const heads = Array.from(document.querySelectorAll("thead th")) as HTMLElement[];
    const out: Record<string, unknown> = {
        n: heads.length,
        ws: heads.map((th) => r1(th.getBoundingClientRect().width)),
        os: heads.slice(-3).map((th) => r1(Number(getComputedStyle(th).opacity))),
        moving: document.querySelectorAll("thead th .data-table-fold").length,
        sw: vp?.scrollWidth ?? null,
        cw: vp?.clientWidth ?? null,
        host: r1(document.getElementById("host")?.getBoundingClientRect().width ?? 0),
    };
    if (atlasCells) {
        const rows = (Array.from(document.querySelectorAll("tbody tr")) as HTMLElement[])
            .map((tr) => ({ i: Number(tr.getAttribute("aria-rowindex")), r: tr.getBoundingClientRect() }))
            .sort((a, b) => a.i - b.i);
        let overlap = 0;
        let gap = 0;
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].i !== rows[i - 1].i + 1) continue;
            const d = rows[i].r.top - rows[i - 1].r.bottom;
            overlap = Math.max(overlap, -d);
            gap = Math.max(gap, d);
        }
        out.rows = rows.length;
        out.ov = r1(overlap);
        out.gp = r1(gap);
        out.hs = rows.slice(0, 12).map((x) => r1(x.r.height));
    }
    return out;
}
const readers: Record<string, () => Record<string, unknown>> = { plate: readPlate, fold: readFold };
let sampling = false;
let samples: unknown[] = [];
window.__r3Start = (kind: string) => {
    const read = readers[kind];
    samples = [];
    sampling = true;
    const channel = new MessageChannel();
    let frameAt = 0;
    // The frames run so far: a reading taken after the next frame has run carries that
    // frame's count, so the frames between two readings are the difference.
    let frameCount = 0;
    // `rc`: the main-thread time from this frame's callback to the task, which runs after
    // the frame's rendering update (round 4).
    let callbackAt = 0;
    channel.port1.onmessage = () =>
        samples.push({ ft: r1(frameAt), fc: frameCount, rc: r1(performance.now() - callbackAt), ...read() });
    const loop = (ft: number) => {
        callbackAt = performance.now();
        frameAt = ft;
        frameCount += 1;
        channel.port2.postMessage(0);
        if (sampling) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};
window.__r3Stop = () => {
    sampling = false;
    return samples;
};
window.__r3Peek = () => ({ n: samples.length, tail: samples.slice(-12) });
window.__r3Boxes = () => {
    const box = (el: Element) => {
        const r = el.getBoundingClientRect();
        return [r1(r.x), r1(r.y), r1(r.width), r1(r.height)];
    };
    const vp = document.querySelector('[data-slot="table-container"]') as HTMLElement | null;
    return {
        heads: Array.from(document.querySelectorAll("thead th")).map(box),
        rows: Array.from(document.querySelectorAll("tbody tr"))
            .slice(0, 8)
            .map((tr) => [box(tr), ...Array.from(tr.children).map(box)]),
        viewport: vp ? [vp.clientWidth, vp.scrollWidth, vp.clientHeight, vp.scrollHeight] : null,
        folded: folded.value,
    };
};

// ── bounds: the largest step one 60 Hz frame makes on each clock, from glass's rows ────
function springStep(row: "dock" | "panel"): number {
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
function reducedStep(): number | null {
    const probe = document.createElement("div");
    probe.style.cssText =
        "position:absolute;visibility:hidden;transition-duration:var(--duration-control);transition-timing-function:var(--ease-standard)";
    document.body.appendChild(probe);
    const cs = getComputedStyle(probe);
    const ms = parseFloat(cs.transitionDuration) * (cs.transitionDuration.endsWith("ms") ? 1 : 1000);
    const m = /cubic-bezier\(([^)]+)\)/.exec(cs.transitionTimingFunction);
    probe.remove();
    if (!m || !(ms > 0)) return null;
    const [x1, y1, x2, y2] = m[1].split(",").map(Number);
    const at = (a: number, b: number, t: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
    const ease = (k: number) => {
        let lo = 0;
        let hi = 1;
        for (let i = 0; i < 30; i++) {
            const mid = (lo + hi) / 2;
            if (at(x1, x2, mid) < k) lo = mid;
            else hi = mid;
        }
        return at(y1, y2, (lo + hi) / 2);
    };
    const dk = FRAME / ms;
    let max = 0;
    for (let k = 0; k < 1; k += 0.0005) max = Math.max(max, ease(Math.min(1, k + dk)) - ease(k));
    return max;
}
function exitStep(row: "panel"): number | null {
    const clock = readExitClock(row, false);
    if (!clock) return null;
    const dk = FRAME / clock.ms;
    let max = 0;
    for (let k = 0; k < 1; k += 0.0005) max = Math.max(max, clock.ease(Math.min(1, k + dk)) - clock.ease(k));
    return max;
}
window.__r3Bound = { dock: springStep("dock"), panel: springStep("panel"), panelExit: exitStep("panel"), reduced: reducedStep() };
</script>

<template>
    <main class="am-page">
        <template v-if="mode === 'r3-dialog'">
            <button
                id="opener"
                type="button"
                class="am-opener"
                :style="phone ? { left: '24px', top: '120px' } : { left: '40px', top: '60px' }"
                @click="openFromDoor"
            >
                View data
            </button>
            <Dialog :open="open" :origin="origin" @update:open="onOpenChange">
                <component
                    :is="phone ? SheetContent : DialogContent"
                    v-if="mountedEntry"
                    v-bind="phone ? { side: 'bottom', detents: [1] } : {}"
                    class="data-dialog"
                    :class="phone ? 'data-dialog--sheet' : 'data-dialog--dialog'"
                    :data-browse="mountedEntry.id"
                    @leave-finished="onLeaveFinished"
                >
                    <DialogHeader>
                        <DialogTitle>{{ mountedEntry.title }}</DialogTitle>
                        <DialogDescription class="sr-only">The rows behind this figure.</DialogDescription>
                    </DialogHeader>
                    <p class="r3-body">Every district, every year, every measure.</p>
                </component>
            </Dialog>
        </template>

        <div
            v-if="mode === 'r3-fold'"
            id="host"
            :class="atlasCells ? 'source-browser r3-atlas' : undefined"
            :style="{ inlineSize: `${hostW}px`, blockSize: '480px' }"
        >
            <DataTable
                v-if="atlasCells"
                class="source-browser__table"
                :style="{ '--source-total-size': `${fVirtual.totalSize.value}px` }"
                :columns="foldColumns"
                :rows="fItems"
                role="grid"
                aria-label="Every district rows"
                :aria-row-count="fVirtual.ariaRowCount.value + 1"
                :get-row-id="(row: VirtualItem<FRow, string>) => row.key"
                :get-row-attrs="fAttrs"
                :row-ref="fRowRef"
                :viewport-ref="(el: HTMLElement | null) => (fViewport = el)"
                fit
                @fold="(cols: DataTableColumn[]) => (folded = cols.map((c) => c.key))"
            />
            <DataTable
                v-else
                :columns="foldColumns"
                :rows="foldRows"
                fit
                aria-label="Every district"
                @fold="(cols: DataTableColumn[]) => (folded = cols.map((c) => c.key))"
            />
        </div>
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
.r3-body {
    margin: 0;
}
/* atlas's DataDialog plate (DataDialog.vue). */
.data-dialog--dialog {
    inline-size: min(1248px, 100vw - 96px);
    block-size: min(828px, 100dvh - 72px);
    grid-template-rows: auto minmax(0, 1fr);
    overflow: hidden;
}
.data-dialog--sheet {
    padding-block-end: calc(var(--space-family) + env(safe-area-inset-bottom, 0px));
}
/* atlas's table layout (SourceDataBrowser.vue), re-rooted on the browser as the note's steps
   1, 3 and 6 ask: rows placed by the virtualizer, each row and the head their own fixed table. */
.r3-atlas {
    --source-rule: color-mix(in srgb, var(--foreground) 16%, transparent);
    display: grid;
    grid-template-rows: minmax(0, 1fr);
}
.r3-atlas .source-browser__table table {
    table-layout: fixed;
}
.r3-atlas .source-browser__table thead {
    position: sticky;
    z-index: 2;
    inset-block-start: 0;
    background: color-mix(in srgb, var(--card) 96%, var(--background));
}
.r3-atlas .source-browser__table tbody {
    position: relative;
    display: block;
    block-size: var(--source-total-size);
}
.r3-atlas .source-browser__table thead,
.r3-atlas .source-browser__table tbody tr {
    display: table;
    inline-size: 100%;
    table-layout: fixed;
}
.r3-atlas .source-browser__head,
.r3-atlas .source-browser__cell {
    padding: 0.65rem 0.75rem;
    border-inline-end: 1px solid var(--source-rule);
}
.r3-atlas .source-browser__row {
    position: absolute;
    inset-block-start: 0;
    inline-size: 100%;
    border-block-end: 1px solid var(--source-rule);
    font-size: var(--type-small);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
}
.r3-atlas .source-browser__cell {
    overflow: hidden;
}
.r3-atlas .source-browser__cell-text {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r3-atlas .source-browser__cell--figure {
    text-align: end;
}
.r3-atlas .source-browser__cell--figure .source-browser__cell-text {
    overflow: visible;
    text-overflow: clip;
}
.r3-atlas tbody tr > :first-child .source-browser__cell-text {
    overflow: visible;
    white-space: normal;
    overflow-wrap: anywhere;
}
</style>
