// routeTransition — the typed route grammar's ONE mutation owner.
//
// `startViewTransition` is the substrate; this is the grammar on top of it. It does the
// two things the substrate deliberately refuses to do (`useViewTransition.ts` header:
// "does NOT manage `view-transition-name` assignment") and that a ROUTE change cannot do
// without: it names the ONE element that participates, and it types the transition so the
// paired CSS can fork a curve per nav class.
//
// WINDOW-NOT-CAROUSEL IS ENFORCED HERE, NOT DOCUMENTED HERE. EXEMPLARS-CODEX I4b measures
// the exemplar's restraint literally — "the neighbours do not move; no scatter, no
// push-aside, no global dim … only the tapped cell participates" — and the View
// Transitions runtime turns that into a hard requirement anyway: two elements sharing one
// `view-transition-name` in a single state skip the whole transition SILENTLY. So the
// helper holds at most one window name and one label name at a time, clears both before
// it sets either, and clears them again on `finished` whatever the outcome. A caller
// cannot leak a name, and a caller cannot name two cells.
//
// ONE CROSSING OWNS THE PAGE. A crossing begun while another runs skips it, and the skipped
// one finishes a moment later. So the new call first takes back all the old one wrote, and
// from then on the old one writes and clears nothing.
//
// THE LABEL IS ITS OWN NAME, AND THAT IS THE WHOLE OF "LABEL-DROPS-FIRST". I4 measures the
// tapped icon inhaling "its label already gone". A label inside the window's snapshot
// cannot leave before the window it is painted into, so the label is lifted into its own
// named element and given the inhale's own clock — by the time the inhale beat ends the
// label is gone, and the window flies without it. One extra name, no rank arithmetic, and
// no `--motion-beat` quantum minted for one consumer.
//
// ROUTER-AGNOSTIC BY CONSTRUCTION. No `vue`, no `vue-router`, no `@vueuse/core` — the
// mutation is a callback, the destination is resolved by a callback, so this ships on the
// engine-free `motion-core` subpath beside the substrate it wraps.

import { startViewTransition } from "../core/useViewTransition";
import type { RouteNavClass } from "./routeGrammar";

/** The name the travelling window carries. One per document state, always. */
export const ROUTE_WINDOW_NAME = "gl-route-window";
/** The name the window's own label carries, so it can leave before the window does. */
export const ROUTE_LABEL_NAME = "gl-route-label";
/** The attribute a destination marks its window with, read after the mutation. */
export const ROUTE_WINDOW_ATTR = "data-route-window";
/** The attribute a source marks its label with, read before the mutation. */
export const ROUTE_LABEL_ATTR = "data-route-label";
/** The attribute a bar that both pages share carries, its value the name it takes in flight.
 *  A name held at rest shuts the page out of any `backdrop-filter` inside it, so a frosted bar
 *  would show the page sharp through it: it is named for the transition and no longer. */
export const ROUTE_CHROME_ATTR = "data-route-chrome";
/** On such a bar while it is named. */
const ROUTE_HELD_ATTR = "data-route-held";
/** The root property the `lateral` class reads its swap direction from. */
export const ROUTE_DIRECTION_PROP = "--route-direction";
/** On the root while a `lateral` crossing moves the page itself. */
const ROUTE_PAGE_ATTR = "data-route-page";
/** On the root once the old window's place is written: its box then stands still. */
const ROUTE_PLACED_ATTR = "data-route-placed";
/** Where the old window stood, in px from the new one's left and top, and its width as a
 *  share of the new one's (`view-transition.css`). */
const WINDOW_BOX_PROPS = [
    "--route-window-dx",
    "--route-window-dy",
    "--route-window-share",
] as const;

export interface RouteTransitionOptions {
    /** Which grammar class this navigation is. */
    nav: RouteNavClass;
    /** The DOM mutation — typically an awaited router push plus a render tick. */
    mutate: () => void | Promise<void>;
    /**
     * The tapped element. Named `gl-route-window` for the OLD state; its
     * `[data-route-label]` descendant, if any, is named `gl-route-label`.
     */
    source?: HTMLElement | null;
    /**
     * Resolves the destination's window AFTER `mutate` settles, still inside the update
     * callback — the last moment before the new state is snapshotted.
     */
    target?: () => HTMLElement | null;
    /**
     * `lateral` only: +1 forward, from the inline end; −1 back, from the inline start.
     * 0 and unset come in as forward does.
     */
    direction?: number;
    /**
     * `lateral` only: with no `source`, slide the page itself. Off, a crossing with no
     * window cuts the page, for a site that names and moves its own parts. A `source`
     * whose destination has no window slides the page whatever this says.
     */
    page?: boolean;
}

/** Everything this helper wrote, so the cleanup is a list rather than a guess. */
interface NamedElement {
    readonly el: HTMLElement;
    readonly name: string;
    readonly previous: string;
}

// `viewTransitionName` is absent from older DOM typings, so every read/write goes
// through the property API — which is also the only form that survives a `style`
// attribute the engine has not yet reflected onto a typed accessor.
const VT_NAME_PROP = "view-transition-name";

function nameElement(el: HTMLElement | null | undefined, name: string): NamedElement[] {
    if (!el) return [];
    const previous = el.style.getPropertyValue(VT_NAME_PROP);
    el.style.setProperty(VT_NAME_PROP, name);
    return [{ el, name, previous }];
}

/** Takes back what the running crossing wrote, or null when none runs. */
let takeBack: (() => void) | null = null;

function labelOf(source: HTMLElement | null | undefined): HTMLElement | null {
    return source?.querySelector<HTMLElement>(`[${ROUTE_LABEL_ATTR}]`) ?? null;
}

/** Name the bars both pages share, for as long as one crossing runs. */
function nameChrome(): void {
    for (const el of document.querySelectorAll<HTMLElement>(`[${ROUTE_CHROME_ATTR}]`)) {
        el.style.setProperty(VT_NAME_PROP, el.getAttribute(ROUTE_CHROME_ATTR)!);
        el.setAttribute(ROUTE_HELD_ATTR, "");
    }
}
function unnameChrome(): void {
    for (const el of document.querySelectorAll<HTMLElement>(`[${ROUTE_HELD_ATTR}]`)) {
        el.style.removeProperty(VT_NAME_PROP);
        el.removeAttribute(ROUTE_HELD_ATTR);
    }
}

function prefersReducedMotion(): boolean {
    return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

/**
 * Run a route mutation under the typed grammar.
 *
 * @returns `{ finished }` — await it to route focus, per the substrate's a11y MANDATORY.
 *
 * @example
 *   await routeTransition({
 *       nav: "zoom",
 *       source: cardEl,
 *       target: () => document.querySelector("[data-route-window]"),
 *       mutate: async () => { await router.push(to); await nextTick(); },
 *   }).finished;
 */
export function routeTransition(options: RouteTransitionOptions): {
    finished: Promise<void>;
} {
    const { nav, mutate, source, target, direction, page = false } = options;

    const root =
        typeof document === "undefined" ? null : document.documentElement;
    takeBack?.();
    // A stale name is the silent-skip case, so the sweep runs unconditionally rather than
    // only over what this call is about to write.
    sweepStaleNames();

    const named: NamedElement[] = [];
    const release = (): void => {
        if (takeBack !== release) return;
        takeBack = null;
        // Last written first: a window that is both source and destination was named twice.
        for (const { el, name, previous } of named.reverse()) {
            if (el.style.getPropertyValue(VT_NAME_PROP) !== name) continue;
            if (previous) el.style.setProperty(VT_NAME_PROP, previous);
            else el.style.removeProperty(VT_NAME_PROP);
        }
        for (const prop of [ROUTE_DIRECTION_PROP, ...WINDOW_BOX_PROPS]) {
            root?.style.removeProperty(prop);
        }
        root?.removeAttribute(ROUTE_PAGE_ATTR);
        root?.removeAttribute(ROUTE_PLACED_ATTR);
        if (root) unnameChrome();
    };
    takeBack = release;
    let sourceNamed = false;
    // UNDER REDUCE MOTION NOTHING IS NAMED. The sheet's reduced rule holds every group at
    // its new box, so a named window's old picture would be drawn at the destination's
    // size while it fades. Unnamed, the window stays in the root pair, and the whole page
    // cross-fades in place.
    if (nav !== "route" && !prefersReducedMotion()) {
        const sourceMark = nameElement(source, ROUTE_WINDOW_NAME);
        sourceNamed = sourceMark.length > 0;
        named.push(...sourceMark);
        named.push(...nameElement(labelOf(source), ROUTE_LABEL_NAME));
    }
    // Under Reduce Motion the page crosses in place, so its bars need no picture of their own.
    if (root && !prefersReducedMotion()) nameChrome();
    if (root && direction !== undefined) {
        root.style.setProperty(ROUTE_DIRECTION_PROP, String(Math.sign(direction)));
    }

    const lateral = nav === "lateral" && !prefersReducedMotion();
    const update = async (): Promise<void> => {
        const from = lateral && sourceNamed ? source?.getBoundingClientRect() : undefined;
        await mutate();
        // A later crossing owns the page by now.
        if (nav === "route" || takeBack !== release) return;
        // A NAME IS ONLY WORTH WRITING IF IT COMPLETES A PAIR. The old state is already
        // captured, so `sourceNamed` is settled fact by now: if nothing in it carried the
        // window name there is no pair to complete, and a lone new half is not a
        // transition — it is an extra layer composited over the root pair under
        // `plus-lighter`, reaching α=1 on the handover clock while the root pair is still
        // conserving to 1. Declining leaves the class on the alpha-conserving root
        // cross-fade its own grammar row documents, which is the honest read of "nothing
        // was continuous between these two states".
        //
        // The mirror — a source that resolved and a destination that did not — is not
        // JS's to fix: the name is inside a snapshot the runtime already took. That half
        // is conserved in the sheet, by the `:only-child` forks in `view-transition.css`.
        if (!sourceNamed) {
            if (lateral && page) root?.setAttribute(ROUTE_PAGE_ATTR, "");
            return;
        }
        // Naming the destination here hands the runtime a matched pair, which is what
        // makes the group interpolate a rect instead of cross-fading two unrelated
        // snapshots.
        const arrived = target?.() ?? null;
        named.push(...nameElement(arrived, ROUTE_WINDOW_NAME));
        if (!root || !from) return;
        if (!arrived) {
            root.setAttribute(ROUTE_PAGE_ATTR, "");
            return;
        }
        const to = arrived.getBoundingClientRect();
        if (to.width === 0) return;
        const box = [
            `${from.left - to.left}px`,
            `${from.top - to.top}px`,
            `${from.width / to.width}`,
        ];
        WINDOW_BOX_PROPS.forEach((prop, i) => root.style.setProperty(prop, box[i]!));
        root.setAttribute(ROUTE_PLACED_ATTR, "");
    };

    const { finished } = startViewTransition(update, { types: [nav] });

    return { finished: finished.then(release) };
}

/**
 * Clear any window/label name this helper may have left behind. An aborted transition
 * settles `finished` without running the caller's cleanup in every engine, and one
 * survivor is enough to skip the NEXT transition silently — the exact class of defect
 * that reads as "the animation just stopped working" and has no error to find.
 */
function sweepStaleNames(): void {
    if (typeof document === "undefined") return;
    const marked = document.querySelectorAll<HTMLElement>(
        `[style*="${VT_NAME_PROP}"]`,
    );
    for (const el of marked) {
        const name = el.style.getPropertyValue(VT_NAME_PROP);
        if (name === ROUTE_WINDOW_NAME || name === ROUTE_LABEL_NAME) {
            el.style.removeProperty(VT_NAME_PROP);
        }
    }
}
