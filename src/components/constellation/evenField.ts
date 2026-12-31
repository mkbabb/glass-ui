// THE EVEN FIELD: where a node lives, how it turns round that place, and how it leans to a
// hand. Pure sums, and the engine's own: nothing here is exported from the package.
//
// Every node has a HOME. The homes are a Poisson-disc fill (Bridson 2007), so no two stand
// nearer than one spacing, and a node only ever leaves its home by a bounded turn and a
// bounded lean. Nothing adds speed to a node, so no heap can form under a held pointer.

/** Nodes a Poisson-disc fill lays to one spacing squared of area. */
const FILL = 0.62;
/** The hand's reach at the least and at the most, CSS px, and the least in spacings. */
export const HAND_REACH = 120;
const REACH_MOST = 420;
const REACH_SPACINGS = 2.5;
/** A link's reach, in spacings. */
export const LINK_SPACINGS = 1.5;

/** The spacing at which `count` nodes fill `w × h`. */
export function spacingOf(count: number, w: number, h: number): number {
    return Math.sqrt((FILL * Math.max(w, 1) * Math.max(h, 1)) / Math.max(count, 1));
}

/** Bridson's fill of `w × h`: no two places nearer than `s`. */
function fill(rng: () => number, w: number, h: number, s: number): [number, number][] {
    const cell = s / Math.SQRT2;
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    const grid = new Int32Array(cols * rows).fill(-1);
    const places: [number, number][] = [];
    const open: number[] = [];
    const put = (x: number, y: number): void => {
        grid[Math.floor(y / cell) * cols + Math.floor(x / cell)] = places.length;
        open.push(places.length);
        places.push([x, y]);
    };
    const free = (x: number, y: number): boolean => {
        if (x < 0 || y < 0 || x >= w || y >= h) return false;
        const cx = Math.floor(x / cell);
        const cy = Math.floor(y / cell);
        for (let j = Math.max(0, cy - 2); j <= Math.min(rows - 1, cy + 2); j++)
            for (let i = Math.max(0, cx - 2); i <= Math.min(cols - 1, cx + 2); i++) {
                const q = places[grid[j * cols + i]!];
                if (q && (q[0] - x) ** 2 + (q[1] - y) ** 2 < s * s) return false;
            }
        return true;
    };
    put(rng() * w, rng() * h);
    while (open.length) {
        const n = Math.floor(rng() * open.length);
        const [px, py] = places[open[n]!]!;
        let laid = false;
        for (let t = 0; t < 30 && !laid; t++) {
            const a = rng() * Math.PI * 2;
            const r = s * (1 + rng());
            const x = px + Math.cos(a) * r;
            const y = py + Math.sin(a) * r;
            if ((laid = free(x, y))) put(x, y);
        }
        if (!laid) open.splice(n, 1);
    }
    return places;
}

/**
 * `count` places, evenly. The fill lands a few over or under the count its spacing asks for,
 * so it is drawn a little close until it has enough, and the most crowded go until the count
 * is met: taking one away never brings two others nearer.
 */
export function evenPlaces(
    rng: () => number,
    count: number,
    w: number,
    h: number,
): [number, number][] {
    if (!(count > 0) || !(w > 0) || !(h > 0)) return [];
    let s = spacingOf(count, w, h);
    let places = fill(rng, w, h, s);
    while (places.length < count) places = fill(rng, w, h, (s *= 0.97));
    while (places.length > count) {
        let most = 0;
        let near = Infinity;
        places.forEach(([x, y], i) => {
            // The two nearest neighbours, so of a close pair the one hemmed in goes.
            let a = Infinity;
            let b = Infinity;
            places.forEach(([u, v], j) => {
                if (i === j) return;
                const d = Math.hypot(u - x, v - y);
                if (d < a) [a, b] = [d, a];
                else if (d < b) b = d;
            });
            if (a + b / 4 < near) [near, most] = [a + b / 4, i];
        });
        places.splice(most, 1);
    }
    return places;
}

/** A node's home and its turn: two circles run against each other, 20 to 32 s and 0.618 of that. */
export interface Home {
    x: number;
    y: number;
    /** The farthest the node strays, px. */
    stray: number;
    /** The slow circle's rate, radians a second, and each circle's start. */
    rate: number;
    a: number;
    b: number;
    /** The farthest it leans to a hand, px. */
    lean: number;
    /** What is left of a move that was not the engine's (a pin let go, a well), easing to 0. */
    ox: number;
    oy: number;
}

/** A home at `(x, y)` in a field of spacing `s`; `z` is the node's depth, 1 nearest. */
export function makeHome(rng: () => number, x: number, y: number, z: number, s: number): Home {
    const home: Home = {
        x,
        y,
        stray: (s / 8) * (0.5 + 0.5 * z),
        rate: (2 * Math.PI) / (20 + 12 * rng()),
        a: rng() * Math.PI * 2,
        b: rng() * Math.PI * 2,
        lean: Math.min(4 + 2 * z, s / 4),
        ox: 0,
        oy: 0,
    };
    // The node starts on its home and eases on to its turn.
    const [px, py] = turnAt(home, 0);
    home.ox = x - px;
    home.oy = y - py;
    return home;
}

/** Where a node stands at `t` seconds, before any lean. A closed form: any frame rate draws one path. */
export function turnAt(h: Home, t: number): [number, number] {
    const p = h.rate * t + h.a;
    const q = 1.618 * h.rate * t + h.b;
    return [
        h.x + h.stray * (0.7 * Math.cos(p) + 0.3 * Math.cos(q)),
        h.y + h.stray * (0.7 * Math.sin(p) - 0.3 * Math.sin(q)),
    ];
}

/**
 * The share of a lean at `d` px from the hand, for a reach of `r`: none at the hand, so nothing
 * is pulled on to it, whole at 0.45 of the reach, and none, with no slope, at the reach.
 */
export function leanAt(d: number, r = HAND_REACH): number {
    const x = d / r;
    return x >= 1 ? 0 : 3.494 * x * (1 - x * x) ** 2;
}

/** A hand over the field: its place, px, its strength, 0 to 1, and how far it reaches, px. */
export interface Hand {
    x: number;
    y: number;
    s: number;
    r: number;
}

/** The homes nearest a hand that a field asks after. */
export const NEAR = 13;
/**
 * How far a hand reaches in a field of spacing `s`. `near` holds its distances to its `NEAR`
 * nearest homes, nearest first. Where homes are sparse the reach grows until the second one leans
 * whole, and it stops before the thirteenth comes within three quarters of it.
 */
export function reachOf(s: number, near: readonly number[]): number {
    const grown = Math.min(REACH_MOST, (near[1] ?? Infinity) / 0.447, (near[NEAR - 1] ?? Infinity) / 0.75);
    return Math.max(HAND_REACH, REACH_SPACINGS * s, grown);
}

/** A line from the hand to a node, and how far it has come in, 0 to 1. */
export interface HandLine<N> {
    node: N;
    ink: number;
}
const LINES = 3;
const LINE_S = 0.1;
/**
 * The lines from a hand to the three nodes nearest it, `dt` seconds on. A line whose node is no
 * longer one of them goes before the next takes its place, so there are never more than three.
 */
export function stepLines<N>(lines: readonly HandLine<N>[], nearest: readonly N[], dt: number): HandLine<N>[] {
    const three = nearest.slice(0, LINES);
    const next = lines
        .map(({ node, ink }) => ({ node, ink: Math.min(1, ink + (three.includes(node) ? dt : -dt) / LINE_S) }))
        .filter((l) => l.ink > 0);
    for (const node of three)
        if (next.length < LINES && !next.some((l) => l.node === node)) next.push({ node, ink: 0 });
    return next;
}

const RISE_S = 0.08;
const FALL_S = 0.15;

/** Bring the hand's strength toward its target over `dt` seconds. */
export function easeHand(hand: Hand, on: boolean, dt: number): void {
    hand.s += ((on ? 1 : 0) - hand.s) * (1 - Math.exp(-dt / (on ? RISE_S : FALL_S)));
    if (!on && hand.s < 0.005) hand.s = 0;
}

/** How far a place `d` px from the hand is lit, 0 to 1. */
export function litAt(hand: Hand, x: number, y: number): number {
    if (hand.s === 0) return 0;
    const q = ((x - hand.x) ** 2 + (y - hand.y) ** 2) / hand.r ** 2;
    return q >= 1 ? 0 : hand.s * (1 - q) ** 2;
}

/** A mouse that has stopped is let go after this long, so no lean stands under what is read. */
const IDLE_MS = 600;
/** Once let go, a mouse has to travel this far to be answered again, px, or be pressed. */
const TRAVEL = 3;
/** A tap is held this long, so its answer finishes rising. */
const TAP_MS = 240;

/**
 * Whether the field should lean to the pointer this frame. `place` is the pointer in the
 * field's own px, null when it is not over the field; `presses` counts the page's presses.
 */
export function createHandWatch(): (
    place: { x: number; y: number } | null,
    now: number,
    presses?: number,
) => { on: boolean; arrived: boolean } {
    let last: { x: number; y: number } | null = null;
    let movedAt = -Infinity;
    let since = -Infinity;
    let was = false;
    let pressed = 0;
    return (place, now, presses = 0) => {
        const travel = place && last ? Math.hypot(place.x - last.x, place.y - last.y) : Infinity;
        const moved = !!place && (presses !== pressed || (was ? travel > 0 : travel >= TRAVEL));
        if (moved) movedAt = now;
        pressed = presses;
        const over = !!place && now - movedAt < IDLE_MS;
        const arrived = over && !was && now - since >= TAP_MS;
        if (arrived) since = now;
        // At rest, travel is from where the pointer stopped.
        if (moved || !place) last = place && { ...place };
        was = over || now - since < TAP_MS;
        return { on: was, arrived };
    };
}
