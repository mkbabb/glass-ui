import { useMediaQuery } from "@vueuse/core";
import { onUnmounted, readonly, ref, watch } from "vue";
import type { Ref } from "vue";
import { DOCK_SPRING } from "../constants";
import type { UseDockExpandedSizeReturn } from "./dockMorphMeasure";
import { useDockSpring } from "./useDockSpring";

/**
 * The dock collapse/expand morph has one job: project the current outer face
 * onto the shared `--dock-morph-t` spring. Controlled face swaps belong to
 * `DockCrossfade`; they do not register with, or resize, the dock shell.
 */
export interface UseDockMorphOrchestratorOptions {
    /** The `.glass-dock` root carrying the shared scalar. */
    rootEl: Ref<HTMLElement | null>;
    /** The outer collapsed/expanded face id. */
    outerActiveLayer: Ref<string>;
    /** Notifies the shell when the spring arms and settles. */
    onMorphActiveChange?: (active: boolean) => void;
    /**
     * The morph's geometry (`useDockExpandedSize`). `first` reads the painted boxes
     * before the posture's DOM is patched; `measure` reads the endpoints from the posture
     * just patched in, before `[data-morphing]` reserves one; `anchor` pins the origins
     * once the morph is armed, so its first frame paints what `first` read (O-110);
     * `release` clears them at settle.
     */
    geometry: Pick<
        UseDockExpandedSizeReturn,
        "first" | "measure" | "anchor" | "release" | "fade"
    >;
}

export interface UseDockMorphOrchestratorReturn {
    /** The outer face that currently owns layout and interaction. */
    outerCurrentLayer: Readonly<Ref<string>>;
    /** The face fading out, or null after settle. */
    outerLeavingLayer: Readonly<Ref<string | null>>;
}

/**
 * Drive the outer collapsed/expanded pair from the sole dock spring. Mid-flight
 * reversals complement both position and velocity so the painted trajectory is
 * continuous; reduced motion seats the same endpoint immediately.
 */
export function useDockMorphOrchestrator(
    options: UseDockMorphOrchestratorOptions,
): UseDockMorphOrchestratorReturn {
    const { rootEl, outerActiveLayer, geometry } = options;
    const currentLayer = ref(outerActiveLayer.value);
    const leavingLayer = ref<string | null>(null);
    const dockSpring = useDockSpring({
        response: DOCK_SPRING.response,
        dampingFraction: DOCK_SPRING.dampingFraction,
    });
    const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    function root(): HTMLElement | null {
        return rootEl.value;
    }

    function settle(): void {
        leavingLayer.value = null;
        const element = root();
        if (element) {
            // Clear the morph flag before the registered scalar so the settled
            // class endpoint wins in the same style recalculation.
            element.removeAttribute("data-morphing");
            element.style.removeProperty("--dock-morph-t");
            geometry.release();
        }
        options.onMorphActiveChange?.(false);
        dockSpring.dispose();
    }

    watch(prefersReducedMotion, (reduced) => {
        if (reduced && root()?.hasAttribute("data-morphing")) settle();
    });

    function play(): void {
        const element = root();
        if (!element) return;

        options.onMorphActiveChange?.(true);
        // Under reduced motion the dock lands in its new posture at once, and nothing
        // travels: the plate cross-fades between its two boxes (`fade`) and the faces fade
        // on their own clock (layers.css).
        // [2026-12-01 · 11.2.0] ~~the spring jumped its scalar 0 to 1 in one frame~~, and
        // the plate changed size in that frame.
        if (prefersReducedMotion.value) {
            settle();
            geometry.fade();
            return;
        }
        element.setAttribute("data-morphing", "");

        const liveScalar = Number.parseFloat(
            element.style.getPropertyValue("--dock-morph-t"),
        );
        const reversing = dockSpring.live && !Number.isNaN(liveScalar);
        const from = reversing ? 1 - liveScalar : 0;

        element.style.setProperty("--dock-morph-t", `${from}`);
        geometry.anchor();
        dockSpring.playTo(from, 1, {
            inheritVelocityScale: reversing ? -1 : 1,
            onFrame: (value) => {
                root()?.style.setProperty("--dock-morph-t", `${value}`);
                // THE MORPH LANDS WHERE IT IS SEEN TO LAND. Every channel the scalar
                // drives is clamped at 1 (the size blend and both faces' fades), so
                // nothing moves after the spring first reaches its target. Its own settle
                // waits for |v| < 1e-3/s and came 280 to 300 ms later, with the reserved
                // box and the scale held through that pause, then stepped. A live spring
                // only: a spring that has settled already lands through `onSettle`.
                if (value >= 1 && dockSpring.live) settle();
            },
            onSettle: settle,
        });
    }

    // The face swap is pre-flush, so the patch that follows carries it, and `first`
    // reads the boxes painted before it (O-110). The ARM is post-flush: by then the new
    // posture and its content are in the DOM, and `measure` reads the root laid out in
    // that posture before `[data-morphing]` reserves an endpoint (O-101). All of it
    // lands before the frame paints.
    const stopSwap = watch(outerActiveLayer, (next, previous) => {
        if (next === previous) return;

        if (root()) geometry.first();
        currentLayer.value = next;
        leavingLayer.value = root() ? previous : null;
    });

    const stopArm = watch(
        outerActiveLayer,
        (next, previous) => {
            if (next === previous || !root()) return;
            geometry.measure();
            play();
        },
        { flush: "post" },
    );

    onUnmounted(() => {
        stopSwap();
        stopArm();
        dockSpring.dispose();
    });

    return {
        outerCurrentLayer: readonly(currentLayer),
        outerLeavingLayer: readonly(leavingLayer),
    };
}
