<script setup lang="ts">
// The ask-2 check page: the answer's TwoRowDock.vue as written, on the published 11.3.1
// package, with the cases the answer did not read. Query flags:
//   nav=1      the view seats inside a <nav> (SPEC-R12 2.2)
//   fix=focusin  one focusin listener on the plate writes the row's stop (atlas-side)
import { onMounted, ref } from "vue";
import { DockControl, DockSeparator } from "@mkbabb/glass-ui/dock";
import { DockTrigger } from "@mkbabb/glass-ui/dock-trigger";
import { Select, SelectContent, SelectItem } from "@mkbabb/glass-ui/select";
import TwoRowDockAnswer from "./TwoRowDock.vue";
import TwoRowDockFixed from "./TwoRowDockFixed.vue";

const q = new URLSearchParams(location.search);
const nav = q.get("nav") === "1";
const fix = q.get("fix");
// fixed=1: the example with one ResizeObserver for the row (TwoRowDockFixed.vue)
const TwoRowDock = q.get("fixed") === "1" ? TwoRowDockFixed : TwoRowDockAnswer;

const second = ref(false);
const count = ref(0);
const show = ref("Districts");
const views = ["Statewide", "Schools and districts"];
const active = ref("Schools and districts");
const heldViews = ref(false);
const heldFilters = ref(false);
const hasFilters = ref(true);
const escapes: string[] = [];

/** The answer's helper, verbatim. */
function focusSeat(seat: HTMLElement): void {
    const run = seat.parentElement;
    for (const el of run?.querySelectorAll<HTMLElement>(":scope > [data-glass-dock-seat]") ?? []) {
        el.tabIndex = el === seat ? 0 : -1;
    }
    seat.focus();
}

declare global {
    interface Window {
        __check: Record<string, unknown>;
    }
}
window.__check = {
    setSecond: (on: boolean) => (second.value = on),
    setCount: (n: number) => (count.value = n),
    setHeldViews: (on: boolean) => (heldViews.value = on),
    setHeldFilters: (on: boolean) => (heldFilters.value = on),
    setHasFilters: (on: boolean) => (hasFilters.value = on),
    setActive: (v: string) => (active.value = v),
    focusSeat: (name: string) => focusSeat(document.querySelector<HTMLElement>(`[data-seat="${name}"]`)!),
    escapes,
};

onMounted(() => {
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") escapes.push(`doc-capture:${(e.target as Element)?.getAttribute?.("data-seat") ?? (e.target as Element)?.tagName}:${e.defaultPrevented}`);
    }, { capture: true });
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") escapes.push(`win-bubble:${e.defaultPrevented}`);
    });
    if (fix === "focusin" || fix === "remember") {
        // Atlas-side: whatever moved focus onto a seat (script, pointer, a screen reader,
        // an overlay's return), its row's stop follows it.
        const last = new WeakMap<HTMLElement, HTMLElement>();
        const write = (run: HTMLElement, seat: HTMLElement) => {
            for (const el of run.querySelectorAll<HTMLElement>(":scope > [data-glass-dock-seat]")) {
                el.tabIndex = el === seat ? 0 : -1;
            }
        };
        const plate = document.querySelector<HTMLElement>(".two-row-dock")!;
        plate.addEventListener("focusin", (e) => {
            const seat = (e.target as Element).closest<HTMLElement>("[data-glass-dock-seat]");
            const run = seat?.parentElement;
            if (!seat || !run?.classList.contains("dock-run")) return;
            last.set(run, seat);
            write(run, seat);
        }, { capture: true });
        if (fix === "remember") {
            // ...and a change inside a row keeps it: glass's observer re-derives the stop on
            // a child-list change, so the remembered seat is written back after it, unless
            // the open seat moved or the remembered seat left.
            new MutationObserver((records) => {
                if (records.some((r) => r.attributeName === "aria-current")) return;
                queueMicrotask(() => {
                    for (const run of plate.querySelectorAll<HTMLElement>(".dock-run")) {
                        const seat = last.get(run);
                        if (seat?.parentElement === run && !seat.inert) write(run, seat);
                    }
                });
            }).observe(plate, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
        }
    }
});
</script>

<template>
    <button type="button" data-seat="before">Before</button>
    <div class="dock-anchor">
        <TwoRowDock :second="second" first-label="Page" second-label="Figure">
            <template #first>
                <nav v-if="nav" aria-label="Views" class="contents">
                    <DockControl
                        v-for="view in views"
                        :key="view"
                        shape="tab"
                        :data-seat="view"
                        :aria-current="view === active ? 'page' : undefined"
                    >{{ view }}</DockControl>
                </nav>
                <template v-else>
                    <DockControl
                        v-for="view in views"
                        :key="view"
                        shape="tab"
                        :data-seat="view"
                        :class="{ held: heldViews }"
                        :inert="heldViews || undefined"
                        :aria-current="view === active ? 'page' : undefined"
                    >{{ view }}</DockControl>
                </template>
                <DockSeparator />
                <DockControl shape="tab" data-seat="Find">Find</DockControl>
                <DockControl
                    v-if="hasFilters"
                    shape="tab"
                    data-seat="Filters"
                    :class="{ held: heldFilters }"
                    :inert="heldFilters || undefined"
                >Filters<span v-if="count > 0" class="count">&nbsp;{{ count }}</span></DockControl>
                <DockControl shape="tab" data-seat="Menu">Menu</DockControl>
            </template>
            <template #second>
                <DockControl shape="tab" data-seat="Map">Map</DockControl>
                <DockControl shape="tab" data-seat="Year">Year 2025-26</DockControl>
                <Select v-model="show">
                    <DockTrigger for="select" data-seat="Show">Show {{ show }}</DockTrigger>
                    <SelectContent>
                        <SelectItem value="Districts" data-seat="opt-Districts">Districts</SelectItem>
                        <SelectItem value="Schools" data-seat="opt-Schools">Schools</SelectItem>
                    </SelectContent>
                </Select>
                <DockControl shape="tab" data-seat="More">More controls</DockControl>
            </template>
        </TwoRowDock>
    </div>
    <main class="page">
        <button type="button" data-seat="toggle" @click="second = !second">Figure line</button>
        <button type="button" data-seat="after">After</button>
    </main>
    <div class="drawer" role="dialog" aria-label="Filters">
        <button type="button" data-seat="drawer-first">Drawer first</button>
        <button type="button" data-seat="drawer-last">Drawer last</button>
    </div>
</template>
