// The two-way scroll latch: its states as a pure function of each signal and the unit's
// box, the sibling order, the two shared observers a root, and the directive's writes.
import { computed, effectScope, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TestIntersectionObserver } from "../../setup";
import {
    latchNext,
    latchSteps,
    useScrollLatch,
    type LatchRules,
    type LatchSignal,
    type LatchUnit,
    type ScrollLatchFlip,
} from "@glass/composables/motion/scroll/useScrollLatch";
import { vLatch } from "@glass/composables/motion/scroll/vLatch";
import { useScrollLatch as fromCore, vLatch as vLatchFromCore } from "@glass/composables/motion/core";

// An 800 px viewport under a 56 px stuck bar: the edge observer's rectangle is 56..800,
// the line observer's band 120..600 (64 px under the bar, a quarter of 800 off the foot).
const RULES: LatchRules = { inset: 56, foot: 0, line: 64, upward: true };
const EDGE = { observer: "edge", rootTop: 56, rootBottom: 800, rootFoot: 800 } as const;
const LINE = { observer: "line", rootTop: 120, rootBottom: 600, rootFoot: 800 } as const;

function edge(top: number, height: number): LatchSignal {
    const shown = Math.max(0, Math.min(top + height, 800) - Math.max(top, 56));
    return { ...EDGE, top, bottom: top + height, intersecting: shown > 0, ratio: shown / height };
}

function line(top: number, height: number): LatchSignal {
    const shown = Math.max(0, Math.min(top + height, 600) - Math.max(top, 120));
    return { ...LINE, top, bottom: top + height, intersecting: shown > 0, ratio: shown / height };
}

const fresh: LatchUnit = { state: null, from: "end" };
const outBelow: LatchUnit = { state: "out", from: "end" };
const outAbove: LatchUnit = { state: "out", from: "start" };
const shown: LatchUnit = { state: "in", from: "end" };

describe("latchNext: the first reading", () => {
    it("is in at once for a unit in view, with nothing to move", () => {
        expect(latchNext(fresh, edge(300, 200), RULES)).toEqual({ state: "in", from: "end", first: true, room: 0 });
    });

    it("is out, from the foot, for a unit below the fold", () => {
        expect(latchNext(fresh, edge(900, 200), RULES)).toEqual({ state: "out", from: "end", first: true, room: 0 });
    });

    it("is out for a unit that only touches the foot", () => {
        const touching: LatchSignal = { ...EDGE, top: 800, bottom: 1000, intersecting: true, ratio: 0 };
        expect(latchNext(fresh, touching, RULES)).toEqual({ state: "out", from: "end", first: true, room: 0 });
    });

    it("is out, from the top, for a unit above the root", () => {
        expect(latchNext(fresh, edge(-400, 200), RULES)).toEqual({ state: "out", from: "start", first: true, room: 0 });
    });

    it("is in for a unit painted under the stuck bar", () => {
        expect(latchNext(fresh, edge(-150, 200), RULES)?.state).toBe("in");
    });

    it("is in for a unit above the root when the upward arrival is off", () => {
        expect(latchNext(fresh, edge(-400, 200), { ...RULES, upward: false })?.state).toBe("in");
    });

    it("comes from the edge observer alone", () => {
        expect(latchNext(fresh, line(300, 200), RULES)).toBeNull();
    });
});

describe("latchNext: over a bar stuck at the foot", () => {
    // The same root with a bar 80 px tall at its foot: the edge's rectangle ends at 720.
    const FOOT: LatchRules = { ...RULES, foot: 80 };
    const above = (top: number, height: number, foot = 80): LatchSignal => {
        const shown = Math.max(0, Math.min(top + height, 800 - foot) - Math.max(top, 56));
        return { ...EDGE, rootBottom: 800 - foot, rootFoot: 800 - foot, top, bottom: top + height, intersecting: shown > 0, ratio: shown / height };
    };

    it("counts the quarter that brings a unit in from the bar's top, and its room too", () => {
        expect(latchNext(outBelow, above(720 - 49, 200), FOOT)).toBeNull();
        expect(latchNext(outBelow, above(720 - 50, 200), FOOT)).toEqual({ state: "in", from: "end", first: false, room: 50 });
    });

    it("sends a unit out once it is wholly under the bar, and reads one there as out", () => {
        expect(latchNext(shown, above(720 - 1, 60), FOOT)).toBeNull();
        expect(latchNext(shown, above(730, 60), FOOT)).toEqual({ state: "out", from: "end", first: false, room: 0 });
        expect(latchNext(fresh, above(730, 60), FOOT)?.state).toBe("out");
        // With no bar the same unit is in view.
        expect(latchNext(shown, edge(730, 60), RULES)).toBeNull();
    });

    it("brings nothing in from under a bar taller than the band's quarter, and any of it above", () => {
        const tall: LatchRules = { ...RULES, foot: 240 };
        const under: LatchSignal = { ...LINE, rootFoot: 560, top: 580, bottom: 900, intersecting: true, ratio: 0.1 };
        expect(latchNext(outBelow, under, tall)).toBeNull();
        expect(latchNext(outBelow, above(550, 400, 240), tall)).toEqual({ state: "in", from: "end", first: false, room: 10 });
    });
});

describe("latchNext: from the foot", () => {
    it("brings a 200 px card in once 50 px of it shows, and not before", () => {
        expect(latchNext(outBelow, edge(800 - 49, 200), RULES)).toBeNull();
        expect(latchNext(outBelow, edge(800 - 50, 200), RULES)).toEqual({ state: "in", from: "end", first: false, room: 50 });
    });

    it("brings a unit 2.5 roots tall in at a quarter of the root's height, by the line", () => {
        // A quarter of itself (500 px) would come later; the band's foot is met at 200.
        expect(latchNext(outBelow, edge(800 - 200, 2000), RULES)).toBeNull();
        expect(latchNext(outBelow, line(600 - 1, 2000), RULES)).toEqual({ state: "in", from: "end", first: false, room: 201 });
    });
});

describe("latchNext: from the top", () => {
    it("does not bring a 200 px card in at its quarter", () => {
        // 50 px under the bar: a quarter of it shows, and it straddles the edge's top.
        expect(latchNext(outAbove, edge(56 + 50 - 200, 200), RULES)).toBeNull();
        expect(latchNext(outAbove, line(56 + 50 - 200, 200), RULES)).toBeNull();
    });

    it("brings it in once it reaches 64 px under the bar, from the top", () => {
        expect(latchNext(outAbove, line(56 + 65 - 200, 200), RULES)).toEqual({
            state: "in",
            from: "start",
            first: false,
            room: 65,
        });
    });

    it("keeps the edge a unit had when a jump lands it wholly inside", () => {
        expect(latchNext(outAbove, edge(300, 200), RULES)).toEqual({ state: "in", from: "start", first: false, room: 444 });
    });

    it("keeps it too when a jump lands it under the bar and across the line, by either observer", () => {
        // Its top 80 px down: under the bar's edge, above the 64 px line.
        expect(latchNext(outBelow, edge(80, 200), RULES)?.from).toBe("end");
        expect(latchNext(outBelow, line(80, 200), RULES)?.from).toBe("end");
    });
});

describe("latchNext: going out", () => {
    it("writes a unit out only once it is wholly past the bar's line, from the top", () => {
        expect(latchNext(shown, edge(56 - 199, 200), RULES)).toBeNull();
        expect(latchNext(shown, edge(56 - 200, 200), RULES)).toEqual({ state: "out", from: "start", first: false, room: 0 });
    });

    it("writes a unit out only once it is wholly past the foot", () => {
        expect(latchNext(shown, edge(799, 200), RULES)).toBeNull();
        expect(latchNext(shown, edge(800, 200), RULES)).toEqual({ state: "out", from: "end", first: false, room: 0 });
    });

    it("keeps a unit that leaves by the top in when the upward arrival is off", () => {
        expect(latchNext(shown, edge(-400, 200), { ...RULES, upward: false })).toBeNull();
        expect(latchNext(shown, edge(900, 200), { ...RULES, upward: false })?.state).toBe("out");
    });

    it("changes nothing on the line's exits", () => {
        expect(latchNext(shown, line(700, 200), RULES)).toBeNull();
        expect(latchNext(outBelow, line(700, 200), RULES)).toBeNull();
    });
});

describe("latchNext: the room an arrival has", () => {
    it("is what shows of a small unit past the foot, so a rise never takes it out again", () => {
        expect(latchNext(outBelow, edge(800 - 4, 16), RULES)).toMatchObject({ state: "in", room: 4 });
    });
});

describe("latchNext: a root too short for the band", () => {
    it("brings a unit in as soon as any of it shows below the inset", () => {
        // 150 px tall with a 56 px bar: 56 + 64 is past three quarters of it.
        const short = { observer: "edge", rootTop: 56, rootBottom: 150, rootFoot: 150 } as const;
        const signal: LatchSignal = { ...short, top: -500, bottom: 60, intersecting: true, ratio: 4 / 560 };
        expect(latchNext(outAbove, signal, RULES)?.state).toBe("in");
    });
});

describe("latchSteps", () => {
    it("orders each parent's arriving units by reading order, each parent from 0", () => {
        const a = document.createElement("div");
        const b = document.createElement("div");
        const [a0, a1, a2] = [0, 1, 2].map(() => a.appendChild(document.createElement("p")));
        const b0 = b.appendChild(document.createElement("p"));
        const steps = latchSteps([a2!, b0, a0!, a1!]);
        expect([steps.get(a0!), steps.get(a1!), steps.get(a2!), steps.get(b0)]).toEqual([0, 1, 2, 0]);
    });
});

function entry(target: Element, top: number, height: number, observer: TestIntersectionObserver) {
    const margin = String(observer.options?.rootMargin ?? "");
    const isLine = margin.includes("%");
    const rootTop = isLine ? 120 : 56;
    const rootBottom = isLine ? 600 : 800;
    const shown = Math.max(0, Math.min(top + height, rootBottom) - Math.max(top, rootTop));
    return {
        target,
        isIntersecting: shown > 0,
        intersectionRatio: shown / height,
        boundingClientRect: { top, bottom: top + height } as DOMRectReadOnly,
        rootBounds: { top: rootTop, bottom: rootBottom } as DOMRectReadOnly,
    } as IntersectionObserverEntry;
}

function deliver(observer: TestIntersectionObserver, entries: IntersectionObserverEntry[]): void {
    (observer as unknown as { callback: IntersectionObserverCallback }).callback(
        entries,
        observer as unknown as IntersectionObserver,
    );
}

/** The latch tells a frame's flips on the next frame. */
const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

describe("useScrollLatch", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("is on /motion-core with the directive", () => {
        expect(fromCore).toBe(useScrollLatch);
        expect(vLatchFromCore).toBe(vLatch);
    });

    it.each([3, 60])("keeps two observers for a root of %i units", (n) => {
        const root = document.body.appendChild(document.createElement("section"));
        const before = TestIntersectionObserver.instances.length;
        const scope = effectScope();
        scope.run(() => {
            const latch = useScrollLatch({ root, inset: 56 });
            for (let i = 0; i < n; i++) latch.observe(root.appendChild(document.createElement("div")), () => {});
        });
        const made = TestIntersectionObserver.instances.slice(before);
        expect(made).toHaveLength(2);
        expect(made.map((o) => o.options?.rootMargin)).toEqual(["-56px 0px 0px 0px", "-120px 0px -25% 0px"]);
        expect(made.map((o) => o.options?.threshold)).toEqual([[0, 0.25], 0]);
        expect(made.every((o) => o.observe.mock.calls.length === n)).toBe(true);
        scope.stop();
        expect(made.every((o) => o.disconnect.mock.calls.length === 1)).toBe(true);
    });

    it("tells a unit its first reading, then each flip, with the arriving siblings in order", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const scope = effectScope();
        const seen: Array<[number, ScrollLatchFlip]> = [];
        const before = TestIntersectionObserver.instances.length;
        const units = [0, 1, 2].map(() => root.appendChild(document.createElement("div")));
        scope.run(() => {
            const latch = useScrollLatch({ root, inset: 56 });
            units.forEach((el, i) => latch.observe(el, (f) => seen.push([i, f])));
        });
        const [edgeObserver, lineObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, units.map((el, i) => entry(el, 900 + i * 210, 200, edgeObserver!)));
        expect(seen).toEqual([]);
        await frame();
        expect(seen.map(([i, f]) => [i, f.state, f.first])).toEqual([
            [0, "out", true],
            [1, "out", true],
            [2, "out", true],
        ]);
        seen.length = 0;
        // All three come up in one frame: two by the line, out of order, then one by the
        // edge, each observer in its own callback.
        deliver(lineObserver!, [2, 0].map((i) => entry(units[i]!, 300 + i * 100, 200, lineObserver!)));
        deliver(edgeObserver!, [entry(units[1]!, 400, 200, edgeObserver!)]);
        await frame();
        expect(seen.map(([i, f]) => [i, f.state, f.from, f.step])).toEqual([
            [2, "in", "end", 2],
            [0, "in", "end", 0],
            [1, "in", "end", 1],
        ]);
        // The line's band is 120..600 under a 56 px inset and a 64 px line, so the root's
        // foot is at 800: unit 2's top at 500 has 300 px of room.
        expect(seen.map(([, f]) => f.room)).toEqual([300, 500, 400]);
        seen.length = 0;
        // The same signal again flips nothing; nor does a unit that goes out and comes back
        // within one frame.
        deliver(edgeObserver!, [entry(units[0]!, 300, 200, edgeObserver!)]);
        deliver(edgeObserver!, [entry(units[1]!, 900, 200, edgeObserver!)]);
        deliver(edgeObserver!, [entry(units[1]!, 700, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual([]);
        scope.stop();
    });

    it("takes a foot off the edge observer's rectangle, and makes both again when it changes", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const foot = ref(0);
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => {
            useScrollLatch({ root, foot }).observe(root.appendChild(document.createElement("div")), () => {});
        });
        foot.value = 64;
        await nextTick();
        expect(TestIntersectionObserver.instances.slice(before).map((o) => o.options?.rootMargin)).toEqual([
            "0px 0px 0px 0px",
            "-64px 0px -25% 0px",
            "0px 0px -64px 0px",
            "-64px 0px -25% 0px",
        ]);
        scope.stop();
    });

    it("makes its observers again when the inset changes, and gives the root back its defaults", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const inset = ref(56);
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => {
            useScrollLatch({ root, inset }).observe(root.appendChild(document.createElement("div")), () => {});
        });
        inset.value = 80;
        await nextTick();
        const made = TestIntersectionObserver.instances.slice(before);
        expect(made.map((o) => o.options?.rootMargin)).toEqual([
            "-56px 0px 0px 0px",
            "-120px 0px -25% 0px",
            "-80px 0px 0px 0px",
            "-144px 0px -25% 0px",
        ]);
        scope.stop();
        // A unit watched after the scope ends reads the defaults.
        const after = TestIntersectionObserver.instances.length;
        const reader = effectScope();
        reader.run(() => useScrollLatch({ root }).observe(root.appendChild(document.createElement("div")), () => {}));
        expect(TestIntersectionObserver.instances.slice(after).map((o) => o.options?.rootMargin)).toEqual([
            "0px 0px 0px 0px",
            "-64px 0px -25% 0px",
        ]);
        reader.stop();
    });

    const margins = (from: number): unknown[] => TestIntersectionObserver.instances.slice(from).map((o) => o.options?.rootMargin);

    it("gives the root back the options of a call still mounted when another call's scope ends", () => {
        const root = document.body.appendChild(document.createElement("section"));
        const before = TestIntersectionObserver.instances.length;
        const shell = effectScope();
        shell.run(() => useScrollLatch({ root, inset: 56 }).observe(root.appendChild(document.createElement("div")), () => {}));
        const page = effectScope();
        page.run(() => useScrollLatch({ root, inset: 72, upward: false }));
        page.stop();
        expect(margins(before)).toEqual([
            "-56px 0px 0px 0px",
            "-120px 0px -25% 0px",
            "-72px 0px 0px 0px",
            "-136px 0px -25% 0px",
            "-56px 0px 0px 0px",
            "-120px 0px -25% 0px",
        ]);
        shell.stop();
    });

    it("keeps the options another call set when a call sets only some", () => {
        const root = document.body.appendChild(document.createElement("section"));
        const before = TestIntersectionObserver.instances.length;
        const shell = effectScope();
        shell.run(() => useScrollLatch({ root, inset: 56 }).observe(root.appendChild(document.createElement("div")), () => {}));
        const page = effectScope();
        page.run(() => useScrollLatch({ root, upward: false }));
        expect(margins(before)).toEqual(["-56px 0px 0px 0px", "-120px 0px -25% 0px"]);
        page.stop();
        shell.stop();
    });

    it("keeps a call's place when its options change, under a call made after it", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const inset = ref(56);
        const before = TestIntersectionObserver.instances.length;
        const shell = effectScope();
        shell.run(() => useScrollLatch({ root, inset }).observe(root.appendChild(document.createElement("div")), () => {}));
        const page = effectScope();
        page.run(() => useScrollLatch({ root, inset: 72 }));
        inset.value = 40;
        await nextTick();
        // The page's 72 still holds; once it ends, the shell's new 40.
        page.stop();
        expect(margins(before)).toEqual([
            "-56px 0px 0px 0px",
            "-120px 0px -25% 0px",
            "-72px 0px 0px 0px",
            "-136px 0px -25% 0px",
            "-40px 0px 0px 0px",
            "-104px 0px -25% 0px",
        ]);
        shell.stop();
    });

    it("watches a unit under the root it belongs to when the call passes none", () => {
        const root = document.body.appendChild(document.createElement("section"));
        const el = root.appendChild(document.createElement("div"));
        const before = TestIntersectionObserver.instances.length;
        const scope = effectScope();
        scope.run(() => {
            useScrollLatch({ root, inset: 40 });
            useScrollLatch().observe(el, () => {});
        });
        const made = TestIntersectionObserver.instances.slice(before);
        expect(made.map((o) => [o.options?.root, o.options?.rootMargin])).toEqual([
            [root, "-40px 0px 0px 0px"],
            [root, "-104px 0px -25% 0px"],
        ]);
        expect(made[0]!.observe).toHaveBeenCalledWith(el);
        scope.stop();
    });
});

describe("vLatch", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("writes the state and the edge once a flip, and finds the nearest root set up", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const el = root.appendChild(document.createElement("article"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const set = vi.spyOn(el, "setAttribute");

        vLatch.mounted!(el, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const made = TestIntersectionObserver.instances.slice(before);
        expect(made).toHaveLength(2);
        expect(made[0]!.observe).toHaveBeenCalledWith(el);

        deliver(made[0]!, [entry(el, 900, 200, made[0]!)]);
        await frame();
        deliver(made[0]!, [entry(el, 905, 200, made[0]!)]);
        await frame();
        deliver(made[0]!, [entry(el, 700, 200, made[0]!)]);
        await frame();
        await Promise.resolve();
        expect(set.mock.calls).toEqual([
            ["data-latch-from", "end"],
            ["data-latch", "out"],
            ["data-latch", "in"],
        ]);

        vLatch.beforeUnmount!(el, {} as never, null as never, null as never);
        expect(made.every((o) => o.disconnect.mock.calls.length === 1)).toBe(true);
        scope.stop();
    });
});

describe("one element, several listeners", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        vi.unstubAllGlobals();
    });

    it("tells v-latch and a site's own listener added later, each from its own reading", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const fig = root.appendChild(document.createElement("figure"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        vLatch.mounted!(fig, { value: "fade" } as never, null as never, null as never);
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(fig, 900, 320, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(fig.getAttribute("data-latch")).toBe("out");

        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch().observe(fig, (f) => seen.push(f)));
        // The element is read again for the new listener; the directive's state stands.
        expect(edgeObserver!.unobserve).toHaveBeenCalledWith(fig);
        deliver(edgeObserver!, [entry(fig, 900, 320, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(fig, 300, 320, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(seen.map((f) => [f.state, f.first])).toEqual([
            ["out", true],
            ["in", false],
        ]);
        expect(fig.getAttribute("data-latch")).toBe("in");
        scope.stop();
        vLatch.beforeUnmount!(fig, {} as never, null as never, null as never);
    });

    it("tells a site's listener that came first, once v-latch joins it", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const fig = root.appendChild(document.createElement("figure"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(fig, (f) => seen.push(f)));
        vLatch.mounted!(fig, { value: "fade" } as never, null as never, null as never);
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(fig, 900, 320, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(fig, 300, 320, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(seen.map((f) => f.state)).toEqual(["out", "in"]);
        expect(fig.getAttribute("data-latch")).toBe("in");
        // Each stop ends its own listener; the element is watched until the last.
        vLatch.beforeUnmount!(fig, {} as never, null as never, null as never);
        expect(edgeObserver!.disconnect).not.toHaveBeenCalled();
        deliver(edgeObserver!, [entry(fig, 900, 320, edgeObserver!)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out", "in", "out"]);
        scope.stop();
        expect(edgeObserver!.disconnect).toHaveBeenCalledTimes(1);
    });

    it("keeps each of one handle's listeners on an element until its own stop", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const el = root.appendChild(document.createElement("div"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const a: string[] = [];
        const b: string[] = [];
        let stopA = (): void => {};
        scope.run(() => {
            const latch = useScrollLatch({ root, inset: 56 });
            stopA = latch.observe(el, (f) => a.push(f.state));
            latch.observe(el, (f) => b.push(f.state));
        });
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(el, 900, 200, edgeObserver!)]);
        await frame();
        stopA();
        deliver(edgeObserver!, [entry(el, 300, 200, edgeObserver!)]);
        await frame();
        expect(a).toEqual(["out"]);
        expect(b).toEqual(["out", "in"]);
        scope.stop();
        expect(edgeObserver!.disconnect).toHaveBeenCalledTimes(1);
    });

    it("reports a listener that throws and tells the units of the same frame", async () => {
        const reported = vi.fn();
        vi.stubGlobal("reportError", reported);
        const root = document.body.appendChild(document.createElement("section"));
        const own = root.appendChild(document.createElement("div"));
        const card = root.appendChild(document.createElement("article"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const boom = new Error("a site's listener");
        scope.run(() =>
            useScrollLatch({ root, inset: 56 }).observe(own, (f) => {
                if (f.state === "in") throw boom;
            }),
        );
        vLatch.mounted!(card, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(own, 900, 200, edgeObserver!), entry(card, 900, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        deliver(edgeObserver!, [entry(own, 500, 200, edgeObserver!), entry(card, 500, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(reported).toHaveBeenCalledWith(boom);
        expect(card.getAttribute("data-latch")).toBe("in");
        scope.stop();
        vLatch.beforeUnmount!(card, {} as never, null as never, null as never);
    });
});

describe("a unit that takes the focus while it is out", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    const focusIn = (el: Element): void => {
        el.dispatchEvent(new FocusEvent("focusin", { bubbles: true, composed: true }));
    };

    // happy-dom matches :focus-within on the focused element alone; a browser matches its
    // ancestors too, as here.
    const focusWithin = (card: Element): void => {
        const matches = card.matches.bind(card);
        vi.spyOn(card, "matches").mockImplementation((s) => (s === ":focus-within" ? card.contains(document.activeElement) : matches(s)));
    };

    it("is read again, comes in where any of it shows, with no room, and goes out once wholly out of view", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const button = card.appendChild(document.createElement("button"));
        const elsewhere = root.appendChild(document.createElement("button"));
        focusWithin(card);
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f)));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        // Read below the fold, then 40 px of the 200 px card at the foot: out, by the foot.
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(card, 760, 200, edgeObserver!)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out"]);

        // The focus asks for a reading: the card is watched again, and the reading the
        // observer then gives brings it in where it is.
        edgeObserver!.observe.mockClear();
        button.focus();
        focusIn(button);
        expect(edgeObserver!.observe).toHaveBeenCalledWith(card);
        deliver(edgeObserver!, [entry(card, 760, 200, edgeObserver!)]);
        await frame();
        expect(seen.slice(1)).toEqual([{ state: "in", from: "end", first: false, step: 0, room: 0 }]);
        elsewhere.focus();
        // Held in at the same reading, and sent out only once wholly past the foot.
        deliver(edgeObserver!, [entry(card, 770, 200, edgeObserver!)]);
        await frame();
        expect(seen).toHaveLength(2);
        deliver(edgeObserver!, [entry(card, 820, 200, edgeObserver!)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out", "in", "out"]);
        // A focus in a unit that is in changes nothing.
        deliver(edgeObserver!, [entry(card, 500, 200, edgeObserver!)]);
        await frame();
        focusIn(button);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out", "in", "out", "in"]);
        scope.stop();
        // The root stops hearing focus with its last unit.
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        focusIn(button);
        await frame();
        expect(seen).toHaveLength(4);
    });

    it("writes v-latch's unit in, under the bar too", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const link = card.appendChild(document.createElement("a"));
        link.href = "#";
        focusWithin(card);
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        vLatch.mounted!(card, { value: "rise" } as never, null as never, null as never);
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        // Its foot 40 px under the bar: out, by the top.
        deliver(edgeObserver!, [entry(card, 56 + 40 - 200, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        deliver(edgeObserver!, [entry(card, 56 - 210, 200, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(card, 56 + 40 - 200, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect([card.getAttribute("data-latch"), card.getAttribute("data-latch-from")]).toEqual(["out", "start"]);
        link.focus();
        focusIn(link);
        deliver(edgeObserver!, [entry(card, 56 + 40 - 200, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect([card.getAttribute("data-latch"), card.getAttribute("data-latch-from")]).toEqual(["in", "start"]);
        vLatch.beforeUnmount!(card, {} as never, null as never, null as never);
        scope.stop();
    });
});

describe("a unit that holds the focus", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    const holding = () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const button = card.appendChild(document.createElement("button"));
        const elsewhere = root.appendChild(document.createElement("button"));
        const matches = card.matches.bind(card);
        vi.spyOn(card, "matches").mockImplementation((s) => (s === ":focus-within" ? card.contains(document.activeElement) : matches(s)));
        return { root, card, button, elsewhere };
    };

    it("is read again when the focus leaves it, so one wholly out of view goes out at once", async () => {
        const { root, card, button, elsewhere } = holding();
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: string[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f.state)));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        button.focus();
        // Scrolled wholly below the fold, it is held in.
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["in"]);
        // The focus leaves: the card is watched again, and the reading sends it out with no
        // crossing of a line.
        edgeObserver!.observe.mockClear();
        elsewhere.focus();
        card.dispatchEvent(new FocusEvent("focusout", { bubbles: true, composed: true }));
        expect(edgeObserver!.observe).toHaveBeenCalledWith(card);
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["in", "out"]);
        scope.stop();
    });

    it("hears the focus in the capture phase, so a handler that stops it inside the unit does not hide its control", async () => {
        const { root, card, button } = holding();
        card.addEventListener("focusin", (e) => e.stopPropagation());
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: string[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f.state)));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        deliver(edgeObserver!, [entry(card, 760, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["out"]);
        button.focus();
        button.dispatchEvent(new FocusEvent("focusin", { bubbles: true, composed: true }));
        deliver(edgeObserver!, [entry(card, 760, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["out", "in"]);
        scope.stop();
    });

    it("stays out when the focus reaches it wholly out of view, and comes in once any of it shows", async () => {
        const { root, card, button } = holding();
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f)));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        // A focus that does not scroll (an overlay's returning focus): read, still out.
        button.focus();
        button.dispatchEvent(new FocusEvent("focusin", { bubbles: true, composed: true }));
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out"]);
        // Seen: it comes in where it is.
        deliver(edgeObserver!, [entry(card, 790, 200, edgeObserver!)]);
        await frame();
        expect(seen.slice(1)).toEqual([{ state: "in", from: "end", first: false, step: 0, room: 0 }]);
        scope.stop();
    });

    it("stays in while it is wholly out of view, and goes out once the focus has left", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const button = card.appendChild(document.createElement("button"));
        const elsewhere = root.appendChild(document.createElement("button"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: string[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f.state)));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        // happy-dom matches :focus-within on the focused element alone; a browser matches
        // its ancestors too, as here.
        const matches = card.matches.bind(card);
        vi.spyOn(card, "matches").mockImplementation((s) => (s === ":focus-within" ? card.contains(document.activeElement) : matches(s)));
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        button.focus();
        expect(card.matches(":focus-within")).toBe(true);
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["in"]);
        elsewhere.focus();
        deliver(edgeObserver!, [entry(card, 700, 200, edgeObserver!)]);
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        expect(seen).toEqual(["in", "out"]);
        scope.stop();
    });
});

describe("a unit the site holds", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    const held = (hold: Parameters<ReturnType<typeof useScrollLatch>["observe"]>[2]) => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("article"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        const seen: ScrollLatchFlip[] = [];
        scope.run(() => useScrollLatch({ root, inset: 56 }).observe(card, (f) => seen.push(f), hold));
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        return { card, scope, seen, edgeObserver: edgeObserver! };
    };

    it("stays in across a scroll out of view and back, with no flip", async () => {
        const pinned = ref(false);
        const { card, scope, seen, edgeObserver } = held({ held: pinned });
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await frame();
        pinned.value = true;
        await nextTick();
        // Held: wholly past the foot, then wholly past the bar, then back.
        for (const top of [900, 56 - 210, 300]) {
            deliver(edgeObserver, [entry(card, top, 200, edgeObserver)]);
            await frame();
        }
        expect(seen.map((f) => f.state)).toEqual(["in"]);
        scope.stop();
    });

    it("is read again once released while wholly out of view, goes out, and arrives with its siblings", async () => {
        const pinned = ref(true);
        const { card, scope, seen, edgeObserver } = held({ held: pinned });
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await frame();
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["in"]);
        edgeObserver.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(edgeObserver.observe).toHaveBeenCalledWith(card);
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["in", "out"]);
        // Back in view: it arrives from the foot, with room, as any unit does.
        deliver(edgeObserver, [entry(card, 700, 200, edgeObserver)]);
        await frame();
        expect(seen.slice(2)).toEqual([{ state: "in", from: "end", first: false, step: 0, room: 100 }]);
        scope.stop();
    });

    it("is read again once released in view, and stays in", async () => {
        const pinned = ref(true);
        const { card, scope, seen, edgeObserver } = held({ held: () => pinned.value });
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await frame();
        edgeObserver.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(edgeObserver.observe).toHaveBeenCalledWith(card);
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["in"]);
        scope.stop();
    });

    it("comes in where any of it shows when the hold is taken while it is out, with no room", async () => {
        const pinned = ref(false);
        const { card, scope, seen, edgeObserver } = held({ held: pinned });
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await frame();
        deliver(edgeObserver, [entry(card, 760, 200, edgeObserver)]);
        await frame();
        expect(seen.map((f) => f.state)).toEqual(["out"]);
        edgeObserver.observe.mockClear();
        pinned.value = true;
        await nextTick();
        expect(edgeObserver.observe).toHaveBeenCalledWith(card);
        deliver(edgeObserver, [entry(card, 760, 200, edgeObserver)]);
        await frame();
        expect(seen.slice(1)).toEqual([{ state: "in", from: "end", first: false, step: 0, room: 0 }]);
        scope.stop();
    });

    it("is in at its first reading wholly out of view, and a plain true holds it", async () => {
        const { card, scope, seen, edgeObserver } = held({ held: true });
        deliver(edgeObserver, [entry(card, 900, 200, edgeObserver)]);
        await frame();
        deliver(edgeObserver, [entry(card, 1200, 200, edgeObserver)]);
        await frame();
        expect(seen.map((f) => [f.state, f.first])).toEqual([["in", true]]);
        scope.stop();
    });

    it("stops hearing the hold with its unit", async () => {
        const pinned = ref(true);
        const { card, scope, edgeObserver } = held({ held: pinned });
        deliver(edgeObserver, [entry(card, 300, 200, edgeObserver)]);
        await frame();
        scope.stop();
        edgeObserver.observe.mockClear();
        pinned.value = false;
        await nextTick();
        expect(edgeObserver.observe).not.toHaveBeenCalled();
    });

    it("takes v-latch's hold from its binding, and writes the state once a flip", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const card = root.appendChild(document.createElement("figure"));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const set = vi.spyOn(card, "setAttribute");
        vLatch.mounted!(card, { value: { kind: "fade", held: true } } as never, null as never, null as never);
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, [entry(card, 300, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        // Held through a scroll out of view: nothing written past the first reading.
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(set.mock.calls).toEqual([
            ["data-latch-from", "end"],
            ["data-latch", "in"],
        ]);
        // The template lets it go: read again, out, one write.
        vLatch.updated!(card, { value: { kind: "fade", held: false } } as never, null as never, null as never);
        await nextTick();
        deliver(edgeObserver!, [entry(card, 900, 200, edgeObserver!)]);
        await frame();
        await Promise.resolve();
        expect(set.mock.calls.slice(2)).toEqual([["data-latch", "out"]]);
        vLatch.beforeUnmount!(card, {} as never, null as never, null as never);
        scope.stop();
    });

    it("leaves a ref or a computed in v-latch's binding as the site's own when its host renders again", async () => {
        const root = document.body.appendChild(document.createElement("section"));
        const cards = [0, 1].map(() => root.appendChild(document.createElement("figure")));
        const scope = effectScope();
        const before = TestIntersectionObserver.instances.length;
        scope.run(() => useScrollLatch({ root, inset: 56 }));
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        // Each hold sits in an object the template does not unwrap, as a figure's
        // registration carries it.
        const pinned = ref(true);
        const open = ref(true);
        const bindings = [{ value: { kind: "fade", held: pinned } }, { value: { held: computed(() => open.value) } }];
        cards.forEach((el, i) => vLatch.mounted!(el, bindings[i] as never, null as never, null as never));
        await Promise.resolve();
        const [edgeObserver] = TestIntersectionObserver.instances.slice(before);
        deliver(edgeObserver!, cards.map((el) => entry(el, 300, 200, edgeObserver!)));
        await frame();
        // The host renders again with the same binding.
        cards.forEach((el, i) => vLatch.updated!(el, bindings[i] as never, null as never, null as never));
        await nextTick();
        expect(pinned.value).toBe(true);
        expect(warn).not.toHaveBeenCalled();
        // Both still hold through a scroll out of view, and both releases are heard.
        deliver(edgeObserver!, cards.map((el) => entry(el, 900, 200, edgeObserver!)));
        await frame();
        await Promise.resolve();
        expect(cards.map((el) => el.getAttribute("data-latch"))).toEqual(["in", "in"]);
        pinned.value = false;
        open.value = false;
        await nextTick();
        deliver(edgeObserver!, cards.map((el) => entry(el, 900, 200, edgeObserver!)));
        await frame();
        await Promise.resolve();
        expect(cards.map((el) => el.getAttribute("data-latch"))).toEqual(["out", "out"]);
        warn.mockRestore();
        cards.forEach((el) => vLatch.beforeUnmount!(el, {} as never, null as never, null as never));
        scope.stop();
    });
});
