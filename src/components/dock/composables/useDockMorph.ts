import { useMediaQuery } from "@vueuse/core";
import { onUnmounted, readonly, ref, watch } from "vue";
import type { Ref } from "vue";
import { DOCK_SPRING } from "../constants";
import type { DockAxes, UseDockExpandedSizeReturn } from "./dockMorphMeasure";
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
        "first" | "measure" | "anchor" | "release"
    > &
        Partial<Pick<UseDockExpandedSizeReturn, "onExpandedResize">>;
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

    /* THE RESIZE MORPH (GS-03, the growing rule). An expanded dock whose own box changes
       (a page that changes a label's width or a seat count, a host width class) morphs
       between the two measured boxes on the same spring and the same scalar, both axes,
       from the anchored edge. `data-morphing="resize"` keeps the posture's chrome where
       it is (morph.css): only the plate's extent moves. `resizing` holds the endpoints so
       a resize that lands mid-resize continues from the live box and velocity. */
    let resizing: { from: DockAxes; to: DockAxes } | null = null;

    function settle(): void {
        leavingLayer.value = null;
        resizing = null;
        const element = root();
        if (element) {
            // Clear the morph flag before the registered scalar so the settled
            // class endpoint wins in the same style recalculation.
            element.removeAttribute("data-morphing");
            element.style.removeProperty("--dock-morph-t");
            element.style.removeProperty("--dock-resize-from-px");
            element.style.removeProperty("--dock-resize-from-cross-px");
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
        // A posture change that lands on a resize morph starts the posture's own morph
        // from its start: the two scalars do not share an origin.
        const wasResizing = resizing !== null;
        resizing = null;
        element.style.removeProperty("--dock-resize-from-px");
        element.style.removeProperty("--dock-resize-from-cross-px");
        element.setAttribute("data-morphing", "");

        const liveScalar = Number.parseFloat(
            element.style.getPropertyValue("--dock-morph-t"),
        );
        const reversing = !wasResizing && dockSpring.live && !Number.isNaN(liveScalar);
        const from = reversing ? 1 - liveScalar : 0;

        element.style.setProperty("--dock-morph-t", `${from}`);
        geometry.anchor();
        dockSpring.playTo(from, 1, {
            inheritVelocityScale: reversing ? -1 : wasResizing ? 0 : 1,
            onFrame: (value) => {
                root()?.style.setProperty("--dock-morph-t", `${value}`);
            },
            onSettle: settle,
        });
    }

    function resize(from: DockAxes, to: DockAxes): void {
        const element = root();
        if (!element || prefersReducedMotion.value) {
            // Reduced motion: the size changes at once. The endpoints are already written.
            return;
        }
        // Mid-resize, the new morph starts from the box painted now, carrying the
        // spring's velocity re-scaled to the new travel.
        const liveScalar = Number.parseFloat(element.style.getPropertyValue("--dock-morph-t"));
        let start = from;
        let velocityScale = 0;
        if (resizing && dockSpring.live && Number.isFinite(liveScalar)) {
            const t = Math.min(1, Math.max(0, liveScalar));
            const live = (a: number, b: number) => a + (b - a) * t;
            start = {
                main: live(resizing.from.main, resizing.to.main),
                cross: live(resizing.from.cross, resizing.to.cross),
            };
            const before = resizing.to.main - resizing.from.main || resizing.to.cross - resizing.from.cross;
            const after = to.main - start.main || to.cross - start.cross;
            velocityScale = after !== 0 && Number.isFinite(before / after) ? before / after : 0;
        } else if (element.hasAttribute("data-morphing")) {
            // A posture morph owns the box; it reads its live endpoints itself.
            return;
        }
        resizing = { from: start, to };
        options.onMorphActiveChange?.(true);
        element.setAttribute("data-morphing", "resize");
        element.style.setProperty("--dock-resize-from-px", `${start.main}px`);
        element.style.setProperty("--dock-resize-from-cross-px", `${start.cross}px`);
        element.style.setProperty("--dock-morph-t", "0");
        geometry.anchor();
        dockSpring.playTo(0, 1, {
            inheritVelocityScale: velocityScale,
            onFrame: (value) => {
                root()?.style.setProperty("--dock-morph-t", `${value}`);
            },
            onSettle: settle,
        });
    }
    geometry.onExpandedResize?.(resize);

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
        geometry.onExpandedResize?.(null);
        stopSwap();
        stopArm();
        dockSpring.dispose();
    });

    return {
        outerCurrentLayer: readonly(currentLayer),
        outerLeavingLayer: readonly(leavingLayer),
    };
}
