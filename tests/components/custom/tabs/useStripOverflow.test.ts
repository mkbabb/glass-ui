import { afterEach, describe, expect, it, vi } from "vitest";
import { nextTick, ref, watch } from "vue";
import { useStripOverflow } from "@glass/composables/motion/core";
import { useStripReading } from "@glass/components/tabs/composables/useStripOverflow";
import { mountComposable } from "../../../utils/mountComposable";
import { TestIntersectionObserver, TestResizeObserver } from "../../../setup";

/** A scroller 200 px wide holding five 80 px members laid end to end, with layout stubbed
 *  the way the engine reports it: offsets against the scroller, its client width, no
 *  padding. Under rtl the first member sits at the right and the rest run off to the left,
 *  at negative offsets, and the scroll position runs from 0 down. */
function strip(dir: "ltr" | "rtl" = "ltr") {
    const scroller = document.createElement("div");
    scroller.style.padding = "0px";
    scroller.style.scrollPaddingLeft = "0px";
    scroller.style.direction = dir;
    let width = 200;
    Object.defineProperty(scroller, "clientWidth", { configurable: true, get: () => width });
    const members = Array.from({ length: 5 }, (_, i) => {
        const m = document.createElement("button");
        const left = dir === "rtl" ? 200 - (i + 1) * 80 : i * 80;
        Object.defineProperty(m, "offsetLeft", { configurable: true, get: () => left });
        Object.defineProperty(m, "offsetWidth", { configurable: true, get: () => 80 });
        scroller.append(m);
        return m;
    });
    document.body.append(scroller);
    const scrollTo = vi.fn((o: ScrollToOptions) => {
        scroller.scrollLeft = o.left ?? scroller.scrollLeft;
    });
    scroller.scrollTo = scrollTo as unknown as typeof scroller.scrollTo;
    // A new width, read at the next resize delivery: 400 px or more holds all five.
    const resize = (px: number) => {
        width = px;
        TestResizeObserver.deliverInitial();
    };
    return { scroller, members, scrollTo, resize };
}

/** A ramp's transition as `getAnimations()` returns it, finished when the test says. */
function ramp(property: string) {
    let finish!: () => void;
    const finished = new Promise<void>((r) => (finish = r));
    return { animation: { transitionProperty: property, finished }, finish };
}

afterEach(() => {
    document.body.innerHTML = "";
});

describe("useStripOverflow: each end, and a pan by members", () => {
    it("reports each end apart, from an observer on the first and last member", async () => {
        const { scroller, members } = strip();
        const { result, unmount } = mountComposable(() =>
            useStripOverflow(ref(scroller), ref(members)),
        );
        await nextTick();
        TestResizeObserver.deliverInitial();
        expect(result.overflow.value).toBe("");
        // The public reading is these four; the scroller's width stays inside glass.
        expect(Object.keys(result).sort()).toEqual(["end", "overflow", "pan", "start"]);

        const io = TestIntersectionObserver.instances.at(-1)!;
        expect(io.options).toMatchObject({ root: scroller, rootMargin: "1px", threshold: 1 });
        expect(io.observe.mock.calls.map(([t]) => t)).toEqual([members[0], members[4]]);

        // At the start: the first member is whole, the last is cut.
        io.trigger(members[0]!, true);
        io.trigger(members[4]!, false);
        expect(result.start.value).toBe(false);
        expect(result.end.value).toBe(true);

        // Midway: both cut.
        io.trigger(members[0]!, false);
        expect(result.start.value).toBe(true);
        expect(result.end.value).toBe(true);

        // At the end: only the start.
        io.trigger(members[4]!, true);
        expect(result.start.value).toBe(true);
        expect(result.end.value).toBe(false);
        unmount();
    });

    it("writes an end only when it flips, and reads none while the members fit", async () => {
        const { scroller, members } = strip();
        const { result, unmount } = mountComposable(() =>
            useStripOverflow(ref(scroller), ref(members)),
        );
        await nextTick();
        const flips: boolean[] = [];
        mountComposable(() => watch(result.end, (v) => flips.push(v), { flush: "sync" }));
        const io = TestIntersectionObserver.instances.find((o) => o.options?.root === scroller)!;
        // Cut before the overflow reading lands: no end reads cut.
        io.trigger(members[4]!, false);
        expect(result.end.value).toBe(false);
        TestResizeObserver.deliverInitial();
        io.trigger(members[4]!, false);
        io.trigger(members[4]!, false);
        expect(flips).toEqual([true]);
        unmount();
    });

    it("pans by n members from the first one wholly in view, toward either end", async () => {
        const { scroller, members, scrollTo } = strip();
        const { result, unmount } = mountComposable(() =>
            useStripOverflow(ref(scroller), ref(members)),
        );
        await nextTick();
        result.pan(2);
        expect(scrollTo).toHaveBeenLastCalledWith({ left: 160, behavior: "auto" });
        // A member cut at the start does not count as in view: from 170 the first whole
        // member is the fourth (240), and one back brings the third (160) to the start.
        scroller.scrollLeft = 170;
        result.pan(-1);
        expect(scrollTo).toHaveBeenLastCalledWith({ left: 160, behavior: "auto" });
        result.pan(10);
        expect(scrollTo).toHaveBeenLastCalledWith({ left: 320, behavior: "auto" });
        result.pan(-10);
        expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: "auto" });
        unmount();
    });

    it("pans the same members under rtl, where the start is the right", async () => {
        const { scroller, members, scrollTo } = strip("rtl");
        const { result, unmount } = mountComposable(() =>
            useStripOverflow(ref(scroller), ref(members)),
        );
        await nextTick();
        const lefts = () => scrollTo.mock.calls.map(([o]) => Math.abs(o.left ?? 0));
        result.pan(2);
        scroller.scrollLeft = -170;
        result.pan(-1);
        result.pan(10);
        result.pan(-10);
        // The distances from the start match the ltr case: 160, 160, 320 and 0.
        expect(lefts()).toEqual([160, 160, 320, 0]);
        expect(scrollTo.mock.calls.every(([o]) => (o.left ?? 0) <= 0)).toBe(true);
        unmount();
    });
});

describe("useStripReading: the width SegmentedTabs sizes its feather by", () => {
    it("reads the scroller's client width with each reading", async () => {
        const { scroller, members } = strip();
        const { result, unmount } = mountComposable(() =>
            useStripReading(ref(scroller), ref(members)),
        );
        await nextTick();
        expect(result.width.value).toBe(0);
        TestResizeObserver.deliverInitial();
        expect(result.width.value).toBe(200);
        unmount();
    });
});

describe("useStripReading: the feather's sides and its lifetime", () => {
    it("reads the direction the scroll runs from the computed style, for the feather and pan alike", async () => {
        // A CSS `direction` with no `dir` attribute anywhere.
        const { scroller, members, scrollTo } = strip("rtl");
        expect(scroller.closest("[dir]")).toBeNull();
        const { result, unmount } = mountComposable(() =>
            useStripReading(ref(scroller), ref(members)),
        );
        await nextTick();
        expect(result.rtl.value).toBe(false);
        TestResizeObserver.deliverInitial();
        expect(result.rtl.value).toBe(true);
        result.pan(2);
        expect(scrollTo).toHaveBeenLastCalledWith({ left: -160, behavior: "auto" });

        // A pan reads the same source, so the feather's sides follow it.
        scroller.style.direction = "ltr";
        result.pan(1);
        expect(result.rtl.value).toBe(false);
        // A turn while the strip stands still is read when SegmentedTabs asks.
        scroller.style.direction = "rtl";
        result.readDirection();
        expect(result.rtl.value).toBe(true);
        unmount();
    });

    it("keeps the feather after the strip fits until both ramps have closed", async () => {
        const { scroller, members, resize } = strip();
        // The ramps are the port's own transitions of a custom property; its direction
        // signal (`left`) is not waited on.
        const port = document.createElement("div");
        const start = ramp("--fade-start");
        const end = ramp("--fade-end");
        const other = ramp("left");
        const getAnimations = vi.fn(() => [start.animation, end.animation, other.animation]);
        port.getAnimations = getAnimations as unknown as typeof port.getAnimations;
        const { result, unmount } = mountComposable(() =>
            useStripReading(ref(scroller), ref(members), undefined, ref(port)),
        );
        await nextTick();
        expect(result.feather.value).toBe(false);
        TestResizeObserver.deliverInitial();
        // The feather lands with the overflowing reading itself.
        expect(result.overflow.value).toBe("");
        expect(result.feather.value).toBe(true);

        resize(400);
        expect(result.overflow.value).toBeUndefined();
        await nextTick();
        expect(getAnimations).toHaveBeenCalledWith();
        // One ramp closed: the feather holds.
        start.finish();
        await Promise.resolve();
        await Promise.resolve();
        expect(result.feather.value).toBe(true);
        // Both closed; the signal's transition is not a ramp and is not waited on.
        end.finish();
        await new Promise((r) => setTimeout(r, 0));
        expect(result.feather.value).toBe(false);
        unmount();
    });

    it("drops the feather at once when no ramp is open, and keeps it if the strip overflows again", async () => {
        const { scroller, members, resize } = strip();
        const port = document.createElement("div");
        const end = ramp("--fade-end");
        let open = [end.animation];
        port.getAnimations = (() => open) as unknown as typeof port.getAnimations;
        const { result, unmount } = mountComposable(() =>
            useStripReading(ref(scroller), ref(members), undefined, ref(port)),
        );
        await nextTick();
        TestResizeObserver.deliverInitial();
        expect(result.feather.value).toBe(true);

        // Out, then in again before the ramp closes: the late close leaves the feather.
        resize(400);
        await nextTick();
        resize(200);
        await nextTick();
        end.finish();
        await new Promise((r) => setTimeout(r, 0));
        expect(result.overflow.value).toBe("");
        expect(result.feather.value).toBe(true);

        // Out with no ramp running: gone at once.
        open = [];
        resize(400);
        await nextTick();
        await new Promise((r) => setTimeout(r, 0));
        expect(result.feather.value).toBe(false);
        unmount();
    });

    it("reads no animation for the public reader, which draws no feather", async () => {
        const { scroller, members, resize } = strip();
        const getAnimations = vi.fn(() => []);
        scroller.getAnimations = getAnimations as unknown as typeof scroller.getAnimations;
        const { result, unmount } = mountComposable(() =>
            useStripOverflow(ref(scroller), ref(members)),
        );
        await nextTick();
        TestResizeObserver.deliverInitial();
        expect(result.overflow.value).toBe("");
        resize(400);
        await nextTick();
        await new Promise((r) => setTimeout(r, 0));
        expect(result.overflow.value).toBeUndefined();
        expect(getAnimations).not.toHaveBeenCalled();
        unmount();
    });

    it("gives no reading while the strip has no layout, so a strip shown again keeps its last", async () => {
        const { scroller, members, resize } = strip();
        scroller.getAnimations = (() => []) as unknown as typeof scroller.getAnimations;
        const { result, unmount } = mountComposable(() =>
            useStripReading(ref(scroller), ref(members)),
        );
        await nextTick();
        // Fitting at 400 px: no overflow, no feather, both ends whole.
        resize(400);
        await nextTick();
        await new Promise((r) => setTimeout(r, 0));
        expect([result.overflow.value, result.feather.value, result.start.value, result.end.value])
            .toEqual([undefined, false, false, false]);
        // Hidden (`display: none`): no width, every offset 0, both members out of view. The
        // strip's padding stays, so a reading would find the tabs' span (0) past its room.
        scroller.style.paddingLeft = "4px";
        scroller.style.paddingRight = "4px";
        for (const m of members) Object.defineProperty(m, "offsetLeft", { configurable: true, get: () => 0 });
        for (const m of members) Object.defineProperty(m, "offsetWidth", { configurable: true, get: () => 0 });
        resize(0);
        const io = TestIntersectionObserver.instances.find((o) => o.options?.root === scroller)!;
        io.trigger(members[0]!, false);
        io.trigger(members[4]!, false);
        await nextTick();
        expect([result.overflow.value, result.feather.value, result.start.value, result.end.value])
            .toEqual([undefined, false, false, false]);
        unmount();
    });
});
