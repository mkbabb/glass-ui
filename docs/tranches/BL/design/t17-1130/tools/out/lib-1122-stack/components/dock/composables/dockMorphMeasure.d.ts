import { type Ref } from "vue";
type Axis = "horizontal" | "vertical";
export interface UseDockExpandedSizeOptions {
    rootEl: Ref<HTMLElement | null>;
    contentEl: Ref<HTMLElement | null>;
    expandedEl: Ref<HTMLElement | null>;
    collapsedEl: Ref<HTMLElement | null>;
    axis: Ref<Axis>;
}
export interface UseDockExpandedSizeReturn {
    /**
     * Measure the endpoints now. The morph calls this when it arms, after the posture's
     * DOM is patched and before `[data-morphing]` reserves one.
     */
    measure: () => void;
    /**
     * Read the painted boxes the morph starts from: the root, each persistent region and
     * both panes. The morph calls this before the posture's DOM is patched.
     */
    first: () => void;
    /**
     * Pin the morph's origins so its first frame paints the boxes `first` read (a
     * collapse, which starts unscaled, holds its rest instead). The morph calls this
     * once `[data-morphing]` and the start scalar are set.
     */
    anchor: () => void;
    /** Clear the origins `anchor` wrote. The morph calls this when it settles. */
    release: () => void;
    /**
     * Under reduced motion, where the dock lands in its new posture at once, cross-fade the
     * plate between the box `first` read and the box it now rests in, and hold the face that
     * left at the box it painted while it fades. The morph calls this after it lands.
     */
    fade: () => void;
}
/**
 * Measure the dock's two endpoints, `--dock-expanded-px` and `--dock-collapsed-px`.
 *
 * An endpoint is the root's box at rest in its posture, laid out from the live DOM on
 * every capture (`restSize`). Nothing is latched but each posture's chrome, the root
 * less its layers box, read only from a root at rest in that posture (no `[data-morphing]`).
 * The chrome holds padding, border, gaps and the persistent regions, none of which
 * depends on the host. So an endpoint follows the pane and the host in every posture and
 * through a morph (O-101, O-101a).
 *
 * The expanded endpoint is read in both postures, since a morph reserves it in both
 * directions. The collapsed endpoint is read while the dock is collapsed, where its pane
 * lays out; while expanded it keeps the last value, which the next collapse re-reads
 * when it arms. The posture is the DOM's (the full pane's `.is-active`), never the
 * posture ref, which flips before the DOM is patched: no endpoint can be read from a
 * box laid out in the other posture (the W7 MORPH guard, BK #47).
 *
 * The capture runs when the morph arms (`measure`), on a ResizeObserver hit on the root,
 * its parent (the host constraint), the layers, both panes or any pane's direct child
 * (through a morph, a hit on the root, the layers or the panes alone is the morph's own
 * frame and captures nothing), on a MutationObserver record in either pane, through a
 * morph on a window resize that changes the window's length on the morph axis (in the
 * resize step, before the frame's layout), and, on a page with no ResizeObserver, once
 * fonts are ready.
 *
 * A WINDOW RESIZE CAPTURES ONLY THROUGH A MORPH, AND ONLY ON THE MORPH AXIS. At rest the
 * posture's endpoint is the root's own box, which is observed, as is the parent a host
 * the window moves resizes, and a morph reads both endpoints again as it arms. Through a
 * morph an observer's capture waits for the next frame, so a host the window resizes
 * would paint a frame on the old reservation; the resize step captures first, before the
 * frame's layout. The window's other length moves no endpoint. A phone's toolbar changes
 * the viewport's height on every frame of its animation, under a dock laid along the
 * screen's bottom edge, and a capture on each of those frames laid the dock out again,
 * the other posture included, while the toolbar moved.
 *
 * THROUGH A MORPH NO CAPTURE RUNS INSIDE AN OBSERVER DELIVERY. A morph capture writes
 * `--dock-expanded-px`, which `[data-morphing]` sizes the root by, and so the root's
 * parent when the dock sizes it. Both are already delivered by then, so the write
 * leaves a notification undelivered (the ResizeObserver loop error, O-360a: a resize
 * across a breakpoint mid-morph, where the reading moves). The delivery, and a host
 * style record in its microtask checkpoint, owe a capture, and it runs once at the next
 * animation frame, before that frame's layout. A pane's content patched mid-morph is
 * captured on its mutation record, before the layout of the frame it lands in.
 */
export declare function useDockExpandedSize(options: UseDockExpandedSizeOptions): UseDockExpandedSizeReturn;
export {};
