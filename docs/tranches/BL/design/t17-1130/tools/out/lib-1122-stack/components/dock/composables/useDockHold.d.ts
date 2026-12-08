import type { Ref } from "vue";
/**
 * Host-native dock hold.
 *
 * `keepDockOpen` is a FIRST-CLASS, synchronous morph-state input to the dock's
 * one state machine: while a continuous pointer/touch gesture is live on a
 * descendant control, the dock holds open (idle-collapse suppressed) and the
 * dock's `held` edge lights `data-held` on the dock root AND the control for the
 * thumb-halo intensification.
 *
 * THIS ACQUIRE IS THE HAND. It is the only path in the library driven by an actual
 * pointer going down, so it is the one the GRASP register (glass/grasp.css) is
 * sourced from: the token it takes is `keepOpen("grasp")`, which lights the dock's
 * `held` edge as well as holding posture. The returned `isHeld` is this host's OWN
 * live-hold flag — it flips with the finger whether or not a dock is present, so a
 * STANDALONE control engages on its own drag and a control inside a dock does NOT
 * co-engage off a sibling's hold.
 *
 * Why NATIVE host listeners (not a Vue `@pointerdown` template binding) — and NOT
 * because the binding would be lost. reka-ui's `<SliderRoot>` is a forwarding
 * component and does set `inheritAttrs: false` (`SliderRoot.js:17`), but it re-merges
 * `$attrs` by hand on the way out — `mergeProps(_ctx.$attrs, { … onPointerdown })`
 * (`:149`) — and `mergeProps` CHAINS `onX` handlers rather than overwriting them, so a
 * consumer `@pointerdown` arrives and runs. Measured at our pin and at the consumer's:
 * the merged order is reka's slide start, reka's update, then the consumer — LAST,
 * which is the one real limit (it cannot `preventDefault` ahead of the slide).
 * `tests/components/ui/slider/attrs-pointerdown-channel.test.ts` holds the arrival as a
 * standing arm; the order was measured at the seat and is not asserted there.
 *
 * The native listeners are taken for three reasons that do hold: `pointerdown` AND
 * `touchstart` fold onto ONE acquire under one owner; the release is window-scoped and
 * so survives reka's `setPointerCapture` retarget; and the acquire is
 * capture-independent, which is what makes it instant-on. A Reka `dragging`-ref
 * subscription serves none of the three and is not publicly exposed.
 *
 * The hold is INSTANT-ON (Apple "Building Fluid Interfaces", facet 5): the first
 * line `keepOpen()` is capture-independent and synchronous, so the halo +
 * substrate tier-shade light the instant the pointer goes down (under the ~100ms
 * perception threshold — reads as instant); the spring governs only the settle.
 *
 * The release window is window-scoped `pointerup`/`pointercancel`: reka
 * `setPointerCapture`-retargets the move/up to the captured element, which
 * bubbles to `window`, so a release anywhere ends the hold. It is the release of
 * the pointer that took the hold: another finger's lift is not this press's end.
 * The touch parity folds onto the SAME single acquire — one owner, one acquire
 * path (no second hold path, no parallel `touchGate` watch).
 *
 * DI: consumes the EXISTING typed `DockContext` via `useOptionalDockContext()`
 * through the `keepOpen` and `release` pair. A control rendered OUTSIDE a
 * `<GlassDock>` gets the befitting-silent default (no dock) — the DOCK half is a
 * no-op, a primitive may legitimately render outside a dock. The HAND half is not
 * conditional on it: the returned edge tracks the pointer either way, which is what
 * lets a standalone `<Slider>` grasp.
 */
export interface UseDockHoldOptions {
    /**
     * Whether the hold is armed. A reactive getter so a consumer prop
     * (`keepDockOpen`) can disarm it without re-instantiating the composable.
     * Defaults to always-armed.
     */
    enabled?: () => boolean;
}
export interface UseDockHoldReturn {
    /**
     * `true` while THIS host's own pointer hold is live — from the native
     * `pointerdown`/`touchstart` acquire to the window-scoped release. Dock-free by
     * construction: a control outside a `<GlassDock>` still reports its own hand,
     * and a control inside one never reports a sibling's.
     */
    isHeld: Ref<boolean>;
}
/**
 * @param resolveHost A getter that resolves the REAL host element to attach the
 *   native listeners to. Called inside `onMounted` (template refs are populated
 *   before `onMounted` fires), so a reka forwardRef host (`SliderRoot.$el`) is
 *   live by then. A getter — not a `Ref` — sidesteps the cross-composable
 *   `onMounted`-ordering trap (a sibling `onMounted` that populates a ref runs
 *   AFTER this one).
 */
export declare function useDockHold(resolveHost: () => HTMLElement | null, options?: UseDockHoldOptions): UseDockHoldReturn;
