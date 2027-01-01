// What a dock opens grows from the glass that was pressed and goes back into it, on the
// `dock` spring at the pace its own travel asks for (src/components/_shared/overlay:
// grow.ts for a menu's plate, laid over its button; grow-away.ts for a Select's list,
// laid over its field and carried so the chosen word comes home). These read such a plate
// by the box that is seen of it: how far that box still stands from what was pressed,
// against the same clock worked out here from the spring and its pace, never from the
// keyframes the page plays.
import { springPreset } from "../../src/composables/motion/spring/springPresets";
import { legs } from "../../src/components/_shared/overlay/grow-away";
import { paceOf } from "../../src/components/_shared/overlay/grow-clock";
import type { Box, Film, Frame } from "./film";

const FRAME = 1000 / 60;

/** How a plate goes: laid over what was pressed, or carried to it. */
export type Growth = "over" | "away";

/** The share of the trip the `dock` spring has gone, `ms` after it set out from rest. */
function spring(ms: number, pace: number): number {
    if (ms <= 0) return 0;
    const { response, dampingFraction: z } = springPreset("dock");
    const w = (2 * Math.PI) / (response * pace);
    const d = w * Math.sqrt(1 - z * z);
    const t = ms / 1000;
    return Math.min(1, 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t)));
}

/** How much of its way out the edge that goes farthest has, `ms` into a way back, and the
 *  plate's carry. A plate carried home retraces its way out: it holds still over what was
 *  pressed while that shows through, and its curve is the same one backward. */
function wayBack(kind: Growth, ms: number, pace: number): { edge: number; carry: number } {
    const left = 1 - spring(ms, pace);
    if (kind === "over") return { edge: left, carry: left };
    const gone = legs(left);
    return { edge: gone.block, carry: gone.carry };
}

const edgesOf = (from: Box, to: Box) => [from.l - to.l, from.t - to.t, from.r - to.r, from.b - to.b].map(Math.abs);
export const apart = (a: Box, b: Box): number => Math.max(...edgesOf(a, b));

export type Trip = { rest: Box; home: Box; kind: Growth; pace: number; out: (f: Frame) => number; fastest: number; landing: number; stray: (samples: [number, number][]) => number };

/** The trip a film shows: the plate as it is laid, what was pressed as the film ends, how
 *  far out the plate stands on a frame (1 at rest, 0 on what was pressed or not drawn), and
 *  what the growth's clock allows one frame and the whole way. */
export function tripOf(film: Film, kind: Growth): Trip {
    const drawn = film.frames.filter((f) => f.grown?.drawn);
    if (drawn.length === 0) throw new Error(`no frame shows a plate that grows ${JSON.stringify(film.frames.slice(-2))}`);
    const rest = drawn[drawn.length - 1].grown!.laid;
    const home = [...film.frames].reverse().find((f) => f.pressed)!.pressed!.box;
    // The edge that goes farthest carries the read; the others arrive before it.
    const far = edgesOf(rest, home);
    const k = (["l", "t", "r", "b"] as const)[far.indexOf(Math.max(...far))];
    const long = rest[k] - home[k];
    const pace = paceOf(...far);
    // How much of that edge's way the plate is carried by; the cut travels the rest.
    const side = k === "l" || k === "r" ? "l" : "t";
    const shifts = drawn.map((f) => (side === "l" ? f.grown!.at[0] : f.grown!.at[1]) - f.grown!.laid[side]);
    const carried = shifts.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0) / -long;
    const clock = (ms: number) => {
        const { edge, carry } = wayBack(kind, ms, pace);
        return edge * (1 - carried) + carry * carried;
    };
    let fastest = 0;
    for (let t = 0; t < 400; t++) fastest = Math.max(fastest, Math.abs(clock(t) - clock(t + FRAME)));
    // The trip ends where its box is drawn home: within the 0.05 px its curve is drawn to.
    let landing = 0;
    while (1 - spring(landing, pace) > 0.05 / Math.max(...far)) landing++;
    return {
        rest,
        home,
        kind,
        pace,
        fastest: +fastest.toFixed(3),
        landing,
        out: (f) => (f.grown?.drawn ? Math.min(1, Math.max(0, (f.grown.seen[k] - home[k]) / long)) : 0),
        // The most a way back strays from that clock, at its best start: up to 40 ms after the
        // input (its own latency), or the frame before it, whose time a trip sets out at. The
        // samples are ms from the input.
        stray: (samples) => {
            let best = Infinity;
            for (let o = -16; o <= 40; o += 2) {
                let worst = 0;
                for (const [t, v] of samples) worst = Math.max(worst, Math.abs(v - clock(t - o)));
                best = Math.min(best, worst);
            }
            return best;
        },
    };
}
