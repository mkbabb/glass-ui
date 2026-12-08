// Shared Dock constants. Composables and DI contexts import their motion values
// and labels from this single owner.

import { springPreset } from "../../composables/motion/spring/springPresets";

/**
 * The ONE dock-morph spring authority — the iOS-26 interruptible-physics tuning the
 * dock morph orchestrator and controlled face crossfade both read. Co-located here so
 * the `response`/`damping` pair is defined once.
 */
export const DOCK_SPRING = {
    response: springPreset("dock").response,
    dampingFraction: springPreset("dock").dampingFraction,
} as const;

/**
 * The OPEN-DISMISSABLE-LAYER probe for the dock's Escape guard (`GlassDock.vue`).
 *
 * `[data-dismissable-layer]` is reka's own marker, stamped by `DismissableLayer` — the
 * single primitive that owns Escape→dismiss. It is therefore EXACTLY the set of hosted
 * layers entitled to eat an Escape (Dialog/Sheet/Popover/Menu/Select/Combobox/
 * HoverCard/NavigationMenu/Tooltip content), and it excludes the disclosure primitives
 * that merely stamp `data-state="open"` (Accordion, Collapsible) — those handle no
 * Escape, so they must NOT swallow the dock's collapse.
 *
 * `:not([data-state="closed"])` is the OPEN half: a non-`forceMount` layer only exists
 * while open, and a `forceMount` one stays mounted with `data-state="closed"`. Written
 * as a negation, not `[data-state="open"]`, because the marker element is not
 * guaranteed to carry a state attribute at all (e.g. `ToastViewport`).
 *
 * ONE attribute pair beats an enumerated content-class list: reka owns the marker, so
 * a new dismissable primitive is covered without touching this constant.
 */
export const OPEN_DISMISSABLE_LAYER_SELECTOR =
    '[data-dismissable-layer]:not([data-state="closed"])';

/** `Symbol()` label for the `DockContext` injection key (`dockContext.ts`). */
export const DOCK_CONTEXT_LABEL = "glass-ui:dock-context";

/** `Symbol()` label for the `DockCrossfadeContext` injection key (`dockCrossfadeContext.ts`). */
export const DOCK_LAYER_GROUP_LABEL = "glass-ui:dock-layer-group";

/** Intent dwell before a collapsed→hover expand commits, counted from the pointer's move
 * into the dock, or from its first move inside when the dock came under a still pointer.
 * A chasing leave inside this window cancels the expansion. */
export const HOVER_INTENT_MS = 60;

/** A touch or pen press held this long on a collapsed dock's persistent seat expands
 * the dock instead of pressing the seat (the coarse pointer has no hover). */
export const DOCK_LONG_PRESS_MS = 500;

/** Travel, in px, past which a held press is a drag and never a long press. */
export const DOCK_LONG_PRESS_SLOP_PX = 10;

/**
 * The idle window: six seconds after mount for a dock mounted open, and after the last
 * hold lets go for a dock that opens on a press or that no pointer or focus has reached
 * since it opened. It is also the longest a dock lingers (`dockLinger`). `useDockState`
 * is its one reader.
 */
export const DOCK_COLLAPSE_DELAY_MS = 6000;

/**
 * How long an unheld dock that a hover or a focus opened waits before it folds, for a
 * dwell of `dwellMs`, the time the pointer or focus spent inside it since it opened:
 * half the dwell, at least 400 ms and at most `DOCK_COLLAPSE_DELAY_MS`. A sweep past
 * folds soon after; a reader who worked in the dock finds it waiting.
 */
export function dockLinger(dwellMs: number): number {
    return Math.min(DOCK_COLLAPSE_DELAY_MS, Math.max(400, dwellMs / 2));
}

/* Morph-settle window for the click-integrity guard
 * (`useDockClickIntegrity`). After the dock flips collapsed→expanded (a tap or a
 * hover-approach click that initiated the expand), the layer swap shifts every
 * control's coordinates as the box morphs. A click that arrives within this window
 * AND lands on a DIFFERENT element than the one under the pointer at pointerdown is
 * the post-swap-coordinate hit (a Home link under a gear tap, Next under a gear
 * click) — it is swallowed. The window is the `--spring-dock` settle ENVELOPE; it is
 * a floor backstop only — the live `[data-morphing]` attribute is the primary
 * settle signal, this caps the window so a never-settling morph can't trap clicks
 * forever. */
export const MORPH_SETTLE_MS = 840;

/**
 * THE DECLARED SEAT MARKER (atlas G-4, arm b-ii; INBOUND O-102d). The dock run roves a
 * direct child only when it carries this attribute, and claims `role="toolbar"` only
 * when it has one and every direct child carries it, glass's `<DockSeparator>` and
 * reka's form `<select aria-hidden="true" tabindex="-1">` (beside a named `Select`'s
 * trigger) aside. Glass's seat primitives, `<DockControl>` and `<DockTrigger>`, set it;
 * a consumer's own seat sets it by hand. Nothing is inferred from focusability: an
 * undeclared child keeps its natural tab stop and its own keys.
 */
export const DOCK_SEAT_ATTR = "data-glass-dock-seat";

/**
 * THE RUN'S READING, as the measure last wrote it on the dock's root (dockMorphMeasure.ts,
 * `publishYield`): the fit flag, the plain flag and the lengths that set a vertical run's
 * yielded padding and the open seat's bound, as one string. A change in it can move every
 * seat along the run without resizing one (the yield of the reserves), so the run's hold
 * (useDockRun.ts) and its mark (useDockRunMark.ts) re-read the run when it changes,
 * observing these attributes.
 */
export const DOCK_RUN_READING_ATTRS = ["style", "data-run-fits", "data-run"];

export function dockRunReadingOf(root: HTMLElement): string {
    const style = root.style;
    return [
        root.hasAttribute("data-run-fits"),
        root.getAttribute("data-run"),
        ...["--dock-run-room-block", "--_dock-run-port", "--_dock-run-beside"].map(
            (name) => style.getPropertyValue(name),
        ),
    ].join(" ");
}
