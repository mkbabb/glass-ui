// useScrollLatch: the two-way scroll latch, headless.
//
// A unit has two resting states, in and out, and nothing between. The scroll chooses
// which; a motion of the site's own (or `v-latch`'s) carries the unit between them.
//
//   It comes in from the foot once a quarter of it is in view, or a quarter of the
//   root's height for a unit taller than the root.
//   It comes in from the top once it reaches `line` px (64 by default) under the root's
//   top `inset`, the height of a bar stuck there.
//   It goes out once it is wholly out of the root below the inset, by either edge. With
//   `upward: false` only the foot sends it out, and a unit met again on the way up is
//   already in.
//   `foot`, the height of a bar stuck at the root's foot, takes that much off the foot as
//   `inset` does off the top: a unit under the bar is out of view. A quarter of the root's
//   height is still counted from the root's own foot.
//   At the first reading a unit anywhere in the root, under the inset too, is in at
//   once, and any other is out, waiting for its arrival.
//   A unit that takes the focus while it is out comes in where it is, and a unit that
//   holds the focus does not go out, so a focused control is never hidden. A unit the
//   site holds (`held`) is kept in the same way, and read again when the hold changes.
//
// TWO OBSERVERS A ROOT. An IntersectionObserver holds one root margin, and these lines
// need two, so a root keeps two, each shared by every unit in it. The EDGE observer
// (its margins the inset and the foot; ratios 0 and a quarter) sends a unit out at 0 and brings
// one in from the foot at a quarter of itself; a unit that straddles its top waits for
// the line. The LINE observer (its top margin the inset and the line, its bottom margin
// a quarter of the root) brings a unit in as it meets that band: from the top at the
// line, from the foot at a quarter of the root's height. Its exits change nothing. The
// two report in separate callbacks, so a frame's flips are told together on the next
// frame, with each sibling's place among those that came in with it. In a
// root too short for the band (under (inset + line) / 0.75 tall, or under four times the
// foot) a unit comes in as soon as any of it shows between the two bars. No scroll listener runs, and nothing is read
// or written on a frame where no unit flips. A root hears `focusin` while it has units.
//
// Each `observe` is a unit of its own, with its own state and listener, so an element
// watched twice (by `v-latch` and by a site's own listener) is told twice. A listener
// that throws is reported, and the others are still told.
//
// A root's options belong to the root. Each call sets the options it passes, over those
// an earlier call set; a call with none reads the latch as it is. When the scope of a
// call that set options ends, the root goes back to what the calls still mounted set, and
// to the defaults when none is. `v-latch`, and `observe` on a call without `root`, find
// the nearest root set up by `useScrollLatch({ root })` among the element's ancestors,
// and otherwise the viewport's.
import { getCurrentScope, isRef, onScopeDispose, toValue, watch, type MaybeRefOrGetter } from "vue";

/** A unit's resting state. */
export type ScrollLatchState = "in" | "out";
/** An edge of the root: `start` the top, `end` the foot. */
export type ScrollLatchEdge = "start" | "end";

export interface ScrollLatchOptions {
    /** The scrolling element whose units this latch watches. The viewport when absent. */
    root?: MaybeRefOrGetter<Element | null | undefined>;
    /** The height of a bar stuck at the root's top, in px. Default 0. */
    inset?: MaybeRefOrGetter<number>;
    /** The height of a bar stuck at the root's foot, in px. Default 0. */
    foot?: MaybeRefOrGetter<number>;
    /** How far under the inset a unit comes before it comes in from the top, in px.
     *  Default 64. */
    line?: MaybeRefOrGetter<number>;
    /** Whether a unit that leaves by the top goes out and comes in again from the top.
     *  Default true. */
    upward?: MaybeRefOrGetter<boolean>;
}

/** One flip of one unit. */
export interface ScrollLatchFlip {
    readonly state: ScrollLatchState;
    /** The edge the unit comes in by, or the one it left by. */
    readonly from: ScrollLatchEdge;
    /** The unit's first reading: nothing moves. */
    readonly first: boolean;
    /** The unit's place, in reading order, among its siblings that come in with it. */
    readonly step: number;
    /** For a unit that comes in, how far in px it can move toward the edge it came in by
     *  and still show: a motion that starts farther out takes it out of view, and out
     *  again. 0 otherwise. */
    readonly room: number;
}

export type ScrollLatchListener = (flip: ScrollLatchFlip) => void;

export interface ScrollLatch {
    /** Watch `el`. `listener` runs once for its first reading and once for each flip after.
     *  Returns the stop. Units watched here also stop with the scope that made the latch.
     *
     *  `held`: while it is true the unit stays in, as a unit that holds the focus does (a
     *  figure with a pinned card, an open menu or a drag under way). Taken while the unit
     *  is out, it brings the unit in once any of it shows. When it turns false the unit is
     *  read again, so one wholly out of view goes out then and arrives with its siblings. */
    observe: (el: Element, listener: ScrollLatchListener, options?: { held?: MaybeRefOrGetter<boolean> }) => () => void;
}

const QUARTER = 0.25;
const DEFAULT_LINE = 64;

/** What one observer read of one unit, in viewport px: the unit's top and bottom, the
 *  top and bottom of that observer's root rectangle, its margins applied, and the root's
 *  foot less the bar stuck there. */
export interface LatchSignal {
    readonly observer: "edge" | "line";
    readonly intersecting: boolean;
    readonly ratio: number;
    readonly top: number;
    readonly bottom: number;
    readonly rootTop: number;
    readonly rootBottom: number;
    readonly rootFoot: number;
}

/** A unit's latched state, `null` before its first reading. */
export interface LatchUnit {
    readonly state: ScrollLatchState | null;
    readonly from: ScrollLatchEdge;
}

export interface LatchRules {
    readonly inset: number;
    readonly foot: number;
    readonly line: number;
    readonly upward: boolean;
}

export interface LatchStep {
    readonly state: ScrollLatchState;
    readonly from: ScrollLatchEdge;
    readonly first: boolean;
    readonly room: number;
}

/** The edge a unit straddles or lies past: the line under the inset, for either observer,
 *  or the root's foot, less its bar. Anywhere else, as after a jump, it keeps the edge it went out by,
 *  the one it travels back from. */
function sideOf(signal: LatchSignal, was: ScrollLatchEdge, insetLine: number): ScrollLatchEdge {
    if (signal.top < insetLine) return "start";
    if (signal.observer === "edge" && signal.bottom > signal.rootBottom) return "end";
    return was;
}

/**
 * The latch as a pure function: a unit's next state for one signal, or null where the
 * signal flips nothing. The first reading comes from the edge observer alone.
 */
export function latchNext(unit: LatchUnit, signal: LatchSignal, rules: LatchRules): LatchStep | null {
    // The line under the inset: the edge observer's top, and the line observer's less the line.
    const insetLine = signal.observer === "line" ? signal.rootTop - rules.line : signal.rootTop;
    const side = sideOf(signal, unit.from, insetLine);
    // From the top, the unit's foot to the line under the inset; from the foot, its top to
    // the root's foot.
    const come = (): LatchStep => ({
        state: "in",
        from: side,
        first: false,
        room: Math.max(0, side === "start" ? signal.bottom - insetLine : signal.rootFoot - signal.top),
    });
    // The band can reach under a tall foot bar: a unit there shows nothing yet.
    if (signal.observer === "line")
        return unit.state === "out" && signal.intersecting && signal.top < signal.rootFoot ? come() : null;
    if (unit.state === null) {
        // A unit that only touches the root's edge shows nothing of itself.
        const seen = signal.intersecting && signal.ratio > 0;
        const above = side === "start" && !seen;
        const held = seen || (above && (signal.bottom > signal.rootTop - rules.inset || !rules.upward));
        return { state: held ? "in" : "out", from: side, first: true, room: 0 };
    }
    if (!signal.intersecting) {
        if (unit.state !== "in" || (side === "start" && !rules.upward)) return null;
        return { state: "out", from: side, first: false, room: 0 };
    }
    if (unit.state !== "out") return null;
    const height = signal.rootBottom - signal.rootTop + rules.inset + rules.foot;
    const banded = rules.inset + rules.line < (1 - QUARTER) * height && rules.foot < QUARTER * height;
    return !banded || (signal.top >= signal.rootTop && signal.ratio >= QUARTER) ? come() : null;
}

/** Each unit's place in reading order among the units of its parent in `units`. */
export function latchSteps(units: readonly Element[]): Map<Element, number> {
    const groups = new Map<Node | null, Element[]>();
    for (const el of units) {
        const group = groups.get(el.parentNode);
        if (group) group.push(el);
        else groups.set(el.parentNode, [el]);
    }
    const steps = new Map<Element, number>();
    for (const group of groups.values()) {
        group.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        group.forEach((el, i) => steps.set(el, i));
    }
    return steps;
}

interface Unit {
    state: ScrollLatchState | null;
    from: ScrollLatchEdge;
    /** The state the listener was last told, `null` before its first reading. */
    told: ScrollLatchState | null;
    listener: ScrollLatchListener;
    /** Whether the site holds the unit in. */
    held: () => boolean;
}

/** Reports an error a listener threw, as an uncaught one is, without stopping the caller. */
export function reportLatchError(error: unknown): void {
    if (typeof reportError === "function") reportError(error);
    else
        queueMicrotask(() => {
            throw error;
        });
}

const DEFAULTS: LatchRules = { inset: 0, foot: 0, line: DEFAULT_LINE, upward: true };

/** One root's latch: its units and its two observers, which exist while it has units. */
class LatchRoot implements ScrollLatch {
    rules: LatchRules = DEFAULTS;
    /** The options each call set, in the order they were first set. */
    private readonly settings = new Map<object, Partial<LatchRules>>();
    private edge: IntersectionObserver | null = null;
    private band: IntersectionObserver | null = null;
    /** Each element's units, one for each `observe` of it. */
    private readonly units = new Map<Element, Set<Unit>>();
    /** The flips of this frame's callbacks, told together on the next frame. */
    private pending: Array<[Element, Unit, LatchStep]> = [];

    constructor(readonly root: Element | null) {}

    /** Sets `owner`'s options, or with `null` takes them away. The rules are the defaults
     *  under every set of options, a later one over an earlier. */
    set(owner: object, options: Partial<LatchRules> | null): void {
        if (options) this.settings.set(owner, options);
        else if (!this.settings.delete(owner)) return;
        const was = this.rules;
        const next: LatchRules = Object.assign({}, DEFAULTS, ...this.settings.values());
        this.rules = next;
        // A new inset, foot or line is a new pair of margins, so the observers are made again and
        // read every unit afresh against them; the units' states stand.
        if (this.edge && (was.inset !== next.inset || was.foot !== next.foot || was.line !== next.line)) {
            this.disconnect();
            this.connect();
            for (const el of this.units.keys()) this.watch(el);
        }
    }

    observe(el: Element, listener: ScrollLatchListener, options: { held?: MaybeRefOrGetter<boolean> } = {}): () => void {
        if (typeof IntersectionObserver === "undefined") return () => {};
        const { held } = options;
        const unit: Unit = { state: null, from: "end", told: null, listener, held: () => toValue(held) === true };
        if (!this.edge) this.connect();
        const units = this.units.get(el);
        // Watched again, the element is read again: the new unit takes its first reading,
        // and the units it has read it as they read any signal.
        if (units) {
            this.unwatch(el);
            units.add(unit);
        } else this.units.set(el, new Set([unit]));
        this.watch(el);
        // A hold that changes has the unit read again, as the focus does: one taken while
        // the unit is out brings it in where any of it shows, and one let go while it is in
        // sends it out if it is wholly out of view.
        const release = isRef(held) || typeof held === "function" ? watch(unit.held, (now) => this.rewatch(el, now ? "out" : "in")) : null;
        return () => {
            release?.();
            const units = this.units.get(el);
            if (!units?.delete(unit) || units.size > 0) return;
            this.units.delete(el);
            this.unwatch(el);
            if (this.units.size === 0) this.disconnect();
        };
    }

    private connect(): void {
        const { inset, foot, line } = this.rules;
        this.edge = new IntersectionObserver((entries) => this.read("edge", entries), {
            root: this.root,
            rootMargin: `${-inset}px 0px ${-foot}px 0px`,
            threshold: [0, QUARTER],
        });
        this.band = new IntersectionObserver((entries) => this.read("line", entries), {
            root: this.root,
            rootMargin: `${-(inset + line)}px 0px -25% 0px`,
            threshold: 0,
        });
        // In the capture phase, so a handler inside a unit that stops the event does not
        // keep its control hidden.
        (this.root ?? document).addEventListener("focusin", this.focus, true);
        (this.root ?? document).addEventListener("focusout", this.blur, true);
    }

    private disconnect(): void {
        this.edge?.disconnect();
        this.band?.disconnect();
        this.edge = this.band = null;
        (this.root ?? document).removeEventListener("focusin", this.focus, true);
        (this.root ?? document).removeEventListener("focusout", this.blur, true);
    }

    private watch(el: Element): void {
        this.edge?.observe(el);
        this.band?.observe(el);
    }

    private unwatch(el: Element): void {
        this.edge?.unobserve(el);
        this.band?.unobserve(el);
    }

    /** `el` read again if one of its units is in `state`: each observer reports it afresh,
     *  and each reading goes through `read`. */
    private rewatch(el: Element, state: ScrollLatchState): void {
        const units = this.units.get(el);
        if (!units || ![...units].some((unit) => unit.state === state)) return;
        this.unwatch(el);
        this.watch(el);
    }

    /** The units on an event's path in `state`, read again. */
    private reread(event: Event, state: ScrollLatchState): void {
        for (const node of event.composedPath()) this.rewatch(node as Element, state);
    }

    /** A unit that takes the focus while it is out is read again, so it comes in where any
     *  of it shows, and one wholly out of view (a focus that does not scroll, as an
     *  overlay's returning focus is) arrives as any unit does once it is seen. */
    private readonly focus = (event: Event): void => this.reread(event, "out");

    /** A unit the focus leaves is read again, so one the hold kept in while wholly out of
     *  view goes out, and arrives with its siblings when it comes back. */
    private readonly blur = (event: Event): void => this.reread(event, "in");

    private read(observer: "edge" | "line", entries: IntersectionObserverEntry[]): void {
        const flips: Array<[Element, Unit, LatchStep]> = [];
        for (const entry of entries) {
            const units = this.units.get(entry.target);
            if (!units) continue;
            const box = entry.boundingClientRect;
            const rootTop = entry.rootBounds?.top ?? 0;
            const rootBottom = entry.rootBounds?.bottom ?? innerHeight;
            const signal: LatchSignal = {
                observer,
                intersecting: entry.isIntersecting,
                ratio: entry.intersectionRatio,
                top: box.top,
                bottom: box.bottom,
                rootTop,
                rootBottom,
                // The band's foot sits a quarter of the root, H, above the root's, and the
                // band is 0.75 H less the inset and the line tall: a third of the band's
                // height with the two is H / 4. The bar at the foot comes off that.
                rootFoot:
                    observer === "line"
                        ? rootBottom + (rootBottom - rootTop + this.rules.inset + this.rules.line) / 3 - this.rules.foot
                        : rootBottom,
            };
            const focused = (): boolean => entry.target.matches(":focus-within");
            for (const unit of units) {
                let next = latchNext(unit, signal, this.rules);
                // A unit that holds the focus, or that the site holds, stays in, and is in at
                // its first reading. One that is out comes in as soon as any of it shows, where
                // it is (no room), so the control that holds the focus is never hidden.
                const kept = (): boolean => unit.held() || focused();
                if (next?.state === "out" && kept()) next = next.first ? { ...next, state: "in" } : null;
                else if (!next && observer === "edge" && unit.state === "out" && signal.intersecting && kept())
                    next = { state: "in", from: unit.from, first: false, room: 0 };
                if (!next) continue;
                unit.state = next.state;
                unit.from = next.from;
                flips.push([entry.target, unit, next]);
            }
        }
        this.queue(flips);
    }

    private queue(flips: Array<[Element, Unit, LatchStep]>): void {
        if (flips.length === 0) return;
        if (this.pending.length === 0) requestAnimationFrame(() => this.tell());
        this.pending.push(...flips);
    }

    /** Tells each unit its state at the end of the last frame, where it differs from the
     *  state it was last told. Both observers' callbacks for a frame are in by then, so the
     *  siblings that came in together, by either line, are counted together. */
    private tell(): void {
        const last = new Map<Unit, [Element, LatchStep]>();
        for (const [el, unit, f] of this.pending) {
            if (this.units.get(el)?.has(unit)) last.set(unit, [el, f]);
        }
        this.pending = [];
        const told = [...last].filter(([unit, [, f]]) => unit.told === null || unit.told !== f.state);
        const steps = latchSteps([...new Set(told.filter(([unit, [, f]]) => unit.told !== null && f.state === "in").map(([, [el]]) => el))]);
        for (const [unit, [el, f]] of told) {
            const first = unit.told === null;
            unit.told = f.state;
            try {
                unit.listener({ state: f.state, from: f.from, first, step: steps.get(el) ?? 0, room: f.room });
            } catch (error) {
                reportLatchError(error);
            }
        }
    }
}

const elementRoots = new WeakMap<Element, LatchRoot>();
let viewportRoot: LatchRoot | null = null;

function rootOf(root: Element | null): LatchRoot {
    if (!root) return (viewportRoot ??= new LatchRoot(null));
    let latch = elementRoots.get(root);
    if (!latch) elementRoots.set(root, (latch = new LatchRoot(root)));
    return latch;
}

function parentOf(node: Element): Element | null {
    if (node.parentElement) return node.parentElement;
    const root = node.getRootNode();
    return typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot ? root.host : null;
}

/** The latch a unit belongs to: the nearest root among its ancestors, across shadow
 *  roots, that a `useScrollLatch({ root })` set up, else the viewport's. */
export function latchFor(el: Element): ScrollLatch {
    for (let node = parentOf(el); node; node = parentOf(node)) {
        const latch = elementRoots.get(node);
        if (latch) return latch;
    }
    return rootOf(null);
}

/**
 * The latch of a scroll root (`root`, else the viewport). The options passed here are set
 * on the root until the calling scope ends; a call with none reads the latch as it is.
 * Without `root`, `observe` watches a unit under the root it belongs to, as `v-latch` does.
 */
export function useScrollLatch(options: ScrollLatchOptions = {}): ScrollLatch {
    const owner = {};
    const sets = [options.inset, options.foot, options.line, options.upward].some((option) => option !== undefined);
    // Only the options passed, so a call that sets one keeps what another call set.
    const setting = (): Partial<LatchRules> => {
        const inset = toValue(options.inset);
        const foot = toValue(options.foot);
        const line = toValue(options.line);
        const upward = toValue(options.upward);
        return {
            ...(inset != null && { inset: Math.max(0, inset) }),
            ...(foot != null && { foot: Math.max(0, foot) }),
            ...(line != null && { line: Math.max(0, line) }),
            ...(upward != null && { upward }),
        };
    };

    let latch: LatchRoot | null = null;
    // The units watched through this handle, one for each `observe`, so a change of root
    // moves them.
    type Held = { held?: MaybeRefOrGetter<boolean> };
    const watched = new Set<{ el: Element; listener: ScrollLatchListener; options: Held | undefined; stop: () => void }>();

    const root = options.root;
    const unitLatch = (el: Element): ScrollLatch | null => (root === undefined ? latchFor(el) : latch);

    const bind = (next: LatchRoot | null): void => {
        if (next === latch) return;
        for (const w of watched) w.stop();
        if (sets) latch?.set(owner, null);
        latch = next;
        if (sets) latch?.set(owner, setting());
        for (const w of watched) w.stop = latch ? latch.observe(w.el, w.listener, w.options) : () => {};
    };

    if (root === undefined) bind(rootOf(null));
    // Sync, so the root is set up before the units a render mounts under it look for it.
    else watch(() => toValue(root) ?? null, (el) => bind(el ? rootOf(el) : null), { immediate: true, flush: "sync" });

    if (sets) watch(setting, (next) => latch?.set(owner, next));

    if (getCurrentScope()) {
        onScopeDispose(() => {
            for (const w of watched) w.stop();
            watched.clear();
            if (sets) latch?.set(owner, null);
        });
    }

    return {
        observe(el, listener, options) {
            const at = unitLatch(el);
            const w = { el, listener, options, stop: at ? at.observe(el, listener, options) : () => {} };
            watched.add(w);
            return () => {
                w.stop();
                watched.delete(w);
            };
        },
    };
}
