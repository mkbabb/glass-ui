/**
 * The exit clock paints its end before it is done (`spring/exitClock.ts`): a surface
 * that leaves on it shows its last position, wholly off the screen or wholly faded, for
 * one frame before whatever `done` removes goes.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import { runExitClock } from "@glass/composables/motion/spring/exitClock";

describe("runExitClock", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("calls done on the frame after the one that reached the end", () => {
        const queue: FrameRequestCallback[] = [];
        let now = 0;
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => queue.push(cb));
        vi.stubGlobal("cancelAnimationFrame", () => {});
        const seen: number[] = [];
        const log: string[] = [];
        runExitClock(
            { ms: 50, ease: (k) => k },
            (k) => {
                seen.push(k);
                log.push(`frame ${k.toFixed(2)}`);
            },
            () => log.push("done"),
        );
        while (queue.length) {
            const cb = queue.shift()!;
            log.push("tick");
            cb(now);
            now += 1000 / 60;
        }
        expect(seen[seen.length - 1]).toBe(1);
        // The end is a frame of its own; done follows it on the next, never shares it.
        expect(log.slice(-4)).toEqual(["tick", "frame 1.00", "tick", "done"]);
        expect(log.filter((l) => l === "done")).toHaveLength(1);
    });

    it("never calls done once stopped on its last frame", () => {
        const queue = new Map<number, FrameRequestCallback>();
        let next = 0;
        let now = 0;
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            queue.set(++next, cb);
            return next;
        });
        vi.stubGlobal("cancelAnimationFrame", (id: number) => queue.delete(id));
        let ended = false;
        let done = 0;
        const stop = runExitClock(
            { ms: 20, ease: (k) => k },
            (k) => (ended = k === 1),
            () => (done += 1),
        );
        while (queue.size) {
            const [id, cb] = queue.entries().next().value!;
            queue.delete(id);
            cb(now);
            now += 1000 / 60;
            if (ended) stop();
        }
        expect(ended).toBe(true);
        expect(done).toBe(0);
    });
});
