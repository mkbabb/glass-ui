<script setup lang="ts">
import { inject, useTemplateRef, watch, ref, computed, onScopeDispose } from "vue";
import { createTokenColorCache } from "../../composables/dom";
import { createConfigEase } from "../../composables/glass/configEase";
import type { BlobMood, BlobConfig } from "./types";
import { BLOB_CONFIG_KEY } from "./types";
import { POS_SCALE } from "./constants";
import { useBlobMood } from "./composables/useBlobMood";
import { useBlobPointer } from "./composables/useBlobPointer";
import { useBlobSatellites } from "./composables/useBlobSatellites";
import { useMetaballRenderer } from "./composables/useMetaballRenderer";
import { installPress } from "../../composables/motion/engage/engageMarks";

/**
 * Blob — a gooey metaball creature on a WebGPU/WebGL2 canvas.
 *
 * Renders a pulsing SDF body with orbiting satellites that periodically merge in,
 * get absorbed, then re-emerge. Mood, pointer-attraction and a deterministic
 * satellite system drive the motion. The renderer composes the `createGpuSubstrate`
 * picker — the WebGPU-first `metaball.wgsl` primary OR the WebGL2 `metaball.frag`
 * fallback, selected once by `navigator.gpu`
 * feature-detect; it never bootstraps its own context.
 *
 * Color is resolved INTERNALLY through the `/color` leaf (`cssToOklch →
 * oklchToGammaRgb`): the blob paints the GAMMA-sRGB triple of the `color` prop. A
 * `lab()`/`oklch()`/`hsl()`/hex string resolves correctly; a `var(--token)` is
 * un-wrapped to a concrete string by the SFC's `resolveTokenColor` leaf BEFORE the
 * renderer sees it (the DOM-free renderer contract).
 *
 * Config is resolved with a loud discipline: either
 * `provide(BLOB_CONFIG_KEY, cfg)` from an ancestor OR pass an explicit `config`
 * prop. A mount with NEITHER throws — there is no silent reactive-defaults
 * synthesis. A consumer that genuinely wants the stock tuning passes
 * `BLOB_CONFIG_DEFAULTS` explicitly.
 */
const {
    color,
    config,
    seed = "",
    paused = false,
    pressLabel,
    disabled = false,
} = defineProps<{
    /** Base CSS color string (a `var()`/`oklch()`/`lab()`/`hsl()`/hex form; resolved
     *  internally through the `/color` leaf to a gamma-sRGB triple). */
    color: string;
    /**
     * REQUIRED unless an ancestor `provide(BLOB_CONFIG_KEY, …)` supplies it.
     * The metaball tuning. Pass `BLOB_CONFIG_DEFAULTS` for the stock look.
     */
    config?: BlobConfig;
    /** Extra seed string mixed into the satellite PRNG for a unique-but-reproducible system. */
    seed?: string;
    /**
     * Declarative WCAG 2.2.2 pause seam. `v-model:paused` parks the
     * render loop (the substrate's `manual` suspend) when `true` and restarts it when
     * `false`. This is the EXACT shape `<DockBackgroundToggle>` wears — wire its
     * `@update:paused` to this `v-model` and the blob's animation stops/starts for ALL
     * users. The imperative `pause()`/`resume()` defineExpose handles bind the SAME
     * renderer seam (no parallel pause path); the prop owns the default.
     */
    paused?: boolean;
    /**
     * Accessible name for the optional press surface. Omit it for a decorative,
     * listener-free Blob; provide it to render a native button that owns pointer,
     * touch, Enter, and Space activation.
     */
    pressLabel?: string;
    /** Disables the optional press surface and pointer response. */
    disabled?: boolean;
}>();

const emit = defineEmits<{
    click: [];
    "update:paused": [value: boolean];
    rendererStatus: [status: import("../../composables/glass/webgpu/rendererStatus").RendererStatus];
}>();

const injectedConfig = inject(BLOB_CONFIG_KEY, null);
const cfg = config ?? injectedConfig;
if (!cfg) {
    throw new Error(
        "[glass-ui] Blob: no blob config. Pass an explicit `config` prop " +
            "(e.g. BLOB_CONFIG_DEFAULTS) or provide(BLOB_CONFIG_KEY, cfg) from an " +
            "ancestor. There is no silent defaults synthesis.",
    );
}

// The `config` PROP is reactive: a consumer that drives a seed or harmony UI feeds a
// fresh config object (the demo's `heroConfig` computed re-emits `color.paletteStops`
// from the seed). `liveConfig()` re-reads the prop, falling back to the injected config,
// and `live` is a view of it on an ease: the renderer and the satellite system read their
// atoms through it on every frame, and the renderer steps it toward the live config before
// each one, so a new config object or an edited one arrives over a few frames with no
// remount. The satellites follow a new count by merging into the body or emerging from it.
const liveConfig = (): BlobConfig => config ?? injectedConfig ?? cfg!;
const configEase = createConfigEase<BlobConfig>(new Set(["satelliteCount", "canvasSize"]));
let shown = configEase.snap(liveConfig());
const live = new Proxy({} as BlobConfig, {
    get: (_target, key) => Reflect.get(shown, key),
    has: (_target, key) => Reflect.has(shown, key),
});
function easeConfig(nowMs: number, easeMs: number): boolean {
    shown = configEase.step(liveConfig(), nowMs, easeMs);
    return configEase.settled;
}

const canvasRef = useTemplateRef<HTMLCanvasElement>("canvasRef");
const wrapperRef = useTemplateRef<HTMLElement>("wrapperRef");
const hitLayerRef = useTemplateRef<HTMLButtonElement>("hitLayerRef");
const hasPressSurface = computed(() => Boolean(pressLabel?.trim()));
const interactionEnabled = computed(() => hasPressSurface.value && !disabled && !paused);
const pointerHost = computed(() =>
    interactionEnabled.value ? hitLayerRef.value : null,
);

// SDF hit-region radius in the
// listener's normalized [-1, 1] space. The body renders at `bodyRadius` in the CANVAS's
// [-1, 1]; the canvas is 1/POS_SCALE (≈1.6×) the listener box, so the body disc maps to
// `bodyRadius, POS_SCALE` here. A small pad gives a forgiving hover ring; everything
// beyond it — the empty box margin, the corners — falls through to a sibling card (the
// `.goo-blob-hit` clip-path is the compositor-level twin of the JS gate). It follows
// the live body radius.
const HIT_PAD = 1.3;
const hitRadius = computed(() =>
    Math.min(1, Math.max(0.25, (liveConfig().geometry.bodyRadius / POS_SCALE) * HIT_PAD)),
);
// The CSS clip-path circle radius: `circle(R%)` has normalized radius R/50, so the JS
// `hitRadius` maps to `hitRadius * 50%` — the two share ONE radius source (DRY).
const hitClip = computed(() => `${(hitRadius.value * 50).toFixed(2)}%`);

const mood = useBlobMood();
const pointer = useBlobPointer(pointerHost, { hitRadius: () => hitRadius.value });
const satelliteSystem = useBlobSatellites(live, color + seed);

// Resolve base, rim, palette, and satellite colors to concrete browser values in
// the SFC before they reach the DOM-free renderer. `parseCssColor` accepts concrete
// colors, while CSS tokens may change under `.dark`. A cached `getComputedStyle`
// read resolves the cascade; color changes and root theme changes invalidate it.
const tokenColors = createTokenColorCache();
const resolvedColor = ref(color);
const resolvedRim = ref(cfg!.surface.rimColor);
const resolvedStops = ref<string[]>([...cfg!.color.paletteStops]);
// Concrete per-satellite shades; empty keeps the optional shader input disabled.
const resolvedSatColors = ref<string[]>([...(cfg!.color.satelliteColors ?? [])]);

function refreshResolvedColors(): void {
    const el = wrapperRef.value;
    const live = liveConfig();
    // Invalidate before resolving because the root color scheme may have changed.
    tokenColors.invalidate();
    resolvedColor.value = tokenColors.resolve(color, el);
    resolvedRim.value = tokenColors.resolve(live.surface.rimColor, el);
    resolvedStops.value = live.color.paletteStops.map((s) => tokenColors.resolve(s, el));
    resolvedSatColors.value = (live.color.satelliteColors ?? []).map((s) =>
        tokenColors.resolve(s, el),
    );
}

// Capture the renderer return so pause and resume share its manual suspension path.
// The captured handles bind the EXISTING substrate `manual` suspend (no parallel pause
// path); the declarative `v-model:paused` prop drives them and the imperative
// `pause()`/`resume()` re-exposed below bind the SAME handles.
const renderer = useMetaballRenderer({
    canvasRef,
    color: resolvedColor,
    rimColor: resolvedRim,
    paletteStops: resolvedStops,
    satelliteColors: resolvedSatColors,
    mood,
    pointer,
    satellites: satelliteSystem,
    config: live,
    easeConfig,
});
if (renderer.rendererStatus) {
    watch(renderer.rendererStatus, (status) => emit("rendererStatus", status), {
        immediate: true,
        flush: "sync",
    });
}

// Resolve once the host is in the tree (the cascade is live), then on every color
// change. A MutationObserver on `<html>`'s class re-resolves the tokens on a dark-mode
// flip without pulling in `@vueuse/core` (the SCC discipline).
watch(wrapperRef, refreshResolvedColors, { immediate: true });

let darkObserver: MutationObserver | null = null;
if (typeof document !== "undefined") {
    darkObserver = new MutationObserver(refreshResolvedColors);
    darkObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
}

const colorRef = computed(() => color);
watch(colorRef, (c) => {
    refreshResolvedColors();
    satelliteSystem.reseed(c + seed);
});

// The renderer reads `resolvedStops` every frame, so refresh it when the live palette
// changes rather than resolving it only at mount or on color-scheme changes.
// A consumer driving a seed/harmony UI (the demo's `deriveBlobPalette(seed) →
// config.color.paletteStops` feed) updated the CONFIG but the hero body stayed
// byte-identical. This watcher closes the config→Ref wire: a post-mount paletteStops (or
// rimColor) change in the LIVE config re-resolves into the Ref the renderer paints from.
// `deep` because the stops array mutates in place when a consumer mutates the same
// reactive config object; the live-config getter also catches a whole-object swap (the
// demo's `heroConfig` computed re-emits a fresh object). The wake repaints under park.
watch(
    () => {
        const c = liveConfig();
        // a post-mount satelliteColors change (a consumer deriving satellite
        // shades from the body hue) re-resolves into the Ref the renderer paints from.
        return [
            c.color.paletteStops.join("|"),
            (c.color.satelliteColors ?? []).join("|"),
            c.surface.rimColor,
        ];
    },
    () => refreshResolvedColors(),
    { deep: true },
);

// A config change wakes a parked loop, which eases to it.
watch(liveConfig, () => renderer.wake(), { deep: true });

// Wake the demand loop when pointer activity begins. The loop parks when fully at rest
// (all satellites orbiting,
// the pointer at rest). The park re-arms on a scheduled satellite-phase wake OR the
// color/paletteStops watchers — but NOTHING woke it on POINTER activity, so a first
// hover over a parked blob did not repaint until the next scheduled satellite wake
// (up to an orbit horizon away); the loop then read the now-far-off pointer target
// and the spring caught up in one clamped 50ms step — the delayed-then-lurching
// "quick and jittery" response. This watch on the pointer's `active` signal calls the
// renderer's EXISTING wake handle (the public twin of the color/paletteStops wake at
// useMetaballRenderer.ts) the instant the pointer enters, so the first hover-after-park
// repaints on the SAME frame with no accumulated-delta lurch. NO new rAF, NO second
// wake path — it folds into the single substrate loop (the single-substrate-loop
// invariant). The wake on an already-running loop is a no-op.
watch(
    () => pointer.active.value,
    (isActive) => {
        if (isActive) renderer.wake();
    },
);

// Drive the substrate pause/resume from the declarative `paused` prop. `immediate`
// so a blob mounted already-`paused` parks from the first frame (the renderer's local
// `paused` flag gates `shouldContinue` even before the canvas handle arms).
watch(
    () => paused,
    (p) => (p ? renderer.pause() : renderer.resume()),
    { immediate: true },
);

onScopeDispose(() => {
    darkObserver?.disconnect();
    darkObserver = null;
});

function nudge() {
    satelliteSystem.nudge();
}

// The imperative `setMood` expose is a manual retarget: it pins the mood
// above the autonomic arc (`source: "manual"`), so the demo mood pills + any consumer
// `blobRef.setMood(m)` drive a VISIBLE, PERSISTING param delta instead of being
// clobbered back to idle within one frame. The latch releases on a fresh live
// interaction (a hover/click over the canvas), handing control back to the auto-arc.
function setMood(m: BlobMood) {
    mood.setMood(m, { source: "manual" });
}

// A click fires the one-shot spring impulse—the blob bounces—and emits
// the `click` event. The impulse rides the renderer's single rAF (no parallel
// loop); under PRM the substrate freezes the rAF so the bounce is a no-op.
function pulse() {
    pointer.click(liveConfig().interaction.clickImpulse);
}
function activateBlob() {
    pulse();
    emit("click");
}

// `defineExpose` carries `pause`/`resume` (the imperative half of the
// WCAG-2.2.2 seam — the README table + Aurora-parity), alongside the declarative
// `v-model:paused` prop. Both bind the SAME captured renderer handles.
defineExpose({
    nudge,
    setMood,
    pulse,
    currentMood: mood.currentMood,
    pause: renderer.pause,
    resume: renderer.resume,
    // the read-only quiescence seam surfaced to the
    // template-ref consumer. `true` IFF the engine is at rest (mood settled, pointer at
    // rest, no satellite mid-transition incl. a fission beat). A consumer parks its own
    // idle/arming ONLY while `settled` is true, so an armed hero never freezes mid-split.
    settled: renderer.settled,
    settledFrame: renderer.settledFrame,
    rendererStatus: renderer.rendererStatus,
});

installPress();
</script>

<template>
    <div data-engagement="ambient" ref="wrapperRef" class="goo-blob-wrapper" :style="{ '--blob-color': color }">
        <canvas
            ref="canvasRef"
            class="goo-blob-canvas"
            aria-hidden="true"
            data-testid="goo-blob-canvas"
        />
        <!-- the SDF-shaped hit surface. The wrapper is pointer-transparent; this
             clipped child is the ONLY interactive surface, so a click outside the body
             silhouette falls through to whatever card sits beneath. -->
        <button
            v-if="hasPressSurface"
            ref="hitLayerRef"
            data-engagement="pressed"
            type="button"
            class="goo-blob-hit"
            :aria-label="pressLabel"
            :disabled="disabled || paused"
            :style="{ '--blob-hit-radius': hitClip }"
            data-testid="goo-blob-hit"
            @click="activateBlob"
        />
    </div>
</template>

<style scoped>
@layer components.glass {
    .goo-blob-wrapper {
        /* Layout footprint = width passed by parent (e.g. w-[7rem]) */
        aspect-ratio: 1;
        position: relative;
        z-index: var(--z-content);
        overflow: visible;
        /* the ROOT square is pointer-transparent so it NEVER intercepts a
           sibling-card click; the SDF-shaped `.goo-blob-hit` child is the only interactive
           surface (the cursor + the listeners live there). The `:hover` shadow lift still
           fires: hover propagates to this ancestor when the pointer-events:auto child is
           the hit target. */
        pointer-events: none;
        /* Layout/style containment isolates Blob as a layout root, with NO paint
           containment: the 160% canvas paints the goo and the satellites past the
           wrapper box, and paint containment would clip them to it. That rules out
           `content-visibility: auto`, which turns paint containment on whenever it
           is set, not only while the box is skipped. The offscreen park is the
           renderer's intersection observer (`composeIntersectionPark`), which stops
           the frame loop while the blob is out of view without touching paint. */
        contain: layout style;
        /*  E2, D4 — the GROUNDED gel-dome shadow, NOT the
           hard `5px 5px` near-black cartoon offset-stamp. A lit gel dome SITS on its
           surface: a soft AMBIENT cast (the dome floats a little above) PLUS a tight,
           low-offset, darker CONTACT band hugging the silhouette base (the gravity cue
           that grounds the dome + the AO the necking satellites pick up where they merge).
           Two CHAINED drop-shadow() filters — each follows the irregular metaball
           silhouette (a box-shadow would stamp a rectangle, missing the necking
           satellites). The Memphis offset-stamp stays the identity of
           <Card cartoon> only. Adaptive-by-construction via the token's
           `--shadow-color`/`--foreground` base (re-resolves under .dark, no hardcoded
           .dark block here). */
        filter: drop-shadow(var(--blob-shadow-ambient)) drop-shadow(var(--blob-shadow-contact));
        transition: filter var(--duration-slow, 0.45s) var(--ease-standard, ease);
    }

    .goo-blob-wrapper:hover {
        filter: drop-shadow(var(--blob-shadow-hover)) drop-shadow(var(--blob-shadow-contact-hover));
    }

    /* Canvas is 160% of wrapper — overflows so satellites at wide orbits render
       beyond the layout footprint. */
    .goo-blob-canvas {
        display: block;
        position: absolute;
        top: 50%;
        left: 50%;
        width: 160%;
        height: 160%;
        transform: translate(-50%, -50%);
        will-change: transform;
        pointer-events: none;
    }

    /* the SDF-shaped hit surface. The wrapper is
       pointer-events:none (never blocks the square), so this child is the ONLY interactive
       surface. `clip-path` shapes BOTH paint (transparent — zero visual delta) AND pointer
       hit-testing to the body silhouette disc, so a click on the corners / empty margin
       falls THROUGH to whatever card sits beneath — the root square no longer intercepts a
       sibling click. The canvas paints unclipped underneath (its 160% satellites overflow
       this box), so the clip never touches the render. */
    .goo-blob-hit {
        position: absolute;
        inset: 0;
        margin: 0;
        border: 0;
        padding: 0;
        border-radius: 50%;
        background: transparent;
        pointer-events: auto;
        cursor: pointer;
        clip-path: circle(var(--blob-hit-radius, 50%));
    }

    .goo-blob-hit:focus-visible {
        outline: none;
        background: radial-gradient(
            circle,
            transparent calc(var(--blob-hit-radius) - 3px),
            var(--focus-ring-color) calc(var(--blob-hit-radius) - 3px),
            var(--focus-ring-color) var(--blob-hit-radius),
            transparent var(--blob-hit-radius)
        );
    }

    .goo-blob-hit:disabled {
        cursor: default;
    }

    @media (prefers-reduced-motion: reduce) {
        .goo-blob-wrapper {
            /*  E2, D4 — the same grounded gel-dome shadow
               under PRM (the gel-bead lighting language, never the hard offset-stamp);
               only the filter TRANSITION is cut. The two-rung grounded composite stays. */
            filter: drop-shadow(var(--blob-shadow-ambient)) drop-shadow(var(--blob-shadow-contact)) !important;
            transition: none !important;
        }
    }
}
</style>
