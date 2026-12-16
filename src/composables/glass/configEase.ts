// A surface that draws every frame from a config reads it through an ease, so a new
// config arrives over a few frames rather than in one. Each number in it eases from what
// the last frame drew toward the live value, closing 1 - exp(-dt / easeMs) of the gap a
// frame on the wall clock; a colour's hue (`h` beside `L` and `C`) turns along the
// shorter arc. A string, a flag, a mode and any key named in `whole` take the new value at
// once, so the surface owns how those change. A longer array grows from its last entry;
// a shorter one drops its tail at once.
import { frameStep } from "../motion/spring/exitClock";

/** The ease's time constant, in ms: a change is 95% there after three of them. */
export const CONFIG_EASE_MS = 160;
/** Under reduced motion: 95% there in 120 ms, inside the 150 ms the reduced fades keep. */
export const CONFIG_EASE_REDUCED_MS = 40;

export interface ConfigEase<T> {
    /** The config this frame draws: `target`, eased from the last frame's by the time since it. */
    step(target: T, nowMs: number, easeMs: number): T;
    /** Draw `target` exactly from now on. */
    snap(target: T): T;
    /** Whether the last step drew its target. */
    readonly settled: boolean;
}

type Tree = Record<string, unknown>;
const isTree = (v: unknown): v is Tree =>
    v !== null &&
    typeof v === "object" &&
    (Array.isArray(v) || [Object.prototype, null].includes(Object.getPrototypeOf(v)));

export function createConfigEase<T extends object>(
    whole: ReadonlySet<string> = new Set(),
): ConfigEase<T> {
    let drawn: unknown = null;
    let last = -1;
    let moving = false;

    function towards(at: unknown, to: unknown, k: number, key: string, hue: boolean): unknown {
        if (typeof to === "number") {
            if (typeof at !== "number" || whole.has(key) || !Number.isFinite(at + to)) return to;
            const gap = hue ? ((((to - at) % 360) + 540) % 360) - 180 : to - at;
            if (Math.abs(gap) * (1 - k) <= 1e-4 + 1e-3 * Math.abs(to)) return to;
            moving = true;
            const next = at + gap * k;
            return hue ? ((next % 360) + 360) % 360 : next;
        }
        if (Array.isArray(to)) {
            const list = Array.isArray(at) ? at : [];
            list.length = Math.min(list.length, to.length);
            for (let i = 0; i < to.length; i++) {
                const from = i < list.length ? list[i] : towards(null, list[i - 1] ?? to[i], 1, key, false);
                list[i] = towards(from, to[i], k, key, false);
            }
            return list;
        }
        if (isTree(to)) {
            const tree = isTree(at) && !Array.isArray(at) ? at : {};
            for (const name of Object.keys(tree)) if (!(name in to)) delete tree[name];
            const lch = "L" in to && "C" in to && "h" in to;
            for (const name of Object.keys(to)) {
                tree[name] = towards(tree[name], to[name], k, name, lch && name === "h");
            }
            return tree;
        }
        return to;
    }

    function snap(target: T): T {
        moving = false;
        last = -1;
        drawn = towards(null, target, 1, "", false);
        return drawn as T;
    }

    return {
        step(target, nowMs, easeMs) {
            if (drawn === null) return snap(target);
            // The first step after a snap is one 60 Hz frame long.
            const dt = last < 0 ? 1000 / 60 : frameStep(nowMs, last);
            const k = easeMs > 0 ? 1 - Math.exp(-dt / easeMs) : 1;
            last = nowMs;
            moving = false;
            drawn = towards(drawn, target, k, "", false);
            return drawn as T;
        },
        snap,
        get settled() {
            return !moving;
        },
    };
}
