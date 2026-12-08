import {
    defineComponent,
    inject,
    provide,
    type ComputedRef,
    type InjectionKey,
    type Ref,
} from "vue";
import { createStrictContext } from "../../../composables/context";
import { DOCK_CONTEXT_LABEL } from "../constants";

export type DockOrientation = "horizontal" | "vertical";

/**
 * What KIND of hold a token is. The two are different facts about the dock and
 * only one of them is a hand:
 *
 *  - `"morph"` (the default) — POSTURE only. "Something is open and the dock must
 *    not idle-collapse under it": an armed search field, an open popover, a
 *    focused switcher tab. It suppresses the collapse timer and nothing else. It is
 *    NOT a hand, and it never engages the grasp optic (glass/grasp.css) — a
 *    search field left open for a minute is not a minute-long touch.
 *  - `"grasp"` — a live POINTER HOLD on a descendant control (`useDockHold`'s
 *    acquire, driven by native `pointerdown`/`touchstart` on the resolved host).
 *    A grasp IMPLIES a morph hold (a finger down must also hold the dock open),
 *    so it takes both counts; it is the edge the material answers.
 */
export type DockHoldKind = "morph" | "grasp";

/**
 * Dock context surfaces the dock id + orientation + held-state coordination
 * to descendants.
 *
 * One typed key carries id, orientation, and held-state coordination.
 * Paired helpers:
 *  - `useDockContext()` — strict; throws when used outside `<GlassDock>`.
 *  - `useOptionalDockContext()` — befitting silent default for primitives
 *    that may render outside a dock (Slider, popovers, …).
 *
 * Hover-driven dock popovers compose `<Popover trigger="hover" keep-dock-open>`.
 * Reka's hover primitives own open/close cadence and cluster transit.
 */
export interface DockContext {
    id: string;
    orientation: ComputedRef<DockOrientation>;
    /**
     * Acquire a hold token; suppresses timer-based collapse. `kind` defaults to
     * `"morph"` (posture only). Pass `"grasp"` for a live pointer hold — it takes
     * BOTH counts, so a grasp also holds the dock open.
     */
    keepOpen: (kind?: DockHoldKind) => void;
    /** Release a previously-acquired token of the SAME `kind` that took it. */
    release: (kind?: DockHoldKind) => void;
    /**
     * Reactive GRASP edge — `true` while ≥1 pointer hold is live on a descendant.
     * This is what the dock root reflects as `data-held` and what the grasp
     * register answers; it is deliberately NOT the morph-hold count (an open
     * popover is not a finger).
     */
    held: ComputedRef<boolean>;
    /**
     * The dock's POSTURE — `true` while the expanded face is the one painted. Its
     * falling edge IS the collapse, and every overlay a seat OF THE FACE opened closes
     * on it (`useDockParticipation`'s `close`): a menu left standing over a collapsed
     * dock points at a control that is no longer there. A `#persistent` control is
     * still there, so what it opened stays (`DockFace`, below). One writer (the dock),
     * one edge, no timer.
     */
    expanded: ComputedRef<boolean>;
}

// Strict and optional access share one key: `<GlassDock>` provides; descendants
// use strict; a `<Slider>` that may sit outside a dock reads via the optional
// shape over the same key.
const ctx = createStrictContext<DockContext>(
    DOCK_CONTEXT_LABEL,
    "[glass-ui:dock] useDockContext() called outside <GlassDock>; use useOptionalDockContext() if the primitive may render outside a dock.",
);

export const { KEY: DOCK_CONTEXT_KEY } = ctx;

/**
 * W-I.8 RU-205: the run's control count, handed to the controls preset that wraps a dock
 * (`<ControlsDock>` provides the ref, `<GlassDock>` writes it). An internal channel: not
 * exported from the package, and no part of GlassDock's exposed surface.
 */
export const DOCK_CONTROL_COUNT_KEY: InjectionKey<Ref<number>> = Symbol("glass-dock-control-count");

export function provideDockContext(context: DockContext): void {
    ctx.provide(context);
}

/** Strict — throws when used outside `<GlassDock>`. */
export const useDockContext = ctx.use;

/** Befitting silent default for primitives that may render outside a dock. */
export const useOptionalDockContext = ctx.useOptional;

/**
 * THE FACE. The seats the collapse takes away are the ones authored in the dock's
 * default slot and in `#capsule`, which hides as the dock folds: `<GlassDock>` renders
 * those two slots, and only those, inside `<DockFace>`, which adds no DOM. So what a
 * capsule seat opened closes on the collapse, as what a run seat opened does.
 * `#persistent`, `#persistent-end` and `#collapsed` stay painted and live in the
 * collapsed posture, so an overlay opened
 * from them is not the collapse's to close (O-102 (3) names the expanded UI's
 * dropdowns). Where a control was authored is a fact of the component tree, so it is
 * read by injection, the way the dock context itself is, and never off the DOM.
 *
 * THE COLLAPSED FACE. `#collapsed` is the face the expand takes away: `<GlassDock>`
 * renders it inside `<DockFace collapsed>`. An overlay opened from it closes on the
 * expand, as one opened from the face closes on the collapse.
 * [2026-11-23 · 11.1.2] keyframes' collapsed seal kept its tooltip open through
 * a hover open, and the tooltip then followed the hidden seal 142 to 145 px along the
 * open dock (Playwright WebKit).
 */
export type DockFaceName = "expanded" | "collapsed";

const DOCK_FACE_KEY: InjectionKey<DockFaceName> = Symbol("glass-dock-face");

export const DockFace = defineComponent({
    name: "DockFace",
    props: { collapsed: { type: Boolean, default: false } },
    setup(props, { slots }) {
        provide(DOCK_FACE_KEY, props.collapsed ? "collapsed" : "expanded");
        return () => slots.default?.();
    },
});

/** The face a descendant was authored in, or null outside both. */
export function useDockFace(): DockFaceName | null {
    return inject(DOCK_FACE_KEY, null);
}
