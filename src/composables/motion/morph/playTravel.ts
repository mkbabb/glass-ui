// One travel on the dock row's spring: every length that moves rides it, sampled once a
// sixtieth of a second into keyframes that `element.animate()` plays. Each part's frame is a
// function of those lengths, sampled at the same moments, so parts that must agree (an outline
// and the seats on it, a window and the row standing still inside it) agree in every frame, and
// no script runs between the first frame and the landing.
import { springKeyframes } from "@mkbabb/keyframes.js";
import { motionTempo } from "../core/motionTempo";
import { springPreset } from "../spring/springPresets";

const SPRING = springPreset("dock");

/** A group of lengths that move together: a point is `[x, y]`, a box `[l, t, r, b]`. */
export interface Course {
    readonly from: readonly number[];
    readonly to: readonly number[];
    /** Its speed as it sets out, px per second. */
    readonly v?: readonly number[];
}
export type Read = (key: unknown) => number[];
export interface Part {
    readonly el: Element;
    readonly pseudo?: string;
    /** What the part draws, given where every length is. */
    readonly at: (read: Read) => Keyframe;
}
export interface Travel {
    /** Where a length is drawn now, and its speed. */
    now(key: unknown): { at: number[]; v: number[] } | undefined;
    /** The same of a drop, its stretch with it. */
    drop(key: unknown): { at: number[]; v: number[] } | undefined;
    /** The first moment, in ms from the start, at which `test` holds. */
    when(test: (read: Read) => boolean): number;
    /** A part stands at its end from here on, and its own course is over. */
    end(el: Element): void;
    /** All of it stands where it is drawn, for a hand that took it. */
    hold(): void;
    readonly held: boolean;
    readonly animations: readonly Animation[];
    cancel(): void;
}

/** Reduce Motion: the one clock and curve (`--exit-curve`) of what still eases. */
export const REDUCED = { duration: 150, easing: "cubic-bezier(0.3, 0.2, 0.7, 0.8)" } as const;
/** The share of that clock an outline's ends take. */
export type Share = readonly [number, number];

export const shift = (x: number, y: number): Keyframe => ({ translate: `${x.toFixed(3)}px ${y.toFixed(3)}px` });

/** A box as a drop: its rear edge trails its front by the front's speed times 24 ms, 19 px at
 *  most and never past where it set out, so it is longest where it is fastest and whole when it
 *  lands. */
export function dropOf(read: Read, key: unknown): number[] {
    const [box, v, start] = ["", "v:", "f:"].map((q) => read(q ? q + String(key) : key)) as [number[], number[], number[]];
    return box.map((x, i) => {
        const lag = Math.min(19, Math.abs(x - start[i]!), Math.max(0, (i < 2 ? 1 : -1) * v[i]! * 0.024));
        return i < 2 ? x - lag : x + lag;
    });
}

export function playTravel(courses: Map<unknown, Course>, parts: readonly Part[], reduced?: Share): Travel {
    const response = SPRING.response * motionTempo();
    const omega = (2 * Math.PI) / response;
    let size = 1;
    for (const { from, to, v } of courses.values())
        from.forEach((x, i) => (size = Math.max(size, Math.abs(x - to[i]!) + Math.abs(v?.[i] ?? 0) / omega)));
    const spring = springKeyframes({
        response,
        dampingFraction: SPRING.dampingFraction,
        initial: size,
        target: 0,
        tolerance: 0.25,
        settleThreshold: 0.5,
        velocitySettleThreshold: Number.POSITIVE_INFINITY,
    });
    const ms = reduced ? REDUCED.duration : spring.duration * 1000;
    /** Where a course is at `t` ms. From rest the spring reads `a`; a speed adds `b` per unit.
     *  No length passes its rest. */
    const place = ({ from, to, v }: Course, t: number): number[] => {
        let [a, b] = [0, 0];
        if (reduced) {
            const p = Math.min(1, Math.max(0, (t / ms - reduced[0]) / (reduced[1] - reduced[0])));
            a = 1 - p * p * (3 - 2 * p);
        } else if (t < ms) {
            const s = spring.at(t / 1000);
            [a, b] = [s.value / size, -s.velocity / size / omega ** 2];
        }
        return from.map((x, i) => {
            const d = x - to[i]!;
            const at = d * a + (reduced ? 0 : (v?.[i] ?? 0) * b);
            return to[i]! + (d !== 0 && at * d < 0 ? 0 : at);
        });
    };
    const speed = (course: Course, t: number): number[] => {
        const [was, next] = [place(course, Math.max(0, t - 0.5)), place(course, t + 0.5)];
        return next.map((x, i) => (x - was[i]!) / (t < 0.5 ? t + 0.5 : 1) * 1000);
    };
    const reader = (t: number): Read => (key) => {
        const held = courses.get(key);
        if (held) return place(held, t);
        const moving = courses.get(String(key).slice(2))!;
        if (String(key).startsWith("f:")) return [...moving.from];
        return t >= ms ? moving.from.map(() => 0) : speed(moving, t);
    };
    const count = Math.max(2, Math.ceil(ms / (1000 / 60)));
    const reads = Array.from({ length: count + 1 }, (_, i) => reader((i / count) * ms));
    const start = document.timeline.currentTime;
    const animations = parts.map(({ el, pseudo, at }) => {
        const run = el.animate(reads.map(at), { duration: ms, fill: "both", pseudoElement: pseudo });
        run.startTime = start;
        return run;
    });
    let held = false;
    const clock = (): number => Number(animations[0]?.currentTime ?? ms);
    return {
        now(key) {
            const course = courses.get(key);
            return course && { at: place(course, clock()), v: reduced || held ? course.from.map(() => 0) : speed(course, clock()) };
        },
        drop(key) {
            const read = reader(clock());
            return courses.has(key) ? { at: dropOf(read, key), v: read(`v:${String(key)}`) } : undefined;
        },
        when(test) {
            for (let t = 0; t < ms; t += 4) if (test(reader(t))) return t;
            return ms;
        },
        end(el) {
            courses.delete(el);
            parts.forEach((part, i) => part.el === el && animations[i]!.finish());
        },
        hold() {
            const at = clock();
            held = true;
            for (const a of animations) {
                a.pause();
                // At once: a pause alone waits for the next frame, and stands where that one is.
                a.currentTime = at;
            }
        },
        get held() {
            return held;
        },
        animations,
        cancel: () => animations.forEach((a) => a.cancel()),
    };
}
