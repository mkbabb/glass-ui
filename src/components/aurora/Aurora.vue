<script setup lang="ts">
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import { useHydrating } from "../../composables/dom/useHydrating";
import { useAurora } from "./composables/useAurora";
import {
    auroraFallbackGround,
    auroraServerGround,
    auroraGroundKey,
    type AuroraFallbackGround,
} from "./composables/auroraFallbackGround";
import type { AuroraRuntimeOptions } from "./composables/runtime";
import { DEFAULT_AURORA_CONFIG, type AuroraConfig } from "./constants/presets";
import { resolveRenderMode, type AuroraRenderMode } from "./constants/renderMode";
import { useRoutePointer } from "../../composables/motion/pointer/useRoutePointer";
import { useGrounds } from "../grounds/useGrounds";
import type { RendererStatus } from "../../composables/glass/webgpu/rendererStatus";

const emit = defineEmits<{ rendererStatus: [status: RendererStatus] }>();

/**
 * Aurora — a painterly procedural background.
 *
 * Renders into a single canvas sized to its container via ResizeObserver.
 * Config is reactive; the composable watches it deeply and re-uploads
 * uniforms on change. Cursor interaction is deliberately not wired here —
 * use `useCursorInteraction` (or call the exposed `setCursor` API) against
 * the container element so the consumer controls pointer policy.
 *
 * Lazy-arm: by default GPU initialization is deferred past the consumer's
 * first paint. Until the runtime arms, a palette-derived GROUND placeholder
 * (`auroraFallbackGround`, the field-sampled nuclei glow) paints the first frame
 * with zero JS and zero GPU; the canvas cross-fades in over it once armed. The
 * ground is derived from the same palette and nuclei the GPU path uploads, so
 * frame 0 is palette-colored and the live canvas warms into it without a tone
 * jump. The placeholder stays mounted underneath as the natural static surface.
 * Capture and thumbnail-baking consumers pass `runtimeOptions.initStrategy: "eager"` (or
 * `mode: "capture"`) to begin acquisition immediately, then await `armAsync()`
 * before reading a deterministic frame.
 *
 * Device/context and shader setup failures remain explicit through
 * `rendererStatus`. Pass `onInitError` (or install Vue's app error handler) to
 * receive the attributed error as well. A failed runtime never marks the live
 * canvas armed, so the palette ground remains visible.
 *
 * `opacityCeiling` is the outer compositing envelope:
 * `1.0` (default) for hero surfaces, `~0.5` for quiet content-over-aurora
 * routes where form/text density would otherwise compete with the drift.
 * It applies once around the stacked placeholder + canvas field so their
 * internal cross-fade rides under the clamped ceiling and the config's pigment
 * `alpha` remains an orthogonal authoring concern.
 */
const props = withDefaults(
    defineProps<{
        /**
         * Aurora field configuration (palette, nuclei, warp, media). Optional —
         * omit it and the canonical `DEFAULT_AURORA_CONFIG` painterly look
         * renders. Pass a full config to author a custom field,
         * or a preset object from `./constants/presets`. The default is supplied via a
         * `withDefaults` factory so each mount gets its own (un-shared) object.
         */
        config?: AuroraConfig;
        runtimeOptions?: AuroraRuntimeOptions;
        onInitError?: (err: Error) => void;
        /**
         * Adaptive render substrate. The warm wash always composites; only the
         * substrate adapts:
         *   - `"webgl"` — arm the animated GPU path; the runtime prefers WebGPU
         *     and supports WebGL2.
         *   - `"css"`   — never arm a GPU; the `auroraFallbackGround` palette-
         *     derived ground stays the permanent surface (the warm wash
         *     composites, it just does not animate).
         *   - `"auto"` (default) — resolves to `"webgl"` on every device EXCEPT a
         *     detected SOFTWARE renderer (SwiftShader, llvmpipe, MS Basic Render),
         *     which falls to `"css"` (the page-wedging-software-raster guard and sole
         *     `"css"` signal). Reduced motion is handled solely by
         *     the substrate's live `matchMedia` freeze (one static frame then park,
         *     re-arms on un-reduce). Resolved once at setup; SSR, missing-API safe
         *     (assumes capable → `"webgl"` when the probes are unavailable).
         */
        renderMode?: AuroraRenderMode;
        /**
         * Per-route aurora saturation clamp.
         *
         * The config's `alpha` field is pigment opacity for the painted image.
         * Live presentation applies it once as canvas opacity over the palette
         * ground; capture keeps it in the transparent GPU buffer. `opacityCeiling`
         * is the *outer envelope* — the
         * maximum compositing opacity the aurora surface (placeholder +
         * canvas) is allowed to reach against page content. It applies once
         * to their shared root; the internal cross-fade remains a full `0` to
         * `1` handoff.
         *
         * Defaults to `1.0` (the dial route — full brand register). Quiet
         * content-over-aurora routes (survey, thankyou, admin-login) opt in
         * to `0.5` so the drift recedes behind form/text density. Clamped to
         * `[0, 1]` defensively.
         */
        opacityCeiling?: number;
        /**
         * The field answers the page's pointer over its box, behind content too, as
         * `setCursor` does; `config.interactivity.swirl: false` still turns it off. Default
         * `false`: a page that feeds `setCursor` itself changes nothing.
         */
        pointerReactive?: boolean;
    }>(),
    {
        opacityCeiling: 1,
        // Factory so every mount gets its own config object rather than
        // sharing (and risk-mutating) the canonical module-level default.
        config: () => DEFAULT_AURORA_CONFIG,
        renderMode: "auto",
    },
);

// Resolve the adaptive render substrate once at setup.
// `"auto"` collapses to `"css"`/`"webgl"` per device tier here so the arm gate
// downstream sees a concrete substrate; `"webgl"`/`"css"` pass through. Resolution
// is SSR- and missing-API-safe.
//
// the universal software-raster GUARD: a forced
// `mode:"webgl"`/`mode:"capture"` arm under a software renderer (SwiftShader,
// llvmpipe, headless) now falls to `"css"` too, not only `"auto"`. The
// `forceWebGLUnderSoftwareRaster` runtime option is the named escape (default off
// the guard is the safe default); it is threaded into BOTH the resolver here AND
// the runtime wedge catch (via `mergedRuntimeOptions`).
const resolvedRenderMode = resolveRenderMode(props.renderMode, {
    forceWebGLUnderSoftwareRaster:
        props.runtimeOptions?.forceWebGLUnderSoftwareRaster ?? false,
});

// The ceiling and the ground's two paint values ride CUSTOM PROPERTIES rather than
// inline `opacity`/`background-*`: an inline paint value outranks an author media arm,
// so the a11y arms in this file's scoped block could never win against one. The
// properties land on the same elements and are applied exactly once, so the
// `opacityCeiling` contract is unchanged — only the paint authority moved. The clamp
// is defensive: out-of-range values would otherwise invert (negative) or
// over-composite (>1) the shared root. `String` keeps `setProperty` off numeric
// coercion.
const ceilingVar = computed(() => String(Math.max(0, Math.min(1, props.opacityCeiling))));

const canvasRef = ref<HTMLCanvasElement | null>(null);
// Top-level `onInitError` prop wins over `runtimeOptions.onInitError` —
// the prop is the ergonomic surface, runtimeOptions stays the
// pass-through for fully-composed AuroraRuntimeOptions objects (e.g.
// thumbnail-baking consumers). When neither is present, adapt Vue's global
// handler into the composable's explicit async-error seam; a floating rejected
// promise does not pass through `app.config.errorHandler` on its own.
const component = getCurrentInstance();
const appErrorHandler = component?.appContext.config.errorHandler;
const onAppInitError = appErrorHandler
    ? (error: Error) =>
          appErrorHandler(error, component?.proxy ?? null, "Aurora initialization")
    : undefined;
const mergedRuntimeOptions: AuroraRuntimeOptions = {
    ...(props.runtimeOptions ?? {}),
    onInitError:
        props.onInitError ?? props.runtimeOptions?.onInitError ?? onAppInitError,
};
// Pass a getter so `watch` tracks prop swaps (preset switch) as well as
// deep mutations (slider edits). If we passed `props.config` directly the
// watch would bind to the initial object and miss reference changes.
// Thread the resolved substrate into the composable so `"css"` short-circuits
// GPU initialization entirely.
const api = useAurora(canvasRef, () => props.config, mergedRuntimeOptions, {
    renderMode: resolvedRenderMode,
});
watch(api.rendererStatus, (status) => emit("rendererStatus", status), {
    immediate: true,
    flush: "sync",
});

// The placeholder is always the palette-derived ground
// (`auroraFallbackGround`), on the animated GPU path as much as the `"css"`
// substrate. The ground is
// a field-sampled nuclei-glow derived from the same palette and nuclei the GPU path
// uploads (the value.js `oklchToLinear` core — ONE color source), so:
//   - FRAME 0 is palette-COLORED, never a gray band (the entrance colors from frame 0);
//   - the live canvas warms into it — the `.aurora-canvas` opacity cross-fade
//     is a same-palette dissolve FROM the ground TO the live field (no tone jump);
//   - on the `"css"` substrate (software-raster, forced-capture) the SAME ground is
//     the permanent certify surface (mean + per-quadrant luminance match the composite).
//
// ENCODED ONCE PER PALETTE AND PRESET (atlas U/B7 F6, O-16). The ground is keyed by
// `auroraGroundKey` (palette + field shape, not nuclei positions), so a config change
// that only moves nuclei (a scroll lean) re-encodes nothing and writes nothing to the
// placeholder; the nuclei move on the GPU path only. When the key does change (a theme
// or preset swap), the new ground is written to the second layer, which fades in over
// the first at full opacity: the outgoing layer stays opaque underneath, so the
// crossfade never lets the page show through.
const grounds = shallowRef<[AuroraFallbackGround | null, AuroraFallbackGround | null]>([
    null,
    null,
]);
const activeGround = ref<0 | 1>(0);
// 0 until the first key change; the first ground paints without a fade.
const groundGeneration = ref(0);
function setGround(draw = auroraFallbackGround): void {
    const ground = draw(props.config);
    if (!grounds.value[0]) {
        grounds.value = [ground, null];
        return;
    }
    const next = activeGround.value === 0 ? 1 : 0;
    const layers: [AuroraFallbackGround | null, AuroraFallbackGround | null] = [
        ...grounds.value,
    ];
    layers[next] = ground;
    grounds.value = layers;
    activeGround.value = next;
    groundGeneration.value += 1;
}
// A server draws the ground as gradients, for want of a canvas. The first render over its
// markup draws the same, and the raster then fades in as any new ground does.
const served = useHydrating().value;
setGround(served ? auroraServerGround : undefined);
watch(() => auroraGroundKey(props.config), () => setGround());
if (served) onMounted(() => setGround());
// One style object per encoded ground. The layers carry `v-memo` on the ground and
// its active state, so a re-render for any other prop (a nucleus move) patches
// nothing on them: Vue would otherwise re-set both custom properties every render.
const groundStyles = new WeakMap<AuroraFallbackGround, Record<string, string>>();
const groundStyle = (ground: AuroraFallbackGround | null) => {
    if (!ground) return undefined;
    let style = groundStyles.get(ground);
    if (!style) {
        style = {
            "--aurora-ground-image": ground.backgroundImage,
            "--aurora-ground-color": ground.backgroundColor,
        };
        groundStyles.set(ground, style);
    }
    return style;
};

// One switch for every ground on the page (`useGrounds`), over this one's own.
const { paused: allPaused } = useGrounds();
let paused = false;
const pause = (): void => {
    paused = true;
    if (!allPaused.value) api.pause();
};
const resume = (): void => {
    paused = false;
    if (!allPaused.value) api.resume();
};
const holdAll = (): void => {
    if (!paused) (allPaused.value ? api.pause : api.resume)();
};
watch(allPaused, holdAll);
onMounted(() => {
    if (allPaused.value) holdAll();
});

// The page's own pointer, over this field's box. The box is read when a pointer arrives and
// after a scroll, never while it stays.
if (props.pointerReactive) {
    const route = useRoutePointer();
    let box: DOMRect | undefined;
    const moved = (): void => void (box = undefined);
    const passive = { capture: true, passive: true };
    onMounted(() => {
        window.addEventListener("scroll", moved, passive);
        window.addEventListener("resize", moved, passive);
    });
    onBeforeUnmount(() => {
        window.removeEventListener("scroll", moved, { capture: true });
        window.removeEventListener("resize", moved, { capture: true });
    });
    watch([route.pointer, route.active], () => {
        if (!route.active.value) return (box = undefined), api.clearCursor();
        box ??= canvasRef.value?.getBoundingClientRect();
        if (!box?.width || !box.height) return;
        const x = (route.pointer.value.x * window.innerWidth - box.left) / box.width;
        const y = (route.pointer.value.y * window.innerHeight - box.top) / box.height;
        if (x < 0 || y < 0 || x > 1 || y > 1) api.clearCursor();
        else api.setCursor(x, y);
    });
}

defineExpose({
    config: props.config,
    canvasRef,
    setCursor: api.setCursor,
    clearCursor: api.clearCursor,
    setCursorRadius: api.setCursorRadius,
    renderAt: api.renderAt,
    pause,
    resume,
    isArmed: api.isArmed,
    isSettled: api.isSettled,
    rendererStatus: api.rendererStatus,
});
</script>

<template>
    <!--
      Single-cell grid: placeholder + canvas both occupy grid cell 1/1 and
      stack without `position`, so the consumer's fallthrough positioning
      class (`fixed inset-0`, etc.) lands on this root unobstructed — no
      `relative`/`fixed` collision.
    -->
    <!--
      `data-aurora-settled` is the SETTLE BEACON — present once the runtime armed, the
      current config landed, and the ground→field entrance finished painting over it.
      Captures wait on this attribute; a wall-clock sleep does not substitute, because
      inside the entrance the field paints medium-independently and an early frame is
      identical across every medium with no way to tell from the picture.
    -->
    <div
        data-engagement="ambient"
        class="aurora-root h-full w-full overflow-hidden"
        :data-aurora-substrate="resolvedRenderMode"
        :data-aurora-settled="api.isSettled.value ? '' : undefined"
        :style="{ '--aurora-ceiling': ceilingVar }"
    >
        <!--
          Placeholder GROUND. The palette-derived
          field-sampled ground on EVERY substrate — frame 0 is palette-colored,
          the live canvas cross-fades OVER it (same palette, no tone jump) on the
          capable path; on the `"css"` substrate the ground is the permanent
          luminance-faithful certify surface. Sits under the canvas; remains as
          the WebGL2-unavailable fallback.
        -->
        <div
            v-for="(ground, layer) in grounds"
            :key="layer"
            v-memo="[ground, activeGround === layer, groundGeneration]"
            class="aurora-placeholder h-full min-h-0 w-full"
            aria-hidden="true"
            :data-aurora-ground-active="activeGround === layer ? '' : undefined"
            :data-aurora-ground-fade="
                activeGround === layer && groundGeneration > 0 ? '' : undefined
            "
            :style="groundStyle(ground)"
        />
        <!--
          The live canvas presents an opaque GPU buffer; its public pigment alpha
          lives on the canvas as one CSS opacity over the palette ground. This
          internal layer owns only the 0-to-1 arm cross-fade; the shared root owns
          the route ceiling, keeping both independent from reactive alpha changes
          and preserving capture-buffer semantics.
        -->
        <div
            class="aurora-canvas-layer h-full min-h-0 w-full"
            :class="{ 'aurora-canvas-layer--armed': api.isArmed.value }"
        >
            <canvas
                ref="canvasRef"
                aria-hidden="true"
                class="aurora-canvas block h-full w-full"
                :class="{ 'aurora-canvas--armed': api.isArmed.value }"
            />
        </div>
    </div>
</template>

<style scoped>
@layer components.glass {
    .aurora-root {
        /* The route ceiling, applied ONCE around placeholder + canvas. `--aurora-ceiling`
           is the template's clamped `opacityCeiling`; `--aurora-ceiling-a11y` is written by
           the reduced-transparency arm below and by nothing else. */
        opacity: var(--aurora-ceiling-a11y, var(--aurora-ceiling, 1));
        display: grid;
        /* Paint/layout containment caps the `backdrop-filter`-adjacent paint area and
           isolates the WebGL surface as its own compositing root. `content-visibility`
           lets the browser skip an offscreen surface; the
           `contentvisibilityautostatechange` listener parks the
           RAF on `skipped`.

           `contain-intrinsic-size` reserves the box across a skip. The block axis
           MUST carry a non-zero fallback: with a `none` block fallback a
           never-yet-rendered aurora collapses to zero height while skipped, the
           deferred-arm IntersectionObserver then targets a zero-height box, and the
           arm-time `resize()` measures a zero subtree — sizing the backing buffer to
           a 1px sliver that stretches as a black band over the rest of the surface.
           `auto 600px` keeps the remembered rendered size once there is one (the
           `auto` keyword) and reserves a substrate-scale block height otherwise, so a
           full-bleed background hero never collapses before it first paints. A
           percentage is NOT valid here, so the fallback is a concrete length; the
           exact value is immaterial past first paint since `auto` then wins. */
        contain: content;
        content-visibility: auto;
        contain-intrinsic-size: auto 600px;
        /* THE AURORA FADES IN ON ITS FIRST FRAME. The ground paints in the first frame
           the surface is drawn, and it arrives from clear over the canvas's own clock
           rather than appearing whole; the live field then cross-fades over it as
           before. */
        animation: aurora-root-in var(--duration-slow) var(--ease-standard);
    }
    @keyframes aurora-root-in {
        from {
            opacity: 0;
        }
    }

    /* Both layers share the single grid cell so they stack — no positioning. */
    .aurora-root > .aurora-placeholder,
    .aurora-root > .aurora-canvas-layer {
        grid-area: 1 / 1;
    }

    /* the placeholder is the palette-derived field raster
       (a low-res 2D-canvas data: URI) on EVERY substrate. `cover` + smooth
       `image-rendering` upscale it bilinearly to fill the box — the upscale preserves
       the per-quadrant mean luminance the certify reads, and reads as a smooth
       nuclei-glow field rather than a hard grid. On the capable path it is the frame-0
       ground the live canvas cross-fades over; on the `"css"` substrate it is the
       permanent surface. (The SSR / no-canvas fall degrades to a layered
       `radial-gradient` stack — the same field samples — which fills natively.) */
    .aurora-root > .aurora-placeholder {
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        image-rendering: auto;
    }

    /* The ground's two paint values. Deliberately at single-class specificity, matching the
       forced-colors arm below so that arm can override them. */
    .aurora-placeholder {
        background-image: var(--aurora-ground-image, none);
        background-color: var(--aurora-ground-color, transparent);
    }

    /* The two ground layers. The active one paints on top; a newly written ground
       fades in over the previous one, which stays opaque beneath it. */
    .aurora-placeholder[data-aurora-ground-active] {
        z-index: 1;
    }

    .aurora-placeholder[data-aurora-ground-fade] {
        animation: aurora-ground-in var(--duration-fast) var(--ease-standard) both;
    }

    @keyframes aurora-ground-in {
        from {
            opacity: 0;
        }
    }

    /* The canvas layer paints above both grounds. */
    .aurora-canvas-layer {
        z-index: 2;
        opacity: 0;
        transition: opacity var(--duration-slow) var(--ease-standard);
        /* Experimental, efficacy unverified. Hypothesis: at armed
           opacity:1 the cross-fade's stacking context dissolves, so the live canvas
           shares one root backing with the page's backdrop-filter plates, letting a
           GPU present race their backdrop snapshot to a black sample; `isolate`
           severs that shared backing. Proof owed on the real in-app Chrome arm (the
           Playwright arm is clean-negative only). Revert if the slab persists on the
           real instrument or the plate blur visibly changes. */
        isolation: isolate;
    }

    .aurora-canvas-layer--armed {
        opacity: 1;
    }

    /* Under reduced motion the entrance, the field's arrival and a ground change fade over
       150 ms, as nothing here travels. The clocks are `!important`: the reduced-motion
       layer (`utilities/a11y-overrides.css`) comes later and stops every animation. */
    @media (prefers-reduced-motion: reduce) {
        .aurora-root,
        .aurora-placeholder[data-aurora-ground-fade] {
            animation-duration: 150ms !important;
        }
        .aurora-canvas-layer {
            transition-duration: 150ms !important;
        }
    }

    /* Aurora's two a11y arms. It was in NEITHER library sweep: `a11y-overrides.css` is CSS
       over CSS plates and `forced-colors` leaves canvas pixels alone, so a forced-colors
       reader got system-colour text over an unforced full-chroma animation. The arms live
       here because the paint they override is this component's own. */

    /* Reduced transparency: the surface composites at full presence. Writes a property no
       inline style occupies, so no `!important` is needed. Honest scope: a default aurora
       already presents opaque, so this bites only where a consumer set `opacityCeiling < 1`. */
    @media (prefers-reduced-transparency: reduce) {
        .aurora-root {
            --aurora-ceiling-a11y: 1;
        }
    }

    /* Forced colors: the live field goes, the ground falls back to the system canvas.
       Chromium forces `background-color` but keeps `background-image`, so the image half is
       the load-bearing one. */
    @media (forced-colors: active) {
        .aurora-root > .aurora-canvas-layer {
            display: none;
        }

        .aurora-placeholder {
            background-image: none;
            background-color: Canvas;
        }
    }
}
</style>
