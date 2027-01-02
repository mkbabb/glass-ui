// The GlassDock CLICK-INTEGRITY guard. The architectural fix for
// the two manifestations of the collapsed-tap / hover-approach MORPH-RACE a
// consumer reproduced with real input:
//
//   (a) TOUCH pass-through. A tap on a COLLAPSED dock expands it AND lets the
//       browser's native tap→click compatibility event flow to the control under
//       the finger (the iOS Now-Playing single-tap contract — useDockState shape
//       B′). But the expand swaps the summary layer out for the full layer
//       SYNCHRONOUSLY, so the compat click lands at the SAME COORDINATES on a
//       DIFFERENT element (in a consumer deck: a Home link under a gear tap →
//       navigate-away).
//   (b) FINE-POINTER morph-race. An approach-then-click DURING the hover-expand
//       FLIP lands the click on the EXPANDED layer's control at the old
//       coordinates (the deck's gear click ADVANCED THE SLIDE; the gear's own
//       popover never opened).
//
// Both reduce to ONE root cause: a click whose target's IDENTITY changed under the
// pointer between pointerdown and click, because the layer swap moved a different
// control under the (stationary) pointer. The fix is therefore ONE mechanism, not
// two: scope the pass-through to the TAPPED ELEMENT'S IDENTITY.
//
// THE GUARD. A capture-phase `pointerdown` on the dock root records the element
// under the pointer at press time (`pressTarget`) and whether the press BEGAN
// mid-morph (`pressedDuringMorph`). The subsequent capture-phase `click`:
//   • if the dock is mid-morph (`[data-morphing]` armed) OR within the settle
//     ENVELOPE after a collapsed→expanded flip (`MORPH_SETTLE_MS` floor), AND
//   • the click's target identity DIFFERS from `pressTarget` (and pressTarget is
//     not an ancestor/descendant of it — the swap put a different control there),
//   → the click is SWALLOWED (`stopPropagation` + `preventDefault`).
// A click whose target MATCHES the pressed element (the same control survived the
// morph, or a settled click on a stable control) passes through untouched — the
// pass-through is scoped to identity, NEVER to post-swap coordinates.
//
// THE PERSISTENT ARM [2026-09-22 · O-32 A-2]. The `#persistent` / `#persistent-end`
// regions (`.dock-persistent`) are root flex siblings of the morph region: never a
// crossfade pane, never swapped, never inert. A layer swap cannot put a different
// control under the pointer there, so a press inside one whose click lands on the
// same control passes even when it began mid-morph. Arriving-layer controls get no
// such pass: from DOM events alone a press on a control that just arrived looks the
// same as race (b), so those still defer until settle.
//
// THE RE-AIM ARM. Race (b) is a STATIONARY pointer: the hover dwell
// expanded the dock under it and the press lands where the pointer already was. A press
// made after the flip by intent was aimed at the arriving layout, so it is not the race
// even while the morph is in flight: it activates its seat once, like a press at rest.
// Two readings say so. A flip a press caused (a click or tap on the folded face) has no
// stationary pointer to race, so every later press is a new one; nor has a fold the pointer
// turned back from beside the folded dock, or while it saw the run. A flip the hover dwell
// caused races only a press at the pointer's flip position: one the pointer travelled
// more than `REAIM_PX` from there to make was re-aimed.
//
// THE CAPSULE'S RACE. The guard holds only a click, and a seat that acts on the press
// itself (a menu or a select trigger) acts on the `pointerdown`. The capsule is hidden
// while folded and comes in under the pointer at nothing, so while a dock morphs open,
// however it was opened, and the pointer has not moved from its flip position, the root of
// a dock with a capsule carries `data-press-race` and the capsule takes no pointer
// (capsule.css): the press lands on the dock. The pointer's first move past `REAIM_PX`
// from there lifts the mark, and so do the morph's end and a fold. A finger's long press
// opens the dock where the finger watched it open, so its flip sets no mark.
//
// This makes the consumer's interim arms (the `@touchend.prevent` +
// 320ms capture-phase guard keyed off the exposed `expanded` ref) UNNECESSARY: the
// guard lives inside GlassDock. The exposed `expanded` ref STAYS exposed (a
// protected binary-consumer surface) — the consumer simply no longer needs a guard
// keyed off it. A dock that never morphs (always-expanded) never arms the guard, so
// its clicks are byte-identical to before.

import { onBeforeUnmount, readonly, ref, watch, type Ref } from "vue";
import { MORPH_SETTLE_MS } from "../constants";

/** A press this far (CSS px) from the pointer's position at the flip was re-aimed. */
const REAIM_PX = 6;

export interface DockClickIntegrity {
    /** Capture-phase `pointerdown` handler — records the press-time element + state. */
    onPointerDownCapture: (event: PointerEvent) => void;
    /** Capture-phase `pointercancel` handler — clears an abandoned press identity. */
    onPointerCancelCapture: () => void;
    /** Capture-phase `click` handler — swallows an identity-changed post-swap click. */
    onClickCapture: (event: MouseEvent) => void;
    /** Mark the collapsed→expanded flip so the settle window opens (call on expand). */
    markExpandFlip: () => void;
    /** The region retained for the witnessed press (the run's pane or the capsule), or
        null. */
    pressKeepaliveLayer: Readonly<Ref<"full" | "capsule" | null>>;
}

export interface UseDockClickIntegrityOptions {
    /** The dock root element ref — the morph-state owner (`[data-morphing]`). */
    rootEl: Ref<HTMLElement | null>;
    /** `true` whenever the dock is visually expanded (collapsed = !this). */
    visualExpanded: Ref<boolean>;
}

/**
 * The dock click-integrity guard. Returns the three capture-phase handlers
 * the GlassDock SFC wires onto its root. The guard is a pure DOM-timing concern: it
 * holds the press-time element identity + the settle-window deadline and decides, on
 * the click, whether the click landed on the SAME control it was aimed at. Owns its
 * own unmount cleanup.
 */
export function useDockClickIntegrity(
    options: UseDockClickIntegrityOptions,
): DockClickIntegrity {
    const { rootEl, visualExpanded } = options;

    // The element under the pointer at the most recent pointerdown — the identity the
    // pass-through is scoped to. Null when no press is in flight.
    let pressTarget: EventTarget | null = null;
    // Was the box ACTIVELY morphing at the most recent pointerdown? A press that
    // begins mid-morph is a race by construction (the approach-hover already swapped
    // the layer, but the layout is still moving), so its click defers even when the
    // pressed/clicked element identity matches. Reset on every click.
    let pressedDuringMorph = false;
    // The settle-window deadline (performance.now() ms). A collapsed→expanded flip
    // opens the window; a click after it (and after the morph settles) is genuine.
    let settleDeadline = 0;
    const pressKeepaliveLayer = ref<"full" | "capsule" | null>(null);
    // The pointer of the latest press while it is down. A fold then is a fold mid-press,
    // the one the keepalive is for. Once it lifts, the press's click may land on a layer
    // over the dock, or never come, so the root may not hear the press end.
    let pressPointer: number | null = null;
    // The last pointer position the root saw, and where it was at the latest flip.
    let pointerAt: { x: number; y: number } | null = null;
    let flipAt: { x: number; y: number } | null = null;
    // When the latest click reached the root, and whether the latest flip followed one.
    let lastClickAt = -Infinity;
    let flipByPress = false;
    let flipped = false;
    // Whether the root carries the race mark (THE CAPSULE'S RACE, above), and whether the
    // last pointer the root saw was a finger, which never hovers, so a flip under it (a long
    // press) is no hover's race and its next tap is aimed.
    let raced = false;
    let pointerAtTouch = false;

    function markRace(on: boolean): void {
        raced = on;
        rootEl.value?.toggleAttribute("data-press-race", on);
    }

    function onPointerMove(event: PointerEvent): void {
        pointerAt = { x: event.clientX, y: event.clientY };
        pointerAtTouch = event.pointerType === "touch";
        if (raced && (!flipAt || Math.hypot(event.clientX - flipAt.x, event.clientY - flipAt.y) > REAIM_PX)) markRace(false);
    }

    function onPointerUp(event: PointerEvent): void {
        if (event.pointerId !== pressPointer) return;
        pressPointer = null;
        // Lifted off the dock, the press's click goes to the page, never to the kept control.
        const root = rootEl.value;
        if (root && !event.composedPath().includes(root)) clearPressKeepalive();
    }

    watch(
        rootEl,
        (root, _, onCleanup) => {
            if (!root) return;
            const doc = root.ownerDocument;
            root.addEventListener("pointermove", onPointerMove, { capture: true, passive: true });
            doc.addEventListener("pointerup", onPointerUp, { capture: true, passive: true });
            onCleanup(() => {
                root.removeEventListener("pointermove", onPointerMove, true);
                doc.removeEventListener("pointerup", onPointerUp, true);
            });
        },
        { immediate: true, flush: "sync" },
    );

    /** Was this press aimed after the flip: begun away from where the pointer stood? */
    function reAimed(event: PointerEvent): boolean {
        // No flip witnessed: the guard holds. A flip with the pointer outside the dock
        // means the press travelled to it.
        if (!flipped) return false;
        if (flipByPress || !flipAt) return true;
        return Math.hypot(event.clientX - flipAt.x, event.clientY - flipAt.y) > REAIM_PX;
    }
    let pressControl: HTMLElement | null = null;
    const inertedBranches: Array<{ element: HTMLElement; wasInert: boolean }> = [];

    function clearPressKeepalive(): void {
        pressControl?.removeAttribute("data-dock-press-origin");
        pressControl = null;
        for (const { element, wasInert } of inertedBranches.splice(0)) {
            element.toggleAttribute("inert", wasInert);
        }
        pressKeepaliveLayer.value = null;
    }

    /* A fold that lands under a press keeps the pressed control live until its click:
       the run's pane, which the fold swaps for the summary, and the capsule, which goes
       inert as the dock folds. Every other control in that region goes inert. */
    function armPressKeepalive(target: EventTarget | null): void {
        const element = target instanceof Element ? target : null;
        const control = element?.closest<HTMLElement>(
            "button, a[href], input, select, textarea, [role='button'], [tabindex]",
        );
        const pane = control?.closest<HTMLElement>(".dock-layer--full, .dock-capsule");
        if (!control || !pane || !rootEl.value?.contains(pane)) return;

        pressControl = control;
        control.setAttribute("data-dock-press-origin", "");
        pressKeepaliveLayer.value = pane.classList.contains("dock-capsule") ? "capsule" : "full";

        for (let branch: HTMLElement = control; branch !== pane;) {
            const parent = branch.parentElement;
            if (!parent) break;
            for (const sibling of parent.children) {
                if (sibling === branch || !(sibling instanceof HTMLElement)) continue;
                inertedBranches.push({ element: sibling, wasInert: sibling.inert });
                sibling.inert = true;
            }
            branch = parent;
        }
    }

    /** The collapsed→expanded flip opens the settle window (called from the SFC's
        expand path — a tap-expand or a hover/focus expand). The window is the floor
        backstop; `[data-morphing]` is the live primary. */
    function markExpandFlip(): void {
        flipped = true;
        flipAt = pointerAt;
        // The flip runs in the watcher flush after the click that caused it.
        flipByPress = now() - lastClickAt < 100 || (morphInFlight() && !onFolded());
        markRace(!pointerAtTouch && rootEl.value?.hasAttribute("data-capsule") === true);
        settleDeadline = now() + MORPH_SETTLE_MS;
    }

    /** The pointer is on the folded dock, its face and the padding round it, and no longer sees the run there. */
    function onFolded(): boolean {
        const root = rootEl.value;
        const [face, run] = [".dock-layer--summary", ".dock-layer--full"].map((s) => [...(root?.querySelectorAll(s) ?? [])].find((el) => el.closest(".glass-dock") === root));
        if (!root || !face || !run || !pointerAt) return false;
        const seen = (el: Element): number => Number(getComputedStyle(el).opacity);
        if (seen(face) < 0.5 && seen(run) >= 0.25) return false;
        const pad = Number.parseFloat(getComputedStyle(root).paddingLeft) || 0;
        const { left, top, right, bottom } = face.getBoundingClientRect();
        return pointerAt.x >= left - pad && pointerAt.x <= right + pad && pointerAt.y >= top - pad && pointerAt.y <= bottom + pad;
    }

    function now(): number {
        return performance.now();
    }

    /** Is the dock currently in a settle window — a morph in flight, or within the
        post-flip envelope? Either is the "a swap may have moved a control under the
        pointer" condition. */
    function inSettleWindow(): boolean {
        return morphInFlight() || now() < settleDeadline;
    }

    /** Is a morph ACTIVELY in flight right now (the box geometry is still moving)? */
    function morphInFlight(): boolean {
        return !!rootEl.value?.hasAttribute("data-morphing");
    }

    function onPointerDownCapture(event: PointerEvent): void {
        clearPressKeepalive();
        pressTarget = event.target;
        pressPointer = event.pointerId;
        pointerAt = { x: event.clientX, y: event.clientY };
        pointerAtTouch = event.pointerType === "touch";
        // A press that BEGINS while the box is still morphing is a race by
        // construction (the approach-hover already swapped the layer, but the layout
        // is unstable — the control under the finger is mid-flight). Recorded so the
        // click decision can DEFER it regardless of identity.
        // A press re-aimed after the flip is not the race (THE RE-AIM ARM, above).
        pressedDuringMorph = morphInFlight() && !reAimed(event);
    }

    watch(visualExpanded, (expanded, wasExpanded) => {
        if (!expanded) markRace(false);
        if (wasExpanded && !expanded && pressTarget && pressPointer !== null) {
            armPressKeepalive(pressTarget);
        }
    });

    function onPointerCancelCapture(): void {
        clearPressKeepalive();
        pressTarget = null;
        pressedDuringMorph = false;
    }

    /** Identity match: is `clicked` the SAME element pressed, or in the same
        control lineage (an icon inside the button the user pressed, or the button
        around the icon)? A lineage match means the SAME control survived the morph —
        the press genuinely landed on it. */
    function sameControlIdentity(clicked: EventTarget | null): boolean {
        if (!pressTarget || !clicked) return false;
        if (clicked === pressTarget) return true;
        const a = pressTarget instanceof Node ? pressTarget : null;
        const b = clicked instanceof Node ? clicked : null;
        if (!a || !b) return false;
        // Same lineage: one contains the other (icon↔button, label↔control). The
        // closest interactive ancestor is the real control; a glyph swap inside the
        // same button is NOT a different control.
        return a.contains(b) || b.contains(a);
    }

    function onClickCapture(event: MouseEvent): void {
        lastClickAt = now();
        clearPressKeepalive();
        const pressedDuringMorphSnapshot = pressedDuringMorph;
        pressedDuringMorph = false;
        // Only guard while a swap could have moved a control under the pointer — a
        // morph in flight or the post-flip settle envelope. At rest every click is
        // genuine (the steady-state path is untouched).
        if (!inSettleWindow()) {
            pressTarget = null;
            return;
        }
        // NO WITNESSED PRESS → NEVER SWALLOW. A click with no preceding pointerdown
        // we observed (assistive-tech activation, keyboard-synthesized click, a
        // touch stack that emitted only Touch events) carries no race context — the
        // guard judges only gestures it saw begin. Swallowing here would break AT
        // activation and the iOS one-tap contract.
        if (!pressTarget && !pressedDuringMorphSnapshot) {
            return;
        }
        // THE iOS ONE-TAP CONTRACT comes FIRST: a press that began AT
        // REST (not mid-morph) on a control that SURVIVED into the click — the
        // collapsed pill's live Play button, the Now-Playing mini-bar tap — is a
        // genuine activation even while the expand it triggered is still in flight.
        // The user aimed at a real, stationary control; the morph is the RESULT of
        // their tap, not a race that preceded it. Pass it through.
        // THE PERSISTENT ARM: a press inside `.dock-persistent` has no layer swap to
        // defend against, so the mid-morph deferral does not apply to it; identity
        // still must match. The capsule's seats are kept off the pointer while the dock
        // opens (THE CAPSULE'S RACE), so a press that reaches one is aimed.
        const inPersistent =
            pressTarget instanceof Element &&
            pressTarget.closest(".dock-persistent") !== null;
        if ((!pressedDuringMorphSnapshot || inPersistent) && sameControlIdentity(event.target)) {
            pressTarget = null;
            return;
        }
        // (b) THE FINE-POINTER RACE. A press that BEGAN mid-morph is a race even when
        // identity matches: the approach-hover swapped the layer under the stationary
        // pointer BEFORE the press, so identity "matches" a control the user never
        // aimed at. And any identity-MISMATCHED click inside the window is the swap
        // putting a different control under the point (gear-tap → Home/Next/Play).
        // Both DEFER/swallow (the audit's "resolve against the pre-morph target or
        // defer until settle") — the user's next click on the settled dock works.
        event.stopPropagation();
        event.preventDefault();
        pressTarget = null;
    }

    onBeforeUnmount(clearPressKeepalive);

    return {
        onPointerDownCapture,
        onPointerCancelCapture,
        onClickCapture,
        markExpandFlip,
        pressKeepaliveLayer: readonly(pressKeepaliveLayer),
    };
}
