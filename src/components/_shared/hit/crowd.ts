/**
 * Where a touch target ends beside a neighbour. Two compact controls 4px apart have 44px
 * areas that lie over each other, and the browser gives the overlap to whichever is later in
 * the page, the other's own paint included. No stacking order cures that, since an area
 * stacks with its control, so each area is measured against what stands near it and stops at
 * a neighbour's edge. The open space between two controls stays shared.
 *
 * It runs on a coarse pointer alone, where the areas are drawn, and reads only what a finger
 * can use. The areas on the screen are read once an area has come into view or left, or a
 * control or the box it stands in has changed size. As a finger goes down, which is before the
 * click is given to an element, only the areas within its reach are read again. Where the
 * controls share a layer the cost of a touch doesn't grow with the page. Where each stands in
 * a layer of its own (a table cell that cuts its overflow or is sticky), each neighbour needs a
 * hit test, and that does grow: 900 Buttons in sticky cells take 14ms a touch, against 1.5 in
 * one layer.
 */
const PRESSABLE =
    "a[href], button, input, select, textarea, summary, label, [role], [tabindex], [data-control-target]";
/** The roles a finger presses; the rest of `[role]` names regions, lists and text. */
const PRESSABLE_ROLE =
    /^(button|link|checkbox|radio|switch|slider|combobox|option|tab|textbox|spinbutton|(menu|tree)item\w*)$/;
const SIDES = ["top", "right", "bottom", "left"] as const;

/** How far from a finger an area can take its press: the widest half target, and a fingertip. */
const REACH = 64;

const areas = new Set<HTMLElement>();
const shown = new Set<HTMLElement>();
/** What has changed since the last reading. */
const stale = new Set<HTMLElement>();
let sizes: ResizeObserver | undefined;
let views: IntersectionObserver | undefined;
let query: MediaQueryList | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

const pointer = () =>
    typeof matchMedia === "function" &&
    typeof ResizeObserver === "function" &&
    typeof IntersectionObserver === "function"
        ? matchMedia("(pointer: coarse)")
        : undefined;

function isPressable(el: Element): boolean {
    const role = el.getAttribute("role");
    return !role || PRESSABLE_ROLE.test(role) || el.matches("button, input, select, textarea, a[href]");
}

const toward = (from: number, to: number) => from + Math.max(-2, Math.min(2, to - from));

/** Whether `other` is what a finger finds at a point, with every touch area looked through. */
function isOnTop(other: Element, x: number, y: number): boolean {
    const root = other.getRootNode() as Document | ShadowRoot;
    const at = root.elementsFromPoint(x, y).find((el) => el.localName !== "glass-hit");
    // Nothing is found outside the window: a neighbour there counts. So does one that lets the
    // pointer through to the box it stands in, as a disabled control does. One that a scroller
    // has cut off also leaves that box to be found, and doesn't count.
    return !at || other.contains(at) || (at.contains(other) && getComputedStyle(other).pointerEvents === "none");
}

/** A label that names this control hands it its press, and one that names nothing takes none. */
const isOwnLabel = (el: Element, control: Element): boolean => {
    if (el.localName !== "label") return false;
    const named = (el as HTMLLabelElement).control;
    return !named || control.contains(named);
};

/** Whether a finger could press `el` at all: one that is hidden or `inert` limits nothing. */
const isLive = (el: Element) => getComputedStyle(el).visibility !== "hidden" && !el.closest("[inert]");

/**
 * The nearest box that can be drawn over the page around it or cuts what is in it. Two controls
 * in one such box stand beside each other, and need no hit test: each of those makes the
 * browser walk every positioned box on the page.
 */
function layerOf(el: Element, known: Map<Element, Element | null>): Element | null {
    const met: Element[] = [];
    let layer: Element | null = null;
    for (let at: Element | null = el; at; at = at.parentElement) {
        const found = known.get(at);
        if (found !== undefined) {
            layer = found;
            break;
        }
        const { clipPath, overflowX, position, zIndex } = getComputedStyle(at);
        const isCut = overflowX !== "visible";
        // A control's own overflow, as every field has, cuts what is in the control and not the
        // control, so its answer isn't kept for what is in it.
        if (at !== el || !isCut) met.push(at);
        const cuts = at !== el && isCut;
        // A clip cuts the control that wears it too, down to nothing at times.
        if (cuts || clipPath !== "none" || zIndex !== "auto" || /^(absolute|fixed|sticky)$/.test(position)) {
            layer = at;
            break;
        }
    }
    for (const one of met) known.set(one, layer);
    return layer;
}

function measure(some: Iterable<HTMLElement>): void {
    const read = [...some];
    if (!read.length) return;
    // Everything is read, and then only the limits that differ are written, so a touch where
    // nothing has moved writes nothing and costs the page no new style or layout.
    const near = new Map<Node, { el: Element; box: DOMRect }[]>();
    // Only what stands round the areas being read can limit one, on a page of any length.
    const boxes = read.map((area) => area.parentElement?.getBoundingClientRect()).filter((box) => box?.width);
    const west = Math.min(...boxes.map((box) => box!.left)) - REACH;
    const east = Math.max(...boxes.map((box) => box!.right)) + REACH;
    const north = Math.min(...boxes.map((box) => box!.top)) - REACH;
    const south = Math.max(...boxes.map((box) => box!.bottom)) + REACH;
    const isRound = (b: DOMRect) => b.right > west && b.left < east && b.bottom > north && b.top < south;
    const layers = new Map<Element, Element | null>();
    const limits: [HTMLElement, number[]][] = [];
    for (const area of read) {
        const control = area.parentElement;
        if (!control || !area.isConnected) continue;
        const box = control.getBoundingClientRect();
        if (!box.width || !box.height) continue;
        // A page drawn at a scale (a slide) has its own px inside it.
        const scale = control.offsetWidth ? box.width / control.offsetWidth : 1;
        const target = parseFloat(getComputedStyle(area).scrollMarginTop) * scale || 0;
        const wide = Math.max(0, (target - box.width) / 2);
        const tall = Math.max(0, (target - box.height) / 2);
        const limit = [Infinity, Infinity, Infinity, Infinity];
        limits.push([area, limit]);
        if (!wide && !tall) continue;

        const root = control.getRootNode();
        let others = near.get(root);
        if (!others) {
            others = [...(root as Document | ShadowRoot).querySelectorAll(PRESSABLE)]
                .map((el) => ({ el, box: el.getBoundingClientRect() }))
                .filter(({ el, box: b }) => isRound(b) && isPressable(el));
            near.set(root, others);
        }
        for (const { el, box: b } of others) {
            const l = Math.max(b.left, box.left - wide);
            const r = Math.min(b.right, box.right + wide);
            const t = Math.max(b.top, box.top - tall);
            const d = Math.min(b.bottom, box.bottom + tall);
            if (l >= r || t >= d || control.contains(el) || el.contains(control)) continue;
            // A control standing on this one, or one this stands on, is not beside it.
            const under = b.left <= box.left && b.right >= box.right && b.top <= box.top && b.bottom >= box.bottom;
            const within = b.left >= box.left && b.right <= box.right && b.top >= box.top && b.bottom <= box.bottom;
            if (under || within || isOwnLabel(el, control) || !isLive(el)) continue;
            // Asked 2px into the neighbour, since a strip under a pixel is not hit reliably.
            const x = toward((l + r) / 2, b.left + b.width / 2);
            const y = toward((t + d) / 2, b.top + b.height / 2);
            if (layerOf(el, layers) !== layerOf(control, layers) && !isOnTop(el, x, y)) continue;
            // Cut the one side on which the two stand furthest apart.
            const gaps = [box.top - b.bottom, b.left - box.right, b.top - box.bottom, box.left - b.right];
            const side = gaps.indexOf(Math.max(...gaps));
            // Less a pixel, which the engine may round to either side of the edge.
            limit[side] = Math.min(limit[side]!, Math.max(0, gaps[side]! - 1) / scale);
        }
    }
    for (const [area, limit] of limits) {
        const holder = (area.hasAttribute("data-shared") && area.parentElement) || area;
        SIDES.forEach((side, i) => {
            const name = `--_hit-${side}`;
            const value = Number.isFinite(limit[i]) ? `${-limit[i]!}px` : "";
            if (holder.style.getPropertyValue(name) !== value) holder.style.setProperty(name, value);
        });
    }
}

/** Once a run of changes (an opening panel, a scroll) has settled, and not on each of its frames. */
function soon(changed: Iterable<HTMLElement>): void {
    for (const area of changed) stale.add(area);
    clearTimeout(timer);
    timer = setTimeout(() => {
        measure([...stale].filter((area) => shown.has(area)));
        stale.clear();
    }, 80);
}

function onView(entries: IntersectionObserverEntry[]): void {
    const come: HTMLElement[] = [];
    for (const { target, isIntersecting } of entries) {
        const area = target.querySelector<HTMLElement>(":scope > glass-hit");
        if (!area) continue;
        if (!isIntersecting) shown.delete(area);
        else if (!shown.has(area)) {
            shown.add(area);
            come.push(area);
        }
    }
    if (come.length) soon(come);
}

function onTouch(event: TouchEvent): void {
    const fingers = [...(event.changedTouches ?? [])];
    measure(
        [...shown].filter((area) => {
            const control = area.parentElement;
            if (!control) return false;
            const box = control.getBoundingClientRect();
            const reach = REACH * Math.max(1, control.offsetWidth ? box.width / control.offsetWidth : 1);
            return fingers.some(
                ({ clientX: x, clientY: y }) =>
                    x > box.left - reach && x < box.right + reach && y > box.top - reach && y < box.bottom + reach,
            );
        }),
    );
}

function watch(area: HTMLElement): void {
    const control = area.parentElement;
    if (!sizes || !views || !control) return;
    views.observe(control);
    // In a task of its own: a control can arrive inside another observer's delivery (a tab strip
    // that folds to its Select), and a box around it observed there is reported as a loop.
    setTimeout(() => {
        if (!areas.has(area)) return;
        sizes?.observe(control);
        if (control.parentElement) sizes?.observe(control.parentElement);
    });
}

function start(): void {
    if (sizes || !areas.size || !pointer()?.matches) return;
    // A control that has changed size may stand nearer to any of the others on the screen.
    sizes = new ResizeObserver(() => soon(shown));
    views = new IntersectionObserver(onView);
    for (const area of areas) watch(area);
    addEventListener("touchstart", onTouch, { capture: true, passive: true });
}

function stop(): void {
    sizes?.disconnect();
    views?.disconnect();
    sizes = views = undefined;
    shown.clear();
    stale.clear();
    clearTimeout(timer);
    removeEventListener("touchstart", onTouch, { capture: true });
}

function onPointer(): void {
    if (query?.matches) start();
    else stop();
}

/** Keeps `area` off its neighbours until the returned function is called. */
export function joinCrowd(area: HTMLElement): () => void {
    areas.add(area);
    // One listener for the page's life: a mouse can be put down for a finger at any time.
    if (!query && (query = pointer())) query.addEventListener?.("change", onPointer);
    const control = area.parentElement;
    if (sizes) watch(area);
    else start();
    return () => {
        areas.delete(area);
        shown.delete(area);
        stale.delete(area);
        if (control) {
            views?.unobserve(control);
            sizes?.unobserve(control);
        }
        if (areas.size) {
            if (sizes) soon(shown);
            return;
        }
        stop();
    };
}
