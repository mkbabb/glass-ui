// THE LAID FIELD: which nodes and links are on the ground, how each comes and goes, and the one
// paint of them. The engine (`./constellationField`) moves the nodes; this says what is seen.
import { hashString, mulberry32 } from "../../composables/glass/procedural/prng";
import { apart, crosses, type Box } from "../grounds/clear";
import { css, over, type GroundColours, type GroundInks } from "../grounds/law";
import { handLight, handLines, joinBy, nodeAt, rehome, show, swingOf } from "./constellationField";
import type { ConstellationField, ConstellationNode } from "./constellationTypes";
import { DEPTH_SIZE, depthOf, linkHomes, linkReaches, linkWeight, type Place } from "./groundField";

const FADE_MS = 200;
/** The cosine of 15 degrees: a line nearer a link than this lies along it. */
const ALONG = 0.966;
/** Px a line to the hand keeps from the middle of a dot it does not end at. */
const PASS = 8;
const DRAW_MS = 240;
const SWEEP_MS = 600;
/** Steps an ink is drawn in, so what shares a step shares a stroke. A step is half a percent. */
const STEPS = 200;

interface Seen {
    key: string;
    depth: 0 | 1 | 2;
    /** 0 to 1, and where it is going. */
    ink: number;
    to: 0 | 1;
    /** When it may start to show, on the clock `step` is given. */
    from: number;
}
interface Link extends Omit<Seen, "depth"> {
    a: ConstellationNode;
    b: ConstellationNode;
    /** How much of it is drawn, first node to second. */
    drawn: number;
    /** The farthest apart its homes may be. */
    reach: number;
}

export interface LaidField {
    /** Put these places on the ground: what stays keeps its node, what joins or leaves fades. */
    lay(places: readonly Place[], spacing: number, how: { now: number; sweep?: "ltr" | "rtl"; cut?: boolean }): void;
    /**
     * The same nodes, linked again on the homes they have (a field laid by a count). `open` lets a
     * home with far neighbours reach past `reach` to them.
     */
    relink(reach: number, degree: number, open: boolean, cut?: boolean): void;
    /** Keep out of these boxes. */
    clear(boxes: readonly Box[], cut?: boolean): void;
    /** Advance the fades; true while one runs. */
    step(now: number, dtMs: number): boolean;
    paint(ctx: CanvasRenderingContext2D, look: Look): void;
}
export interface Look {
    inks: GroundInks;
    lineInks: GroundInks;
    /** The nodes' colours; a clear ground's dots are see-through. */
    node: GroundColours & { clear: boolean };
    line: string;
    accent: string;
    accentIndex: number;
    accentAlpha: number;
    spacing: number;
    /** The whole field's presence. */
    presence: number;
}

/** When the sweep's front, on `--ease-out-expo`, has gone `p` of the way, as a share of its time. */
const frontAt = (p: number): number => Math.min(1, -Math.log2(Math.max(1 - p, 0.001)) / 10);

export function createLaidField(field: ConstellationField, seed: () => number, size: () => number): LaidField {
    const seen = new WeakMap<ConstellationNode, Seen>();
    let links: Link[] = [];
    let boxes: readonly Box[] = [];
    let holes: readonly Box[] = [];
    // A hand is joined to a node only where the line would cross no marked word, so none stops in
    // mid-air, and would not lie along a link the node has or run past another dot, where the two
    // read as one doubled line.
    joinBy(field, (n, hand) => {
        if (boxes.some((b) => crosses(b, hand.x, hand.y, n.x, n.y))) return false;
        const [hx, hy] = [hand.x - n.x, hand.y - n.y];
        const d = Math.hypot(hx, hy);
        const along = links.some((l) => {
            if (!l.to || (l.a !== n && l.b !== n)) return false;
            const o = l.a === n ? l.b : l.a;
            const [x, y] = [o.x - n.x, o.y - n.y];
            return hx * x + hy * y > ALONG * d * Math.hypot(x, y);
        });
        if (along) return false;
        return !field.nodes.some((o) => {
            if (o === n || !of(o).to) return false;
            const [x, y] = [o.x - n.x, o.y - n.y];
            const on = hx * x + hy * y;
            return on > 0 && on < d * d && Math.abs(hx * y - hy * x) < PASS * d;
        });
    });
    let link = { reach: 0, degree: 3, open: true };
    const of = (n: ConstellationNode): Seen => {
        let s = seen.get(n);
        // A node `seedField` laid: on the ground whole.
        if (!s) seen.set(n, (s = { key: "", depth: depthOf(n.z ?? 0.5), ink: 1, to: 1, from: 0 }));
        return s;
    };
    // A node turns and leans, and its links with it, so a word is kept clear of all they can reach.
    const wide = ([l, t, r, b]: Box, by: number): Box => [l - by, t - by, r + by, b + by];
    const hides = (n: ConstellationNode): boolean => {
        const { x, y } = nodeAt(n);
        const by = swingOf(n);
        return boxes.some((b) => crosses(wide(b, by), x, y, x, y));
    };
    const placed = (): ConstellationNode[] => field.nodes.filter((n) => !gone.has(n));
    const gone = new WeakSet<ConstellationNode>();

    function mark(cut: boolean): void {
        // Nodes with a link, and those of them with one that shows.
        const linked = new Set<ConstellationNode>();
        const joined = new Set<ConstellationNode>();
        for (const l of links) {
            const [a, b] = [nodeAt(l.a), nodeAt(l.b)];
            const by = Math.max(swingOf(l.a), swingOf(l.b));
            l.to = l.key && !boxes.some((x) => crosses(wide(x, by), a.x, a.y, b.x, b.y)) ? 1 : 0;
            if (cut) [l.ink, l.drawn] = [l.to, 1];
            if (l.key) for (const n of [l.a, l.b]) (linked.add(n), l.to && joined.add(n));
        }
        for (const n of field.nodes) {
            const s = of(n);
            // A node whose every link a word has hidden goes with them, so no dot is left alone.
            s.to = gone.has(n) || hides(n) || (linked.has(n) && !joined.has(n)) ? 0 : 1;
            show(n, s.to === 1);
            if (cut) s.ink = s.to;
        }
    }
    function relink(reach: number, degree: number, open: boolean, cut = false): void {
        link = { reach, degree, open };
        const nodes = placed();
        const homes = nodes.map(nodeAt);
        const was = new Map<ConstellationNode, Map<ConstellationNode, Link>>();
        for (const l of links) (was.get(l.a) ?? was.set(l.a, new Map()).get(l.a)!).set(l.b, l);
        const reaches = open ? linkReaches(homes, reach) : homes.map(() => reach);
        const next = linkHomes(homes, reaches, degree).map(([i, j, far]): Link => {
            const [a, b] = [nodes[i]!, nodes[j]!];
            const old = was.get(a)?.get(b) ?? was.get(b)?.get(a);
            if (old) links.splice(links.indexOf(old), 1);
            return old
                ? Object.assign(old, { key: "link", reach: far })
                : { key: "link", a, b, ink: 0, to: 1, from: 0, drawn: 0, reach: far };
        });
        // What is no longer a link fades where it is.
        links = [...next, ...links.filter((l) => l.ink > 0).map((l) => Object.assign(l, { key: "" }))];
        mark(cut);
    }
    return {
        relink,
        lay(places, spacing, { now, sweep, cut = false }) {
            const was = new Map(field.nodes.filter((n) => of(n).key).map((n) => [of(n).key, n]));
            const next = places.map((p) => {
                const old = was.get(p.key);
                if (old) {
                    was.delete(p.key);
                    gone.delete(old);
                    rehome(old, p.x, p.y);
                    return old;
                }
                const rng = mulberry32(seed() ^ hashString(p.key));
                const depth = depthOf(rng());
                const node: ConstellationNode = {
                    x: p.x, y: p.y, vx: 0, vy: 0,
                    r: (size() * DEPTH_SIZE[depth]) / 2,
                    dim: depth === 0,
                    z: depth / 2,
                };
                rehome(node, p.x, p.y, { rng, spacing });
                const across = p.x / Math.max(field.w, 1);
                const wait = sweep ? SWEEP_MS * frontAt(sweep === "rtl" ? 1 - across : across) : 0;
                seen.set(node, { key: p.key, depth, ink: 0, to: 1, from: now + wait });
                return node;
            });
            const leaving = [...was.values()].filter((n) => !cut && of(n).ink > 0);
            leaving.forEach((n) => gone.add(n));
            field.nodes = [...next, ...leaving];
            relink(link.reach, link.degree, link.open, cut);
        },
        clear(next, cut = false) {
            boxes = next;
            holes = apart(next);
            mark(cut);
        },
        step(now, dtMs) {
            let moving = false;
            const toward = (s: { ink: number; to: number; from: number }): void => {
                if (s.ink === s.to) return;
                moving = true;
                if (s.to && now < s.from) return;
                s.ink = s.to ? Math.min(1, s.ink + dtMs / FADE_MS) : Math.max(0, s.ink - dtMs / FADE_MS);
            };
            for (const n of field.nodes) toward(of(n));
            for (const l of links) {
                if (l.to && l.drawn < 1) {
                    moving = true;
                    // Drawn once both its nodes stand.
                    if (of(l.a).ink < 1 || of(l.b).ink < 1) continue;
                    l.ink = 1;
                    l.drawn = Math.min(1, l.drawn + dtMs / DRAW_MS);
                } else toward(l);
            }
            if (!moving) {
                if (field.nodes.some((n) => gone.has(n))) field.nodes = placed();
                links = links.filter((l) => l.key);
            }
            return moving;
        },
        paint(ctx, look) {
            const strokes = new Map<number, number[]>();
            const accents = new Map<number, number[]>();
            const focal = field.nodes[look.accentIndex];
            const put = (into: Map<number, number[]>, alpha: number, ...v: number[]): void => {
                const step = Math.round(alpha * STEPS);
                if (step < 1) return;
                const there = into.get(step);
                if (there) there.push(...v);
                else into.set(step, v);
            };
            for (const l of links) {
                const { a, b } = l;
                const share = Math.min(l.ink, of(a).ink, of(b).ink) * look.presence;
                if (!share || !l.drawn) continue;
                const [dx, dy] = [b.x - a.x, b.y - a.y];
                const d = Math.hypot(dx, dy);
                // From one dot's edge to the other's, so no pixel carries both inks.
                const [from, to] = [a.r / d, 1 - b.r / d];
                if (to <= from) continue;
                const end = from + (to - from) * l.drawn;
                // By the nearer of its ends, so a link answers with its dot.
                const lit = Math.max(handLight(field, a.x, a.y), handLight(field, b.x, b.y));
                const accent = !!focal && (a === focal || b === focal);
                const ink = accent
                    ? look.accentAlpha
                    : look.lineInks.link + (look.lineInks.linkLit - look.lineInks.link) * lit;
                put(
                    accent ? accents : strokes,
                    ink * linkWeight(d, look.spacing, l.reach) * share,
                    a.x + dx * from, a.y + dy * from, a.x + dx * end, a.y + dy * end,
                );
            }
            ctx.lineWidth = 1;
            for (const [into, colour] of [[strokes, look.line], [accents, look.accent]] as const) {
                ctx.strokeStyle = colour;
                for (const [step, v] of into) {
                    ctx.globalAlpha = step / STEPS;
                    ctx.beginPath();
                    for (let i = 0; i < v.length; i += 4) {
                        ctx.moveTo(v[i]!, v[i + 1]!);
                        ctx.lineTo(v[i + 2]!, v[i + 3]!);
                    }
                    ctx.stroke();
                }
            }
            // The hand's own lines, cut at a marked word's room.
            const { x, y, to } = handLines(field);
            if (to.length) {
                ctx.save();
                if (holes.length) {
                    ctx.beginPath();
                    ctx.rect(-1, -1, field.w + 2, field.h + 2);
                    for (const [l, t, r, b] of holes) ctx.rect(l, t, r - l, b - t);
                    ctx.clip("evenodd");
                }
                ctx.strokeStyle = look.line;
                for (const { node, share } of to) {
                    const d = Math.hypot(node.x - x, node.y - y);
                    if (d <= node.r) continue;
                    const near = 1 - node.r / d;
                    ctx.globalAlpha = look.lineInks.linkLit * share * look.presence;
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + (node.x - x) * near, y + (node.y - y) * near);
                    ctx.stroke();
                }
                ctx.restore();
            }
            // A standing dot is solid, so a grid line or a link under it adds nothing to its ink.
            const dots = new Map<number, number[]>();
            const fading = new Map<number, number[]>();
            for (const n of field.nodes) {
                const s = of(n);
                if (!s.ink) continue;
                const lit = handLight(field, n.x, n.y);
                const [ink, most] = [look.inks.node[s.depth], look.inks.lit[s.depth]];
                const share = s.ink * look.presence;
                const at = ink + (most - ink) * lit;
                if (share < 1 || look.node.clear) put(fading, at * share, n.x, n.y, n.r);
                else put(dots, at, n.x, n.y, n.r);
            }
            const { paper, ink: colour } = look.node;
            for (const [into, solid] of [[fading, false], [dots, true]] as const)
                for (const [step, v] of into) {
                    ctx.fillStyle = css(solid ? over(paper, colour, step / STEPS) : colour);
                    ctx.globalAlpha = solid ? 1 : step / STEPS;
                    ctx.beginPath();
                    for (let i = 0; i < v.length; i += 3) {
                        ctx.moveTo(v[i]! + v[i + 2]!, v[i + 1]!);
                        ctx.arc(v[i]!, v[i + 1]!, v[i + 2]!, 0, Math.PI * 2);
                    }
                    ctx.fill();
                }
            ctx.globalAlpha = 1;
        },
    };
}
