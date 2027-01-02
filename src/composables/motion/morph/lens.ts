// The lens: the chosen mark of a row, lifted under a hand. It stands out past its bar, its words
// and icons larger, follows the hand one to one, and lands on the nearest place.
//
// The page beneath cannot be bent in Safari, so the lens carries the row's second copy, scaled
// about the lens's own centre. Two windows hold it: the near one's round end is the lens's near
// end and it alone is scaled, so an end stays round at every height; the far one's is the other
// end. The copy moves back by both. The frame round them is where the lens may stand.
// The lens is clear, so each place under it is masked by the lens's own span along the row: no
// word is read twice, and what is behind the row shows between the words.
//
// A lift, a flight and a landing are played by the browser (playTravel). In the hand one frame
// loop writes the same parts from the last pointer event, and it stops when nothing moves.
//
// A lens lives as long as its row. Where the row leaves (another layer, a fold, a seat taken
// out), the lens leaves with it: it plays the fades and shifts the row itself is playing.
import { nextTick } from "vue";
import { readReducedMotion } from "../core/useReducedMotion";
import { motionTempo } from "../core/motionTempo";
import { springPreset } from "../spring/springPresets";
import { dropOf, playTravel, REDUCED, type Course, type Read, type Travel } from "./playTravel";

/** Past the bar on every side, px; how much larger the row reads. */
export const OUT = 6;
const LARGER = 0.15;
/** How far a hand moves along the row before it takes the lens, px. */
const SLOP = 6;
/** The rear edge trails by its speed times this, ms, and by this much at most, px. */
const LAG = 24;
const LONGER = 19;
/** The share of a second a thrown lens runs on, and how fast a row pans at its edge, px a frame. */
const THROW = 0.12;
const PAN = 9;
/** How far past its place a mask reaches, px, so a ring or a badge outside the box shows. */
const PAST = 24;
const WHOLE = `calc(100% + ${2 * PAST}px)`;
/** A lens whose row went in one frame has no fade to follow, and takes this one. */
const GONE = { duration: 90, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "both" } as const;

export interface LensOptions {
    /** What takes the hand: the row's box. */
    host: () => HTMLElement | null;
    /** The bar the lens stands out of. */
    bar: () => HTMLElement | null;
    lens: () => HTMLElement | null;
    places: () => HTMLElement[];
    chosen: () => number;
    /** The copies in the lens, one a place, in the same order. */
    copies: () => HTMLElement[];
    vertical: () => boolean;
    on: () => boolean;
    /** It stays inside the bar, half its room clear of the edge, and as long as the place it is on.
     *  Without it, it stands out past the bar and is longer while it is fast. */
    inside?: boolean;
    /** Whether the lens is drawn at rest, or only while it is up. */
    rests: boolean;
    /** The row's own scroller, while it hides something. */
    pans: () => HTMLElement | null;
    choose: (index: number) => void;
    /** It is about to lift, or is at rest: a row that would cut it makes room, and takes it back. */
    stage?: (up: boolean) => void;
    /** How long a site may take to answer a choice, ms, before the lens goes back. */
    patience?: number;
    /** The hand has it, or has let go. */
    held?: (held: boolean) => void;
    /** The lens is drawn, or gone. */
    drawn?: (drawn: boolean) => void;
}
export interface Lens {
    /** Draw it where the chosen place is laid. */
    rest(): void;
    /** The choice moved: travel there. True where the lens carries it. */
    follow(): boolean;
    /** Neither held nor in flight. */
    idle(): boolean;
    attach(host: HTMLElement): () => void;
    stop(): void;
    /** The row's scroller was scrolled by script: the lens goes with it in this frame. */
    carry(): void;
    /** What holds it is unmounted: a lens in the air stays as it is drawn, and goes with that. */
    unmount(): void;
}

/** What a copy of a place may not carry: a name, a role, a link's target, an id, a press. */
const DROPPED = /^(id|name|href|for|role|tabindex|title|aria-.*|data-testid|data-state|data-glass-dock-seat|data-engagement|data-glass-press|autofocus)$/;
export function copyOf(place: HTMLElement): HTMLElement {
    const copy = place.cloneNode(true) as HTMLElement;
    for (const el of [copy, ...copy.querySelectorAll("*")]) {
        // An icon drawn by reference (`<use href>`) is its `href`; only a link's is a target.
        const draws = el instanceof SVGElement && el.localName !== "a";
        for (const { name } of [...el.attributes]) if (DROPPED.test(name) && !(draws && name === "href")) el.removeAttribute(name);
    }
    return copy;
}
/** A lens for a row that has none in its markup. */
export function lensNode(className = ""): HTMLElement {
    const node = document.createElement("div");
    node.className = `glass-lens ${className}`.trim();
    node.setAttribute("aria-hidden", "true");
    node.inert = true;
    let into: HTMLElement = node;
    for (const name of ["near", "far", "row", "edge", "line", "cap"]) {
        const el = document.createElement("div");
        el.className = `glass-lens__${name}`;
        into.append(el);
        if (name === "near" || name === "far" || name === "edge") into = el;
    }
    return node;
}

type Box = number[];
/** How much an ancestor scales the page: a layout width is a whole number, so near 1 is 1. */
const scaleOf = (el: HTMLElement, width: number): number => {
    const z = width / el.offsetWidth || 1;
    return Math.abs(z - 1) * el.offsetWidth < 1 ? 1 : z;
};
const px = (n: number): string => `${n.toFixed(3)}px`;
const between = (lo: number, x: number, hi: number): number => Math.max(lo, Math.min(hi, x));

export function createLens(o: LensOptions): Lens {
    let boxes: Box[] = [];
    /** Where it stands, its stretch apart: the box, the lift (0 to 1) and how far a rear edge trails. */
    let box: Box | null = null;
    let lift = 0;
    let trail = 0;
    let travel: Travel | null = null;
    let index = -1;
    /** What it is laid by: how far each edge grows, a window's length, the bar's room. */
    let [grow, long, high] = [0, 0, 0];
    let up = false;
    let flight = 0;

    const k = (): 0 | 1 => (o.vertical() ? 1 : 0);
    const mid = (b: Box): number => (b[k()]! + b[k() + 2]!) / 2;
    const size = (b: Box): number => b[k() + 2]! - b[k()]!;
    const parts = (): HTMLElement[] => {
        const near = o.lens()!.firstElementChild as HTMLElement;
        const far = near.firstElementChild as HTMLElement;
        const [row, edge] = far.children;
        return [near, far, row as HTMLElement, edge!.firstElementChild as HTMLElement];
    };
    /** The two places a centre is between, and how far it is from the first to the second, 0 to 1. */
    function spanAt(c: number): [Box, Box, number] {
        const order = [...boxes].sort((a, b) => mid(a) - mid(b));
        const n = Math.max(1, order.findIndex((b) => mid(b) >= c));
        const [a, b] = [order[n - 1]!, order[n] ?? order[n - 1]!];
        return [a, b, mid(b) > mid(a) ? between(0, (c - mid(a)) / (mid(b) - mid(a)), 1) : 0];
    }
    /** Every part, for a lens drawn at `b` and lifted by `l`. One that stays inside its bar is too small
     *  for two places made larger, so half way between them they have their own size, and what its edge
     *  crosses goes on whole past it. */
    function stand(b: Box, l: number): Keyframe[] {
        const i = k();
        const at = (u: number, v: number): string => (i ? `${px(v)} ${px(u)}` : `${px(u)} ${px(v)}`);
        const s = 1 + (2 * grow * l) / high;
        const m = 1 + LARGER * l * (o.inside ? (1 + Math.cos(2 * Math.PI * spanAt(mid(b))[2])) / 2 : 1);
        const [u, v] = [b[i]! - grow * l, b[1 - i]! - grow * l];
        const length = (size(b) + 2 * grow * l) / s;
        const [cu, cv] = [mid(b), (b[1 - i]! + b[3 - i]!) / 2];
        const far = length - long;
        return [
            { translate: at(u, v), scale: `${s}` },
            { translate: at(far, 0) },
            { translate: at((cu * (1 - m) - u) / s - far, (cv * (1 - m) - v) / s), scale: `${m / s}` },
            { translate: at(-far, 0) },
        ];
    }
    /** The box as drawn: its rear edge trailing. */
    const stretched = (b: Box, t: number): Box => b.map((x, i) => (i % 2 !== k() ? x : i < 2 ? x - Math.max(0, t) : x + Math.max(0, -t)));
    /** What a place shows beside a lens at `b`, lifted by `l`: its two masks' sizes, before and after. */
    function beside(place: Box, b: Box, l: number): string {
        const i = k();
        const [from, to] = [b[i]! - grow * l, b[i + 2]! + grow * l];
        const length = size(place);
        return [from - place[i]!, place[i + 2]! - to].map((x) => px(between(0, x + PAST, length + 2 * PAST))).map((x) => (i ? `${WHOLE} ${x}` : `${x} ${WHOLE}`)).join(", ");
    }
    let cut: HTMLElement[] = [];
    /** Mask the places, or give them back whole. */
    function mask(on: boolean): void {
        const next = on ? o.places() : [];
        for (const el of cut) if (!next.includes(el)) (el.removeAttribute("data-lens-cut"), (el.style.maskSize = ""));
        for (const el of next) if (!cut.includes(el)) el.setAttribute("data-lens-cut", k() ? "y" : "x");
        cut = next;
    }
    function draw(): void {
        const b = stretched(box!, trail);
        const at = stand(b, lift);
        parts().forEach((el, i) => Object.assign(el.style, at[i]));
        cut.forEach((el, n) => {
            const to = boxes[n] && beside(boxes[n]!, b, lift);
            if (to && el.style.maskSize !== to) el.style.maskSize = to;
        });
    }
    /** A lens that stands outside the row's scroller, so that it is not cut by it, goes where the
     *  scroller carries the row. */
    let port: HTMLElement | null = null;
    let origin = 0;
    const scrollOf = (el: HTMLElement): number => (k() ? el.scrollTop : el.scrollLeft);
    function carry(): void {
        const lens = o.lens();
        if (port && hand?.slides) hand.scrolled = scrollOf(port) - hand.from;
        if (!port || !lens || port.contains(lens)) return;
        const by = px(origin - scrollOf(port));
        lens.style.translate = k() ? `0 ${by}` : `${by} 0`;
    }
    function follows(to: HTMLElement | null): void {
        port?.removeEventListener("scroll", carry);
        port = to;
        port?.addEventListener("scroll", carry, { passive: true });
        if (port) origin = scrollOf(port);
    }
    /** The place it is on or flies to, its box, and what tells of its leaving. */
    let stood: HTMLElement | undefined;
    let on = -1;
    const stands = (i: number): void => void ([on, stood] = [i, o.places()[i]]);
    let leaves = false;
    let mo: MutationObserver | null = null;
    function show(on: boolean): void {
        if (!on) follows(null);
        const host = o.host();
        if (!on) {
            mo?.disconnect();
            mo = null;
        } else if (host && !mo && !o.rests && typeof MutationObserver !== "undefined") {
            mo = new MutationObserver(() => void (gone() && leave(false)));
            mo.observe(host, { subtree: true, childList: true, attributeFilter: ["inert", "class", "hidden"] });
        }
        o.lens()?.toggleAttribute("data-drawn", on);
        o.drawn?.(on);
    }

    /** Read the row, and lay the frame over it with `room` px to spare on every side. */
    function read(lifts: boolean): boolean {
        const [lens, bar] = [o.lens(), o.bar()];
        const places = o.places();
        if (!lens || !bar || !places[0]?.offsetWidth) return false;
        const i = k();
        lens.style.translate = "";
        follows(o.pans());
        const rects = places.map((el) => el.getBoundingClientRect());
        const was = lens.getBoundingClientRect();
        const z = scaleOf(places[0]!, rects[0]!.width);
        const all = [Math.min(...rects.map((r) => r.left)), Math.min(...rects.map((r) => r.top)), Math.max(...rects.map((r) => r.right)), Math.max(...rects.map((r) => r.bottom))];
        const b = bar.getBoundingClientRect();
        high = (i ? rects[0]!.width : rects[0]!.height) / z;
        const gap = Math.max(0, Math.min(i ? all[0]! - b.left : all[1]! - b.top, i ? b.right - all[2]! : b.bottom - all[3]!) / z);
        grow = lifts ? Math.min(o.inside ? gap / 2 : gap + OUT, room(lens, all, z)) : 0;
        const styles = getComputedStyle(lens);
        const left = (Number.parseFloat(styles.left) || 0) + (all[0]! - was.left) / z - grow;
        const top = (Number.parseFloat(styles.top) || 0) + (all[1]! - was.top) / z - grow;
        const span = [(all[2]! - all[0]!) / z + 2 * grow, (all[3]! - all[1]!) / z + 2 * grow];
        boxes = rects.map((r) => [(r.left - all[0]!) / z + grow, (r.top - all[1]!) / z + grow, (r.right - all[0]!) / z + grow, (r.bottom - all[1]!) / z + grow]);
        const radius = Math.min(Number.parseFloat(getComputedStyle(places[0]!).borderTopLeftRadius) || 0, high / 2, ...boxes.map((x) => size(x) / 2));
        // Longer than it can be drawn by an end, so an outline's other end is never in the window.
        long = Math.ceil(Math.max(...boxes.map(size)) + 2 * grow + LONGER + high);
        Object.assign(lens.style, { left: px(left), top: px(top), width: px(span[0]!), height: px(span[1]!) });
        lens.toggleAttribute("data-y", !!i);
        lens.style.setProperty("--_lens-r", px(radius));
        lens.style.setProperty("--_lens-line", px(1 / (1 + (2 * grow) / high)));
        for (const el of [parts()[0]!, parts()[1]!, parts()[3]!]) Object.assign(el.style, { width: px(i ? high : long), height: px(i ? long : high) });
        o.copies().forEach((el, n) => {
            const at = boxes[n];
            if (at) Object.assign(el.style, { left: px(at[0]!), top: px(at[1]!), width: px(at[2]! - at[0]!), height: px(at[3]! - at[1]!) });
        });
        return true;
    }
    /** What a box that clips, or the window, leaves on every side of the row. */
    function room(lens: HTMLElement, all: number[], z: number): number {
        // A row that pans hides places past its ends, so only the room across it counts.
        const pans = !!o.pans();
        const gaps = (l: number, t: number, r: number, b: number): number =>
            Math.min(...[all[0]! - l, all[1]! - t, r - all[2]!, b - all[3]!].filter((_, n) => !pans || n % 2 !== k()));
        let least = gaps(0, 0, document.documentElement.clientWidth, window.innerHeight);
        for (let el = lens.parentElement; el && el !== document.body; el = el.parentElement) {
            const cs = getComputedStyle(el);
            if (cs.overflowX === "visible" && cs.overflowY === "visible" && !/paint|strict|content/.test(cs.contain)) continue;
            const r = el.getBoundingClientRect();
            const [x, y] = [r.left + el.clientLeft * z, r.top + el.clientTop * z];
            least = Math.min(least, gaps(x, y, x + el.clientWidth * z, y + el.clientHeight * z));
        }
        return Math.max(0, least / z);
    }

    const drawnAt = (t: Travel | null) => (o.inside ? t?.now("lens") : t?.drop("lens"));
    /** Take it out of the air where it is drawn, and lay it again with `lifts` room. */
    function take(lifts = true): Box | null {
        const now = travel?.now("lens");
        const drop = drawnAt(travel);
        const [i, was] = [k(), boxes[0]];
        let [at, v] = [box, [0, 0, 0, 0]];
        if (travel && now && drop) {
            [at, v] = [now.at, now.v];
            trail = travel.now("trail")!.at[0]! + (now.at[i]! - drop.at[i]! || now.at[i + 2]! - drop.at[i + 2]!);
            lift = travel.now("lift")!.at[0]! / 100;
        }
        flight++;
        travel?.cancel();
        travel = null;
        const lifted = lift * grow;
        if (!read(lifts || lift > 0)) return null;
        // The frame may have moved round the row, and the lift is of another height now.
        if (at && was) at = at.map((x, n) => x + boxes[0]![n % 2]! - was[n % 2]!);
        if (grow) lift = Math.min(1, lifted / grow);
        stands(o.chosen());
        box = at ? [...at] : [...boxes[on]!];
        return v;
    }

    /** Its place left the page, or stands in what a dock or a site has put away. A lens drawn at
     *  rest goes on to the chosen place, where there is one. */
    function gone(): boolean {
        if (!stood || !up || (o.rests && o.chosen() >= 0)) return false;
        const shut = stood.closest("[inert]");
        return stood.getClientRects().length === 0 || (!!shut && !shut.contains(o.lens()));
    }
    /** Out with the row, while a landing it was in plays on. The row is read in this same frame,
     *  once what moves it has set out: an observer made now is told after those already there.
     *  A place that is put away and still drawn (a side dock folds round it) keeps its lens. */
    function leave(sure = true): void {
        const lens = o.lens();
        if (leaves) return;
        if (!lens?.hasAttribute("data-drawn")) return rest();
        leaves = true;
        const set = flight;
        const go = (): void => {
            if (left || !leaves) return;
            if (!sure && flight === set && stays(lens)) {
                leaves = false;
                if (hand) return drop();
                if (!waits || o.chosen() !== index) return;
                clearTimeout(waits);
                waits = 0;
                return rest();
            }
            const mine = ++flight;
            clearTimeout(waits);
            waits = 0;
            end();
            const [fades, all] = document.timeline ? withRow(lens) : [[], []];
            void Promise.allSettled(fades.map((a) => a.finished)).then(() => {
                if (flight !== mine) return;
                [leaves, up] = [false, false];
                travel?.cancel();
                travel = null;
                rest();
                for (const a of all) a.cancel();
            });
        };
        if (!document.timeline || typeof ResizeObserver === "undefined") return go();
        const ro = new ResizeObserver(() => (ro.disconnect(), go()));
        ro.observe(document.documentElement);
    }
    /** From its place up to what holds the lens too. */
    function line(lens: HTMLElement): HTMLElement[] {
        const all: HTMLElement[] = [];
        for (let el = stood?.isConnected ? stood : null; el && el !== lens.parentElement; el = el.parentElement) all.push(el);
        return all;
    }
    const fadesOut = (a: Animation): boolean => a.effect instanceof KeyframeEffect && Number(a.effect.getKeyframes().at(-1)?.opacity ?? 1) === 0;
    /** The place is still drawn, and nothing takes it out. */
    function stays(lens: HTMLElement): boolean {
        const all = line(lens);
        return (
            all.length > 0 &&
            stood!.getClientRects().length > 0 &&
            getComputedStyle(stood!).visibility === "visible" &&
            all.every((el) => Number(getComputedStyle(el).opacity) > 0 && !el.getAnimations().some(fadesOut))
        );
    }
    /** Lay the lens on its place, where that is drawn now, and play on it what the row plays: its
     *  fades, and those with its shifts. */
    function withRow(lens: HTMLElement): [Animation[], Animation[]] {
        const row = line(lens);
        const place = boxes[on];
        if (place && row.length > 0 && stood!.getClientRects().length > 0) {
            const [now, was] = [stood!.getBoundingClientRect(), lens.getBoundingClientRect()];
            const z = scaleOf(stood!, now.width);
            // Its shift is played below, so it is laid where the row is without one.
            const by = [0, 0];
            for (const el of row) getComputedStyle(el).translate.split(" ").forEach((x, i) => (by[i]! += Number.parseFloat(x) || 0));
            lens.style.left = px((Number.parseFloat(lens.style.left) || 0) + (now.left - was.left) / z - place[0]! - by[0]!);
            lens.style.top = px((Number.parseFloat(lens.style.top) || 0) + (now.top - was.top) / z - place[1]! - by[1]!);
        }
        const fades: Animation[] = [];
        const shifts: Animation[] = [];
        // Laid over the lens's own shift, or as the row plays it where the lens has none. WebKit
        // plays an added shift on the page's own clock, behind the row's.
        const carried = getComputedStyle(lens).translate !== "none";
        for (const a of row.flatMap((el) => el.getAnimations())) {
            if (!(a.effect instanceof KeyframeEffect)) continue;
            const frames = a.effect.getKeyframes();
            for (const name of ["opacity", "translate"] as const) {
                if (!frames.every((f) => name in f)) continue;
                const mine = lens.animate(
                    frames.map((f) => ({ [name]: f[name], offset: f.computedOffset, easing: f.easing })),
                    { ...a.effect.getTiming(), fill: "both", composite: name === "translate" && (carried || shifts.length > 0) ? "add" : "replace" },
                );
                if (a.startTime !== null) mine.startTime = a.startTime;
                (name === "opacity" ? fades : shifts).push(mine);
            }
        }
        if (!fades.some(fadesOut)) fades.push(lens.animate({ opacity: [1, 0] }, GONE));
        return [fades, [...fades, ...shifts]];
    }

    function rest(): void {
        if (travel || hand || waits || leaves) return;
        o.stage?.(false);
        index = o.chosen();
        [lift, trail] = [0, 0];
        up = false;
        const there = index >= 0 && read(false) && !!boxes[index];
        // One that is not drawn at rest is laid at the chosen place when it next lifts.
        box = there && o.rests ? [...boxes[index]!] : null;
        if (box) draw();
        o.lens()?.removeAttribute("data-lifted");
        o.lens()?.removeAttribute("data-lands");
        mask(false);
        show(there && o.rests);
    }

    /** Travel: to a box, at a lift, from where it is drawn. */
    function play(to: Box, height: number, v: number[], then: () => void): void {
        const mine = ++flight;
        const courses = new Map<unknown, Course>([
            ["lens", { from: box!, to, v }],
            ["lift", { from: [lift * 100], to: [height * 100] }],
            // The stretch it had in the hand goes as the flight's own comes.
            ["trail", { from: [trail], to: [0] }],
        ]);
        const drawn = (r: Read): [Box, number] => [stretched(o.inside ? r("lens") : dropOf(r, "lens"), r("trail")[0]!), r("lift")[0]! / 100];
        const run = (travel = playTravel(courses, [
            ...parts().map((el, n) => ({ el, at: (r: Read) => stand(...drawn(r))[n]! })),
            ...cut.flatMap((el, n) => (boxes[n] ? [{ el, at: (r: Read) => ({ maskSize: beside(boxes[n]!, ...drawn(r)) }) }] : [])),
        ]));
        [box, lift, trail] = [[...to], height, 0];
        draw();
        void Promise.all(run.animations.map((a) => a.finished)).then(
            () => {
                if (flight !== mine) return;
                run.cancel();
                travel = null;
                then();
            },
            () => {},
        );
    }

    let waits: ReturnType<typeof setTimeout> | 0 = 0;
    /** Fly to a place and come to rest there; where the site has not taken it, go back. */
    function land(to: number, v: number[]): void {
        const lens = o.lens()!;
        index = to;
        stands(to);
        lens.toggleAttribute("data-lands", lift > 0);
        lens.removeAttribute("data-lifted");
        const home = (): void => {
            const settle = (): void => {
                clearTimeout(waits);
                waits = 0;
                const now = o.chosen();
                if (now < 0) return leave();
                if (now === to) {
                    const mine = flight;
                    const ending = lens.getAnimations({ subtree: true }).filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
                    void Promise.allSettled(ending.map((a) => a.finished)).then(() => flight === mine && rest());
                }
                else land(now, [0, 0, 0, 0]);
            };
            if (o.chosen() !== to && o.patience) waits = setTimeout(settle, o.patience);
            else settle();
        };
        const end = boxes[to];
        if (!end) return leave();
        if (readReducedMotion() || !document.timeline) return cross(end, home);
        play(end, 0, v, home);
    }
    /** Reduce Motion: out where it was, in where it lands. */
    function cross(to: Box, then: () => void): void {
        const mine = ++flight;
        const lens = o.lens()!;
        const place = (): void => {
            [box, lift, trail] = [[...to], 0, 0];
            draw();
        };
        if (!document.timeline) return (place(), then());
        const half = { duration: REDUCED.duration / 2, easing: REDUCED.easing };
        void lens.animate({ opacity: [1, 0] }, half).finished.then(
            () => {
                if (flight !== mine) return;
                place();
                lens.animate({ opacity: [0, 1] }, half);
                then();
            },
            () => {},
        );
    }

    function follow(): boolean {
        if (leaves) return true;
        if (gone()) {
            leave(false);
            return true;
        }
        if (hand?.slides) return true;
        if (waits && o.chosen() >= 0) {
            clearTimeout(waits);
            waits = 0;
            if (o.chosen() !== index) land(o.chosen(), [0, 0, 0, 0]);
            else rest();
            return true;
        }
        if (o.chosen() === index) return up || o.rests;
        if (!o.rests && !up) {
            index = o.chosen();
            return false;
        }
        if (o.chosen() < 0) {
            leave();
            return true;
        }
        const lifted = lift > 0 || !!travel;
        const v = box ? take(lifted) : null;
        if (!v) {
            rest();
            return true;
        }
        land(o.chosen(), v);
        return true;
    }

    // THE HAND.
    interface Hand {
        readonly id: number;
        /** Where it pressed and where it is, along the row and across it, in the window. */
        readonly down: readonly [number, number];
        at: number;
        /** The point of the lens it holds, from the lens's centre. */
        grip: number;
        readonly inside: boolean;
        slides: boolean;
        path: Array<[number, number]>;
        /** What is left of the way to the hand, and its speed. */
        off: number;
        speed: number;
        /** The row's zero in the window, how far the row has scrolled since, and from where. */
        zero: number;
        zoom: number;
        scrolled: number;
        from: number;
        /** What a row that pans shows, from the same zero. */
        seen: readonly [number, number] | null;
    }
    let hand: Hand | null = null;
    let raf = 0;
    let last = 0;

    /** The lens's box about a centre: as long as the places it is between. */
    function boxAt(c: number): Box {
        const [a, b, p] = spanAt(c);
        const half = (size(a) * (1 - p) + size(b) * p) / 2;
        const out = [...a];
        [out[k()], out[k() + 2]] = [c - half, c + half];
        return out;
    }
    const ends = (): [number, number] => [Math.min(...boxes.map(mid)), Math.max(...boxes.map(mid))];
    const reach = (): number => {
        const [lo, hi] = ends();
        return between(lo, (hand!.at - hand!.zero) / hand!.zoom + hand!.scrolled - hand!.grip, hi);
    };
    /** A row that hides places pans under a lens held at its edge; how far past the edge the lens
     *  would stand while it does. */
    function pan(b: Box): number {
        if (!port || !hand?.seen) return 0;
        const i = k();
        const over = Math.min(0, b[i]! - grow - hand.scrolled - hand.seen[0]) || Math.max(0, b[i + 2]! + grow - hand.scrolled - hand.seen[1]);
        if (Math.abs(over) < 0.5) return 0;
        const was = hand.scrolled;
        port.scrollBy({ [i ? "top" : "left"]: between(-PAN, over, PAN), behavior: "instant" });
        carry();
        const left = over - (hand.scrolled - was);
        return hand.scrolled === was ? 0 : Math.sign(over) * Math.max(0, Math.abs(left) - (o.inside ? 0 : OUT));
    }
    function frame(now: number): void {
        raf = 0;
        if (!hand?.slides) return;
        const calm = readReducedMotion();
        let dt = between(1, now - last, 34);
        last = now;
        const was = mid(box!);
        const spring = springPreset("dock");
        const omega = (2 * Math.PI) / (spring.response * motionTempo());
        const turn = (x: number, v: number, h: number): number => v - (omega * omega * x + 2 * spring.dampingFraction * omega * v) * h;
        const before = was - trail;
        const ms = dt;
        for (; dt > 0; dt -= 2) {
            const h = Math.min(2, dt) / 1000;
            hand.speed = turn(hand.off, hand.speed, h);
            hand.off += hand.speed * h;
            rise = turn(lift - 1, rise, h);
            lift += rise * h;
        }
        if (calm) [hand.off, hand.speed, lift, rise] = [0, 0, 0, 0];
        if (Math.abs(hand.off) < 0.1 && Math.abs(hand.speed) < 4) [hand.off, hand.speed] = [0, 0];
        if (!calm && Math.abs(lift - 1) < 0.002 && Math.abs(rise) < 0.05) [lift, rise] = [1, 0];
        const [lo, hi] = ends();
        let c = between(lo, reach() + hand.off, hi);
        c -= pan(boxAt(c));
        box = boxAt(c);
        // The rear edge keeps a clock of its own behind the centre.
        trail = calm || o.inside ? 0 : between(-LONGER, c - (before + (c - before) * (1 - Math.exp(-ms / LAG))), LONGER);
        if (Math.abs(trail) < 0.05) trail = 0;
        draw();
        const done = hand.off === 0 && trail === 0 && (calm || lift === 1) && Math.abs(reach() - mid(box)) < 0.05;
        if (!done) raf = requestAnimationFrame(frame);
    }
    let rise = 0;
    function wake(): void {
        if (raf || !hand?.slides) return;
        last = performance.now() - 8;
        raf = requestAnimationFrame(frame);
    }

    let left = false;
    const spot = (e: PointerEvent): number => (k() ? e.clientY : e.clientX);
    function onDown(e: PointerEvent): void {
        if (!o.on() || hand || leaves || e.button !== 0 || !e.isPrimary || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const chosen = o.chosen();
        const places = o.places();
        if (chosen < 0 || places.length < 2 || !(e.target instanceof Element)) return;
        const lens = o.lens();
        if (!lens) return;
        // On the lens where it is drawn, else on a place of a row that shows them all.
        const live = up || o.rests ? drawnAt(travel)?.at ?? box : null;
        let inside: boolean;
        if (live) {
            const r = lens.getBoundingClientRect();
            const u = spot(e) - (k() ? r.top : r.left);
            const g = grow * (travel ? travel.now("lift")!.at[0]! / 100 : lift);
            inside = u >= live[k()]! - g && u <= live[k() + 2]! + g;
        } else inside = places[chosen]!.contains(e.target);
        if (!inside && (o.pans() || !places.some((p) => p.contains(e.target as Element)))) return;
        clearTimeout(waits);
        waits = 0;
        hand = { id: e.pointerId, down: [spot(e), k() ? e.clientX : e.clientY], at: spot(e), grip: 0, inside, slides: false, path: [[e.timeStamp, spot(e)]], off: 0, speed: 0, zero: 0, zoom: 1, scrolled: 0, from: 0, seen: null };
        listen(true);
        if (inside) lifts();
    }
    /** Up, where it is. */
    function lifts(): void {
        o.stage?.(true);
        const v = take();
        if (!v) return;
        const lens = o.lens()!;
        up = true;
        mask(!readReducedMotion());
        draw();
        show(true);
        lens.toggleAttribute("data-lifted", !readReducedMotion());
        if (!readReducedMotion() && document.timeline) play([...box!], 1, [0, 0, 0, 0], () => {});
    }
    function onMove(e: PointerEvent): void {
        if (!hand || e.pointerId !== hand.id) return;
        const u = spot(e);
        if (!hand.slides) {
            const [along, across] = [Math.abs(u - hand.down[0]), Math.abs((k() ? e.clientX : e.clientY) - hand.down[1])];
            // Across the row it is the page's.
            if (across >= SLOP && across > along) return drop();
            if (along < SLOP) return;
            slide(e);
            if (!hand) return;
        }
        hand.path = [...hand.path.filter(([t]) => e.timeStamp - t < 80), [e.timeStamp, u]];
        hand.at = u;
        wake();
    }
    function slide(e: PointerEvent): void {
        const host = o.host();
        o.stage?.(true);
        const v = host && take();
        if (!v || !hand) return drop();
        const lens = o.lens()!;
        const r = lens.getBoundingClientRect();
        hand.zoom = scaleOf(lens, r.width);
        hand.zero = k() ? r.top : r.left;
        const at = (u: number): number => (u - hand!.zero) / hand!.zoom;
        const seen = o.pans()?.getBoundingClientRect();
        hand.seen = seen ? [at(k() ? seen.top : seen.left), at(k() ? seen.bottom : seen.right)] : null;
        hand.grip = hand.inside ? at(hand.down[0]) - mid(box!) : 0;
        hand.at = spot(e);
        hand.off = mid(box!) - reach();
        hand.slides = true;
        hand.from = port ? scrollOf(port) : 0;
        rise = 0;
        up = true;
        try {
            host.setPointerCapture(e.pointerId);
        } catch {
            // A pointer that is already gone ends by its own event.
        }
        const calm = readReducedMotion();
        if (calm && !hand.inside && document.timeline) lens.animate({ opacity: [0, 1] }, { duration: REDUCED.duration / 2, easing: REDUCED.easing });
        show(true);
        lens.toggleAttribute("data-lifted", !calm);
        lens.setAttribute("data-slides", "");
        mask(!calm);
        o.held?.(true);
        document.getSelection()?.removeAllRanges();
    }
    /** The hand is gone, and nothing was chosen by it. */
    function drop(): void {
        if (!hand) return;
        const { slides, inside } = hand;
        end();
        if (!slides && !inside) return;
        if (o.chosen() < 0) return leave();
        if (take()) land(o.chosen(), [0, 0, 0, 0]);
        else rest();
    }
    function end(): void {
        const was = hand;
        cancelAnimationFrame(raf);
        raf = 0;
        hand = null;
        listen(false);
        o.lens()?.removeAttribute("data-slides");
        if (was?.slides) o.held?.(false);
    }
    function onUp(e: PointerEvent): void {
        if (!hand || e.pointerId !== hand.id) return;
        if (!hand.slides) return drop();
        const [first, latest] = [hand.path[0]!, hand.path.at(-1)!];
        const v = latest[0] > first[0] && e.timeStamp - latest[0] < 80 ? ((latest[1] - first[1]) / (latest[0] - first[0])) * 1000 : 0;
        const c = mid(box!);
        const places = o.places();
        const shut = (el: HTMLElement): boolean => (el as HTMLButtonElement).disabled === true || el.getAttribute("aria-disabled") === "true";
        const [to] = boxes.map((b, i) => ({ i, off: Math.abs(mid(b) - c - v * THROW) })).filter(({ i }) => places[i] && !shut(places[i]!)).sort((a, b) => a.off - b.off);
        end();
        const goes = to ? to.i : o.chosen();
        const speed = [0, 1, 2, 3].map((i) => (i % 2 === k() && Math.sign(mid(boxes[goes]!) - c) === Math.sign(v) ? v : 0));
        land(goes, speed);
        if (goes !== o.chosen()) o.choose(goes);
        // The press ends as a slide: no place it began or ended on is clicked by it.
        const mute = (c: Event): void => (c.stopImmediatePropagation(), c.preventDefault());
        window.addEventListener("click", mute, { capture: true, once: true });
        setTimeout(() => window.removeEventListener("click", mute, true), 40);
    }
    const onCancel = (e: Event): void => {
        if (hand && (!("pointerId" in e) || (e as PointerEvent).pointerId === hand.id)) drop();
    };
    /** A link or a picture under the hand is not dragged away. */
    const onDrag = (e: Event): void => {
        if (hand) e.preventDefault();
    };
    function listen(on: boolean): void {
        const turn = on ? "addEventListener" : "removeEventListener";
        window[turn]("pointermove", onMove as EventListener);
        window[turn]("pointerup", onUp as EventListener, true);
        window[turn]("pointercancel", onCancel, true);
        window[turn]("blur", onCancel);
        window[turn]("contextmenu", onCancel, true);
    }

    return {
        rest: () => void nextTick(rest),
        follow,
        idle: () => !hand && !travel && !waits && !leaves,
        carry,
        attach(host) {
            host.addEventListener("pointerdown", onDown);
            host.addEventListener("dragstart", onDrag);
            return () => {
                host.removeEventListener("pointerdown", onDown);
                host.removeEventListener("dragstart", onDrag);
            };
        },
        unmount() {
            if (!hand && !travel && !waits && !leaves) return;
            left = true;
            end();
            clearTimeout(waits);
            flight++;
            follows(null);
            mo?.disconnect();
        },
        stop() {
            if (left) return;
            leaves = false;
            mo?.disconnect();
            mo = null;
            end();
            clearTimeout(waits);
            waits = 0;
            flight++;
            travel?.cancel();
            travel = null;
            mask(false);
            follows(null);
            o.stage?.(false);
        },
    };
}
