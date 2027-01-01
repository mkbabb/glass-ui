/**
 * GROWTH, for a plate that rests away from what was pressed: a Dialog, a Sheet, an enlarged
 * card (`grow.ts` is the law, and its curves, its cut and its player are used here).
 *
 * What was pressed is the site's own (a row, a card, a mark), so nothing of it is copied: it
 * fades out where it stands as the plate comes up over it, is kept away while the plate is
 * out, and comes back the same way. The plate is laid out once, at rest; one cut travels over
 * it, and where it rests clear of the first box the whole plate is carried there by `translate`.
 *
 * The two never stand apart: the plate's glass is whole before its cut has opened, and it is
 * carried off only once what was pressed is out of sight (`HOLD`). The way back is the same in
 * reverse: over what was pressed first, then into it.
 */
import { nextTick, onScopeDispose, shallowRef, type ShallowRef } from "vue";
import { playSpring, type SpringPlayback } from "../../../composables/motion/spring/playSpring";
import { arrival, FADE, lendGlass, smooth, type Point } from "./grow";
import { FADE_STEP, paceOf } from "./grow-clock";
import { readOrigin, resolveOrigin, type OriginBox, type OriginSource } from "./origin";

/** How far each side of a box stands inside another, px: top, right, bottom, left. */
type Sides = readonly [number, number, number, number];
type Styled = HTMLElement | SVGElement;
interface Edges {
    readonly l: number;
    readonly t: number;
    readonly r: number;
    readonly b: number;
}

const edgesOf = (o: OriginBox): Edges => ({ l: o.x, t: o.y, r: o.x + o.width, b: o.y + o.height });
const inside = (box: Edges, of: Edges): Sides => [box.t - of.t, of.r - box.r, of.b - box.b, box.l - of.l];
const moved = (e: Edges, [x, y]: Point): Edges => ({ l: e.l + x, t: e.t + y, r: e.r + x, b: e.b + y });
const lerp = (a: number, b: number, u: number) => b + (a - b) * u;

/** Of the way gone when what was pressed is out of sight: the plate leaves it from here. */
const HOLD = 0.3;
export const leaves = (q: number) => 1 - smooth(q / HOLD);
export const arrives = (q: number) => smooth(q / 0.14);
/** What the plate holds, once the pressed thing's own words are gone from under it. */
export const says = (q: number) => smooth((q - 0.24) / 0.46);
/** The dim behind a plate waits as the carry does. */
const dims = (q: number) => Math.min(1, Math.max(0, (q - HOLD) / (1 - HOLD)));
/** From rest at `from`, to the number's own speed at the end. */
const starts = (q: number, from: number) => {
    const x = Math.min(1, Math.max(0, (q - from) / (1 - from)));
    return x * x * (2 - x);
};
/** How far a trip out of what was pressed is, `q` of the way gone: its block edges, its inline
 *  edges, which run ahead, and its carry. */
export const legs = (q: number) => {
    const k = starts(q, 0.04);
    return { block: k, inline: 1 - (1 - k) ** 3, carry: starts(q, HOLD) };
};
/** A box's outline, with a corner of its own at each end: top left, then clockwise. */
function outline({ l, t, r, b }: Edges, [tl, tr, br, bl]: Sides): string {
    const k = 0.4477;
    const n = (...x: number[]) => x.map((v) => v.toFixed(2)).join(" ");
    return `M${n(l + tl, t)}L${n(r - tr, t)}C${n(r - tr * k, t, r, t + tr * k, r, t + tr)}L${n(r, b - br)}C${n(r, b - br * k, r - br * k, b, r - br, b)}L${n(l + bl, b)}C${n(l + bl * k, b, l, b - bl * k, l, b - bl)}L${n(l, t + tl)}C${n(l, t + tl * k, l + tl * k, t, l + tl, t)}Z`;
}

/** What is seen of an element: cut by its scrollers and by the window. */
function shown(el: Element | null, box: OriginBox): Edges | null {
    let { l, t, r, b } = edgesOf(box);
    const cut = (e: Edges) => ((l = Math.max(l, e.l)), (t = Math.max(t, e.t)), (r = Math.min(r, e.r)), (b = Math.min(b, e.b)));
    const still = (node: Element | null | undefined) => !node || getComputedStyle(node).position === "fixed";
    for (let up = still(el) ? null : el!.parentElement; up && up !== document.body && up !== document.documentElement; up = still(up) ? null : up.parentElement)
        if (/auto|scroll|hidden|clip/.test(getComputedStyle(up).overflow)) cut(edgesOf(up.getBoundingClientRect()));
    cut({ l: 0, t: 0, r: document.documentElement.clientWidth, b: window.innerHeight });
    return r - l >= 1 && b - t >= 1 ? { l, t, r, b } : null;
}

/** The first box: as much of the origin as the plate can cover, the part nearest to where the
 *  plate rests, where the origin is the longer of the two; and never under twice the plate's corner, so it is round from the start. */
export function firstBox(from: Edges, rest: Edges, corner: number): Edges {
    const part = (o0: number, o1: number, p0: number, p1: number): Point => {
        const most = p1 - p0;
        if (o1 - o0 > most) {
            o0 = Math.max(o0, Math.min(p0, o1 - most));
            o1 = o0 + most;
        }
        const mid = (o0 + o1) / 2;
        return o1 - o0 >= 2 * corner ? [o0, o1] : [mid - corner, mid + corner];
    };
    const [l, r] = part(from.l, from.r, rest.l, rest.r);
    const [t, b] = part(from.t, from.b, rest.t, rest.b);
    return { l, t, r, b };
}

/** One travel of the cut, from `a` (the number at `long`) to `b` (at 0). Out of a pressed
 *  thing it goes by `legs`. */
interface Trip {
    readonly laid: Edges;
    readonly a: Sides;
    readonly b: Sides;
    readonly shiftA: Point;
    readonly shiftB: Point;
    readonly long: number;
    /** Whether `a` is what was pressed (or the edge), and whether `b` is the plate at rest. */
    readonly home: boolean;
    readonly rests: boolean;
}

export interface AwayOptions {
    /** The plate, laid out where it rests. */
    readonly plate: () => HTMLElement | null;
    readonly origin: () => OriginSource | undefined;
    /** Whether what was pressed stays where it is: the plate rests beside it, so nothing would
     *  stand in its place. The plate comes up over it and leaves it there. */
    readonly stays?: (el: Element) => boolean;
    /** The caller sizes the plate from a number of its own (a Sheet's stops): a new size while it
     *  opens is no trip, and the cut goes on over it as it was. */
    readonly sized?: () => boolean;
    /** How strong the dim behind it is when whole, where that is not 1. */
    readonly dim?: () => number | null;
    /** What the plate holds, which waits for its glass. */
    readonly words: () => Iterable<Element>;
    /** What dims behind it. */
    readonly behind?: () => Iterable<Element | null>;
    /** Boxes that are not in the plate and are cut as it is. */
    readonly mates?: () => Iterable<HTMLElement>;
    /** What is not in the plate and is carried with it. */
    readonly riders?: () => Iterable<HTMLElement>;
    /** How far the plate is carried to meet what was pressed, where the caller knows. */
    readonly gap?: () => Point | null;
    /** The plate is taller than what was pressed by far, with its words at its head: it is
     *  carried by its head, so they are seen from the start and the plate opens under them. */
    readonly heads?: () => boolean;
    /** Where the cut comes to rest, when that is not the plate's own box. */
    readonly target?: () => OriginBox | null;
    /** The corner the plate wears, when it is not its own. */
    readonly corner?: () => number | undefined;
    /** With no origin the plate travels this far, to its edge, and does not fade. */
    readonly edge?: (plate: HTMLElement) => Point;
    /** What was pressed is covered by the plate's glass (true), or about to be seen (false). */
    readonly covers?: (covered: boolean) => void;
    readonly landed?: () => void;
}

export interface Away {
    /** True from the open until the plate is back in what was pressed. */
    readonly present: Readonly<ShallowRef<boolean>>;
    /** The open, in the flush it happens in; the plate need not be there yet. */
    begin(): void;
    /** The plate is laid out: set out, or take its new size if it is out. */
    laid(): void;
    close(): void;
    /** The caller moves the plate itself, out past its edge (true) or back from there (false):
     *  what was pressed comes back, or goes again. `end` once it is out. */
    hand(out: boolean): void;
    /** The caller has brought it back to rest. */
    rested(): void;
    end(): void;
}

const none: Point = [0, 0];

export function useAway(o: AwayOptions): Away {
    const present = shallowRef(false);
    let origin: Element | null = null;
    let ownOpacity = 1;
    let trip: Trip | null = null;
    let cuts: SpringPlayback[] = [];
    let fades: SpringPlayback[] = [];
    let plain: Animation[] = [];
    let edge: HTMLElement | null = null;
    /** The plate's box where it last rested, the length the fades' number started at. */
    let rest: Edges | null = null;
    let full = 1;
    /** The clock of the trip (`grow-clock.ts`), one for its cut and its fades. */
    let pace = 1;
    /** What was pressed, and where it stood, when it was last read. */
    let last: Element | null = null;
    let stood: Edges | null = null;
    let state: "waits" | "opens" | "rests" | "closes" = "waits";
    let slides = false;
    let run = 0;
    let watching = 0;
    /** What each faded element's own style said, and how strong each word is when whole. */
    const own = new Map<Element, string>();
    const wholes = new Map<Element, number>();
    let view = "";
    /** The dim came in ahead of a plate whose body was late. */
    let early = false;
    /** How strong the dim's fade was written for. */
    let strength = 1;
    /** The caller is bringing the plate back to rest (`hand`), so a landed cut is not the end. */
    let led = false;

    /** What is kept away while the plate is out: the pressed element, unless it stays. */
    const taken = (source: unknown): Element | null => (source instanceof Element && !o.stays?.(source) ? source : null);
    const whole = () => o.dim?.() ?? 1;
    const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (t: Trip, n: number) => {
        const u = Math.min(1, Math.max(0, n / t.long));
        const gone = t.home ? legs(1 - u) : { block: 1 - u, inline: 1 - u, carry: 1 - u };
        const [y, x, by] = [1 - gone.block, 1 - gone.inline, 1 - gone.carry];
        return {
            sides: [lerp(t.a[0], t.b[0], y), lerp(t.a[1], t.b[1], x), lerp(t.a[2], t.b[2], y), lerp(t.a[3], t.b[3], x)] as Sides,
            shift: [lerp(t.shiftA[0], t.shiftB[0], by), lerp(t.shiftA[1], t.shiftB[1], by)] as Point,
        };
    };
    const cornersOf = (plate: HTMLElement): Sides => {
        const [given, style] = [o.corner?.(), getComputedStyle(plate)];
        return ["top-left", "top-right", "bottom-right", "bottom-left"].map((c) => given ?? (Number.parseFloat(style.getPropertyValue(`border-${c}-radius`)) || 0)) as unknown as Sides;
    };
    const cornerOf = (plate: HTMLElement): number => Math.max(...cornersOf(plate));

    /** The plate's box as it is laid: what a trip carries it by is taken off again. */
    function lay(plate: HTMLElement): Edges {
        const box = edgesOf(plate.getBoundingClientRect());
        if (!trip || !cuts[0]) return box;
        const [x, y] = at(trip, cuts[0].state().value).shift;
        return moved(box, [-x, -y]);
    }
    /** Where the cut rests: the plate's box, or the `target` in it. */
    function home(box: Edges): Sides {
        const to = o.target?.();
        return to ? inside(edgesOf(to), box) : [0, 0, 0, 0];
    }
    const longest = (a: Sides, b: Sides, x: Point, y: Point) =>
        Math.max(1, ...a.map((n, i) => Math.abs(n - b[i]!)), ...x.map((n, i) => Math.abs(n - y[i]!)));

    /** How far the edges of what is seen go: top, right, bottom, left. */
    const clockOf = ({ a, b, shiftA: [ax, ay], shiftB: [bx, by] }: Trip): number =>
        paceOf(a[0] + ay - b[0] - by, a[1] - ax - b[1] + bx, a[2] - ay - b[2] + by, a[3] + ax - b[3] - bx);

    /** The trip between what was pressed and `b`, or null when it is not to be seen. */
    function fromOrigin(box: Edges, corner: number, b: Sides, shiftB: Point, rests: boolean): Trip | null {
        const source = resolveOrigin(o.origin());
        const el = source instanceof Element ? source : null;
        const read = readOrigin(source);
        const from = read && shown(el, read);
        if (!from) return null;
        stood = edgesOf(read);
        last = el;
        // An element drawn anew is the one kept away from now on.
        const away = taken(source);
        if (away !== origin) {
            const out = origin?.hasAttribute("data-grow-lent");
            lendGlass(origin, false);
            origin = away;
            if (out) lendGlass(origin, true);
        }
        const first = firstBox(from, box, corner);
        const s = inside(first, box);
        const slide = (x: number, y: number) => (x < 0 ? x : y < 0 ? -y : 0);
        const shiftA: Point = o.gap?.() ?? [slide(s[3], s[1]), o.heads?.() ? s[0] : slide(s[0], s[2])];
        const a = inside(first, moved(box, shiftA)).map((n) => (n < 0.5 ? 0 : n)) as unknown as Sides;
        return { laid: box, a, b, shiftA, shiftB, long: longest(a, b, shiftA, shiftB), home: true, rests };
    }

    /** The line the cut draws round the plate; at rest it is the plate's own border. */
    function dress(plate: HTMLElement): void {
        if (edge?.isConnected) return;
        // A plate that clips would cut the line on its own edge: there its border stays.
        const style = getComputedStyle(plate);
        const side = ["top", "right", "bottom", "left"].find((s) => Number.parseFloat(style.getPropertyValue(`border-${s}-width`)) > 0);
        const line = side && style.getPropertyValue(`border-${side}-color`);
        const clips = style.overflow !== "visible" || /paint|content|strict/.test(style.contain);
        plate.setAttribute("data-growing", side && !clips ? "" : "clips");
        if (!side || !line) return;
        edge = document.createElement("span");
        edge.className = "grow-line";
        edge.setAttribute("aria-hidden", "true");
        // Laid over the border box, wherever the plate is scrolled to.
        Object.assign(edge.style, {
            left: `${plate.scrollLeft - plate.clientLeft}px`,
            top: `${plate.scrollTop - plate.clientTop}px`,
            width: `${plate.offsetWidth}px`,
            height: `${plate.offsetHeight}px`,
            background: line,
        });
        plate.append(edge);
    }

    /** Play the cut of `t` from the number `from` to `to`. */
    function carry(t: Trip, from: number, to: number, velocity: number, done: () => void): void {
        const plate = o.plate()!;
        const mine = ++run;
        const was = cuts;
        cuts = [];
        trip = t;
        dress(plate);
        const corner = cornerOf(plate);
        for (const c of was) c.animation.cancel();
        plate.style.removeProperty("translate");
        const [bx = "0px", by = "0px"] = getComputedStyle(plate).getPropertyValue("translate").replace("none", "").split(" ").filter(Boolean);
        const [w, h] = [t.laid.r - t.laid.l, t.laid.b - t.laid.t];
        const play = (el: HTMLElement, property: "translate" | "clip-path", format: (n: number) => string) =>
            cuts.push(playSpring(el, { property, format, row: "dock", pace, from, to, velocity, clamp: true, tolerance: 0.05 }));
        const [own, style] = [cornersOf(plate), getComputedStyle(plate)];
        const lines = ["top", "right", "bottom", "left"].map((s) => Number.parseFloat(style.getPropertyValue(`border-${s}-width`)) || 0);
        // A plate on the window's edge has square corners and no line there at rest. In flight it
        // is round and lined all round; each side takes its own in its last few pixels.
        const seat = home(rest!);
        const last = { l: rest!.l + seat[3], t: rest!.t + seat[0], r: rest!.r - seat[1], b: rest!.b - seat[2] };
        // A plate dressed as a card fills the window: it is square and unlined where it meets it.
        const meets = [last.t < 1.5, document.documentElement.clientWidth - last.r < 1.5, window.innerHeight - last.b < 1.5, last.l < 1.5];
        const near: readonly Point[] = [[0, 3], [0, 1], [2, 1], [2, 3]];
        const ends = own.map((r, i) => (o.corner && near[i]!.some((s) => meets[s]) ? 0 : r));
        const lined = lines.map((x, i) => (o.corner && meets[i] ? 0 : Math.min(1, x)));
        const shape = (n: number) => {
            const { sides, shift } = at(t, n);
            const e = moved(t.laid, shift);
            const off = [e.t + sides[0] - last.t, e.r - sides[1] - last.r, e.b - sides[2] - last.b, e.l + sides[3] - last.l].map((x) => Math.min(1, Math.abs(x) / Math.max(1, corner)));
            const most = Math.max(0, Math.min((w - sides[1] - sides[3]) / 2, (h - sides[0] - sides[2]) / 2));
            const round = near.map(([y, x], i) => Math.min(most, lerp(corner, ends[i]!, Math.max(off[y]!, off[x]!)))) as unknown as Sides;
            return { sides, shift, round, line: off.map((x, i) => lerp(1, lined[i]!, x)) };
        };
        const px = (s: Sides) => s.map((x) => `${x.toFixed(2)}px`).join(" ");
        const inset = (s: Sides, r: Sides) => `inset(${px(s)} round ${px(r)})`;
        play(plate, "clip-path", (n) => {
            const { sides, round } = shape(n);
            return inset(sides, round);
        });
        if ([...t.shiftA, ...t.shiftB].some((x) => Math.abs(x) > 0.01))
            play(plate, "translate", (n) => {
                const [x, y] = at(t, n).shift;
                return `calc(${bx} + ${x.toFixed(3)}px) calc(${by} + ${y.toFixed(3)}px)`;
            });
        if (edge) {
            Object.assign(edge.style, { width: `${plate.offsetWidth}px`, height: `${plate.offsetHeight}px` });
            play(edge, "clip-path", (n) => {
                const { sides, round, line } = shape(n);
                const box = { l: sides[3], t: sides[0], r: w - sides[1], b: h - sides[2] };
                const within = { l: box.l + line[3]!, t: box.t + line[0]!, r: box.r - line[1]!, b: box.b - line[2]! };
                return `path(evenodd, "${outline(box, round)}${outline(within, round.map((r) => Math.max(0, r - 1)) as unknown as Sides)}")`;
            });
        }
        if ([...t.shiftA, ...t.shiftB].some((x) => Math.abs(x) > 0.01))
            for (const el of o.riders?.() ?? [])
                play(el, "translate", (n) => at(t, n).shift.map((x) => `${x.toFixed(3)}px`).join(" "));
        for (const mate of o.mates?.() ?? []) {
            const off = inside(edgesOf(mate.getBoundingClientRect()), t.laid);
            play(mate, "clip-path", (n) => {
                const { sides, shift, round } = shape(n);
                return inset([sides[0] + shift[1] - off[0], sides[1] - shift[0] - off[1], sides[2] - shift[1] - off[2], sides[3] + shift[0] - off[3]], round);
            });
        }
        void arrival(plate, cuts).then(
            () => mine === run && done(),
            () => {},
        );
    }

    /** Play every fade from the same number. `q` is how much of the way is gone. */
    function fade(from: number, to: number, velocity: number): void {
        const plate = o.plate()!;
        const was = fades;
        fades = [];
        const q = (n: number) => 1 - n / full;
        const play = (el: Element, format: (q: number) => number) => {
            if (!own.has(el)) own.set(el, (el as Styled).style.getPropertyValue("opacity"));
            fades.push(playSpring(el as HTMLElement, { property: "opacity", format: (n) => format(q(n)).toFixed(4), row: "dock", pace, from, to, velocity, clamp: true, tolerance: FADE_STEP }));
        };
        const now = q(from);
        const back = to > from;
        const said = slides ? [] : [...o.words()].filter((el) => el !== edge);
        for (const el of [...wholes.keys()]) if (!said.includes(el)) wholes.delete(el);
        for (const el of said) {
            const seen = Number(getComputedStyle(el).opacity);
            if (!wholes.has(el)) wholes.set(el, back ? seen / Math.max(says(now), 1e-3) : seen);
        }
        if (origin) {
            lendGlass(origin, false);
            play(origin, (x) => ownOpacity * leaves(x));
        }
        // Whatever ground the pressed thing has, the glass is whole as the cut opens: thinned to
        // match it, a dark plate would let the page through for as long as the two are seen.
        if (origin || !slides) play(plate, arrives);
        for (const el of said) play(el, (x) => Math.min(1, wholes.get(el)! * says(x)));
        for (const el of early && !back ? [] : (o.behind?.() ?? [])) if (el) play(el, (x) => whole() * (slides ? Math.min(1, Math.max(0, x)) : dims(x)));
        strength = Math.max(whole(), 0.01);
        for (const f of was) f.animation.cancel();
        if (o.covers) watchCover();
    }
    /** The dim has a new strength on the way: its fade goes on by the same clock. */
    function shade(): void {
        const next = Math.max(whole(), 0.01);
        if (next === strength) return;
        const behind = [...(o.behind?.() ?? [])];
        for (const { animation } of fades) {
            const effect = animation.effect as KeyframeEffect;
            if (behind.includes(effect.target))
                effect.setKeyframes(effect.getKeyframes().map((key) => ({ offset: key.computedOffset, opacity: (Number(key.opacity) * next) / strength })));
        }
        strength = next;
    }

    let covered = false;
    function watchCover(): void {
        cancelAnimationFrame(watching);
        const look = () => {
            const way = fades[0] ? 1 - fades[0].state().value / full : state === "rests" ? 1 : 0;
            const is = way >= HOLD;
            if (is !== covered) {
                o.covers!((covered = is));
                // What was cut with the plate has gone home: the trip goes on without it.
                if (!is && state === "closes" && trip && cuts[0] && fades[0]) {
                    const [cut, seen] = [cuts[0].state(), fades[0].state()];
                    fade(seen.value, full, seen.velocity);
                    carry(trip, cut.value, trip.long, cut.velocity, gone);
                    return;
                }
            }
            if (state === "opens" || state === "closes") watching = requestAnimationFrame(look);
        };
        watching = requestAnimationFrame(look);
    }

    /** Give an element its own opacity again. */
    function undress(el: Element): void {
        const { style } = el as Styled;
        const was = own.get(el);
        if (was) style.setProperty("opacity", was);
        else style.removeProperty("opacity");
        own.delete(el);
    }
    /** Take every style of a trip off: the plate as it is laid. */
    function strip(): void {
        const plate = o.plate();
        for (const p of [...cuts, ...fades]) p.animation.cancel();
        for (const a of plain) a.cancel();
        cuts = [];
        fades = [];
        plain = [];
        trip = null;
        for (const el of [...own.keys()]) undress(el);
        // The dim has its caller's own strength, which may have changed on the way.
        if (o.dim?.() != null) for (const el of o.behind?.() ?? []) (el as Styled | null)?.style.setProperty("opacity", String(whole()));
        wholes.clear();
        for (const el of [plate, ...(o.mates?.() ?? [])]) for (const name of ["translate", "clip-path"]) el?.style.removeProperty(name);
        plate?.style.removeProperty("min-block-size");
        if (plate?.hasAttribute("data-growing")) {
            // Its border takes over from the line in one frame, on none of its own clocks.
            const { transition } = plate.style;
            plate.style.transition = "none";
            plate.removeAttribute("data-growing");
            void getComputedStyle(plate).borderTopColor;
            plate.style.transition = transition;
        }
        edge?.remove();
        edge = null;
    }

    /** In place, 150 ms, for Reduce Motion and for an origin that is gone or was never there. */
    function still(on: boolean, done: () => void): void {
        const plate = o.plate()!;
        const mine = ++run;
        const time = { duration: FADE, easing: "ease-in-out", fill: "forwards" } as const;
        const to = (el: Element, value: number, from = getComputedStyle(el).opacity) =>
            el.animate([{ opacity: from }, { opacity: value }], time);
        const start = on && plain.length === 0 && fades.length === 0 ? "0" : undefined;
        const next = [to(plate, on ? 1 : 0, start)];
        for (const el of o.mates?.() ?? []) next.push(to(el, on ? 1 : 0, start));
        for (const el of o.behind?.() ?? []) if (el) next.push(to(el, on ? whole() : 0, start));
        if (!on && origin?.isConnected) {
            const from = origin.hasAttribute("data-grow-lent") ? "0" : getComputedStyle(origin).opacity;
            lendGlass(origin, false);
            next.push(to(origin, ownOpacity, from));
        }
        for (const a of plain) a.cancel();
        plain = next;
        void Promise.all(next.map((a) => a.finished)).then(
            () => mine === run && done(),
            () => {},
        );
    }

    function land(): void {
        state = "rests";
        early = false;
        lendGlass(slides ? null : origin, true);
        if (o.covers && !covered) o.covers((covered = true));
        strip();
        if (!led) o.landed?.();
    }
    function gone(): void {
        const plate = o.plate();
        if (plate) plate.style.visibility = "hidden";
        if (o.covers && covered) o.covers((covered = false));
        lendGlass(origin, false);
        strip();
        origin = last = null;
        rest = stood = null;
        state = "waits";
        early = false;
        present.value = false;
    }

    function begin(): void {
        const again = present.value && state === "closes";
        present.value = true;
        if (!again) return;
        // Turned round on its way back, once this flush has said what was pressed this time.
        state = "opens";
        run++;
        void nextTick(() => {
            if (!present.value || state !== "opens" || !o.plate()) return;
            const source = resolveOrigin(o.origin());
            const next = taken(source);
            const read = readOrigin(source);
            const box = read && edgesOf(read);
            // Another thing: not the one it was going back into, and not that one drawn anew.
            const other = !!box && !!stood && (!(source instanceof Element) || source !== last) && inside(box, stood).some((n) => Math.abs(n) > 1);
            if (other && !o.target && !reduced()) return anew();
            if (next && next !== origin) {
                lendGlass(origin, false);
                origin = next;
                ownOpacity = Number(getComputedStyle(next).opacity) || 1;
            }
            // From what is drawn, at its speed.
            if (trip && cuts[0] && fades[0]) {
                const [cut, seen] = [cuts[0].state(), fades[0].state()];
                if (trip.rests) carry(trip, cut.value, 0, cut.velocity, land);
                else reseat(cut.velocity);
                fade(seen.value, 0, seen.velocity);
            } else still(true, land);
        });
    }

    /** Something else was pressed while the plate was going back: the first has its own again, and
     *  the plate sets out from the second. The glass it had by the first fades there. */
    function anew(): void {
        const plate = o.plate()!;
        const e = drawn(plate);
        const style = getComputedStyle(plate);
        const left = document.createElement("div");
        left.setAttribute("aria-hidden", "true");
        Object.assign(left.style, { position: "fixed", left: `${e.l}px`, top: `${e.t}px`, width: `${e.r - e.l}px`, height: `${e.b - e.t}px`, borderRadius: `${cornerOf(plate)}px`, backgroundColor: style.backgroundColor, zIndex: style.zIndex, pointerEvents: "none", opacity: "0" });
        plate.after(left);
        void left.animate([{ opacity: style.opacity }, { opacity: 0 }], FADE).finished.finally(() => left.remove());
        const dimmed = [...(o.behind?.() ?? [])].map((el) => [el, el && getComputedStyle(el).opacity] as const);
        const [was, faded] = [origin, origin && getComputedStyle(origin).opacity];
        run++;
        cancelAnimationFrame(watching);
        strip();
        lendGlass(was, false);
        if (was?.isConnected) was.animate([{ opacity: faded! }, { opacity: ownOpacity }], FADE);
        for (const [el, from] of dimmed) el?.animate([{ opacity: from! }, { opacity: whole() }], FADE);
        early = true;
        origin = null;
        slides = false;
        state = "waits";
        laid();
    }

    /** The box that is seen now. */
    function drawn(plate: HTMLElement): Edges {
        const now = trip && cuts[0] ? at(trip, cuts[0].state().value) : { sides: home(rest!), shift: none };
        const e = moved(trip?.laid ?? rest!, now.shift);
        return { l: e.l + now.sides[3], t: e.t + now.sides[0], r: e.r - now.sides[1], b: e.b - now.sides[2] };
    }

    /** One more trip, from the box that is drawn to the plate's rest. */
    function reseat(velocity: number): void {
        const plate = o.plate()!;
        const now = trip && cuts[0] ? at(trip, cuts[0].state().value) : null;
        const old = trip?.laid ?? rest!;
        const seen = drawn(plate);
        const stands = now ? moved(old, now.shift) : old;
        plate.style.removeProperty("min-block-size");
        let box = lay(plate);
        const corner = cornerOf(plate);
        let shiftB = none;
        let b = home(box);
        rest = box;
        const short = stands.b - stands.t - (box.b - box.t);
        if (short > 0.5 && !o.target) {
            // Shorter: the glass keeps its old size until the cut has closed on the new one.
            const next = box;
            plate.style.minBlockSize = `${old.b - old.t}px`;
            box = lay(plate);
            shiftB = [next.l - box.l, next.t - box.t];
            b = [b[0], b[1], b[2] + (box.b - box.t) - (next.b - next.t), b[3]];
        }
        // The head rides, so no word steps as the plate takes its new size.
        const shiftA: Point = o.target ? none : [stands.l - box.l, stands.t - box.t];
        const a = inside(seen, moved(box, shiftA));
        const t: Trip = { laid: box, a, b, shiftA, shiftB, long: longest(a, b, shiftA, shiftB), home: false, rests: true };
        // In flight it goes on by the clock it set out with, as its fades do.
        if (!now) pace = clockOf(t);
        carry(t, t.long, 0, Math.min(0, velocity), land);
    }

    function laid(): void {
        const plate = o.plate();
        if (!plate || !present.value || state === "closes") return;
        const was = view;
        view = `${window.innerWidth} ${window.innerHeight}`;
        if (state !== "waits") {
            if (plain.length || !document.timeline || !rest) return;
            const v = cuts[0]?.state();
            if (o.sized?.()) {
                // Its sides keep their distance from the cut, so what a finger holds stays under it.
                // No fade goes by the size, so none is played again.
                if (!trip || !v) return;
                rest = lay(plate);
                carry({ ...trip, laid: rest }, v.value, 0, v.velocity, land);
                return shade();
            }
            if (o.target) {
                // What is cut with the plate is laid: it joins the trip, or gives it a new end.
                const b = home(rest);
                if (trip && v && b.every((n, i) => Math.abs(n - trip!.b[i]!) < 1.5)) carry(trip, v.value, 0, v.velocity, land);
                else if (trip) reseat(v?.velocity ?? 0);
                return;
            }
            // A window that changes its size is no trip.
            if (state === "rests" && was !== view) return void (rest = lay(plate));
            // A plate held at its old size is asked for its own.
            const held = plate.style.minBlockSize;
            plate.style.minBlockSize = "";
            const box = lay(plate);
            plate.style.minBlockSize = held;
            if (Math.abs(box.b - box.t - rest.b + rest.t) < 0.5 && Math.abs(box.r - box.l - rest.r + rest.l) < 0.5) return;
            if (state === "rests") state = "opens";
            reseat(v?.velocity ?? 0);
            return;
        }
        if (plate.offsetWidth < 1 || plate.offsetHeight < 1) {
            // Its body is not there yet: the dim comes in, so the page shows that the press took.
            if (!early && document.timeline) {
                early = true;
                for (const el of o.behind?.() ?? []) el?.animate([{ opacity: 0 }, { opacity: whole() }], FADE);
            }
            return;
        }
        state = "opens";
        plate.style.removeProperty("visibility");
        if (!document.timeline) return land();
        if (reduced()) return still(true, land);
        rest = lay(plate);
        const corner = cornerOf(plate);
        const source = resolveOrigin(o.origin());
        origin = taken(source);
        if (origin) ownOpacity = Number(getComputedStyle(origin).opacity) || 1;
        const t = fromOrigin(rest, corner, home(rest), none, true) ?? edgeTrip(plate, rest);
        slides = !!t && !t.home;
        if (!t) {
            origin = null;
            return still(true, land);
        }
        full = t.long;
        pace = clockOf(t);
        dress(plate);
        fade(full, 0, 0);
        carry(t, t.long, 0, 0, land);
    }
    function edgeTrip(plate: HTMLElement, box: Edges): Trip | null {
        if (!o.edge) return null;
        const shiftA = o.edge(plate);
        const z: Sides = [0, 0, 0, 0];
        return { laid: box, a: z, b: z, shiftA, shiftB: none, long: longest(z, z, shiftA, none), home: false, rests: true };
    }

    function close(): void {
        const plate = o.plate();
        if (!present.value || state === "closes") return;
        if (!plate || state === "waits" || !document.timeline) return gone();
        const flying = trip && cuts[0] ? { trip, ...cuts[0].state() } : null;
        const seen = fades[0]?.state();
        state = "closes";
        led = false;
        if (reduced() || plain.length) return still(false, gone);
        // On its way out of what was pressed, it goes back by the same way.
        if (flying && seen && (flying.trip.home || slides) && flying.trip.rests) {
            fade(seen.value, full, seen.velocity);
            carry(flying.trip, flying.value, flying.trip.long, flying.velocity, gone);
            return;
        }
        const box = flying ? flying.trip.laid : (rest = lay(plate));
        const corner = cornerOf(plate);
        const now = flying ? at(flying.trip, flying.value) : { sides: home(box), shift: none };
        const back = slides ? null : fromOrigin(box, corner, now.sides, now.shift, !flying);
        const t = back ?? edgeTrip(plate, box);
        if (!t) return still(false, gone);
        const was = full;
        full = t.long;
        pace = clockOf(t);
        if (!back) {
            // Its origin is gone: it leaves by its edge, and what was pressed comes back.
            slides = true;
            if (origin?.isConnected && origin.hasAttribute("data-grow-lent")) {
                lendGlass(origin, false);
                origin.animate([{ opacity: 0 }, { opacity: ownOpacity }], FADE);
            }
            origin = null;
        }
        fade(seen ? (seen.value / was) * full : 0, full, 0);
        carry(t, 0, t.long, 0, gone);
    }
    function hand(out: boolean): void {
        if (!o.plate() || !present.value) return;
        run++;
        cancelAnimationFrame(watching);
        const el = origin;
        if (el && !document.timeline) lendGlass(el, !out);
        else if (el) {
            const from = getComputedStyle(el).opacity;
            if (own.has(el)) {
                // While the plate opens, its fade is the first of them.
                fades.shift()?.animation.cancel();
                undress(el);
            }
            lendGlass(el, false);
            const back = el.animate([{ opacity: from }, { opacity: out ? ownOpacity : 0 }], { duration: FADE, fill: "forwards" });
            void back.finished.then(
                () => {
                    if (el === origin && (state === "opens" || state === "rests")) lendGlass(el, true);
                    back.cancel();
                },
                () => {},
            );
        }
        led = !out;
        // A cut that is still opening goes on over the plate, whoever moves it.
        if (out) return void (state = "closes");
        const v = cuts[0]?.state();
        state = trip && v && v.value > 1 ? "opens" : "rests";
        if (state === "opens") carry(trip!, v!.value, 0, v!.velocity, land);
        else strip();
    }
    function rested(): void {
        if (!led) return;
        led = false;
        // With its cut still opening, that is the end (`land`).
        if (state === "rests") o.landed?.();
    }
    function end(): void {
        run++;
        led = false;
        cancelAnimationFrame(watching);
        for (const p of [...cuts, ...fades]) p.animation.cancel();
        for (const a of plain) a.cancel();
        lendGlass(origin, false);
        strip();
        origin = null;
        state = "waits";
        present.value = false;
    }
    onScopeDispose(end);
    return { present, begin, laid, close, hand, rested, end };
}
