import { onScopeDispose, watch, type Ref } from "vue";

type Axis = "horizontal" | "vertical";

/** The axis across `a`: the dock's cross axis when `a` is its morph axis. */
const crossOf = (a: Axis): Axis => (a === "vertical" ? "horizontal" : "vertical");

/** Both axes of one box: `main` on the morph axis, `cross` across it. */
export type DockAxes = { main: number; cross: number };

function getSize(el: HTMLElement, axis: Axis): number {
    // Endpoints are layout border boxes. `getBoundingClientRect()` includes the dock's
    // live scale and can expose one stale transformed frame as the morph flag clears.
    return axis === "vertical" ? el.offsetHeight : el.offsetWidth;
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
 * CHROME, the root less its pane. `chrome` is the posture's own, read at rest; the
 * difference is added to the pane's end margin and the root laid out again, so a
 * content-sized root grows by it while a root the host constrains or stretches does not.
 */
function restSize(
    root: HTMLElement,
    pane: HTMLElement,
    other: HTMLElement,
    axis: Axis,
    chrome: number | null,
): DockAxes {
    const margin = axis === "vertical" ? "margin-block-end" : "margin-inline-end";
    const cross = crossOf(axis);
    // Both axes in one override window: the cross size costs no further layout. The
    // chrome correction is the morph axis's alone (the cross padding is pinned in both
    // postures, morph.css), and the end margin it sets moves nothing across.
    const both = (): DockAxes => ({ main: getSize(root, axis), cross: getSize(root, cross) });
    return withOverrides(
        [
            [root, "--dock-expanded-px", "initial"],
            [root, "--dock-expanded-cross-px", "initial"],
            [pane, "position", "relative"],
            [pane, "inset", "auto"],
            [other, "position", "absolute"],
        ],
        () => {
            const size = both();
            if (chrome === null) return size;
            const delta = chrome - (size.main - getSize(pane, axis));
            if (Math.abs(delta) < 0.5) return size;
            const base = Number.parseFloat(getComputedStyle(pane).getPropertyValue(margin)) || 0;
            return withOverrides([[pane, margin, `${base + delta}px`]], both);
        },
    );
}

export interface UseDockExpandedSizeOptions {
    rootEl: Ref<HTMLElement | null>;
    contentEl: Ref<HTMLElement | null>;
    expandedEl: Ref<HTMLElement | null>;
    collapsedEl: Ref<HTMLElement | null>;
    axis: Ref<Axis>;
}

/**
 * The expanded plate changed size at rest (its content, or a host width class): the
 * last published expanded box and the new one, on both axes. The measure has already
 * pinned the morph's first boxes to what the frame before painted, so the handler arms
 * the morph and calls `anchor`.
 */
export type DockExpandedResizeHandler = (from: DockAxes, to: DockAxes) => void;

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
     * Register the handler for an expanded dock whose own box changes size (GS-03, the
     * growing rule): a capture that finds the expanded endpoint moved while the dock
     * rests expanded, or while a resize morph runs, calls it. `null` unregisters.
     */
    onExpandedResize: (handler: DockExpandedResizeHandler | null) => void;
}

type Span = { start: number; size: number };
type Rect = { left: number; top: number; width: number; height: number };

function rectOf(el: Element): Rect {
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
}

function spanOf(r: Rect, axis: Axis): Span {
    return axis === "vertical" ? { start: r.top, size: r.height } : { start: r.left, size: r.width };
}

function span(el: Element, axis: Axis): Span {
    return spanOf(rectOf(el), axis);
}

/** The boxes `first` reads, keyed by element: what the frame before the morph painted. */
type FirstBoxes = Map<Element, Rect>;

/** The per-axis custom properties `anchor` writes: the morph axis, then the cross. */
const AXIS_VARS = [
    { origin: "--dock-morph-origin", shift: "--dock-pane-shift" },
    { origin: "--dock-cross-origin", shift: "--dock-pane-shift-cross" },
] as const;

/**
 * Measure the dock's two endpoints, `--dock-expanded-px` and `--dock-collapsed-px`.
 *
 * An endpoint is the root's box at rest in its posture, laid out from the live DOM on
 * every capture (`restSize`). Nothing is latched but each posture's chrome, the root
 * less its pane, read only from a root at rest in that posture (no `[data-morphing]`).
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
 * its parent (the host constraint), the layers, both panes or any pane's direct child,
 * on a MutationObserver record in either pane, on a window resize (in the resize step,
 * before the frame's layout), and once fonts are ready.
 */
export function useDockExpandedSize(
    options: UseDockExpandedSizeOptions,
): UseDockExpandedSizeReturn {
    const { rootEl, contentEl, expandedEl, collapsedEl, axis } = options;
    let observer: ResizeObserver | null = null;
    let mutations: MutationObserver | null = null;
    let expandedChrome: number | null = null;
    let collapsedChrome: number | null = null;
    let collapsedPx: number | null = null;
    let collapsedCross: number | null = null;
    /* The last expanded endpoint published, both axes, and the boxes the root and its
       rigid regions rest at with it (each with the host's box, so a host that moved
       since moves them too). A resize morph starts from these. */
    let lastExpanded: DockAxes | null = null;
    let lastPostureExpanded = false;
    let restBoxes: { host: Rect | null; boxes: FirstBoxes } | null = null;
    let resizeHandler: DockExpandedResizeHandler | null = null;
    /* The boxes the frame before the morph painted (`first`), consumed by `anchor`. */
    let firstBoxes: FirstBoxes | null = null;
    let disposed = false;

    /** `arming`: the posture morph's own read as it arms, never a resize. */
    function capture(arming = false): void {
        const root = rootEl.value;
        const full = expandedEl.value;
        const summary = collapsedEl.value;
        if (!root || !contentEl.value || !full || !summary) return;

        const a = axis.value;
        const expanded = full.classList.contains("is-active");
        // At rest the root is laid out in its own posture, so that posture's endpoint is
        // the root's box as it stands: `restSize` would set overrides that change nothing
        // and force the page through two more layouts to read the same number. A capture
        // runs on every content change in either pane (a dashboard's section label as it
        // scrolls), so only the other posture's endpoint pays for the overrides (U/B7d M1).
        const resting = !root.hasAttribute("data-morphing");
        const rootNow = resting ? getSize(root, a) : 0;
        if (resting) {
            const chrome = rootNow - getSize(expanded ? full : summary, a);
            if (expanded) expandedChrome = chrome;
            else collapsedChrome = chrome;
        }

        const c = crossOf(a);
        const rootNowBoth = (): DockAxes => ({ main: rootNow, cross: getSize(root, c) });
        // [U/OW-R2 RG-F2] A COLLAPSE ARM KEEPS THE EXPANDED BOX IT IS LEAVING. The arm
        // runs after the posture class has flipped to `.collapsed` and before
        // `[data-morphing]` is set, and a consumer that yields its open-only content on
        // `.collapsed:not([data-morphing])` (atlas's site dock: the run, the site layer and
        // the foot go `display: none`) lays the expanded pane out empty in exactly that
        // window. The re-read gave 44 px for a 583 px vertical dock, so the morph started on a
        // unit scale, every origin fell back to the centre, and the plate shrank toward
        // the dock's middle with the crest riding down to y 300. The expanded box is the
        // one the last capture in the expanded posture published (at rest, or the
        // expand's own arm on a reversal): every content change while expanded already
        // re-captures, so it is current.
        const keepExpanded = arming && !expanded && lastPostureExpanded && lastExpanded;
        const expandedBox =
            resting && expanded
                ? rootNowBoth()
                : keepExpanded
                  ? { ...lastExpanded! }
                  : keepScroll(full, () => restSize(root, full, summary, a, expandedChrome));
        if (!expanded) {
            const box = resting
                ? rootNowBoth()
                : keepScroll(full, () => restSize(root, summary, full, a, collapsedChrome));
            collapsedPx = box.main;
            collapsedCross = box.cross;
        }
        const expandedPx = expandedBox.main;
        if (expandedPx <= 0) return;

        /* THE GROWING RULE (GS-03): an expanded plate whose own box moves (a page that
           changes a label's width or a seat count, a host width class) morphs to it on
           the dock spring, from the box the frame before painted. Only while the dock
           rests expanded or is already in such a morph: a posture morph reads its live
           endpoints itself. */
        const mode = root.getAttribute("data-morphing");
        const previous = lastExpanded;
        const wasExpanded = lastPostureExpanded;
        lastExpanded = { ...expandedBox };
        lastPostureExpanded = expanded;
        if (
            !arming &&
            expanded &&
            wasExpanded &&
            resizeHandler &&
            previous &&
            (resting || mode === "resize") &&
            (Math.abs(previous.main - expandedBox.main) > 0.5 ||
                Math.abs(previous.cross - expandedBox.cross) > 0.5)
        ) {
            firstBoxes = resting ? shiftedRestBoxes(root) : null;
            if (!resting) first();
            writeEndpoints(root, expandedBox);
            resizeHandler(previous, { ...expandedBox });
            // Reduced motion arms no morph: the box is at its rest already.
            if (!root.hasAttribute("data-morphing")) recordRest(root);
            return;
        }
        writeEndpoints(root, expandedBox);
        if (resting && expanded) recordRest(root);
    }

    /* AN UNCHANGED ENDPOINT IS NOT WRITTEN (U/ST G-08, PERF fix 5). A capture runs on
       every content change in either pane (a section label as the page scrolls), and
       most of them measure the same box: re-setting the same value was a style write
       on the dock root per change, with nothing moving. */
    function put(root: HTMLElement, name: string, value: string): void {
        if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
    }

    function writeEndpoints(root: HTMLElement, expandedBox: DockAxes): void {
        if (collapsedPx !== null && collapsedPx > 0) {
            put(root, "--dock-collapsed-px", `${collapsedPx}px`);
        }
        if (collapsedCross !== null && collapsedCross > 0) {
            put(root, "--dock-collapsed-cross-px", `${collapsedCross}px`);
        }
        put(root, "--dock-expanded-px", `${Math.max(expandedBox.main, collapsedPx ?? 0)}px`);
        if (expandedBox.cross > 0) {
            put(
                root,
                "--dock-expanded-cross-px",
                `${Math.max(expandedBox.cross, collapsedCross ?? 0)}px`,
            );
        }
    }

    /** Record the boxes the root and its rigid regions rest at, with the host's. */
    function recordRest(root: HTMLElement): void {
        const host = root.parentElement;
        restBoxes = {
            host: host ? rectOf(host) : null,
            boxes: new Map([root, ...rigidRegions(root)].map((el) => [el, rectOf(el)] as const)),
        };
    }

    /** The recorded rest boxes, moved by however far the host moved since. */
    function shiftedRestBoxes(root: HTMLElement): FirstBoxes | null {
        if (!restBoxes) return null;
        const host = root.parentElement;
        const now = host && restBoxes.host ? rectOf(host) : null;
        const dx = now && restBoxes.host ? now.left - restBoxes.host.left : 0;
        const dy = now && restBoxes.host ? now.top - restBoxes.host.top : 0;
        return new Map(
            [...restBoxes.boxes].map(
                ([el, r]) => [el, { ...r, left: r.left + dx, top: r.top + dy }] as const,
            ),
        );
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
        for (const pane of panes) {
            for (const child of pane?.children ?? []) observer.observe(child);
        }
    }

    function attach(): void {
        observer?.disconnect();
        observer = null;
        mutations?.disconnect();
        mutations = null;
        if (!rootEl.value) return;
        if (typeof ResizeObserver !== "undefined") {
            observer = new ResizeObserver(() => capture());
            observe();
        }
        if (typeof MutationObserver !== "undefined") {
            // A pane's content changed: re-observe its children. With an observer, the
            // re-observe IS the capture: every target's initial delivery runs after this
            // frame's layout and before its paint. A capture here, in the microtask, read a
            // layout the patch had just dirtied, so it forced one inside the scroll: the phone
            // bar's Sections cell changes on each section crossing (glass `getSize` was the top
            // self-time function of the /sci phone scroll walk, 107 ms; U/B8 PF). Without an
            // observer the microtask is the last moment before paint, so it captures.
            mutations = new MutationObserver(() => {
                observe();
                if (!observer) capture();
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

    const onResize = () => capture();
    if (typeof window !== "undefined") window.addEventListener("resize", onResize);

    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    if (fonts) void fonts.ready.then(() => !disposed && capture());

    onScopeDispose(() => {
        disposed = true;
        observer?.disconnect();
        observer = null;
        mutations?.disconnect();
        mutations = null;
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
    function rigidRegions(root: HTMLElement): HTMLElement[] {
        return [...root.querySelectorAll<HTMLElement>(":scope > .dock-controls > .dock-persistent")];
    }

    function panes(): HTMLElement[] {
        return [expandedEl.value, collapsedEl.value].filter((el): el is HTMLElement => !!el);
    }

    function first(): void {
        const root = rootEl.value;
        if (!root) return;
        firstBoxes = new Map(
            [root, ...rigidRegions(root), ...panes()].map((el) => [el, rectOf(el)] as const),
        );
    }

    function release(): void {
        const root = rootEl.value;
        if (!root) return;
        for (const { origin, shift } of AXIS_VARS) {
            for (const el of [root, ...rigidRegions(root), contentEl.value]) el?.style.removeProperty(origin);
            for (const pane of panes()) pane.style.removeProperty(shift);
        }
        // At settle (the flag already cleared) an expanded dock records the boxes it now
        // rests at, the start of its next resize morph.
        if (!root.hasAttribute("data-morphing") && expandedEl.value?.classList.contains("is-active")) {
            recordRest(root);
        }
    }

    /*
     * GS-03: the morph runs on BOTH axes. The cross axis takes the same derivation as the
     * morph axis, with its own origin and pane shift: a dock whose cross size differs
     * between the two boxes (a vertical dock whose open face carries labels, a page whose seat
     * count changes the column) grows across from its anchored edge too.
     */
    function anchor(): void {
        const root = rootEl.value;
        const layers = contentEl.value;
        const boxes = firstBoxes;
        firstBoxes = null;
        release();
        if (!root || !layers || !boxes || !boxes.get(root)) return;

        const rigid = rigidRegions(root);
        const unscaled = [root, ...rigid, layers].map((el) => [el, "scale", "none"] as const);
        const read = () =>
            new Map([root, ...rigid, layers, ...panes()].map((el) => [el, rectOf(el)] as const));
        // The laid-out boxes: the root's and the regions' morph scale lifted, in one task.
        const laid = withOverrides(unscaled, read);
        const paintedRoot = rectOf(root);
        const collapsing = !expandedEl.value?.classList.contains("is-active");
        const unit = (s: number) => Math.abs(1 - s) < 1e-4;
        const scaleOn = (a: Axis) => spanOf(paintedRoot, a).size / spanOf(laid.get(root)!, a).size;
        const main = axis.value;
        const axes = [main, crossOf(main)] as const;
        // The cross axis morphs only when its two boxes differ; otherwise its scale is 1
        // at both ends and needs no rest read (an expand pays no extra layout).
        const crossVaries = (): boolean => {
            const st = root.style;
            const from = root.getAttribute("data-morphing") === "resize"
                ? "--dock-resize-from-cross-px"
                : "--dock-collapsed-cross-px";
            const e = Number.parseFloat(st.getPropertyValue("--dock-expanded-cross-px"));
            const f = Number.parseFloat(st.getPropertyValue(from));
            return Number.isFinite(e) && Number.isFinite(f) && Math.abs(e - f) > 0.5;
        };
        // The rest boxes, read once for both axes when any axis needs them.
        const end =
            collapsing || unit(scaleOn(main)) || (crossVaries() && unit(scaleOn(axes[1])))
                ? withOverrides(
                      [
                          ...unscaled,
                          [root, "--dock-expanded-px", "initial"],
                          [root, "--dock-expanded-cross-px", "initial"],
                          [root, "--dock-morph-t", "1"],
                      ],
                      read,
                  )
                : null;
        const ctx = { root, layers, rigid, boxes, laid, end };
        // Origins first, on both axes; the entering pane's end box is read after them,
        // painted at the end scalar with every origin written (O-110).
        const shifts = axes.map((a, index) => anchorAxis(a, AXIS_VARS[index]!, ctx));
        const paneEnd = new Map<Element, Rect>();
        if (end) {
            for (const pane of panes()) {
                if (!pane.classList.contains("is-leaving")) {
                    paneEnd.set(pane, withOverrides([[root, "--dock-morph-t", "1"]], () => rectOf(pane)));
                }
            }
        }
        for (const shift of shifts) shift?.(paneEnd, collapsing);
    }

    function anchorAxis(
        a: Axis,
        vars: (typeof AXIS_VARS)[number],
        ctx: {
            root: HTMLElement;
            layers: HTMLElement;
            rigid: HTMLElement[];
            boxes: FirstBoxes;
            laid: Map<Element, Rect>;
            end: Map<Element, Rect> | null;
        },
    ): ((paneEnd: Map<Element, Rect>, collapsing: boolean) => void) | null {
        const { root, layers, rigid, boxes, laid, end } = ctx;
        const at = (map: Map<Element, Rect>, el: Element): Span | undefined => {
            const r = map.get(el);
            return r ? spanOf(r, a) : undefined;
        };
        const box = at(laid, root)!;
        const painted = span(root, a);
        const local = getSize(root, a);
        // Viewport px per root-local px (an ancestor's transform).
        const k = box.size / local;
        if (!(k > 0)) return null;
        const unit = (s: number) => Math.abs(1 - s) < 1e-4;

        const startScale = painted.size / box.size;
        let s = startScale;
        // The end the origins hold: the first boxes, or for an unscaled start the rest.
        let target: Map<Element, Rect> = boxes;
        if (end && unit(s)) {
            target = end;
            s = at(end, root)!.size / box.size;
        }
        if (!Number.isFinite(s)) return null;

        const toLocal = (viewport: number) => (viewport - box.start) / k;
        const fixedPoint = (to: number, from: number) => (unit(s) ? null : (to - from) / (1 - s));
        // The root's origin, root-local; a no-op scale takes any (the centre).
        const origin = fixedPoint(toLocal(at(target, root)!.start), 0) ?? local / 2;
        const percent = (px: number, size: number) => `${(px / size) * 100}%`;
        root.style.setProperty(vars.origin, percent(origin, local));

        // [U/OW-R2 RG-F2] THE POINT A REGION HOLDS is the root's own anchor, read as a
        // fraction of the root: 0 for a dock pinned at its start, 1 at its end, ½ for a
        // centred one. A region whose box differs between the two postures (a vertical
        // dock's crest region carries the site layer when open and the crest alone on the disc)
        // was held at its CENTRE, so on a start-anchored vertical dock its first open frame put
        // the 169 px region's centre on the 44 px disc's centre: the crest drew 62 px
        // above the plate and slid down into place. Holding the anchored edge keeps the
        // crest end where the disc was from frame 0 and lets the rest of the region come
        // in under the plate's clip. A centred dock keeps the centre hold, unchanged.
        const f = Math.min(1, Math.max(0, origin / local));
        const point = (b: Span) => toLocal(b.start + f * b.size);

        for (const region of rigid) {
            const to = at(target, region);
            const now = at(laid, region)!;
            const size = getSize(region, a);
            if (!to || !(size > 0)) continue;
            // The origin that holds the region's anchor point at its target box at scale
            // `s` (the region is rigid, so a translation carries all of it). A region that
            // painted nothing in that box (a foot the consumer yields on the disc,
            // `display: none`) has a zero rect at the viewport origin, and holding it
            // there dragged the dock's foot to the page's top-left corner, outside the
            // plate, for the first frames of an open (U/OW-R2 RG-F2). It takes the root's
            // own fixed point instead, like the layers: it lays out where it rests and
            // the plate's clip uncovers it.
            const toBox = target.get(region)!;
            const painted = toBox.width > 0 && toBox.height > 0;
            const held = painted ? fixedPoint(point(to), point(now)) : null;
            region.style.setProperty(
                vars.origin,
                percent((held === null ? origin : origin - held) - toLocal(now.start), size),
            );
        }

        const layersSize = getSize(layers, a);
        if (layersSize > 0) {
            layers.style.setProperty(
                vars.origin,
                percent(origin - toLocal(at(laid, layers)!.start), layersSize),
            );
        }

        // Each pane is shifted so that it paints its box at the end of the morph where it
        // is opaque. The leaving pane is opaque at the first frame, where it paints its
        // laid box, since the origins were just derived from that layout. The entering pane
        // of a collapse (or of any unscaled start) is opaque at the last frame, so its
        // shift is read there: the pane painted at the end scalar, with every origin
        // written. The shift is a percentage of the pane's own box, as every origin is: a
        // `px` length is not zoom-neutral (critique-7 D-1).
        return (paneEnd, collapsing) => {
            for (const pane of panes()) {
                const leaving = pane.classList.contains("is-leaving");
                if (!leaving && !collapsing && !(end && unit(startScale))) continue;
                const to = leaving ? at(boxes, pane) : end ? at(end, pane) : undefined;
                const size = getSize(pane, a);
                if (!to || !(size > 0)) continue;
                const now = leaving ? at(laid, pane) : at(paneEnd, pane);
                if (!now) continue;
                pane.style.setProperty(vars.shift, percent((to.start - now.start) / k, size));
            }
        };
    }

    return {
        measure: () => capture(true),
        first,
        anchor,
        release,
        onExpandedResize: (handler) => {
            resizeHandler = handler;
        },
    };
}
