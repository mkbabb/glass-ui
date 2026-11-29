<script setup lang="ts">
// The round-3 SCI critic's cells. ?am=<mode>:
//   s4-ch     atlas's table layout (each row and the head its own fixed table, rows placed by
//             atlas's useVirtualWindow), set in IBM Plex Sans, with the widths the note's step 3
//             gives atlas: the lead `var(--source-lead-col, 16rem)`, every figure column
//             `max(9rem, calc(${figureCh}ch + 1.5rem + 1px))` (fc= figureCh). The head cells are
//             atlas's (small rung, weight 500), the body cells atlas's (small rung, 400, tabular
//             figures). __s4Align() reads each column's head cell against the first body row's
//             cell, the ruler's spans, and 1ch in each face.
//   s4-fold   a fit table in glass's own layout, a 16rem lead and 19 figure columns at fig= px,
//             in a 480 px host w= wide. __s4Width(w) sizes the host, __s4Fig(px) re-declares every
//             figure column's width under the same keys. __s4Start() samples every frame after
//             its rendering update (a task posted from the rAF callback), reading every header
//             cell's label, width and opacity.
import { computed, h, ref, shallowRef, type FunctionalComponent } from "vue";
import { DataTable, type DataTableColumn } from "@glass/components/data-table";
import { useVirtualWindow, type VirtualItem } from "./atlas/useVirtualWindow";

declare global {
    interface Window {
        __s4Width?: (w: number) => void;
        __s4Fig?: (px: number) => void;
        __s4Start?: () => void;
        __s4Stop?: () => unknown[];
        __s4Peek?: () => { n: number; tail: unknown[] };
        __s4Align?: () => unknown;
        __s4Folded?: string[][];
    }
}

const params = new URLSearchParams(window.location.search);
const mode = params.get("am") ?? "s4-fold";
const hostW = ref(Number(params.get("w") ?? "1100"));
const fig = ref(Number(params.get("fig") ?? "139"));
const figureCh = Number(params.get("fc") ?? "18");
window.__s4Width = (w: number) => (hostW.value = w);
window.__s4Fig = (px: number) => (fig.value = px);
window.__s4Folded = [];

const keys = ["name", ...Array.from({ length: 19 }, (_, i) => `m${i + 1}`)];
const words = ["North", "Riverside", "Valley", "County", "Unified", "School", "District", "of", "the", "Lower", "Cape", "Fear"];
const nameOf = (r: number) =>
    Array.from({ length: 3 + ((r * 7) % 5) }, (_, i) => words[(r * 3 + i * 5) % words.length]).join(" ") + ` ${r + 1}`;
type Row = Record<string, unknown> & { _id: string };
const rows: Row[] = Array.from({ length: mode === "s4-ch" ? 300 : 120 }, (_, r) => {
    const row: Row = { _id: `r${r}`, name: nameOf(r) };
    // In s4-ch, a figure as wide as figureCh digits, so every column holds its widest value.
    for (let i = 1; i < keys.length; i++) {
        const value = String(((r + 1) * 37 * i) % 10007);
        row[keys[i]] = mode === "s4-ch" ? value.padStart(Math.max(1, figureCh - 1), "4") : value;
    }
    return row;
});
// atlas sets its face on the root (`--font-stack-text`), so glass's own head cells take it too.
if (mode === "s4-ch")
    for (const token of ["--font-text", "--font-sans", "--font-stack-text", "--font-stack-sans"])
        document.documentElement.style.setProperty(token, '"IBM Plex Sans", system-ui, sans-serif');

// ── s4-ch: atlas's layout and the note's widths ──────────────────────────────────────
const CellText: FunctionalComponent<{ value?: unknown; row?: unknown }> = (props) =>
    h("span", { class: "source-browser__cell-text" }, String(props.value ?? "—"));
CellText.props = ["value", "row"];
const chColumns: DataTableColumn[] = keys.map((key, i) => ({
    key: `item.${key}`,
    label: i === 0 ? "District" : `Measure ${i}`,
    width: i === 0 ? "var(--source-lead-col, 16rem)" : `max(9rem, calc(${figureCh}ch + 1.5rem + 1px))`,
    rowHeader: i === 0,
    align: i === 0 ? "left" : "right",
    class: i === 0 ? "source-browser__cell" : "source-browser__cell source-browser__cell--figure",
    headerClass: i === 0 ? "source-browser__head" : "source-browser__head source-browser__cell--figure",
    component: CellText,
}));
const viewport = shallowRef<HTMLElement | null>(null);
const virtual = useVirtualWindow<Row, string>({
    items: mode === "s4-ch" ? rows : [],
    viewport,
    key: (row) => row._id,
    estimateSize: 42,
});
const items = computed<VirtualItem<Row, string>[]>(() => [...virtual.items.value]);
const observers = new Map<string, () => void>();
function rowRef(element: HTMLElement | null, row: VirtualItem<Row, string>): void {
    observers.get(row.key)?.();
    observers.delete(row.key);
    if (element) observers.set(row.key, virtual.observe(row.key, element));
}
const rowAttrs = (row: VirtualItem<Row, string>) => ({
    class: "source-browser__row",
    "aria-rowindex": row.index + 2,
    style: { transform: `translateY(${row.top}px)` },
});

const r2 = (v: number) => Math.round(v * 100) / 100;
function chOf(weight: number, tabular: boolean): number {
    const probe = document.createElement("div");
    probe.style.cssText = `position:absolute;visibility:hidden;inline-size:100ch;font-family:"IBM Plex Sans";font-size:var(--type-small);font-weight:${weight};font-variant-numeric:${tabular ? "tabular-nums" : "normal"}`;
    document.body.appendChild(probe);
    const w = probe.getBoundingClientRect().width / 100;
    probe.remove();
    return r2(w * 100) / 100;
}
window.__s4Align = () => {
    const heads = Array.from(document.querySelectorAll("thead th")) as HTMLElement[];
    const first = document.querySelector('tbody tr[aria-rowindex="2"]') as HTMLElement | null;
    const cells = first ? (Array.from(first.children) as HTMLElement[]) : [];
    const ruler = Array.from(document.querySelectorAll(".data-table-ruler > [data-column]")) as HTMLElement[];
    const columns = heads.map((th, i) => {
        const a = th.getBoundingClientRect();
        const b = cells[i]?.getBoundingClientRect();
        return {
            label: th.textContent?.trim(),
            head: [r2(a.x), r2(a.width)],
            body: b ? [r2(b.x), r2(b.width)] : null,
            ruler: ruler[i] ? r2(ruler[i].getBoundingClientRect().width) : null,
            headFont: `${getComputedStyle(th).fontWeight} ${getComputedStyle(th).fontSize} ${getComputedStyle(th).fontFamily.slice(0, 20)}`,
            bodyFont: cells[i] ? `${getComputedStyle(cells[i]).fontWeight} ${getComputedStyle(cells[i]).fontSize} ${getComputedStyle(cells[i]).fontVariantNumeric} ${getComputedStyle(cells[i]).fontFamily.slice(0, 20)}` : null,
        };
    });
    const vp = document.querySelector('[data-slot="table-container"]') as HTMLElement | null;
    return {
        ch: { w400: chOf(400, false), w400tab: chOf(400, true), w500: chOf(500, false), w600: chOf(600, false) },
        fonts: document.fonts.check('500 14px "IBM Plex Sans"') && document.fonts.check('400 14px "IBM Plex Sans"'),
        columns,
        viewport: vp ? { cw: vp.clientWidth, sw: vp.scrollWidth } : null,
        folded: window.__s4Folded?.at(-1) ?? [],
    };
};

// ── s4-fold: glass's own layout ──────────────────────────────────────────────────────
const foldColumns = computed<DataTableColumn[]>(() =>
    keys.map((key, i) => ({
        key,
        label: i === 0 ? "District" : `Measure ${i}`,
        width: i === 0 ? "var(--source-lead-col, 16rem)" : `${fig.value}px`,
        rowHeader: i === 0,
        align: i === 0 ? "left" : "right",
    })),
);
let sampling = false;
let samples: unknown[] = [];
function readFold(): Record<string, unknown> {
    const vp = document.querySelector('[data-slot="table-container"]') as HTMLElement | null;
    const heads = Array.from(document.querySelectorAll("thead th")) as HTMLElement[];
    return {
        ls: heads.map((th) => th.textContent?.trim().replace("Measure ", "m") ?? ""),
        ws: heads.map((th) => r2(th.getBoundingClientRect().width)),
        os: heads.map((th) => r2(Number(getComputedStyle(th).opacity))),
        mv: document.querySelectorAll("thead th .data-table-fold").length,
        sw: vp?.scrollWidth ?? null,
        cw: vp?.clientWidth ?? null,
        host: r2(document.getElementById("host")?.getBoundingClientRect().width ?? 0),
    };
}
window.__s4Start = () => {
    samples = [];
    sampling = true;
    const channel = new MessageChannel();
    let frameAt = 0;
    let frameCount = 0;
    channel.port1.onmessage = () => samples.push({ ft: r2(frameAt), fc: frameCount, ...readFold() });
    const loop = (ft: number) => {
        frameAt = ft;
        frameCount += 1;
        channel.port2.postMessage(0);
        if (sampling) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};
window.__s4Stop = () => {
    sampling = false;
    return samples;
};
window.__s4Peek = () => ({ n: samples.length, tail: samples.slice(-12) });
const onFold = (cols: DataTableColumn[]) => window.__s4Folded!.push(cols.map((c) => String(c.key)));
</script>

<template>
    <main class="am-page">
        <div
            v-if="mode === 's4-ch'"
            id="host"
            class="source-browser s4-atlas s4-plex"
            :style="{ inlineSize: `${hostW}px`, blockSize: '480px' }"
        >
            <DataTable
                class="source-browser__table"
                :style="{ '--source-total-size': `${virtual.totalSize.value}px` }"
                :columns="chColumns"
                :rows="items"
                role="grid"
                aria-label="Every district rows"
                :aria-row-count="virtual.ariaRowCount.value + 1"
                :get-row-id="(row: VirtualItem<Row, string>) => row.key"
                :get-row-attrs="rowAttrs"
                :row-ref="rowRef"
                :viewport-ref="(el: HTMLElement | null) => (viewport = el)"
                fit
                @fold="onFold"
            />
        </div>
        <div v-else id="host" :style="{ inlineSize: `${hostW}px`, blockSize: '480px' }">
            <DataTable :columns="foldColumns" :rows="rows" fit aria-label="Every district" @fold="onFold" />
        </div>
    </main>
</template>

<style>
@font-face {
    font-family: "IBM Plex Sans";
    font-style: normal;
    font-weight: 100 700;
    font-display: block;
    src: url("../../src/fonts/ibm-plex-sans/ibm-plex-sans-latin.woff2") format("woff2");
}
.am-page {
    padding: 16px;
}
.s4-plex {
    --font-stack-text: "IBM Plex Sans", system-ui, sans-serif;
    font-family: "IBM Plex Sans", system-ui, sans-serif;
}
/* atlas's table layout (SourceDataBrowser.vue on lv-atlas), re-rooted on the browser as the
   note's steps 1, 3 and 6 ask. */
.s4-atlas {
    --source-rule: color-mix(in srgb, var(--foreground) 16%, transparent);
    display: grid;
    grid-template-rows: minmax(0, 1fr);
}
.s4-atlas .source-browser__table table {
    table-layout: fixed;
}
.s4-atlas .source-browser__table thead {
    position: sticky;
    z-index: 2;
    inset-block-start: 0;
    background: color-mix(in srgb, var(--card) 96%, var(--background));
}
.s4-atlas .source-browser__table tbody {
    position: relative;
    display: block;
    block-size: var(--source-total-size);
}
.s4-atlas .source-browser__table thead,
.s4-atlas .source-browser__table tbody tr {
    display: table;
    inline-size: 100%;
    table-layout: fixed;
}
.s4-atlas .source-browser__head,
.s4-atlas .source-browser__cell {
    padding: 0.65rem 0.75rem;
    border-inline-end: 1px solid var(--source-rule);
}
.s4-atlas .source-browser__head {
    font-size: var(--type-small);
    font-weight: 500;
    text-align: start;
}
.s4-atlas .source-browser__row {
    position: absolute;
    inset-block-start: 0;
    inline-size: 100%;
    border-block-end: 1px solid var(--source-rule);
    font-size: var(--type-small);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
}
.s4-atlas .source-browser__cell {
    overflow: hidden;
}
.s4-atlas .source-browser__cell-text {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.s4-atlas .source-browser__cell--figure {
    text-align: end;
}
.s4-atlas .source-browser__cell--figure .source-browser__cell-text {
    overflow: visible;
    text-overflow: clip;
}
.s4-atlas tbody tr > :first-child .source-browser__cell-text {
    overflow: visible;
    white-space: normal;
    overflow-wrap: anywhere;
}
</style>
