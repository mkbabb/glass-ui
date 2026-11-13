<template>
    <Teleport to="body" :disabled="!layered">
        <FocusScope
            ref="scope"
            as-child
            :loop="open && layered"
            :trapped="open && layered"
            @mount-auto-focus="onScopeMountAutoFocus"
        >
            <div
                class="expandable-container"
                :data-state="layered ? 'expanded' : 'collapsed'"
                :data-phase="phase"
                :data-inset="insetValue ? '' : undefined"
                :data-surface="layered ? surface : undefined"
                :role="open && layered ? 'dialog' : undefined"
                :aria-label="open && layered ? expandLabel : undefined"
                :aria-modal="(open && layered) || undefined"
                :style="rootStyle"
                v-bind="$attrs"
            >
                <div class="expandable-container__chrome" :hidden="layered">
                    <slot
                        name="expand-trigger"
                        :expand="expand"
                        :label="expandLabel"
                    >
                        <button
                            type="button"
                            data-part="trigger"
                            data-control-target
                            data-mode="expand"
                            :data-position="buttonPosition"
                            :aria-label="expandLabel"
                            @click="expand"
                        >
                            <Maximize2 class="expandable-container__icon" aria-hidden="true" />
                        </button>
                    </slot>
                </div>

                <div class="expandable-container__chrome" :hidden="!layered || phase === 'closing'">
                    <slot
                        name="fullscreen-chrome"
                        :collapse="collapse"
                        :label="collapseLabel"
                        :fullscreen="true"
                    >
                        <button
                            type="button"
                            data-part="trigger"
                            data-control-target
                            data-mode="collapse"
                            :data-position="buttonPosition"
                            :aria-label="collapseLabel"
                            @click="collapse"
                        >
                            <Minimize2 class="expandable-container__icon" aria-hidden="true" />
                        </button>
                    </slot>
                </div>

                <div ref="panel" data-part="panel">
                    <slot :fullscreen="layered" :phase="phase" />
                </div>
            </div>
        </FocusScope>
    </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from "vue";
import { Maximize2, Minimize2 } from "@lucide/vue";
import { FocusScope } from "reka-ui";
import { SpringProgress } from "@mkbabb/keyframes.js";
import { registerShortcut } from "../../composables/keyboard";
import { motionTempo } from "../../composables/motion/core/motionTempo";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { springPreset } from "../../composables/motion/spring/springPresets";
import type { Surface } from "../_shared/axes";
import { FOCUSABLE_SELECTOR } from "../_shared/focus";
import { acquireRootScrollLock, releaseRootScrollLock } from "../_shared/overlay";

defineOptions({ inheritAttrs: false });

/*
 * THE ROOT CARRIES NO GLASS RUNG, and the omission is the design. This element IS
 * the world scrim when open, and `.glass-overlay` carries
 * `backdrop-filter: var(--glass-blur-overlay)` — which would put every expanded
 * subtree, live GPU stages included, inside a filtered compositing group. That is
 * precisely what the configurator's material discipline forbids
 * (`configurator/styles.css` §0: "the stage remains outside every filtered
 * ancestor"), and the scrim takes no rung on the glass ladder in any case. It paints
 * `--overlay-scrim` and nothing else; a consumer's own plate paints INSIDE
 * `[data-part="panel"]`, where it belongs.
 *
 * The template below is comment-free on purpose: `<FocusScope as-child>` merges a
 * SINGLE child vnode, and a template comment is a vnode. One added comment cost this
 * component its focus trap and its unmount — measured, not theorised.
 *
 * THE TRAVEL (U/ST G-04, folds SM-17 and DM-22). The panel grows from an ORIGIN
 * rectangle (the `origin` prop, an element or a DOMRect; by default the panel's own
 * in-flow box as it opens) to its final rectangle, by transform only, on the `bloom`
 * clock (0.42, 0.9): a room-sized growth that lands dead, so a chart that re-lays at
 * the settle never arrives past its rest. It closes by the same path reversed, on a
 * critically damped close pair (0.30, 1.0), and the layer stays mounted until that
 * close settles: the Teleport returns the subtree, the scroll lock releases and focus
 * returns only then, so no frame shows the layer gone while the panel is still
 * travelling. A close during the open (or an open during the close) reverses from the
 * live position with the live velocity. `settle` fires once per transition, with the
 * state reached. Reduced motion: a 120 ms opacity fade each way and no travel. The
 * `panel` preset is never used here (a figure must not rebound).
 */

/* The close pair: critically damped (ζ = 1) so the panel returns into its origin
   without passing it, which `dock` (ζ 0.88) would; response 0.2 s so the whole exit,
   residual tail included, lands inside 200 to 350 ms (an exit is quicker than its
   entrance, and is still an animation: P2B-07). A per-primitive default
   (springPresets.ts census), documented at its one consumer. */
const CLOSE_SPRING = { response: 0.2, dampingFraction: 1 } as const;
/* The travel ends when the panel's residual distance to its target is under half a
   pixel and its speed under 40 px/s: a critically damped tail spends most of its
   time below what a screen can show, and the settle writes the exact rest. */
const SETTLE_PX = 0.5;
const SETTLE_PX_PER_S = 40;
const OPEN_SPRING = springPreset("bloom");
/** The reduced-motion fade, each way. */
const REDUCED_FADE_MS = 120;

type Phase = "collapsed" | "opening" | "open" | "closing";
type Box = { left: number; top: number; width: number; height: number };

const props = withDefaults(
    defineProps<{
        buttonPosition?: "left" | "right";
        expandLabel?: string;
        collapseLabel?: string;
        surface?: Surface;
        /** Where the panel grows from and returns to: an element (read at each
         *  transition) or a rectangle. Default: the panel's own in-flow box. */
        origin?: HTMLElement | DOMRect | null;
        /** The panel's distance from the viewport edge: `0` is full bleed (the panel
         *  pads by the safe-area insets), a length (`"2rem"`, or px as a number) a
         *  floating panel. */
        inset?: number | string;
    }>(),
    {
        buttonPosition: "right",
        expandLabel: "Fullscreen",
        collapseLabel: "Exit fullscreen",
        surface: "glass",
        origin: null,
        inset: 0,
    },
);

const emit = defineEmits<{
    /** Once per transition, when it comes to rest, with the state it reached. */
    settle: [state: "open" | "closed"];
}>();

const open = defineModel<boolean>("open", { default: false });
const scope = ref<{ $el: HTMLElement } | null>(null);
const panel = ref<HTMLElement | null>(null);

const phase = ref<Phase>(open.value ? "open" : "collapsed");
/** The subtree is in the fullscreen layer: opening, open or closing. */
const layered = computed(() => phase.value !== "collapsed");

const insetValue = computed(() => {
    const v = props.inset;
    if (typeof v === "number") return v > 0 ? `${v}px` : "";
    const t = v?.trim() ?? "";
    return t === "0" || t === "0px" ? "" : t;
});
const rootStyle = computed(() =>
    insetValue.value ? { "--expandable-inset": insetValue.value } : undefined,
);

function getContainer() {
    const element = scope.value?.$el;
    return element instanceof HTMLElement ? element : null;
}

function expand() {
    open.value = true;
}

function collapse() {
    open.value = false;
}

let holdsRootOverflowLock = false;
let unregEsc: (() => void) | null = null;
let restoreTarget: HTMLElement | null = null;

function syncRootOverflowLock(locked: boolean) {
    if (locked && !holdsRootOverflowLock) {
        holdsRootOverflowLock = acquireRootScrollLock();
    } else if (!locked && holdsRootOverflowLock) {
        releaseRootScrollLock();
        holdsRootOverflowLock = false;
    }
}

function focusFullscreen() {
    const target =
        getContainer()?.querySelector<HTMLElement>("[autofocus]") ??
        getContainer()?.querySelector<HTMLElement>('[data-mode="collapse"]') ??
        getContainer()?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    (target ?? getContainer())?.focus();
}

async function enterFullscreenFocus() {
    await nextTick();
    await nextTick();
    if (open.value) focusFullscreen();
}

// The collapse-side fallback: the expand affordance first, else the first focusable in
// the visible chrome. The chrome leg is COMPOSED from the shared `FOCUSABLE_SELECTOR`
// (one focusable definition per repo) rather than a hand-kept subset — the old list
// dropped `input`/`select`/`textarea`/`summary`/`[contenteditable]` and carried no
// `:not([disabled])`, so it could hand focus to a disabled button.
const CHROME_RESTORE_SELECTOR = [
    '[data-mode="expand"]',
    ...FOCUSABLE_SELECTOR.split(", ").map(
        (candidate) => `.expandable-container__chrome:not([hidden]) ${candidate}`,
    ),
].join(", ");

function restoreFocus() {
    const target = restoreTarget?.isConnected
        ? restoreTarget
        : getContainer()?.querySelector<HTMLElement>(CHROME_RESTORE_SELECTOR);
    restoreTarget = null;
    target?.focus();
}

function onScopeMountAutoFocus(event: Event) {
    // The scope exists in both placements so the single child subtree is never
    // remounted. Expansion focus is therefore owned by the open transition.
    event.preventDefault();
}

// ── THE TRAVEL ────────────────────────────────────────────────────────────────────

let originBox: Box | null = null;
let finalBox: Box | null = null;
/** The travel scalar: 0 at the origin, 1 at the final rectangle. */
let t = 0;
let spring: SpringProgress | null = null;
let fade: Animation | null = null;
/** Bumped by every transition, so a stale continuation knows it lost the race. */
let epoch = 0;

const boxOf = (r: DOMRect | DOMRectReadOnly): Box => ({
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
});

/** The origin rectangle now: the prop's element (if laid out), its rectangle, or the
 *  panel's own box (only meaningful while the panel is still in flow). */
function readOrigin(fallback: Box | null): Box | null {
    const o = props.origin;
    if (o && typeof (o as HTMLElement).getBoundingClientRect === "function") {
        const el = o as HTMLElement;
        if (el.isConnected) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) return boxOf(r);
        }
        return fallback;
    }
    if (o && typeof (o as DOMRect).width === "number") return boxOf(o as DOMRect);
    return fallback;
}

function write(value: number) {
    const el = panel.value;
    if (!el || !originBox || !finalBox) return;
    const lerp = (a: number, b: number) => a + (b - a) * value;
    const w = lerp(originBox.width, finalBox.width);
    const h = lerp(originBox.height, finalBox.height);
    const x = lerp(originBox.left, finalBox.left) - finalBox.left;
    const y = lerp(originBox.top, finalBox.top) - finalBox.top;
    const sx = finalBox.width > 0 ? w / finalBox.width : 1;
    const sy = finalBox.height > 0 ? h / finalBox.height : 1;
    el.style.transform = `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
}

/** The largest distance any edge of the panel travels between the two rectangles. */
function travelExtentPx(): number {
    if (!originBox || !finalBox) return 0;
    const dl = finalBox.left - originBox.left;
    const dt = finalBox.top - originBox.top;
    const dr = dl + finalBox.width - originBox.width;
    const db = dt + finalBox.height - originBox.height;
    return Math.max(Math.abs(dl), Math.abs(dt), Math.abs(dr), Math.abs(db));
}

function clearTravel() {
    spring?.dispose();
    spring = null;
    fade?.cancel();
    fade = null;
    const el = panel.value;
    if (el) {
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
    }
}

function settleAt(state: "open" | "closed") {
    clearTravel();
    if (state === "open") {
        t = 1;
        phase.value = "open";
    } else {
        t = 0;
        phase.value = "collapsed";
        originBox = null;
        finalBox = null;
        syncRootOverflowLock(false);
        nextTick(restoreFocus);
    }
    emit("settle", state);
}

/** Travel the scalar to `to` on a spring, carrying the live velocity. */
function travel(to: 0 | 1, pair: { response: number; dampingFraction: number }, done: () => void) {
    const velocity = spring && !spring.settled ? spring.velocity : 0;
    spring?.dispose();
    const s = new SpringProgress({
        response: pair.response * motionTempo(),
        dampingFraction: pair.dampingFraction,
        initial: t,
        respectReducedMotion: false,
    });
    spring = s;
    s.reset(t, velocity);
    s.target = to;
    s.play((value: number) => {
        if (spring !== s) return;
        t = value;
        write(value);
        const extent = travelExtentPx();
        if (
            s.settled ||
            (Math.abs(to - value) * extent < SETTLE_PX &&
                Math.abs(s.velocity) * extent < SETTLE_PX_PER_S)
        ) {
            done();
        }
    });
}

/** The reduced-motion arm: a 120 ms opacity fade toward `to`, no travel. */
function fadeTo(to: 0 | 1, done: () => void) {
    const el = panel.value;
    const from = el ? Number.parseFloat(getComputedStyle(el).opacity) : to;
    fade?.cancel();
    fade = null;
    if (!el || typeof el.animate !== "function") {
        done();
        return;
    }
    el.style.opacity = String(to);
    const a = el.animate([{ opacity: Number.isFinite(from) ? from : 1 - to }, { opacity: to }], {
        duration: REDUCED_FADE_MS,
        easing: "linear",
    });
    fade = a;
    a.onfinish = () => {
        if (fade === a) done();
    };
}

async function beginOpen() {
    const mine = ++epoch;
    const reversing = phase.value === "closing";
    phase.value = "opening";
    syncRootOverflowLock(true);
    if (readReducedMotion()) {
        if (!reversing) {
            await nextTick();
            if (mine !== epoch) return;
            if (panel.value) panel.value.style.opacity = "0";
        }
        fadeTo(1, () => mine === epoch && settleAt("open"));
        return;
    }
    if (!reversing) {
        // The patch moves the subtree into the layer; the final rectangle is read there,
        // untransformed, and the origin transform is written before the frame paints.
        await nextTick();
        if (mine !== epoch) return;
        const el = panel.value;
        if (!el) return settleAt("open");
        el.style.removeProperty("transform");
        finalBox = boxOf(el.getBoundingClientRect());
        if (!originBox) originBox = finalBox;
        t = 0;
        write(0);
    }
    travel(1, OPEN_SPRING, () => mine === epoch && settleAt("open"));
}

function beginClose() {
    const mine = ++epoch;
    phase.value = "closing";
    if (readReducedMotion()) {
        fadeTo(0, () => mine === epoch && settleAt("closed"));
        return;
    }
    const el = panel.value;
    if (!el) return settleAt("closed");
    if (!finalBox) {
        // Opened on mount, or settled open: the final rectangle is the panel at rest.
        el.style.removeProperty("transform");
        finalBox = boxOf(el.getBoundingClientRect());
        t = 1;
    }
    originBox = readOrigin(originBox) ?? finalBox;
    travel(0, CLOSE_SPRING, () => mine === epoch && settleAt("closed"));
}

// The origin is read BEFORE the patch that teleports the subtree (a `pre` flush), so
// the panel's own in-flow box is still where the reader saw it.
watch(
    open,
    (isOpen, wasOpen) => {
        if (isOpen && !wasOpen && phase.value === "collapsed") {
            const el = panel.value;
            originBox = readOrigin(el ? boxOf(el.getBoundingClientRect()) : null);
        }
    },
    { flush: "pre" },
);

watch(
    open,
    (isOpen, wasOpen) => {
        if (wasOpen === undefined) {
            // Mounted open: the layer is already the state, with no travel.
            if (isOpen) {
                syncRootOverflowLock(true);
                unregEsc = registerShortcut("Escape", collapse, {
                    label: "Exit fullscreen",
                    group: "UI",
                    allowInInput: true,
                });
                void enterFullscreenFocus();
            }
            return;
        }
        if (isOpen && !wasOpen) {
            if (phase.value === "collapsed") {
                const active =
                    typeof document !== "undefined" ? document.activeElement : null;
                restoreTarget = active instanceof HTMLElement ? active : null;
            }
            unregEsc?.();
            unregEsc = registerShortcut("Escape", collapse, {
                label: "Exit fullscreen",
                group: "UI",
                allowInInput: true,
            });
            void beginOpen();
            void enterFullscreenFocus();
        } else if (!isOpen && wasOpen) {
            unregEsc?.();
            unregEsc = null;
            beginClose();
        }
    },
    { immediate: true },
);

onUnmounted(() => {
    epoch++;
    clearTravel();
    unregEsc?.();
    unregEsc = null;
    syncRootOverflowLock(false);
});
</script>

<style src="./styles.css"></style>
