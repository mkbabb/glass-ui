<script setup lang="ts">
// atlas's figure header at be90b8da: ChartFrame.css :104-135 and :456-515 (the control row, the tools seat, the lift on
// `[data-expanded]` or a running `data-morphing=""`, the open width), PlateDock.vue :165-232 (the seat that holds the rest
// box, read outside the observer's delivery and never while lifted) and its template and style (:430-480, the inline pad
// pinned, the persistent glyphs' floor). `?seat=arrive`: the Table seat is not there at first and arrives in the folded
// dock when window.__seat(true) is called (its data has loaded); window.__seat(false) takes it out again.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { GlassDock, DockControl } from "@glass/components/dock";
import { Database, Ellipsis, Maximize2, Settings2, Table2 } from "@lucide/vue";
const q = new URLSearchParams(location.search);
// `?lift=open`: the counter-form, the lift read from [data-expanded] alone, never from data-morphing.
const LIFT_OPEN = q.get("lift") === "open";
const view = ref(q.get("seat") !== "arrive");
(window as unknown as { __seat: (on: boolean) => void }).__seat = (on) => void (view.value = on);
const root = ref<HTMLElement | null>(null);
const dock = ref<{ expanded?: unknown } | null>(null);
const isOpen = computed(() => { const e = dock.value?.expanded as { value?: boolean } | boolean | undefined; return typeof e === "boolean" ? e : Boolean(e?.value); });
const restWidth = ref<number | null>(null), restHeight = ref<number | null>(null);
const lifted = (el: HTMLElement) => isOpen.value || el.hasAttribute("data-expanded") || (!LIFT_OPEN && el.querySelector('.glass-dock[data-morphing=""]') !== null);
let raf = 0; let ro: ResizeObserver | null = null, mo: MutationObserver | null = null;
const readRest = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const el = root.value; if (!el || lifted(el)) return; const r = el.getBoundingClientRect(); if (r.width > 0) restWidth.value = Math.round(r.width * 100) / 100; if (r.height > 0) restHeight.value = Math.round(r.height * 100) / 100; }); };
onMounted(() => { ro = new ResizeObserver(readRest); ro.observe(root.value!); mo = new MutationObserver(readRest); mo.observe(root.value!.querySelector(".glass-dock")!, { attributes: true, attributeFilter: ["data-morphing"] }); });
onBeforeUnmount(() => { ro?.disconnect(); mo?.disconnect(); });
const restStyle = computed(() => (restWidth.value ? { "--plate-dock-rest-inline": `${restWidth.value}px` } : undefined));
const seatStyle = computed(() => (restWidth.value ? { minInlineSize: `${restWidth.value}px`, ...(restHeight.value ? { minBlockSize: `${restHeight.value}px` } : {}) } : undefined));
</script>
<template>
    <div class="a-plate" :class="LIFT_OPEN ? 'a-open' : 'a-morph'" data-testid="row">
        <div class="a-controls">
            <div class="a-key" data-nb="key"><span>Revenue by band, 2019 to 2025</span> <a href="#src">source</a></div>
            <div class="a-tools">
                <div class="a-seat" :style="seatStyle">
                    <div ref="root" class="plate-dock" data-plate-dock :data-expanded="isOpen || undefined" :style="restStyle">
                        <GlassDock ref="dock" data-testid="dock" class="plate-dock__dock" orientation="horizontal" collapse="closed" expand-on="hover" run="plain" anchor="end" backdrop-mode="static" shape="rounded" data-preset="cockpit" collapsed-label="Tools for the figure">
                            <template #persistent>
                                <span class="plate-dock__persistent" @focusin.stop @pointermove.stop>
                                    <DockControl v-if="view" aria-label="Table"><Table2 /></DockControl>
                                    <DockControl aria-label="Enlarge"><Maximize2 /></DockControl>
                                </span>
                            </template>
                            <template #collapsed><span class="plate-dock__handle" data-testid="face"><Ellipsis /></span></template>
                            <DockControl aria-label="Options"><Settings2 /></DockControl>
                            <DockControl aria-label="View data"><Database /></DockControl>
                        </GlassDock>
                    </div>
                </div>
            </div>
        </div>
        <div class="a-figure" data-nb="below">figure</div>
    </div>
</template>
<style>
.a-plate { container: plate / inline-size; inline-size: min(100%, 1080px); padding: 12px; box-sizing: border-box; --radius-plate-control: 6px; }
.a-plate .glass-dock { --radius-dock: 10px; }
.a-controls { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem 1rem; min-inline-size: 0; }
.a-key { display: flex; align-items: flex-start; gap: 0.5rem; inline-size: 200px; }
.a-tools { position: relative; min-block-size: calc(2.75rem + 0.5rem); display: flex; flex: none; align-items: center; margin-inline-start: auto; }
.a-figure { block-size: 240px; margin-block-start: 0.75rem; background: color-mix(in oklab, currentColor 6%, transparent); border-radius: 12px; }
.a-seat { position: relative; display: flex; justify-content: flex-end; align-items: flex-start; min-block-size: 2.75rem; }
.plate-dock { display: flex; justify-content: flex-end; min-inline-size: 44px; }
.plate-dock__dock { max-inline-size: 100%; }
.plate-dock .plate-dock__dock.glass-dock:not(.vertical) { --dock-padding-inline: var(--dock-pad-collapsed, var(--dock-padding-block, 0.375rem)); }
.plate-dock .dock-persistent svg { min-inline-size: 1rem; min-block-size: 1rem; }
.plate-dock__persistent { display: contents; }
.plate-dock__handle { position: relative; display: grid; place-items: center; inline-size: var(--dock-control-size, 44px); block-size: var(--dock-control-size, 44px); }
.plate-dock__handle svg { inline-size: 1.125rem; block-size: 1.125rem; }
.a-seat > .plate-dock:is([data-expanded], .a-morph *:has(.glass-dock[data-morphing=""])) { min-inline-size: var(--plate-dock-rest-inline, 44px); }
.a-tools [data-plate-dock]:is([data-expanded], .a-morph *:has(.glass-dock[data-morphing=""])) { position: absolute; inset-block-start: 0; inset-inline-end: 0; z-index: 1; inline-size: max-content; max-inline-size: calc(100cqi - 1rem); }
.a-tools [data-plate-dock][data-expanded] .glass-dock:not([data-morphing]) { inline-size: max-content; max-inline-size: 100%; }
</style>
