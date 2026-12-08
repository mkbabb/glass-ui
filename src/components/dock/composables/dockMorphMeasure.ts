import { onScopeDispose, watch, type Ref } from "vue";

import { isOwnAnimation } from "../../../composables/motion/core/ownAnimation";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import { isRunSeat } from "./useDockRunMark";

type Axis = "horizontal" | "vertical";

function getSize(el: HTMLElement, axis: Axis): number {
    // Endpoints are layout border boxes. `getBoundingClientRect()` includes the dock's
    // live scale and can expose one stale transformed frame as the morph flag clears.
    // The box is read to the fraction, from the used size: `offset*` rounds to a whole
    // pixel, so an endpoint landed up to half a pixel off its rest at the settle, and a
    // pane's shift, a percentage of its size, missed by the rounding times the travel
    // (fourier's seal, 40.69 px read as 41: 2.5 px at the settle).
    const cs = getComputedStyle(el);
    const vertical = axis === "vertical";
    const size = Number.parseFloat(vertical ? cs.height : cs.width);
    if (!Number.isFinite(size)) return vertical ? el.offsetHeight : el.offsetWidth;
    if (cs.boxSizing === "border-box") return size;
    const px = (value: string) => Number.parseFloat(value) || 0;
    return vertical
        ? size + px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth)
        : size + px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
}

type Override = readonly [el: HTMLElement, property: string, value: string];

/**
 * Set `overrides` inline, run `read`, restore them. Set, read and restore run in one
 * task, so no frame paints the overridden layout. A property is set `!important` so it
 * beats the stylesheet, except a custom property, which only this module sets inline:
 * WebKit replaces neither an `!important` inline custom property on restore nor the
 * plain one published after it, so the measure's own `--dock-expanded-px` stayed
 * `initial`.
 */
function withOverrides<T>(overrides: readonly Override[], read: () => T): T {
    const saved = overrides.map(
        ([el, property]) =>
            [
                el,
                property,
                el.style.getPropertyValue(property),
                el.style.getPropertyPriority(property),
            ] as const,
    );
    for (const [el, property, value] of overrides) {
        el.style.setProperty(property, value, property.startsWith("--") ? "" : "important");
    }
    try {
        return read();
    } finally {
        for (const [el, property, value, priority] of saved.reverse()) {
            if (value) el.style.setProperty(property, value, priority);
            else el.style.removeProperty(property);
        }
    }
}

/**
 * Run `measure` and give the run back its scroll position. A forced layout that resizes
 * a scroll container clamps its scroll offset in WebKit, which keeps the clamped value
 * after the box is restored, so a scrolled run would jump to its leading edge.
 */
function keepScroll<T>(scroller: HTMLElement, measure: () => T): T {
    const left = scroller.scrollLeft;
    const top = scroller.scrollTop;
    try {
        return measure();
    } finally {
        if (scroller.scrollLeft !== left || scroller.scrollTop !== top) {
            scroller.scrollTo({ left, top, behavior: "instant" });
        }
    }
}

/**
 * The root's box at rest in one posture, read now, in any posture and mid-morph.
 *
 * The root is laid out with the posture's pane in flow and the other pane out of flow,
 * as each posture's own CSS places them (`.dock-layer.is-active` / `:not(.is-active)`),
 * and with the morph's reservation lifted (`--dock-expanded-px` made invalid, so the
 * `[data-morphing]` size rule computes to `auto`). Whatever constrains or stretches the
 * root (the host, a consumer width) applies to it as it would at rest.
 *
 * Two things the current DOM may still carry are not that posture's: the root's padding,
 * which interpolates on `--dock-expand-t` mid-morph, and the rules gated on the posture
 * class (`.collapsed`) when the other posture is the one being read. Both sit in the
 * CHROME, the root less its layers box. `chrome` is the posture's own, read at rest; the
 * difference is added to the pane's end margin and the root laid out again, so a
 * content-sized root grows by it while a root the host constrains or stretches does not.
 *
 * The chrome is taken against the layers box, not the pane's border box, because the
 * pane's border box is not the slot it fills: a run hands its reserve back by negative
 * margins. The layers box is the slot in either posture.
 */
function restSize(
    root: HTMLElement,
    layers: HTMLElement,
    pane: HTMLElement,
    other: HTMLElement,
    axis: Axis,
    chrome: number | null,
): number {
    const margin = axis === "vertical" ? "margin-block-end" : "margin-inline-end";
    return withOverrides(
        [
            [root, "--dock-expanded-px", "initial"],
            [pane, "position", "relative"],
            [pane, "inset", "auto"],
            [other, "position", "absolute"],
        ],
        () => {
            const size = getSize(root, axis);
            if (chrome === null) return size;
            const delta = chrome - (size - getSize(layers, axis));
            if (Math.abs(delta) < 0.5) return size;
            const base = Number.parseFloat(getComputedStyle(pane).getPropertyValue(margin)) || 0;
            return withOverrides([[pane, margin, `${base + delta}px`]], () => getSize(root, axis));
        },
    );
}

/* ── The reduced-motion fade's geometry (`fade` below) ─────────────────────────────── */

const CORNERS = [
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius",
] as const;

/** A CSS time in milliseconds, written in `ms` or `s`; `fallback` when it is neither. */
function milliseconds(time: string, fallback: number): number {
    const value = Number.parseFloat(time);
    if (!Number.isFinite(value) || value < 0) return fallback;
    return time.trim().endsWith("ms") ? value : value * 1000;
}

type Rounded = { left: number; top: number; right: number; bottom: number; radii: number[] };

/** A box's four corner radii, in the page's pixels, as its computed corners give them. */
function cornersOf(corners: readonly string[], box: DOMRect, k: number): number[] {
    const most = Math.min(box.width, box.height) / 2;
    return corners.map((corner) => {
        const first = corner.trim().split(/\s+/)[0] ?? "0";
        const value = Number.parseFloat(first) || 0;
        return Math.min(most, first.endsWith("%") ? (value / 100) * box.width : value * k);
    });
}

/** Where two rounded boxes overlap: the common rectangle, each corner rounded as the box
 *  whose corner it is (the rounder where both are). `null` where they do not overlap. */
function overlapOf(a: DOMRect, ra: number[], b: DOMRect, rb: number[]): Rounded | null {
    const left = Math.max(a.left, b.left);
    const top = Math.max(a.top, b.top);
    const right = Math.min(a.right, b.right);
    const bottom = Math.min(a.bottom, b.bottom);
    if (right - left < 1 || bottom - top < 1) return null;
    // Corners run top-left, top-right, bottom-right, bottom-left, as `CORNERS` does.
    const corner = (box: DOMRect, radii: number[], i: number) => {
        const start = i === 0 || i === 3;
        const x = start ? box.left - left : box.right - right;
        const y = i < 2 ? box.top - top : box.bottom - bottom;
        return Math.abs(x) < 0.5 && Math.abs(y) < 0.5 ? radii[i] : 0;
    };
    const radii = [0, 1, 2, 3].map((i) => Math.max(corner(a, ra, i), corner(b, rb, i)));
    return { left, top, right, bottom, radii };
}

/** A rounded box as an SVG path, in the coordinates of an element placed at `box`. */
function roundedPath(o: Rounded, box: DOMRect, k: number): string {
    const x0 = (o.left - box.left) / k;
    const y0 = (o.top - box.top) / k;
    const x1 = (o.right - box.left) / k;
    const y1 = (o.bottom - box.top) / k;
    const [tl, tr, br, bl] = o.radii.map((r) => r / k);
    return (
        `M${x0 + tl},${y0} H${x1 - tr} A${tr},${tr} 0 0 1 ${x1},${y0 + tr} V${y1 - br} ` +
        `A${br},${br} 0 0 1 ${x1 - br},${y1} H${x0 + bl} A${bl},${bl} 0 0 1 ${x0},${y1 - bl} ` +
        `V${y0 + tl} A${tl},${tl} 0 0 1 ${x0 + tl},${y0} Z`
    );
}

/** The inset layers of a computed `box-shadow`, or `none`: the plate's own clip cuts any
 *  other, so an inset one (a host's ring on `.dock-plate`) is all of it that paints. */
function insetOf(shadow = ""): string {
    const layers = shadow.split(/,(?![^(]*\))/).filter((layer) => /\binset\b/.test(layer));
    return layers.length ? layers.map((layer) => layer.trim()).join(", ") : "none";
}

/** Clip the overlaps out of a copy placed at `box`, keeping its shadow round it. */
function clipOut(el: HTMLElement, overlaps: Rounded[], box: DOMRect, k: number): void {
    const m = 400;
    const w = box.width / k;
    const h = box.height / k;
    const outer = `M${-m},${-m} H${w + m} V${h + m} H${-m} Z`;
    const cut = overlaps.map((o) => roundedPath(o, box, k)).join(" ");
    el.style.setProperty("clip-path", `path(evenodd, "${outer} ${cut}")`);
}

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

type Span = { start: number; size: number };

function span(el: Element, axis: Axis): Span {
    const r = el.getBoundingClientRect();
    return axis === "vertical" ? { start: r.top, size: r.height } : { start: r.left, size: r.width };
}

/** The boxes `first` reads, keyed by element: what the frame before the morph painted. */
type FirstBoxes = Map<Element, Span>;

const ORIGIN = "--dock-morph-origin";
const PANE_SHIFT = "--dock-pane-shift";
const REGION_SHIFT = "--dock-region-shift";
/* The capsule's lengths (capsule.css): its region's size on the morph axis, and for the
   run's clip mid-morph the distance from the morph origin to the root's trailing edge and
   the run's painted trailing edge against the root's laid one. */
const CAPSULE_PX = "--dock-capsule-px";
const CAPSULE_REACH = "--dock-capsule-reach";
const CAPSULE_CLIP = "--dock-capsule-clip";
/* The corner the dock's own plate showed at the seam when a fold armed, at full seam: the
   fold takes it down the neck from there (capsule.css). Written over the rule's own value
   on the root for the fold's length, so it is the dock's alone. */
const CAPSULE_CORNER = "--_dock-capsule-corner";
/* A scrolling run's reading (run.css, THE ROOM AT THE ENDS, THE OPEN SEAT GIVES WAY, THE
   CUT CAP): its shortest seat, its port, the seats beside its open seat, and how far its
   first and last seats rest from the run's two terminals. */
const RUN_SEAT = "--_dock-run-seat";
const RUN_PORT = "--_dock-run-port";
const RUN_BESIDE = "--_dock-run-beside";
const RUN_LEAD = "--_dock-run-lead";
const RUN_TRAIL = "--_dock-run-trail";
/* The open seat, as run.css and `useDockRun` read it. */
const OPEN_SEAT =
    '[aria-current]:not([aria-current="false"]), [data-glass-dock-seat]:has([aria-current]:not([aria-current="false"]))';

/** The capsule region (`#capsule`), when authored: the live one, never a fade's copy. */
function capsuleOf(root: HTMLElement): HTMLElement | null {
    return root.querySelector<HTMLElement>(":scope > .dock-controls > .dock-capsule:not([data-copy])");
}

/** The capsule's plate, beside its region: the live one, never a fade's copy. */
function capsulePlateOf(root: HTMLElement): HTMLElement | null {
    return root.querySelector<HTMLElement>(
        ":scope > .dock-controls > .dock-capsule-plate:not([data-copy])",
    );
}

/** One body of the dock's glass as the reduced-motion fade reads it: the box it paints, its
 *  corners, and its look (its veil's tier with its colours: a static plate paints its veil as
 *  an image, on that tier). */
type Body = { box: DOMRect; corners: string[]; radius: string; look: Record<string, string> };

/** Beside a capsule the root's box is the pair's, so the fade reads each body for itself:
 *  the dock's own plate, the capsule's plate where it is painted, and the root's corner,
 *  the outline the pair's one cast falls from. */
type Pair = { radius: string; main: Body; capsule: Body | null };

function bodyOf(el: HTMLElement): Body {
    const style = getComputedStyle(el);
    return {
        box: el.getBoundingClientRect(),
        corners: CORNERS.map((corner) => style.getPropertyValue(corner)),
        radius: style.borderRadius,
        look: Object.fromEntries(
            ["background-color", "border-color", "backdrop-filter", "--dock-expand-t", "box-shadow"].map(
                (property) => [property, style.getPropertyValue(property)] as const,
            ),
        ),
    };
}

/** The capsule's plate as a body, where it is painted (open, or mid-morph). */
function capsuleBodyOf(root: HTMLElement): Body | null {
    const capsulePlate = capsulePlateOf(root);
    if (!capsulePlate || getComputedStyle(capsulePlate).visibility === "hidden") return null;
    return bodyOf(capsulePlate);
}

function pairOf(root: HTMLElement, plate: HTMLElement): Pair {
    return { radius: getComputedStyle(root).borderRadius, main: bodyOf(plate), capsule: capsuleBodyOf(root) };
}

/** The corner of an element's padding box on the page, `k` page px to one of its own. */
function paddingCorner(el: HTMLElement, k: number): { left: number; top: number } {
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return {
        left: box.left + (Number.parseFloat(style.borderLeftWidth) || 0) * k,
        top: box.top + (Number.parseFloat(style.borderTopWidth) || 0) * k,
    };
}

/*
 * THE SEAM'S CORNER AS A FOLD ARMS (capsule.css). Over an overflowing run the cut cap writes
 * the dock's own plate's corners from the run's scroll (run.css), and the seam's corner is
 * its trailing one taken by the seam factor. A folding dock is folded from its first frame,
 * which takes the cap off, so the fold takes the seam's corner down the neck from the one
 * the plate shows as it arms: read here across the morph axis, where the morph's scale
 * leaves it as painted, over the seam factor it is drawn at. `null` where the seam is all but
 * closed, which leaves the fold the rest corner.
 */
function seamCornerOf(root: HTMLElement, plate: HTMLElement, a: Axis): string | null {
    const style = getComputedStyle(plate);
    const rtl = a === "horizontal" && style.direction === "rtl";
    const corner =
        a === "vertical" ? "border-bottom-right-radius" : rtl ? "border-top-left-radius" : "border-top-right-radius";
    const [h = "", v = h] = style.getPropertyValue(corner).trim().split(/\s+/);
    const shown = Number.parseFloat(a === "vertical" ? h : v);
    const open = !root.classList.contains("collapsed");
    const t = Number.parseFloat(root.style.getPropertyValue("--dock-morph-t"));
    const expanded = root.hasAttribute("data-morphing") && Number.isFinite(t) ? (open ? t : 1 - t) : open ? 1 : 0;
    const neckWindow = Number.parseFloat(getComputedStyle(root).getPropertyValue("--dock-fade-window")) || 0.55;
    const on = Math.min(1, Math.max(0, Number.parseFloat(root.style.getPropertyValue(CAPSULE_PX)) || 0));
    const seam = 1 - on * (1 - Math.min(1, Math.max(0, expanded / neckWindow)));
    return Number.isFinite(shown) && seam > 0.05 ? `${shown / seam}px` : null;
}

/** Two whole-pixel reads of one box under an ancestor `zoom` differ by up to 2 px. */
const ENDPOINT_BAND_PX = 2;

/**
 * What the host constrains the dock's endpoint with, on the morph axis: the parent's
 * content box, the root's own min and max size, and the viewport. Through a morph the
 * root is held at its reserved size, so none of them moves, a parent sized by the dock
 * included; a host that resizes the dock moves at least one. It is compared between
 * morph frames only: at rest a parent sized by the dock is the posture's size.
 */
function constraintOf(root: HTMLElement, axis: Axis): string {
    const cs = getComputedStyle(root);
    const parent = root.parentElement;
    if (!parent) return "";
    // The content box: the client box less the padding, so a host that moves only its
    // padding moves the constraint too.
    const pcs = getComputedStyle(parent);
    return axis === "vertical"
        ? `${parent.clientHeight - parseFloat(pcs.paddingTop) - parseFloat(pcs.paddingBottom)} ${cs.minHeight} ${cs.maxHeight} ${window.innerHeight}`
        : `${parent.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight)} ${cs.minWidth} ${cs.maxWidth} ${window.innerWidth}`;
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
export function useDockExpandedSize(
    options: UseDockExpandedSizeOptions,
): UseDockExpandedSizeReturn {
    const { rootEl, contentEl, expandedEl, collapsedEl, axis } = options;
    let observer: ResizeObserver | null = null;
    let crossObserver: ResizeObserver | null = null;
    let mutations: MutationObserver | null = null;
    let hostStyle: MutationObserver | null = null;
    let expandedChrome: number | null = null;
    let collapsedChrome: number | null = null;
    let collapsedPx: number | null = null;
    let restEndpoint: number | null = null;
    let restConstraint = "";
    let hostMoved = false;
    /* The expanded endpoint the last capture in the expanded posture read, and whether
       the last capture was in that posture. A collapse arm starts from it. */
    let lastExpandedPx: number | null = null;
    let lastPostureExpanded = false;
    let disposed = false;

    /** `arming`: the posture morph's own read as it arms (`measure`). `delivered`: read in
     *  the observer's delivery at rest. */
    function capture(arming = false, delivered = false): void {
        const root = rootEl.value;
        const layers = contentEl.value;
        const full = expandedEl.value;
        const summary = collapsedEl.value;
        if (!root || !layers || !full || !summary) return;
        publishCapsule(root, axis.value);

        const a = axis.value;
        const expanded = full.classList.contains("is-active");
        // At rest the root is laid out in its own posture, so that posture's endpoint is
        // the root's box as it stands: `restSize` would set overrides that change nothing
        // and force the page through two more layouts to read the same number. A capture
        // runs on every content change in either pane (a dashboard's section label as it
        // scrolls), so only the other posture's endpoint pays for the overrides (U/B7d M1).
        const morphing = root.hasAttribute("data-morphing");
        const rootNow = morphing ? 0 : getSize(root, a);
        if (!morphing) {
            const chrome = rootNow - getSize(layers, a);
            if (expanded) expandedChrome = chrome;
            else collapsedChrome = chrome;
        }

        // A COLLAPSE ARM KEEPS THE EXPANDED BOX IT IS LEAVING. The arm runs after the
        // posture class has flipped to `.collapsed` and before `[data-morphing]` is set,
        // and a consumer that yields its open-only content on
        // `.collapsed:not([data-morphing])` lays the expanded pane out empty in exactly
        // that window, so a re-read there gives the collapsed box (44 px for a 583 px
        // vertical dock): the morph starts on a unit scale, every origin falls back to
        // the centre, and the plate shrinks toward its middle. The box it leaves is the
        // one the last capture in the expanded posture read, at rest or at an expand's
        // own arm; every content change while expanded re-captures, so it is current.
        const keepExpanded = arming && !expanded && lastPostureExpanded && lastExpandedPx !== null;
        let expandedPx =
            !morphing && expanded
                ? rootNow
                : keepExpanded
                  ? lastExpandedPx!
                  : keepScroll(full, () =>
                        restSize(root, layers, full, summary, a, expandedChrome),
                    );
        // THE ENDPOINT A MORPH STARTS FROM HOLDS until the host moves it, and the hold
        // is keyed on the cause, not the size. At rest the reading is the endpoint. The
        // morph's first capture notes what constrains the dock (`constraintOf`), and
        // while nothing of it has moved since, a reading within the rounding band of the
        // endpoint is the same box read off another pixel phase (an ancestor `zoom` in
        // WebKit rounds the box the morph is moving 1 px either way, frame to frame), so
        // the morph keeps the endpoint and the run keeps its yield. Once the
        // host moves a constraint, by any amount, the morph takes every reading: the
        // endpoint follows it, and so does the run's yield, read from the rest port, on
        // the frame it lands, a 1-2 px host change across the fit edge included, which
        // the band alone would hold until the settle. A reading past the band with
        // no constraint moved (the pane's content changed) is taken as well.
        if (!morphing) {
            restEndpoint = expandedPx;
            restConstraint = "";
            hostMoved = false;
        } else {
            const constraint = constraintOf(root, a);
            if (!restConstraint) restConstraint = constraint;
            hostMoved ||= constraint !== restConstraint;
            if (
                !hostMoved &&
                restEndpoint !== null &&
                Math.abs(expandedPx - restEndpoint) <= ENDPOINT_BAND_PX
            ) {
                expandedPx = restEndpoint;
            }
        }
        lastPostureExpanded = expanded;
        if (expanded) lastExpandedPx = expandedPx;
        publishYield(
            root,
            full,
            morphing && expandedPx !== restEndpoint && expandedChrome !== null && runEdge !== null
                ? expandedPx - expandedChrome - runEdge
                : undefined,
            delivered,
        );
        if (!expanded) {
            collapsedPx = !morphing
                ? rootNow
                : keepScroll(full, () =>
                      restSize(root, layers, summary, full, a, collapsedChrome),
                  );
        }
        if (expandedPx <= 0) return;

        if (collapsedPx !== null && collapsedPx > 0) {
            root.style.setProperty("--dock-collapsed-px", `${collapsedPx}px`);
        }
        root.style.setProperty(
            "--dock-expanded-px",
            `${Math.max(expandedPx, collapsedPx ?? 0)}px`,
        );
    }

    /*
     * WHETHER THE RUN'S SEATS FIT ITS PORT, `data-run-fits` on the root: present when
     * the seats' span along the run's scroll axis is no longer than the port. It is the
     * one source of record for "the run hides nothing", and run.css reads it twice. On a
     * horizontal run it sets `--dock-run-yield` to 1 (THE RESERVE YIELDS), so the two
     * reserve boxes shrink into the room the seats leave, down to the ring's reach. On a
     * vertical run whose seats fit it also writes `--dock-run-room-block`, half the room
     * they leave, which the run's block padding yields to. Where the seats scroll, on either
     * axis, it writes the run's shortest seat, the run's room at each end being half the port
     * less half of it (run.css, THE ROOM AT THE ENDS), and how far the first and the last
     * seat rest from the terminals, where the cut cap's ranges start. On either axis it
     * writes the port and the length of the seats beside the open seat, which bound the open
     * seat (THE OPEN SEAT GIVES WAY). On either axis it takes the cut
     * cap's scroll-driven animations off the plate and the run (THE CAP RUNS ONLY ON A
     * RUN THAT HIDES SOMETHING), so a run whose seats all show rests round, and a run
     * whose overflow vanished while it was scrolled does not hold the keyframe its
     * inactive timeline last resolved. The span is read from the seats' layout boxes
     * (`offset*`), and neither it nor the port depends on the yield, so the flag is a
     * pure reading of the layout. It is read wherever an endpoint is, since the same
     * observers see the port and the seats change.
     *
     * IT IS THE EXPANDED RUN'S READING AT REST, in every frame. It is read only while
     * the full pane is the active one. At rest (an expand's arm, post-flush and before
     * `[data-morphing]`; at rest expanded; once more when a morph settles, `release`) the
     * port is the run's own. Through a morph the reading is held, so no seat moves when a
     * morph starts or settles, and the panes the morph moves never see the run's
     * padding change under them (a bottom-anchored dock under an ancestor `zoom` in
     * WebKit). It moves mid-morph only when the host moves the endpoint itself (a clamp,
     * a stage resize, by any amount; `capture`): then the port is the rest port
     * (`restPort`), the new endpoint less the expanded chrome and the run's edge
     * (`runEdge`, the layers box less the port), both read at rest. So the flag and the
     * room move on the frame the host's change lands, where the morph carries it, not at the
     * settle. While collapsing the full pane is out of flow, and the reading it held
     * expanded stays until the next expand re-reads it.
     */
    let yieldPublished = "";
    let runEdge: number | null = null;

    function publishYield(root: HTMLElement, run: HTMLElement, restPort?: number, delivered = false): void {
        if (!run.classList.contains("is-active")) return;
        const morphing = root.hasAttribute("data-morphing");
        if (morphing && restPort === undefined) return;
        const horizontal = axis.value === "horizontal";
        let start = Infinity;
        let end = -Infinity;
        // The seats the run rests on: the shortest, the first and the last (a separator is
        // no rest), and the open seat's length.
        let shortest = Infinity;
        let first: number | null = null;
        let last = 0;
        let open = -1;
        for (const seat of run.children) {
            if (!(seat instanceof HTMLElement) || !isRunSeat(seat) || seat.offsetParent !== run) continue;
            const offset = horizontal ? seat.offsetLeft : seat.offsetTop;
            const length = horizontal ? seat.offsetWidth : seat.offsetHeight;
            start = Math.min(start, offset);
            end = Math.max(end, offset + length);
            if (seat.matches(".dock-separator")) continue;
            // A layer group rests on its face's seats, whose ends the run does not read.
            const rest = seat.matches(".dock-layer-group") ? 0 : length;
            first ??= rest;
            last = rest;
            if (rest) shortest = Math.min(shortest, rest);
            if (open < 0 && seat.matches(OPEN_SEAT)) open = length;
        }
        const client = horizontal ? run.clientWidth : run.clientHeight;
        const layers = contentEl.value;
        if (!morphing && layers) runEdge = getSize(layers, axis.value) - client;
        const port = restPort ?? client;
        const fits = end > start && end - start <= port;
        const px = (n: number) => `${Math.floor(n * 100) / 100}px`;
        // The vertical reserve yields as padding (run.css THE VERTICAL RESERVE YIELDS AS
        // PADDING): half the room the seats leave in the port. The port is the run's
        // padding box, which its margins fix, so the padding this writes does not move it.
        const room = !horizontal && fits ? px((port - (end - start)) / 2) : "";
        // A run that scrolls: its shortest seat, which sets the room at each end, and how far
        // its end seats rest from the terminals (to the whole pixel above, so an end seat at
        // rest is never past a cap's range start by a rounding).
        const scrolls = end > start && !fits && shortest < Infinity;
        const seat = scrolls ? px(shortest) : "";
        let lead = "";
        let trail = "";
        if (scrolls) {
            // The run hands its reserve back by an equal negative margin (run.css), and the
            // room is never less than the reserve.
            const style = getComputedStyle(run);
            const reserve = -Number.parseFloat(horizontal ? style.marginLeft : style.marginTop) || 0;
            const ends = Math.max(reserve, (port - shortest) / 2);
            // A seat longer than the port has no centred rest: the run rests anywhere along
            // it, so the cap's range starts at the terminal.
            const restOf = (length: number) =>
                length && length <= port ? Math.max(0, Math.ceil(ends + length / 2 - port / 2 - 0.01)) : 0;
            lead = `${restOf(first ?? 0)}px`;
            trail = `${restOf(last)}px`;
        }
        // The open seat's bound reads the port and the seats beside it, at rest, in either
        // state: the bound never meets a run whose seats fit, so writing it there moves nothing.
        // The bound asks only whether the seats beside reach a pitch, so they are read no
        // longer than the port, and a long run's exchange does not write them every frame.
        const portPx = end > start ? px(port) : "";
        const beside = end > start && open >= 0 ? px(Math.min(port, end - start - open)) : "";
        const value = `${fits ? "1" : "0"} ${room} ${seat} ${lead} ${trail} ${portPx} ${beside}`;
        if (value === yieldPublished) return;
        // A vertical run's room is its block padding, which a dock sized by its seats grows
        // by, so the run that stops scrolling with its room in place shrinks the dock. Inside
        // the observer's delivery that shrink is left undelivered (the ResizeObserver loop
        // error), so the reading is owed to the next frame, before its layout.
        if (delivered && !horizontal && fits && root.style.getPropertyValue(RUN_SEAT)) {
            owe();
            return;
        }
        yieldPublished = value;
        const write = (name: string, v: string) => {
            if (v) root.style.setProperty(name, v);
            else root.style.removeProperty(name);
        };
        write("--dock-run-room-block", room);
        write(RUN_SEAT, seat);
        write(RUN_LEAD, lead);
        write(RUN_TRAIL, trail);
        write(RUN_PORT, portPx);
        write(RUN_BESIDE, beside);
        root.toggleAttribute("data-run-fits", fits);
    }

    /*
     * THE CAPSULE'S SIZE, `--dock-capsule-px`: the capsule region's border box on the morph
     * axis, the same folded and open (its seats and pads do not change with the posture,
     * and folded it is out of flow, hidden, at the root's trailing edge). The plates read
     * it (capsule.css): the capsule's plate is that long open, and the dock's own plate
     * stops that far and the gap short of the root's trailing edge. It is read wherever an
     * endpoint is, and the region is observed, so a seat that arrives moves it. Before it
     * is written (a server-rendered dock before hydration) the dock paints one body.
     */
    function publishCapsule(root: HTMLElement, a: Axis): void {
        const region = capsuleOf(root);
        const was = root.style.getPropertyValue(CAPSULE_PX);
        if (!region) {
            if (was) root.style.removeProperty(CAPSULE_PX);
            return;
        }
        const px = `${getSize(region, a)}px`;
        if (px !== was) root.style.setProperty(CAPSULE_PX, px);
    }

    /**
     * Observe the boxes an endpoint depends on. A pane stretched over the root does not
     * resize when its content does, so its children are observed too, and re-observed
     * whenever the pane's child list changes. The root's parent is observed because a
     * morphing root is held at its reserved size, so a host that resizes under it
     * resizes nothing else observed.
     */
    function observe(): void {
        if (!observer) return;
        observer.disconnect();
        const panes = [expandedEl.value, collapsedEl.value];
        const root = rootEl.value;
        for (const el of [root, root?.parentElement, contentEl.value, ...panes]) {
            if (el) observer.observe(el);
        }
        const capsule = root ? capsuleOf(root) : null;
        if (capsule) observer.observe(capsule);
        for (const pane of panes) {
            for (const child of pane?.children ?? []) if (isRunSeat(child)) observer.observe(child);
        }
    }

    /*
     * THE PLATE'S CROSS EXTENT, `--dock-plate-cross-px`: the plate's block size on a
     * horizontal dock, its inline size on a vertical one. The stadium's rest corner is
     * half of it (run.css `--dock-cap-rest`), a length, so the corner is a circle of the
     * plate's own height on every box and at every point of the cut-cap timeline. It is
     * read from the plate's layout box (`offset*`), so the morph's `scale` never reaches
     * it, from the ResizeObserver's border box, which is fractional and delivered after
     * layout and before paint, so the first painted frame already carries it and the
     * attach forces no layout inside Vue's flush. Without an observer it is read once,
     * at attach.
     */
    function publishCross(root: HTMLElement, inline: number, block: number): void {
        const px = axis.value === "vertical" ? inline : block;
        root.style.setProperty("--dock-plate-cross-px", `${px}px`);
    }

    function observeCross(root: HTMLElement): void {
        const plate = root.querySelector<HTMLElement>(":scope > .dock-plate");
        if (!plate) return;
        if (typeof ResizeObserver === "undefined") {
            publishCross(root, plate.offsetWidth, plate.offsetHeight);
            return;
        }
        crossObserver = new ResizeObserver(([entry]) => {
            const box = entry?.borderBoxSize?.[0];
            if (box) publishCross(root, box.inlineSize, box.blockSize);
        });
        crossObserver.observe(plate);
    }

    /* The capture a morph's observer delivery owes, taken at the next animation frame. */
    let owedFrame = 0;

    function owe(): void {
        if (owedFrame) return;
        if (typeof requestAnimationFrame === "undefined") {
            capture();
            return;
        }
        owedFrame = requestAnimationFrame(() => {
            owedFrame = 0;
            if (!disposed) capture();
        });
    }

    function attach(): void {
        observer?.disconnect();
        observer = null;
        crossObserver?.disconnect();
        crossObserver = null;
        mutations?.disconnect();
        mutations = null;
        hostStyle?.disconnect();
        hostStyle = null;
        yieldPublished = "";
        runEdge = null;
        restEndpoint = null;
        restConstraint = "";
        hostMoved = false;
        lastExpandedPx = null;
        lastPostureExpanded = false;
        const root = rootEl.value;
        if (!root) return;
        if (typeof ResizeObserver !== "undefined") {
            // Through a morph the root, the layers and the panes resize on every frame
            // because the morph sizes them, and none of those boxes moves an endpoint: a
            // host change arrives as the parent's entry (or the resize step, or `hostStyle`),
            // and a pane's content as its children's entries or a `mutations` record. A
            // delivery of the morph's own boxes alone therefore captures nothing, and
            // skipping it keeps the capture's measuring layouts out of every morph frame.
            observer = new ResizeObserver((entries) => {
                if (!rootEl.value?.hasAttribute("data-morphing")) {
                    capture(false, true);
                    return;
                }
                const own = [rootEl.value, contentEl.value, expandedEl.value, collapsedEl.value];
                if (entries.every((entry) => own.includes(entry.target as HTMLElement))) return;
                owe();
            });
            observe();
        }
        observeCross(root);
        if (typeof MutationObserver !== "undefined") {
            // A pane's content changed: re-observe its children. With an observer, the
            // re-observe IS the capture: every target's initial delivery runs after this
            // frame's layout and before its paint. A capture here, in the microtask, read a
            // layout the patch had just dirtied, so it forced one inside the scroll: the phone
            // bar's Sections cell changes on each section crossing (glass `getSize` was the top
            // self-time function of the /sci phone scroll walk, 107 ms; U/B8 PF). Without an
            // observer the microtask is the last moment before paint, so it captures.
            // Through a morph it captures here too: the delivery that would see the change
            // may not write a size (O-360a), and the frame the patch lands in must reserve
            // the new pane's box (O-101).
            mutations = new MutationObserver(() => {
                observe();
                if (!observer || rootEl.value?.hasAttribute("data-morphing")) capture();
            });
            for (const pane of [expandedEl.value, collapsedEl.value]) {
                if (pane) {
                    mutations.observe(pane, {
                        childList: true,
                        subtree: true,
                        characterData: true,
                    });
                }
            }
            // A host that loosens the root's own constraint mid-morph (its `style` or
            // `class`: a larger max size) resizes nothing observed, since the root is held
            // at its reserved size. The morph reads it on the record, if it moved what
            // `constraintOf` reads, a 1-2 px growth across the fit edge included.
            hostStyle = new MutationObserver(() => {
                // Once the host has moved, the morph already takes every reading, and the
                // capture's own `--dock-*-px` writes must not re-enter it.
                if (hostMoved || !restConstraint || !root.hasAttribute("data-morphing")) return;
                if (constraintOf(root, axis.value) !== restConstraint) owe();
            });
            hostStyle.observe(root, { attributes: true, attributeFilter: ["style", "class"] });
        }
        // The first capture rides the observer's initial delivery, which runs after the
        // frame's layout and before its paint, so the endpoints are on the root for the
        // first paint without a layout forced inside Vue's flush. On a dashboard every
        // figure's corner dock attaches during the scroll that brings it in, and the
        // in-flush capture was one forced layout per dock (about 80 ms on /sci phone
        // scroll, U/B7d M1; G-M1-6). Without an observer there is no later frame to wait
        // for, so the capture runs now.
        if (!observer) capture();
    }

    watch([rootEl, contentEl, expandedEl, collapsedEl, axis], attach, {
        immediate: true,
    });

    /* The window's length on the morph axis when the morph started (`anchor`), or at the
       last capture a resize took. At rest a resize reads nothing. */
    const windowLength = () => (axis.value === "vertical" ? window.innerHeight : window.innerWidth);
    let windowSeen: number | null = null;
    const onResize = () => {
        if (!rootEl.value?.hasAttribute("data-morphing")) return;
        const now = windowLength();
        if (now === windowSeen) return;
        windowSeen = now;
        capture();
    };
    if (typeof window !== "undefined") window.addEventListener("resize", onResize);

    // A web font that lands resizes the seats, the panes and the root, which the
    // observer sees. Only a page with no ResizeObserver waits on the fonts: in Chromium
    // reading `document.fonts.ready` lays the page out, and on a page still mounting
    // that layout was the dock's longest forced one.
    const fonts =
        typeof document !== "undefined" && typeof ResizeObserver === "undefined"
            ? document.fonts
            : undefined;
    if (fonts) void fonts.ready.then(() => !disposed && capture());

    onScopeDispose(() => {
        disposed = true;
        if (owedFrame) cancelAnimationFrame(owedFrame);
        observer?.disconnect();
        observer = null;
        crossObserver?.disconnect();
        crossObserver = null;
        mutations?.disconnect();
        mutations = null;
        hostStyle?.disconnect();
        hostStyle = null;
        if (typeof window !== "undefined") window.removeEventListener("resize", onResize);
    });

    /*
     * THE MORPH'S ORIGINS (value.js O-110). The morph reserves the expanded box from its
     * first frame and paints the visible box with `scale` about the root's
     * `transform-origin`; the persistent regions and the layers carry the inverse scale
     * about their own. A fixed `center` origin is right only for a dock centred on its
     * host: an edge-anchored dock (a box pinned to its host's right edge by `right` alone,
     * whose width is the dock's) reserves the expanded box leftward from that edge, and
     * its first frame painted the collapsed box centred in it, its controls centred with
     * it. A seat under the pointer moved between pointerdown and pointerup, and the click
     * went to their common ancestor (fourier /v at 390: "Edit contour" x 317 -> 215).
     *
     * Each origin is instead the fixed point of the map from the box the morph lays out
     * (`anchor`) to a box it must paint, so every frame moves each edge linearly between
     * the box the frame before the morph painted (`first`) and its rest. In an element's
     * own coordinates, with `s` the root's scale at that box, the root's origin is
     * `(painted - laid) / (1 - s)`: the anchored edge for an edge-anchored dock, the
     * centre for a centred one, read from the layout rather than told.
     *
     * The box it must paint is the FIRST box whenever the first frame scales (an expand,
     * or any reversal). A collapse starts unscaled (`s = 1`: the reserved box is the box
     * it painted), where every origin is a fixed point, so its origins come from the END
     * box instead: the root laid out at rest in the posture it collapses to, read in the
     * same task with the reservation lifted and the scalar at its end. Either way the
     * other end is the reserved layout itself, so both ends hold.
     *
     * A persistent region (rigid, the same box in both postures) takes the origin that
     * holds its own box at that same end, so a region on the anchored side stays put and
     * one on the open side rides the moving edge, inside the plate on every frame. The
     * layers take the root's own fixed point, so the root's scale and theirs cancel and a
     * pane lays out where the reserved layout puts it; each pane is then shifted to the
     * box it paints: the leaving pane to the box it painted, at the first frame; the
     * entering pane of a collapse to its rest, at the last frame, whether the collapse
     * starts unscaled or reverses an expand mid-morph (an expand's entering pane already
     * paints its rest there, at scale 1).
     */
    let firstBoxes: FirstBoxes | null = null;
    /*
     * THE LEAVING RUN HOLDS THE SCROLL IT PAINTED, as the leaving pane holds its box.
     * Between the swap and the arm the root lays out in the new posture with no
     * reservation (the measure reads it there), so a collapsing run's port grows for one
     * forced layout and shrinks back when `[data-morphing]` reserves the box. WebKit
     * re-snaps a `mandatory` run on that return and can land it at its scroll end
     * (a coarse vertical run 20 px short of fitting: 0 to 20, every seat stepping 20 px
     * on the first frame). `first` reads the offset painted before the swap, and `anchor`,
     * the arm's last layout read, gives it back to a leaving run that moved.
     */
    let firstScroll: { left: number; top: number } | null = null;
    /** Beside a capsule, the seam's corner as the morph arms (`seamCornerOf`). */
    let firstCorner: string | null = null;
    /** The reduced-motion fade's copies of the capsule's plate, which take that plate's
     *  opacity (`fade`). */
    const ofCapsule = new WeakSet<HTMLElement>();

    function rigidRegions(root: HTMLElement): HTMLElement[] {
        return [
            ...root.querySelectorAll<HTMLElement>(
                ":scope > .dock-controls > .dock-persistent:not([data-copy])",
            ),
        ];
    }

    function panes(): HTMLElement[] {
        return [expandedEl.value, collapsedEl.value].filter((el): el is HTMLElement => !!el);
    }

    /** What the reduced-motion fade carries besides the plate and the faces: each
     *  persistent region, and whatever a host placed in the dock's own box (a rim). */
    function carried(root: HTMLElement): HTMLElement[] {
        const own = [...root.children].filter(
            (el): el is HTMLElement =>
                el instanceof HTMLElement &&
                !el.matches(".dock-plate, .dock-controls, .dock-run-status, [data-copy]"),
        );
        return [...rigidRegions(root), ...own];
    }

    /** What a region's fade in is set on: a region placed in the dock's box, or each box a
     *  persistent region's content makes, as a filter on the region would make it the box
     *  that a rim in its slot is placed in. A `display: contents` wrapper makes no box and
     *  a filter on it paints nothing, so the fade goes through it to what it holds. The
     *  region's own paint and a bare text node in it take no fade. */
    function facesOf(region: HTMLElement): Array<HTMLElement | SVGElement> {
        if (!region.matches(".dock-persistent")) return [region];
        const boxes = (el: Element): Array<HTMLElement | SVGElement> =>
            getComputedStyle(el).display === "contents"
                ? [...el.children].flatMap(boxes)
                : el instanceof HTMLElement || el instanceof SVGElement ? [el] : [];
        return [...region.children].flatMap(boxes);
    }

    function first(): void {
        const root = rootEl.value;
        if (!root) return;
        const a = axis.value;
        firstBoxes = new Map(
            [root, ...rigidRegions(root), ...panes()].map((el) => [el, span(el, a)] as const),
        );
        const style = getComputedStyle(root);
        const plate = root.querySelector<HTMLElement>(":scope > .dock-plate:not([data-copy])");
        const ink = plate ? getComputedStyle(plate) : null;
        firstPaint = {
            boxes: new Map(
                [root, ...panes(), ...allCopies(root), ...carried(root)].map(
                    (el) => [el, el.getBoundingClientRect()] as const,
                ),
            ),
            radius: style.borderRadius,
            corners: CORNERS.map((corner) => style.getPropertyValue(corner)),
            rounds: new Map(carried(root).map((el) => [el, getComputedStyle(el).borderRadius] as const)),
            hidden: new Set(carried(root).filter((el) => getComputedStyle(el).visibility === "hidden")),
            shadow: style.boxShadow,
            plate: Object.fromEntries(
                ["background-color", "border-color", "backdrop-filter", "--dock-expand-t", "box-shadow"].map(
                    (property) => [property, ink?.getPropertyValue(property) ?? ""] as const,
                ),
            ),
            pair: plate && root.hasAttribute("data-capsule") ? pairOf(root, plate) : null,
        };
        const run = expandedEl.value;
        firstScroll = run ? { left: run.scrollLeft, top: run.scrollTop } : null;
        firstCorner = plate && root.hasAttribute("data-capsule") ? seamCornerOf(root, plate, a) : null;
    }

    /*
     * THE REDUCED-MOTION CROSS-FADE. Under reduced motion the dock lands in its new posture
     * in one frame, and nothing travels. What it painted must not cut either. The plate and
     * the root's shadow stand down, and copies of the plate (`[data-copy]`) carry the
     * change over `--dock-fade-reduced` on `--exit-curve`:
     * - Where the two boxes overlap, one copy holds the glass at full strength throughout,
     *   its ink eased from the old posture's to the new's, the veil's tier with it (a static
     *   plate paints its veil as an image, on that tier). So the plate there never thins
     *   and no second backdrop stacks on it.
     * - Outside the overlap, the old box's glass fades out, in the paint and the tier it
     *   showed, and the new box's fades in, each with its own shadow.
     * - The two edges cross-fade, the old one out and the new one in.
     * Each persistent region, and anything a host placed in the dock's box (a border rim),
     * that the change moved fades out at the box it painted, as a copy that holds glass's
     * own animations (a rim's glide) and runs the page's, as the region fades in where it
     * now stands. The face that left fades out (layers.css) at the box it painted. The fade's
     * own strength is a filter, `opacity()`, never an element's opacity, which stays the
     * host's: a host's fade of the dock (a veil), running at the change or begun during it,
     * goes on under the fade, the plate's copies taking the plate's opacity each frame, and
     * the fade ends on it. At the end the plate is back where its copies stood. A change
     * back to the box a running fade leaves (an open closed at once) plays that fade back
     * from where it stands, the overlap still held and each region taking up the strength
     * its copy there shows and, of glass's own animations, what the copy drew. Any other
     * change made while a fade runs fades every copy out from the strength it shows, the
     * overlap's in the look its ease shows, and fades the new box in.
     * THE FADE'S CLOCK is the one the dock's springs step by (`frameStep`). Every animation
     * it runs starts paused at its first keyframe, written in the element's own style too,
     * so the change's first frame paints the start whether or not the engine has applied an
     * animation made in the same task; a region's faces have their own style back from the
     * second frame (`ownFilters`). They step together from that frame on, the faces'
     * own fades and the leaving face's hide with them, and a long frame (the change's own
     * layout and paint) carries at most 33 ms of the fade.
     * [2026-12-01 · 11.2.0] ~~the box and the plate changed size in one frame while only
     * the faces faded~~. [2026-12-03 · 11.2.0] ~~two whole copies crossing over~~: where
     * the boxes overlapped they composited to three quarters at the middle of the fade, and
     * the persistent regions and a rim in the box moved in one frame. ~~The fade on the
     * page's clock~~: a frame after a fold on scroll came up to 70 ms late and drew half the
     * fade, and WebKit could paint the first frame before the fade had started.
     * [2026-12-04 · 11.2.0] ~~the fade set the plate's and each region's opacity~~: a host's
     * fade of the dock was held off where the dock went and cut to when the fade ended.
     * ~~The copies took the veil's tier from the dock~~: a static plate's veil changed tier
     * in the change's first frame.
     */
    let firstPaint: {
        boxes: Map<HTMLElement, DOMRect>;
        radius: string;
        corners: string[];
        rounds: Map<HTMLElement, string>;
        /** The carried regions not painted (a folded dock's capsule). */
        hidden: Set<HTMLElement>;
        shadow: string;
        plate: Record<string, string>;
        /** Beside a capsule, the two bodies and the pair's cast (`pairOf`). */
        pair: Pair | null;
    } | null = null;
    let fading: { runs: Animation[]; adopt: () => void; follow: () => void; done: () => void } | null = null;
    /** Each fade in where a region stands, with the filter its own style had before, the
     *  one the fade wrote there, and the priority its own had. */
    let regionFades: Array<
        [el: HTMLElement | SVGElement, fade: Animation, own: string, wrote: string, priority: string]
    > = [];
    /** The region each region copy was made from, and each of glass's own animations the
     *  region has run since (a rim's glide): the time the copy holds one that was running
     *  at, `0` for one begun after the copy was made, `null` for one the copy holds still. */
    const regionOf = new WeakMap<
        HTMLElement,
        [region: HTMLElement, drew: Map<Animation, number | null>]
    >();
    /** Glass's own animations a copy handed its times to, each with the time the fade's
     *  clock has carried it to. */
    let handed: Array<[animation: Animation, at: number]> = [];

    /** Step a fade's paused animations together, one frame at a time, from the frame the
     *  change is first drawn in, by `frameStep`, until each reaches its end. The handed
     *  ones are left running and set to the same clock each frame, holding no fade, until
     *  one stops running or its next step reaches its end. Each frame notes glass's own
     *  animations a region begins while a copy of it shows, so a change back finds one that
     *  has ended by then. */
    function step(clock: NonNullable<typeof fading>): void {
        let last: number | null = null;
        let lifted = false;
        const tick = (now: number) => {
            if (fading !== clock) return;
            if (last === null) clock.adopt();
            else if (!lifted) {
                lifted = true;
                ownFilters();
            }
            clock.follow();
            const by = last === null ? 0 : frameStep(now, last);
            last = now;
            for (const copy of rootEl.value ? allCopies(rootEl.value) : []) {
                const [region, drew] = regionOf.get(copy) ?? [];
                for (const animation of region?.getAnimations({ subtree: true }) ?? []) {
                    if (!isOwnAnimation(animation) || drew?.has(animation)) continue;
                    drew?.set(animation, 0);
                }
            }
            let running = false;
            for (const animation of clock.runs) {
                if (animation.playState !== "paused") continue;
                const end = Number(animation.effect?.getComputedTiming().endTime) || 0;
                const at = Math.min(end, (Number(animation.currentTime) || 0) + by);
                animation.currentTime = at;
                if (at < end) running = true;
            }
            handed = handed.filter((held) => {
                const [animation] = held;
                held[1] += by;
                const end = Number(animation.effect?.getComputedTiming().endTime);
                if (animation.playState !== "running" || !(held[1] < end)) return false;
                animation.currentTime = held[1];
                return true;
            });
            if (running) requestAnimationFrame(tick);
            else clock.done();
        };
        requestAnimationFrame(tick);
    }

    /** Give each face a region's fade in is set on the filter its own style had. The fade's
     *  second frame does it, once the fade's animation paints its start: the first
     *  keyframe's write starts a host's transition of the face's filter in WebKit, which
     *  then turns back under the fade and is done long before the fade lets go. */
    function ownFilters(): void {
        for (const [el, , own, wrote] of regionFades) {
            // A filter the page has written there since is the page's.
            if (el.style.getPropertyValue("filter") !== wrote) continue;
            if (own) el.style.setProperty("filter", own);
            else el.style.removeProperty("filter");
        }
    }

    /** End the regions' fades in. Each face takes its own filter back, and its style is
     *  read, while its fade still holds the filter; only then does the fade go. Landing in
     *  one style change with the cancel (a change in the fade's first frame), the write
     *  would start a host's transition of the face's filter in WebKit from the first
     *  keyframe. */
    function letGo(): void {
        ownFilters();
        for (const [el] of regionFades) void getComputedStyle(el).filter;
        for (const [, animation] of regionFades) animation.cancel();
        // An `!important` the face's own filter had comes back once its fade has gone, as
        // it would outrank the fade.
        for (const [el, , own, , priority] of regionFades) {
            if (priority && el.style.getPropertyValue("filter") === own) el.style.setProperty("filter", own, priority);
        }
        regionFades = [];
        handed = [];
    }

    /** Take a copy away with every animation set on it, so none outlives it. */
    function drop(copy: HTMLElement): void {
        for (const animation of copy.getAnimations({ subtree: true })) animation.cancel();
        copy.remove();
    }

    /** Every copy the fade placed: the plate's and the carried regions'. */
    function allCopies(root: HTMLElement): HTMLElement[] {
        return [
            ...root.querySelectorAll<HTMLElement>(":scope > [data-copy], :scope > .dock-controls > [data-copy]"),
        ];
    }

    /** Hold a pane at a painted box (`null` lets it go); `k` is the dock's scale. */
    function hold(pane: HTMLElement, box: DOMRect | null, k: number): void {
        for (const property of ["box-sizing", "width", "height", "right", "bottom", "translate"]) {
            pane.style.removeProperty(property);
        }
        if (!box) return;
        pane.style.setProperty("box-sizing", "border-box");
        pane.style.setProperty("width", `${box.width / k}px`);
        pane.style.setProperty("height", `${box.height / k}px`);
        pane.style.setProperty("right", "auto");
        pane.style.setProperty("bottom", "auto");
        const at = pane.getBoundingClientRect();
        pane.style.setProperty(
            "translate",
            `${(box.left - at.left) / k}px ${(box.top - at.top) / k}px`,
        );
    }

    function fade(): void {
        const root = rootEl.value;
        const paint = firstPaint;
        const held = firstScroll;
        firstBoxes = null;
        firstPaint = null;
        firstScroll = null;
        const plate = root?.querySelector<HTMLElement>(":scope > .dock-plate:not([data-copy])");
        // Beside a capsule the root's box is the pair's, and the dock's own plate is the body
        // that painted the old box (`Pair`).
        const pair = root?.hasAttribute("data-capsule") ? (paint?.pair ?? null) : null;
        const was = root ? (pair?.main.box ?? paint?.boxes.get(root)) : undefined;
        if (!root || !plate || !paint || !was || typeof plate.animate !== "function") return;
        const base = plate.getBoundingClientRect();
        const k = base.width / getSize(plate, "horizontal");
        if (!(k > 0)) return;
        // A copy is placed from the corner of the root's padding box, which the plate fills.
        // Beside a capsule it fills only part of it, so the corner is read from the root.
        const corner = pair ? paddingCorner(root, k) : base;

        // The posture's own shadow and ink, and the strength a host's rule gives the plate (a
        // veil that hides it), with a running fade's stand-down lifted for the read.
        root.removeAttribute("data-fading");
        plate.style.removeProperty("visibility");
        const capsulePlate = pair ? capsulePlateOf(root) : null;
        capsulePlate?.style.removeProperty("visibility");
        const style = getComputedStyle(root);
        const shadow = style.boxShadow;
        const ink = getComputedStyle(plate);
        const tier = ink.getPropertyValue("--dock-expand-t").trim();
        const timing = {
            duration: milliseconds(style.getPropertyValue("--dock-fade-reduced"), 140),
            easing: style.getPropertyValue("--exit-curve").trim() || "ease-out",
            fill: "forwards" as const,
        };
        // The plate's opacity stays the host's (a veil fading it goes on under the fade); its
        // copies take it each frame. The fade's own strength is a filter, `opacity()` after an
        // element's own filter, so it never sets an element's opacity, and a host's fade of a
        // seat, running at the change or begun during it, shows through and is where it ends.
        const live = () => getComputedStyle(plate).opacity;
        const strength = live();
        const fadeOf = (el: Element) => {
            const k = /opacity\(([^)]+)\)$/.exec(getComputedStyle(el).filter)?.[1];
            return k ? Number.parseFloat(k) / (k.endsWith("%") ? 100 : 1) : 1;
        };
        // Each animation starts paused, at its first keyframe in the element's own style as
        // well, and `step` plays them together.
        const runs: Animation[] = [];
        const start = (el: HTMLElement | SVGElement, frames: Keyframe[]) => {
            for (const [property, value] of Object.entries(frames[0] ?? {})) {
                el.style.setProperty(property.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), String(value));
            }
            const animation = el.animate(frames, timing);
            animation.pause();
            runs.push(animation);
            return animation;
        };
        const fadeBy = (el: HTMLElement | SVGElement, from: number, to: number) => {
            const own = getComputedStyle(el).filter.replace(/^none$/, "");
            return start(el, [{ filter: `${own} opacity(${from})`.trim() }, { filter: `${own} opacity(${to})`.trim() }]);
        };
        const fadeIn = (el: HTMLElement | SVGElement, from = 0) => fadeBy(el, from, 1);
        const fadeOut = (el: HTMLElement | SVGElement, from = 1) => fadeBy(el, from, 0);
        // A copy sits in the root's padding box, as the plate does, at a painted box.
        const place = (el: HTMLElement, box: DOMRect) => {
            el.style.setProperty("position", "absolute");
            el.style.setProperty("inset", "auto");
            el.style.setProperty("margin", "0");
            el.style.setProperty("box-sizing", "border-box");
            el.style.setProperty("left", `${(box.left - corner.left) / k}px`);
            el.style.setProperty("top", `${(box.top - corner.top) / k}px`);
            el.style.setProperty("width", `${box.width / k}px`);
            el.style.setProperty("height", `${box.height / k}px`);
        };
        // A copy of the plate, at a box: its glass (no edge) or its edge (no glass), or beside
        // a capsule the pair's cast alone (no glass, no edge). Each keeps the veil's tier it
        // was cut at, and the copy that leaves the paint it showed, so neither the dock's next
        // change nor a host rule keyed on the posture's class restyles it while it fades.
        const old = { radius: pair?.main.radius ?? paint.radius, shadow: paint.shadow, plate: paint.plate };
        const copy = (part: "glass" | "edge" | "cast", box: DOMRect, look?: typeof old) => {
            const el = plate.cloneNode(false) as HTMLElement;
            el.removeAttribute("style");
            el.setAttribute("data-copy", part);
            el.style.setProperty("opacity", strength);
            el.style.setProperty("transition", "none", "important");
            el.style.setProperty("pointer-events", "none");
            el.style.setProperty("clip-path", "none");
            el.style.setProperty("--dock-expand-t", tier);
            if (look) {
                el.style.setProperty("border-radius", look.radius);
                for (const [property, value] of Object.entries(look.plate)) {
                    if (value) el.style.setProperty(property, value);
                }
            }
            if (part === "glass") {
                el.style.setProperty("border-color", "transparent");
                el.style.setProperty("box-shadow", pair ? "none" : look ? look.shadow : shadow);
            } else {
                if (part === "cast") el.style.setProperty("border-color", "transparent");
                el.style.setProperty("background", "transparent");
                el.style.setProperty("backdrop-filter", "none");
                // An edge carries the plate's own inset shadow, so it cross-fades with the edge.
                const own = part === "edge" ? insetOf(look ? look.plate["box-shadow"] : ink.boxShadow) : "none";
                el.style.setProperty("box-shadow", part === "cast" && look ? look.shadow : own);
                el.style.setProperty("--glass-grain-opacity", "0");
            }
            place(el, box);
            return el;
        };

        // A fade already running. A change back to the box the running fade leaves plays
        // its copies back from where they stand: the leaving box's copies return, the others
        // fade out with the look they showed, and the overlap stays held while its ink eases
        // back. Any other change: each copy keeps the box it painted, the hold the look its
        // ease showed, and fades out from the strength it shows; the new box fades in whole.
        // A copy sits in the root, so the change moved it with the root: put it back first.
        const running = allCopies(root);
        for (const el of running) {
            const painted = paint.boxes.get(el);
            if (painted) place(el, painted);
        }
        const near = (a: DOMRect, b: DOMRect) =>
            Math.max(Math.abs(a.left - b.left), Math.abs(a.top - b.top), Math.abs(a.right - b.right), Math.abs(a.bottom - b.bottom)) < 0.5;
        // The boxes the dock paints now: its plate's, beside a capsule the capsule's plate's
        // where it shows, and the root's, where the pair's cast falls from.
        const capsuleNow = capsulePlate ? capsuleBodyOf(root) : null;
        const bodies = [base, ...(capsuleNow ? [capsuleNow.box] : [])];
        const rootBox = root.getBoundingClientRect();
        const back = running.filter((el) => {
            const at = el.getBoundingClientRect();
            if (el.dataset.copy === "cast") return near(at, rootBox);
            return (el.dataset.copy === "glass" || el.dataset.copy === "edge") && bodies.some((body) => near(at, body));
        });
        const returning = back.some((el) => el.dataset.copy === "glass");
        let returned: Animation | null = null;
        for (const el of running) {
            const from = fadeOf(el);
            const now = getComputedStyle(el);
            const look = { backgroundColor: now.backgroundColor, backdropFilter: now.backdropFilter, "--dock-t": now.getPropertyValue("--dock-t") };
            for (const animation of el.getAnimations()) {
                if (fading?.runs.includes(animation)) animation.cancel();
            }
            el.style.removeProperty("filter");
            if (returning && el.dataset.copy === "hold") {
                start(el, [look, { backgroundColor: ink.backgroundColor, backdropFilter: ink.backdropFilter, "--dock-t": tier }]);
            } else if (returning && back.includes(el)) {
                const animation = fadeIn(el, from);
                if (el.dataset.copy === "glass") returned = animation;
            } else {
                // The copy the playback lets go keeps the look it showed: its glass or its
                // edge, as the posture it was cut in painted it; a hold, the ink and tier its
                // ease showed.
                const part = el.dataset.copy;
                if (part === "hold") {
                    el.style.setProperty("background-color", look.backgroundColor);
                    el.style.setProperty("backdrop-filter", look.backdropFilter);
                    el.style.setProperty("--dock-t", look["--dock-t"]);
                }
                if (returning && (part === "glass" || part === "edge")) {
                    el.style.setProperty("border-radius", old.radius);
                    const keep = part === "glass" ? ["background-color", "backdrop-filter"] : ["border-color"];
                    for (const property of keep) {
                        if (old.plate[property]) el.style.setProperty(property, old.plate[property]);
                    }
                }
                fadeOut(el, from);
            }
        }
        const larger = base.width * base.height >= was.width * was.height;
        const enterGlass = returning ? null : copy("glass", base);
        const enterEdge = returning ? null : copy("edge", base);
        // Beside a capsule its plate is a body of its own, with its own glass and edge, at the
        // capsule plate's opacity (a host's, which `follow` keeps them on).
        const capsuleCopies = (body: Body) => {
            const look = { radius: body.radius, shadow: "none", plate: body.look };
            const parts = { glass: copy("glass", body.box, look), edge: copy("edge", body.box, look) };
            for (const el of [parts.glass, parts.edge]) {
                ofCapsule.add(el);
                if (capsulePlate) el.style.setProperty("opacity", getComputedStyle(capsulePlate).opacity);
            }
            return parts;
        };
        const capsuleIn = capsuleNow && !returning ? capsuleCopies(capsuleNow) : null;
        if (enterGlass && enterEdge && running.length === 0) {
            // Each box the dock painted against each box it paints: one box for the plate,
            // and beside a capsule one for the capsule's plate where it showed or shows.
            // Where two overlap, one copy holds the glass at full strength, its ink and veil's
            // tier eased to the new posture's (the tier on `--dock-t`, a registered number, as
            // the dock's own does not interpolate), and both boxes' glass is cut out there;
            // outside, each box's glass has its own fade.
            const leaveGlass = copy("glass", was, old);
            const leaveEdge = copy("edge", was, old);
            const glasses = larger ? [leaveGlass, enterGlass] : [enterGlass, leaveGlass];
            const capsuleOut = pair?.capsule ? capsuleCopies(pair.capsule) : null;
            const capsuleParts = [capsuleOut, capsuleIn].filter((part) => part !== null);
            plate.after(
                ...glasses,
                ...capsuleParts.map((part) => part.glass),
                leaveEdge,
                enterEdge,
                ...capsuleParts.map((part) => part.edge),
            );
            fadeOut(leaveGlass);
            fadeOut(leaveEdge);
            if (capsuleOut) {
                fadeOut(capsuleOut.glass);
                fadeOut(capsuleOut.edge);
            }
            type Side = { glass: HTMLElement; box: DOMRect; corners: number[]; ink: Record<string, string>; cut: Rounded[] };
            const side = (glass: HTMLElement, box: DOMRect, corners: readonly string[], look: Record<string, string>): Side => ({
                glass,
                box,
                corners: cornersOf(corners, box, k),
                ink: { "background-color": look["background-color"] ?? "", "backdrop-filter": look["backdrop-filter"] ?? "", "--dock-t": look["--dock-expand-t"] ?? "" },
                cut: [],
            });
            const leaving = [side(leaveGlass, was, pair?.main.corners ?? paint.corners, paint.plate)];
            if (pair?.capsule && capsuleOut) leaving.push(side(capsuleOut.glass, pair.capsule.box, pair.capsule.corners, pair.capsule.look));
            const inkNow = { "background-color": ink.backgroundColor, "backdrop-filter": ink.backdropFilter, "--dock-expand-t": tier };
            const entering = [side(enterGlass, base, CORNERS.map((c) => ink.getPropertyValue(c)), inkNow)];
            if (capsuleNow && capsuleIn) entering.push(side(capsuleIn.glass, capsuleNow.box, capsuleNow.corners, capsuleNow.look));
            const holds: Array<[overlap: Rounded, from: Side, to: Side]> = [];
            for (const from of leaving) {
                for (const to of entering) {
                    const overlap = overlapOf(from.box, from.corners, to.box, to.corners);
                    if (!overlap) continue;
                    from.cut.push(overlap);
                    to.cut.push(overlap);
                    holds.push([overlap, from, to]);
                }
            }
            for (const s of [...leaving, ...entering]) if (s.cut.length) clipOut(s.glass, s.cut, s.box, k);
            for (const [overlap, from, to] of holds) {
                const holding = copy("glass", to.box);
                holding.setAttribute("data-copy", "hold");
                holding.style.setProperty("box-shadow", "none");
                holding.style.setProperty("clip-path", `path("${roundedPath(overlap, to.box, k)}")`);
                holding.style.setProperty("--dock-expand-t", "var(--dock-t)");
                leaveEdge.before(holding);
                start(holding, [
                    { backgroundColor: from.ink["background-color"] || to.ink["background-color"], backdropFilter: from.ink["backdrop-filter"] || to.ink["backdrop-filter"], "--dock-t": from.ink["--dock-t"] || to.ink["--dock-t"] || tier },
                    { backgroundColor: to.ink["background-color"], backdropFilter: to.ink["backdrop-filter"], "--dock-t": to.ink["--dock-t"] || tier },
                ]);
            }
        } else if (enterGlass && enterEdge) {
            plate.after(enterGlass, enterEdge, ...(capsuleIn ? [capsuleIn.glass, capsuleIn.edge] : []));
        }
        if (enterEdge) fadeIn(enterEdge);
        if (capsuleIn) {
            fadeIn(capsuleIn.edge);
            fadeIn(capsuleIn.glass);
        }
        const enter = returned ?? (enterGlass ? fadeIn(enterGlass) : null);
        if (!enter) return;
        plate.style.setProperty("visibility", "hidden");
        capsulePlate?.style.setProperty("visibility", "hidden");
        // The root's shadow stands down by a rule (layers.css), so its own style stays the page's.
        root.setAttribute("data-fading", "");
        // THE PAIR'S CAST. Beside a capsule the root casts one shadow for both bodies, and it
        // takes its new box at once, so the cast cross-fades as the glass does: a copy that
        // draws the shadow alone fades out at the box the root had and one fades in at the box
        // it has, under the glass. A change back plays the two back (above).
        if (pair && !returning) {
            const rootWas = paint.boxes.get(root);
            const castOut =
                rootWas && running.length === 0 ? copy("cast", rootWas, { radius: pair.radius, shadow: paint.shadow, plate: {} }) : null;
            const castIn = copy("cast", rootBox, { radius: style.borderRadius, shadow, plate: {} });
            plate.before(...(castOut ? [castOut] : []), castIn);
            if (castOut) fadeOut(castOut);
            fadeIn(castIn);
        }

        // Each region the change moved fades out where it painted, as a copy, as it fades
        // in where it stands. A copy is inert, with no id or name, and keeps the radius it
        // showed (a border rim takes the root's). A region the change shows or hides (the
        // capsule, which a folded dock hides) fades in where it stands or out where it
        // painted, moved or not.
        const fadeNow = new Map(carried(root).map((region) => [region, fadeOf(facesOf(region)[0] ?? region)] as const));
        letGo();
        for (const region of carried(root)) {
            const from = paint.boxes.get(region);
            const at = region.getBoundingClientRect();
            const shown = !paint.hidden.has(region);
            const shows = getComputedStyle(region).visibility !== "hidden";
            if (!shown && shows) {
                // A copy of it still fading where it now stands (a change back) hands the
                // region its strength.
                const left = running.find(
                    (el) => regionOf.get(el)?.[0] === region && near(el.getBoundingClientRect(), at),
                );
                const kept = left ? fadeOf(left) : 0;
                if (left) drop(left);
                for (const el of facesOf(region)) {
                    const own = el.style.getPropertyValue("filter");
                    const priority = el.style.getPropertyPriority("filter");
                    const fade = fadeIn(el, kept);
                    regionFades.push([el, fade, own, el.style.getPropertyValue("filter"), priority]);
                }
                continue;
            }
            if (!shown || !from || from.width < 1 || from.height < 1) continue;
            if (shows && near(at, from)) continue;
            // A clone takes no animation: each one in the region (a rim's glide, a transition)
            // is set on the copy, so the copy paints what the region painted. Glass's own, and
            // any that is not running, are held where they stand, so nothing of glass's moves
            // at the old place while it fades. A page's own that runs on the document's clock
            // runs on in the copy from its start time at its rate (from its time, before it
            // has a start), so the copy shows the page's time. One on a scroll's timeline (its
            // time a percentage) is left out. Only glass's own are noted.
            const ghost = region.cloneNode(true) as HTMLElement;
            const nodes = [region, ...region.querySelectorAll("*")];
            const copies = [ghost, ...ghost.querySelectorAll("*")];
            const holds = new Map<Animation, number | null>();
            for (const animation of region.getAnimations({ subtree: true })) {
                const effect = animation.effect;
                const time = animation.currentTime;
                if (isOwnAnimation(animation)) holds.set(animation, null);
                if (!(effect instanceof KeyframeEffect) || !effect.target) continue;
                if (typeof time !== "number") continue;
                const twin = copies[nodes.indexOf(effect.target)];
                if (!twin) continue;
                const held = twin.animate(effect.getKeyframes(), {
                    ...effect.getTiming(),
                    composite: effect.composite,
                    pseudoElement: effect.pseudoElement,
                });
                const runs = animation.playState === "running" && !holds.has(animation);
                if (runs && animation.timeline === held.timeline) {
                    held.playbackRate = animation.playbackRate;
                    if (animation.startTime === null) held.currentTime = time;
                    else held.startTime = animation.startTime;
                    continue;
                }
                held.pause();
                held.currentTime = time;
                if (!holds.has(animation)) continue;
                holds.set(animation, animation.playState === "running" ? time : null);
            }
            regionOf.set(ghost, [region, holds]);
            ghost.setAttribute("data-copy", "region");
            ghost.setAttribute("aria-hidden", "true");
            ghost.inert = true;
            for (const named of [ghost, ...ghost.querySelectorAll("[id], [name]")]) {
                named.removeAttribute("id");
                named.removeAttribute("name");
            }
            ghost.style.setProperty("pointer-events", "none");
            ghost.style.setProperty("border-radius", paint.rounds.get(region) ?? "");
            place(ghost, from);
            if (region.classList.contains("dock-persistent-start")) region.before(ghost);
            else region.after(ghost);
            // The copy's stylesheet starts its CSS animations afresh (an entrance the region
            // has ended would run again): the copy keeps only those set above, and its own on
            // a scroll's timeline, which it was not given.
            const page = ghost.ownerDocument.timeline;
            for (const css of ghost.getAnimations({ subtree: true })) {
                if ("animationName" in css && css.timeline === page) css.cancel();
            }
            fadeOut(ghost, fadeNow.get(region));
            // A copy of it still fading where it now stands (a change back) hands the region
            // its strength, so that place never dims, and the time of each of glass's own
            // animations (a rim's glide) the copy drew running, so the place goes on from what
            // the copy drew; one begun since the copy was made goes on from its start. Either,
            // though it has ended since, so glides that add up stay in step. Those are set to
            // the fade's clock each frame for its length, as the change's long frame would
            // otherwise carry them on in one step. A page's own animations are never touched:
            // the region keeps them on the page's clock, as its copy did.
            const left = running.find(
                (el) => regionOf.get(el)?.[0] === region && near(el.getBoundingClientRect(), at),
            );
            const drew = left && regionOf.get(left)?.[1];
            const now = region.getAnimations({ subtree: true }).filter(isOwnAnimation);
            for (const animation of drew ? new Set([...drew.keys(), ...now]) : []) {
                const time = drew?.has(animation) ? drew.get(animation) : 0;
                const end = Number(animation.effect?.getComputedTiming().endTime);
                const state = animation.playState;
                if (time == null || state === "paused" || state === "idle") continue;
                if (animation.playbackRate !== 1 || !(time < end)) continue;
                if (typeof animation.currentTime !== "number") continue;
                animation.currentTime = time;
                handed.push([animation, time]);
            }
            const kept = left ? fadeOf(left) : 0;
            if (left) drop(left);
            if (!shows) continue;
            for (const el of facesOf(region)) {
                const own = el.style.getPropertyValue("filter");
                const priority = el.style.getPropertyPriority("filter");
                const fade = fadeIn(el, kept);
                regionFades.push([el, fade, own, el.style.getPropertyValue("filter"), priority]);
            }
        }

        // The face that left fades out where it painted (a run keeps the scroll it showed).
        for (const pane of panes()) {
            const leaving = !pane.classList.contains("is-active");
            hold(pane, leaving ? (paint.boxes.get(pane) ?? null) : null, k);
            if (leaving && pane === expandedEl.value && held) {
                if (pane.scrollLeft !== held.left || pane.scrollTop !== held.top) {
                    pane.scrollTo({ left: held.left, top: held.top, behavior: "instant" });
                }
            }
        }

        // The faces' own fades (layers.css) step on the same clock: those running now, and
        // from its start those the change's own patch starts after this (the leaving face's
        // hide), taken on its first frame, so the face hides when its fade ends.
        const adopt = (from?: number) => {
            for (const pane of panes()) {
                for (const animation of pane.getAnimations()) {
                    if (!("transitionProperty" in animation) || runs.includes(animation)) continue;
                    animation.pause();
                    if (from !== undefined) animation.currentTime = from;
                    runs.push(animation);
                }
            }
        };
        adopt();

        // The plate comes back when every fade has run its length, with nothing between.
        const clock = {
            runs,
            adopt: () => adopt(0),
            follow: () => {
                const opacity = live();
                const capsuleOpacity = capsulePlate ? getComputedStyle(capsulePlate).opacity : opacity;
                for (const el of allCopies(root)) {
                    if (el.matches(".dock-plate")) el.style.setProperty("opacity", ofCapsule.has(el) ? capsuleOpacity : opacity);
                }
            },
            done: () => {
                fading = null;
                for (const animation of runs) {
                    if (animation.playState === "paused") animation.finish();
                }
                for (const el of allCopies(root)) drop(el);
                letGo();
                plate.style.removeProperty("visibility");
                capsulePlate?.style.removeProperty("visibility");
                root.removeAttribute("data-fading");
                for (const pane of panes()) hold(pane, null, 1);
            },
        };
        fading = clock;
        step(clock);
    }

    function release(): void {
        const root = rootEl.value;
        if (!root) return;
        for (const el of [root, ...rigidRegions(root), contentEl.value]) el?.style.removeProperty(ORIGIN);
        for (const region of rigidRegions(root)) region.style.removeProperty(REGION_SHIFT);
        if (capsuleOf(root)) {
            root.style.removeProperty(CAPSULE_REACH);
            root.style.removeProperty(CAPSULE_CLIP);
            root.style.removeProperty(CAPSULE_CORNER);
        }
        for (const pane of panes()) pane.style.removeProperty(PANE_SHIFT);
        // At a settle (the morph flag already cleared) the run is at rest again.
        if (expandedEl.value) publishYield(root, expandedEl.value);
    }

    function anchor(): void {
        const run = expandedEl.value;
        const held = firstScroll;
        firstScroll = null;
        try {
            anchorPanes();
        } finally {
            if (
                run?.classList.contains("is-leaving") &&
                held &&
                (run.scrollLeft !== held.left || run.scrollTop !== held.top)
            ) {
                run.scrollTo({ left: held.left, top: held.top, behavior: "instant" });
            }
        }
        // The constraint the morph starts under, which `hostStyle` and every capture through
        // the morph compare against. A reversal keeps the one its first morph noted.
        const root = rootEl.value;
        if (root && !restConstraint) restConstraint = constraintOf(root, axis.value);
        windowSeen = windowLength();
    }

    function anchorPanes(): void {
        const root = rootEl.value;
        const layers = contentEl.value;
        const boxes = firstBoxes;
        firstBoxes = null;
        release();
        if (!root || !layers || !boxes || !boxes.get(root)) return;

        const a = axis.value;
        const rigid = rigidRegions(root);
        const painted = span(root, a);
        const unscaled = [root, ...rigid, layers].map((el) => [el, "scale", "none"] as const);
        const read = () =>
            new Map([root, ...rigid, layers, ...panes()].map((el) => [el, span(el, a)] as const));
        // The laid-out boxes: the root's and the regions' morph scale lifted, in one task.
        const laid = withOverrides(unscaled, read);
        const box = laid.get(root)!;
        const local = getSize(root, a);
        // Viewport px per root-local px (an ancestor's transform).
        const k = box.size / local;
        if (!(k > 0)) return;
        const unit = (s: number) => Math.abs(1 - s) < 1e-4;

        // The rest boxes, read for every collapse (its entering pane is shifted to its
        // rest, from an unscaled start and from a reversal alike) and for any unscaled
        // start, whose origins hold them. The DOM is the posture's: a collapse is the
        // full pane no longer active.
        let s = painted.size / box.size;
        const collapsing = !expandedEl.value?.classList.contains("is-active");
        const end =
            collapsing || unit(s)
                ? withOverrides(
                      [
                          ...unscaled,
                          [root, "--dock-expanded-px", "initial"],
                          [root, "--dock-morph-t", "1"],
                      ],
                      read,
                  )
                : null;
        // The end the origins hold: the first boxes, or for an unscaled start the rest.
        let target: Map<Element, Span> = boxes;
        if (end && unit(s)) {
            target = end;
            s = end.get(root)!.size / box.size;
        }
        if (!Number.isFinite(s)) return;

        const toLocal = (viewport: number) => (viewport - box.start) / k;
        const fixedPoint = (to: number, from: number) => (unit(s) ? null : (to - from) / (1 - s));
        // The root's origin, root-local; a no-op scale takes any (the centre).
        const origin = fixedPoint(toLocal(target.get(root)!.start), 0) ?? local / 2;
        const percent = (px: number, size: number) => `${(px / size) * 100}%`;
        root.style.setProperty(ORIGIN, percent(origin, local));

        // THE POINT A REGION HOLDS is the root's own anchor, read as a fraction of the
        // root: 0 for a dock pinned at its start, 1 at its end, 1/2 for a centred one. A
        // region whose box differs between the postures (a vertical dock's crest region
        // that carries a site layer open and the crest alone on the disc) held at its
        // centre put, on a start-anchored dock, the open region's centre on the disc's
        // centre in the first frame, so the crest drew above the plate and slid into
        // place. Holding the anchored edge keeps the crest where the disc was from the
        // first frame, and the rest of the region comes in under the plate's clip. A
        // centred dock holds the centre, as before.
        const f = Math.min(1, Math.max(0, origin / local));
        const point = (b: Span) => toLocal(b.start + f * b.size);

        // The capsule's region holds no origin of its own: it rides the root's trailing
        // edge, as its plate does (capsule.css, THE BUD).
        const capsule = capsuleOf(root);
        for (const region of rigid) {
            if (region === capsule) continue;
            const to = target.get(region);
            const now = laid.get(region)!;
            const size = getSize(region, a);
            if (!to || !(size > 0)) continue;
            // The origin that holds the region's anchor point at its target box at scale
            // `s` (the region is rigid, so a translation carries all of it). A region that
            // painted nothing in that box (a foot the consumer yields on the disc,
            // `display: none`) has a zero rect at the viewport origin, and holding it there
            // drags it to the page's corner, outside the plate, for the first frames of an
            // open. It takes the root's own fixed point instead, like the layers: it lays
            // out where it rests and the plate's clip uncovers it.
            const held = to.size > 0 ? fixedPoint(point(to), point(now)) : null;
            region.style.setProperty(
                ORIGIN,
                percent((held === null ? origin : origin - held) - toLocal(now.start), size),
            );
            // An unscaled start holds the rest, and at scale 1 no origin moves the region,
            // so the first frame would paint the new posture's layout, a pad's difference
            // from the box it painted. The shift carries that difference out along the
            // scalar (shape.css).
            const was = boxes.get(region);
            if (target === end && was && was.size > 0) {
                region.style.setProperty(REGION_SHIFT, percent((was.start - now.start) / k, size));
            }
        }

        const layersSize = getSize(layers, a);
        if (layersSize > 0) {
            layers.style.setProperty(
                ORIGIN,
                percent(origin - toLocal(laid.get(layers)!.start), layersSize),
            );
        }

        // Each pane is shifted so that it paints its box at the end of the morph where it
        // is opaque. The leaving pane is opaque at the first frame, where it paints its
        // laid box, since the origins were just derived from that layout. The entering pane
        // of a collapse is opaque at the last frame, so its shift is read there: the pane
        // painted at the end scalar, with the origins now written. Its laid box is not used,
        // because the root's padding interpolates on the scalar and moves the layers
        // under their origin, so a pane's laid box at the start is not where it paints at
        // the end. The shift is written as a percentage of the pane's own box, as every
        // origin is: a `px` length is not zoom-neutral. Under an ancestor CSS `zoom`,
        // WebKit zooms a registered `<length>` custom property where it computes and
        // again where `translate` uses it, so the pane moved `k` times its shift (critique-7
        // D-1). A percentage resolves against the pane's laid box, which carries the zoom
        // once, in every engine.
        for (const pane of panes()) {
            const leaving = pane.classList.contains("is-leaving");
            const to = leaving ? boxes.get(pane) : end?.get(pane);
            const size = getSize(pane, a);
            if (!to || !(size > 0)) continue;
            const now = leaving
                ? laid.get(pane)
                : withOverrides([[root, "--dock-morph-t", "1"]], () => span(pane, a));
            if (!now) continue;
            pane.style.setProperty(PANE_SHIFT, percent((to.start - now.start) / k, size));
        }

        // THE RUN'S CLIP AT THE DOCK'S OWN PLATE. The run paints one box through the
        // morph: an entering run its rest, a leaving one the box it painted. The plate's
        // trailing edge moves with the root's (`reach` x (1 - s) inside the laid one) less
        // the capsule's bud and the opening gap, so the run's clip is the run's trailing
        // edge against the root's, read here, and the rest from the scalar (capsule.css).
        // A run past the plate's edge would paint in the gap and on the capsule.
        const run = expandedEl.value;
        if (capsule && run) {
            const rtl = a === "horizontal" && getComputedStyle(root).direction === "rtl";
            const runBox = span(run, a);
            const runEnd = rtl ? runBox.start : runBox.start + runBox.size;
            const rootEnd = rtl ? box.start : box.start + box.size;
            const reach = rtl ? origin : local - origin;
            const clip = (rtl ? rootEnd - runEnd : runEnd - rootEnd) / k;
            root.style.setProperty(CAPSULE_REACH, `${reach}px`);
            root.style.setProperty(CAPSULE_CLIP, `${clip}px`);
        }
        // A fold takes the seam's corner down the neck from the one the plate showed as it
        // armed (capsule.css), so an overflowing run's cut corner does not step to the rest.
        const seamCorner = firstCorner;
        firstCorner = null;
        if (capsule && collapsing && seamCorner) root.style.setProperty(CAPSULE_CORNER, seamCorner);
    }

    return { measure: () => capture(true), first, anchor, release, fade };
}
