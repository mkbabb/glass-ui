<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { useResizeObserver } from "../../composables/dom/useResizeObserver";
import { deepActive } from "../_shared/focus";
import { useOptionalDockContext } from "./composables/dockContext";
import {
    provideDockCrossfadeContext,
    type DockFaceDescriptor,
    type DockFaceRegistration,
} from "./composables/dockCrossfadeContext";

/**
 * <DockCrossfade:active> is the thin controlled face-swap core.
 *
 * One face shows; a switch trades two by opacity (crossfade.css). Outside a dock the box is
 * held at the tallest face it has shown.
 *
 * Faces register through the crossfade context (`<DockLayer>` children). Where a switcher
 * exists, `useSelectionGroup` (the switcher run) drives `:active` — the composing
 * `<DockLayerGroup>` case. The controlled-no-switcher 5-pane case (a consumer) consumes this
 * DIRECTLY: a no-selection face-swap does NOT route through a selection engine (the
 * roving machine + indicator + selection model are all inert in that mode; don't
 * abstract them over a case that never selects).
 */

const props = withDefaults(
    defineProps<{
        /** The active face id — the caller-owned model (the ONE registry, no shadow state). */
        active: string;
        /**
         * The reserve axis. `block` (default) reserves the peak face HEIGHT; `inline`
         * reserves the peak WIDTH (a horizontal control run). The opacity crossfade is
         * axis-agnostic — only the peak reserve axis differs.
         */
        reserve?: "block" | "inline";
    }>(),
    { reserve: "block" },
);

const rootEl = ref<HTMLElement | null>(null);

// ── The face registry — the crossfade slot OWNS it (the FOLD destination for the
//    retired DockLayerGroup register/unregister machinery). A Map keyed by id keeps
//    registration idempotent; the reactive re-assign on every mutation triggers the
//    `faces` computed (the switcher source) + a peak re-measure. ──
const registry = ref<Map<string, DockFaceRegistration>>(new Map());

const faces = computed<DockFaceDescriptor[]>(() =>
    [...registry.value.values()].map(({ id, label, icon }) => ({ id, label, icon })),
);

function register(reg: DockFaceRegistration): void {
    const next = new Map(registry.value);
    next.set(reg.id, reg);
    registry.value = next;
    measurePeak();
}

function unregister(id: string): void {
    if (!registry.value.has(id)) return;
    const next = new Map(registry.value);
    next.delete(id);
    registry.value = next;
    measurePeak();
}

const activeId = computed(() => props.active);
const leavingId = ref<string | null>(null);

provideDockCrossfadeContext({ register, unregister, activeId, leavingId, faces });

// ── Peak-reserve: MEASURE-ONCE (a running max), never a per-swap FLIP. The reserved
//    box holds the PEAK face extent from frame 0, so switching to a shorter face never
//    shrinks the box (nor does the box jump when the plate collapses over it — the
//    compound: idle-EMPTY → running holds under a simultaneous collapse). Reads each
//    registered host's `scrollHeight`/`scrollWidth` (the intrinsic content extent —
//    robust for the inactive absolute-stretched panes a `getBoundingClientRect` would
//    read circularly). Only WIDENS (never shrinks below the tallest face seen). ──
/* Inside a dock the dock's own travel follows the faces' sizes, so nothing is reserved. */
const inDock = !!useOptionalDockContext();
const peak = ref(0);
const reserveProp = computed(() =>
    props.reserve === "inline" ? "min-inline-size" : "min-block-size",
);

function measurePeak(): void {
    if (inDock) return;
    let max = 0;
    for (const { el } of registry.value.values()) {
        const size = props.reserve === "inline" ? el.scrollWidth : el.scrollHeight;
        if (size > max) max = size;
    }
    if (max > peak.value) peak.value = max;
}

const reserveStyle = computed<Record<string, string> | undefined>(() =>
    peak.value > 0
        ? {
              [reserveProp.value]: `${peak.value}px`,
              "--dock-crossfade-peak": `${peak.value}px`,
          }
        : undefined,
);

if (!inDock) useResizeObserver(rootEl, () => measurePeak());

function faceEl(id: string | null): HTMLElement | undefined {
    return id ? registry.value.get(id)?.el : undefined;
}

// The swap: the two faces trade by opacity on the sheet's own transitions (crossfade.css). The
// leaving face keeps its place until its fade has run. A leaving face that holds focus hands
// it to the entering one once that face is live.
watch(activeId, async (next, prev) => {
    measurePeak();
    leavingId.value = prev;
    const from = faceEl(prev);
    const held = deepActive();
    await nextTick();
    if (from && held && from.contains(held)) (faceEl(next) ?? document.body).focus?.();
    await Promise.allSettled((from?.getAnimations() ?? []).map((a) => a.finished));
    if (leavingId.value === prev) leavingId.value = null;
});

// The switcher (a composing `<DockLayerGroup>`) reads the registered face
// descriptors off this expose; the controlled-no-switcher case ignores it.
defineExpose({ faces });
</script>

<template>
    <div ref="rootEl" class="dock-crossfade" :style="reserveStyle">
        <slot />
    </div>
</template>
