import { type ComputedRef } from "vue";
import type { BackdropMode } from "../../_shared/axes.js";
/**
 * Collapse posture. `"closed"` (default) mounts collapsed, `"open"` mounts
 * expanded, and `false` never collapses at all — the single opt-out of the
 * collapse↔expand machinery, on both orientations.
 */
export type DockCollapse = false | "closed" | "open";
/** What opens a collapsible dock: a hover dwell (default) or a press. */
export type DockExpandOn = "hover" | "press";
/** How the expanded run lays its seats out: a snap scroller (default) or a plain row. */
export type DockRun = "scroll" | "plain";
/** The edge the size morph grows from, on the dock's own axis (logical, RTL-aware). */
export type DockAnchor = "center" | "start" | "end";
/**
 * The GlassDock prop shape. Every dock—horizontal or vertical—reads the same
 * surface; orientation is the single layout axis and the collapse surface applies
 * on both.
 */
export interface DockProps {
    fitContent?: boolean;
    /**
     * Backdrop material mode. `"live"` (default) samples and filters the painted
     * backdrop; `"static"` uses a solid plate with no luminance observer or
     * backdrop-filter work.
     */
    backdropMode?: BackdropMode;
    /**
     * Corner treatment.
     *   `"pill"`    — the stadium silhouette (default).
     *   `"rounded"` — the finite CARD-role corner (`--radius-card`): a plate
     *                 silhouette, distinct from both the stadium and the big-dock
     *                 shell. Bound to the role, never to a literal rung.
     *   `"card"`    — a finite concentric big-dock shell
     *                 radius (`--dock-card-radius`, default `--radius-3xl`)
     *                 ABOVE 2xl, below pill — does NOT collapse to a stadium.
     *                 Collapsed it returns to a pill; the pill↔card swap
     *                 morphs on the `--dock-motion-resize` spring. The
     *                 squircle policy applies `corner-shape:
     *                 var(--corner-shape-bigdock)` here under `@supports
     *                 (corner-shape: superellipse(2))` — the big-dock is the ONE
     *                 surface where the superellipse reads (cards/pills stay
     *                 round); the border-radius arc is the cross-engine contract.
     *
     * Paints on both orientations: a vertical dock reads `shape="rounded"` for the
     * tool-palette look, a horizontal dock reads `shape="card"` for the big-dock shell.
     */
    shape?: "pill" | "rounded" | "card";
    /**
     * Layout axis of the dock. `"horizontal"` (default) lays items out
     * left-to-right and animates `width`; `"vertical"` lays items out
     * top-to-bottom and animates `height`. This is the SINGLE layout axis — there
     * is no `variant` second-way to express "vertical".
     */
    orientation?: "horizontal" | "vertical";
    /**
     * Collapse posture — mount pole AND opt-out in one member.
     *   `"closed"` (default) — collapsible, mounts collapsed.
     *   `"open"`             — collapsible, mounts expanded.
     *   `false`              — never collapses; the FSM is force-pinned and every
     *                          environmental writer (hover, focus, idle timer,
     *                          outside-click, collapsed-tap, touch) is quiet.
     * Applies on BOTH orientations: a vertical dock morphs its block axis too.
     */
    collapse?: DockCollapse;
    /**
     * What opens a collapsible dock.
     *   `"hover"` (default) — a hover dwell or focus inside expands it. Once the
     *                         pointer and focus leave, it collapses after half the time
     *                         they spent inside, at least 400 ms and at most 6 s.
     *   `"press"`           — only a press, or Enter/Space on the collapsed summary,
     *                         opens it, pinned. Hover and focus are inert; Escape, a
     *                         press outside, or focus leaving the dock and its portals
     *                         collapses it. A dock open without a press folds on the
     *                         idle window only once its mount (`collapse: "open"`) or
     *                         a `release()` arms it; `expand()` arms nothing. For many
     *                         docks on one page (one per figure), where a pointer
     *                         sweep must open none.
     */
    expandOn?: DockExpandOn;
    /**
     * How the expanded run lays its seats out.
     *   `"scroll"` (default) — the snap scroller: the run scrolls on its axis, and a seat
     *                          past the size cap is reached by scrolling.
     *   `"plain"`            — a plain row: the run clips on both axes and scrolls nothing,
     *                          so no layer of the dock is a scroll container in any
     *                          posture, and a swipe that starts on it moves the page. For
     *                          a dock that changes form instead of scrolling. Seats wider
     *                          than the dock are cut at its edge.
     */
    run?: DockRun;
    /**
     * A `data-anchor` hook for your own CSS: `"start"`, `"end"`, or `"center"`
     * (default). A value other than `"center"` is written to the root as
     * `data-anchor`, and that is all the prop does. It does not move the dock or change
     * its morph. The morph's origin is measured from layout when it starts, so the dock
     * grows from whichever edge your layout lays it at, and a dock your layout centres
     * grows on both sides whatever `anchor` says. The dock centres itself in its own box
     * with auto inline margins, so to hold it at an edge, place it in a wrapper sized to
     * its content (a `display: flex` box at the end of a row, say).
     */
    anchor?: DockAnchor;
    /**
     * Accessible name of the collapsed summary (a disclosure button). Default
     * `"Expand dock"`. Name the thing the dock holds when a page carries more than one
     * dock, e.g. `"Tools for Fund balance by year"`.
     */
    collapsedLabel?: string;
    /**
     * The hover intent: how long, in ms, a pointer stays on a collapsed dock's face before
     * the hover opens it (default `HOVER_INTENT_MS`, 60), counted from the move that puts
     * it there: into the dock, inside it when the dock came under a still pointer, or off
     * the persistent seats. A pointer that leaves sooner opens nothing. Focus and a press
     * open the dock at once, whatever this says.
     */
    hoverIntent?: number;
    /**
     * The KNOWN background-layer canvas the dock floats over (an aurora/blob
     * `<canvas>`) — an element, a getter, or a CSS selector. When present, the
     * observer downsamples it under the dock's box after settling (the animated-backdrop
     * case); absent, it stack-walks the painted page background (the static case).
     */
    backgroundCanvas?: HTMLCanvasElement | (() => HTMLCanvasElement | null) | string | null;
}
/** The resolved shell-prop computeds the GlassDock SFC binds. */
export interface DockShellProps {
    startCollapsed: ComputedRef<boolean>;
    shape: ComputedRef<"pill" | "rounded" | "card">;
    orientation: ComputedRef<"horizontal" | "vertical">;
    alwaysExpanded: ComputedRef<boolean>;
    fitContent: ComputedRef<boolean>;
}
/**
 * Derive the dock's resolved shell props off the raw `props`. The defaults are
 * applied at each read site via `?? default` (every shared default has exactly one
 * resolution point — the one-path precept).
 */
export declare function useDockShellProps(props: DockProps): DockShellProps;
