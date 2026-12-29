// A value written from outside glides at its own pace, told by the time since the previous
// value written from outside. After a quiet of two travels' length it is a set and travels
// as a key step does: the root is marked and no pace is written. Sooner, it glides linearly
// over one and a half times the stream's interval (the longest of its recent intervals,
// coming down an eighth of the way to a shorter one, and taken afresh after a set or a
// pause), up to a travel's length, its length and curve written on the root. No value lands. A write while
// a longer glide runs turns it, never ending sooner, and eases out until its time left
// comes down to the write's glide. The pace comes off once no glide runs: at a glide's end
// or cancel, and two frames after a write that starts none. Each glide a write begins
// starts on the frame the value was written after. A value equal to the one shown is no
// write, a change the page makes to its array in place is one, a key step travels again,
// and a grab lands the hand's value.
import { mount } from "@vue/test-utils";
import { nextTick, reactive } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";

let now = 0;
let running: { endTime: number; localTime: number } | null = null;
let travelLength = "0.2s";
let frames: FrameRequestCallback[] = [];
const CUBIC = "cubic-bezier(0.333, 1.000, 0.667, 1.000)";

/** Runs the frame callbacks queued so far, at time `at`, and the render they make. */
async function frame(at: number): Promise<void> {
    const due = frames;
    frames = [];
    for (const cb of due) cb(at);
    await nextTick();
}

function setup(value: number[] = [20]) {
    const wrapper = mount(Slider, {
        props: { modelValue: value, "aria-label": "Level" },
        attachTo: document.body,
    });
    const root = wrapper.element as HTMLElement;
    // The page's running transition, as `getAnimations` reports it.
    root.getAnimations = () =>
        (running
            ? [{ transitionProperty: "translate", effect: { getComputedTiming: () => running } }]
            : []) as unknown as Animation[];
    const write = async (at: number, v: number[]) => {
        now = at;
        await wrapper.setProps({ modelValue: v });
        await nextTick();
    };
    const pace = () => ({
        curve: root.style.getPropertyValue("--slider-step-curve") || null,
        ms: root.style.getPropertyValue("--slider-step-duration"),
        travel: root.hasAttribute("data-travel"),
    });
    const end = async (type: "transitionend" | "transitioncancel") => {
        root.dispatchEvent(Object.assign(new Event(type), { propertyName: "translate" }));
        await nextTick();
    };
    return { wrapper, root, write, pace, end };
}

describe("a value written from outside", () => {
    beforeEach(() => {
        now = 0;
        running = null;
        travelLength = "0.2s";
        frames = [];
        vi.spyOn(performance, "now").mockImplementation(() => now);
        vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => frames.push(cb));
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
            if ((el as Element).classList?.contains("slider-lane")) {
                return { transitionDuration: travelLength } as CSSStyleDeclaration;
            }
            return real(el, pseudo);
        });
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("after quiet is a set: it travels as a key step does, with no pace", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [80]);
        expect(pace()).toEqual({ curve: null, ms: "", travel: true });
        await write(1400, [60]);
        expect(pace()).toEqual({ curve: null, ms: "", travel: true });
        wrapper.unmount();
    });

    it("a travel's length after the previous, and sooner than two, glides linearly over a travel's length", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [80]);
        await write(1300, [60]);
        expect(pace()).toEqual({ curve: "linear", ms: "200ms", travel: false });
        wrapper.unmount();
    });

    it("sooner, glides over one and a half times the stream's interval, the longest of its recent ones", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await write(1050, [35]);
        expect(pace()).toEqual({ curve: "linear", ms: "75ms", travel: false });
        await write(1100, [40]);
        expect(pace()).toEqual({ curve: "linear", ms: "75ms", travel: false });
        // A shorter interval brings the stream's an eighth of the way down, so a long gap
        // after it still meets a moving thumb.
        await write(1120, [42]);
        expect(pace()).toEqual({ curve: "linear", ms: "69.4ms", travel: false });
        await write(1140, [44]);
        expect(pace()).toEqual({ curve: "linear", ms: "64.5ms", travel: false });
        // A longer interval, short of three of the stream's, raises it at once.
        await write(1240, [50]);
        expect(pace()).toEqual({ curve: "linear", ms: "150ms", travel: false });
        wrapper.unmount();
    });

    it("after a gap of more than three of the stream's intervals takes its interval afresh, and turns the gap's glide", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await write(1016, [31]);
        await write(1032, [32]);
        expect(pace().ms).toBe("24ms");
        await write(1092, [33]);
        expect(pace()).toEqual({ curve: "linear", ms: "90ms", travel: false });
        running = { endTime: 90, localTime: 16 };
        await write(1108, [34]);
        expect(pace()).toEqual({ curve: CUBIC, ms: "74ms", travel: false });
        wrapper.unmount();
    });

    it("a frame apart never lands, and turns a longer glide in flight over its time left", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        // The set's travel runs: values a frame apart turn it, never ending sooner.
        running = { endTime: 200, localTime: 16 };
        await write(1016, [32]);
        expect(pace()).toEqual({ curve: CUBIC, ms: "184ms", travel: false });
        running = { endTime: 184, localTime: 16 };
        await write(1032, [34]);
        expect(pace()).toEqual({ curve: CUBIC, ms: "168ms", travel: false });
        // With a third more than the write's glide left, the ease-out is a third of the way.
        running = { endTime: 168, localTime: 136 };
        await write(1048, [36]);
        expect(pace()).toEqual({ curve: "cubic-bezier(0.333, 0.556, 0.667, 0.778)", ms: "32ms", travel: false });
        // Once no longer glide runs, each value glides one and a half frames; none lands.
        running = { endTime: 32, localTime: 16 };
        await write(1064, [38]);
        expect(pace()).toEqual({ curve: "linear", ms: "24ms", travel: false });
        running = { endTime: 24, localTime: 16 };
        await write(1080, [40]);
        expect(pace()).toEqual({ curve: "linear", ms: "24ms", travel: false });
        wrapper.unmount();
    });

    it("after a gap of a travel's length glides a travel's length, and the stream after it turns that glide", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await write(1016, [31]);
        await write(1032, [32]);
        expect(pace().ms).toBe("24ms");
        // A pause shorter than a set's quiet: the value glides a travel's length.
        running = null;
        await write(1332, [33]);
        expect(pace()).toEqual({ curve: "linear", ms: "200ms", travel: false });
        // The stream that resumes takes its interval afresh, and turns that glide.
        running = { endTime: 200, localTime: 16 };
        await write(1348, [34]);
        expect(pace()).toEqual({ curve: CUBIC, ms: "184ms", travel: false });
        wrapper.unmount();
    });

    it("reads a travel's length from the sheet: under Reduce Motion's short clock, sooner quiet makes a set", async () => {
        travelLength = "0.1s";
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await write(1100, [40]);
        expect(pace()).toEqual({ curve: "linear", ms: "100ms", travel: false });
        await write(1300, [60]);
        expect(pace()).toEqual({ curve: null, ms: "", travel: true });
        await write(1350, [62]);
        expect(pace()).toEqual({ curve: "linear", ms: "75ms", travel: false });
        await write(1400, [64]);
        expect(pace()).toEqual({ curve: "linear", ms: "75ms", travel: false });
        wrapper.unmount();
    });

    it("comes off at a glide's end or cancel once no glide runs, and not while one runs", async () => {
        const { wrapper, write, pace, end } = setup();
        await write(1000, [30]);
        // The set's travel ends: the mark comes off.
        await end("transitionend");
        expect(pace()).toEqual({ curve: null, ms: "", travel: false });
        await write(1050, [35]);
        expect(pace().ms).toBe("75ms");
        // Another part's glide still runs.
        running = { endTime: 75, localTime: 40 };
        await end("transitionend");
        expect(pace().ms).toBe("75ms");
        // The last one is cancelled (a write back to its start, a hidden box).
        running = null;
        await end("transitioncancel");
        expect(pace()).toEqual({ curve: null, ms: "", travel: false });
        wrapper.unmount();
    });

    it("comes off two frames after a write that starts no glide, and stays while a later write's glide runs", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await frame(1010);
        await frame(1026.7);
        await write(1050, [35]);
        expect(pace().ms).toBe("75ms");
        // A hidden slider, or a value past an end: no glide starts, and no end comes.
        await frame(1060);
        await frame(1076.7);
        expect(pace()).toEqual({ curve: null, ms: "", travel: false });
        await write(1100, [40]);
        running = { endTime: 75, localTime: 20 };
        await frame(1110);
        await frame(1126.7);
        expect(pace().ms).toBe("75ms");
        // A write's frames end no later write's pace.
        running = null;
        await write(1150, [45]);
        await frame(1160);
        await write(1170, [47]);
        expect(pace().ms).toBe("69.4ms");
        await frame(1176.7);
        expect(pace().ms).toBe("69.4ms");
        await frame(1193.4);
        expect(pace().ms).toBe("");
        wrapper.unmount();
    });

    it("equal to the value shown is no write, so a stepped clock's interval runs from its last change", async () => {
        const { wrapper, write, pace } = setup();
        await write(1000, [30]);
        await write(1016, [30]);
        await write(1033, [30]);
        expect(pace()).toEqual({ curve: null, ms: "", travel: true });
        await write(1100, [31]);
        expect(pace()).toEqual({ curve: "linear", ms: "150ms", travel: false });
        wrapper.unmount();
    });

    it("changed in the page's own array, in place, is a write", async () => {
        const value = reactive([20]);
        const { wrapper, pace } = setup(value);
        now = 1000;
        value[0] = 80;
        await nextTick();
        expect(pace()).toEqual({ curve: null, ms: "", travel: true });
        now = 1050;
        value[0] = 85;
        await nextTick();
        expect(pace()).toEqual({ curve: "linear", ms: "75ms", travel: false });
        wrapper.unmount();
    });

    it("starts each glide it begins on the frame it was written after", async () => {
        const { wrapper, root, write } = setup();
        // A glide the write began, one a page paused, and another property's transition.
        const fresh = { transitionProperty: "translate", playState: "running", startTime: null as number | null };
        const paused = { transitionProperty: "translate", playState: "paused", startTime: null as number | null };
        const other = { transitionProperty: "box-shadow", playState: "running", startTime: null as number | null };
        root.getAnimations = () => [fresh, paused, other] as unknown as Animation[];
        const timeline = (at: number) =>
            Object.defineProperty(document, "timeline", { value: { currentTime: at }, configurable: true });
        timeline(990);
        await write(1000, [30]);
        expect(fresh.startTime).toBe(990);
        fresh.startTime = null;
        timeline(1040);
        await write(1050, [35]);
        expect([fresh.startTime, paused.startTime, other.startTime]).toEqual([1040, null, null]);
        delete (document as { timeline?: unknown }).timeline;
        wrapper.unmount();
    });

    it("gives way to a key step, which travels, and to a grab, which lands the hand's value", async () => {
        const { wrapper, root, write, pace } = setup();
        await write(1000, [30]);
        await write(1050, [35]);
        expect(pace().curve).toBe("linear");
        const thumb = root.querySelector<HTMLElement>(".slider-thumb")!;
        thumb.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
        expect(root.hasAttribute("data-travel")).toBe(true);
        await nextTick();
        expect(pace().curve).toBe(null);
        expect(pace().ms).toBe("");
        await write(1100, [40]);
        expect(pace().curve).toBe("linear");
        root.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }));
        await nextTick();
        expect(pace().curve).toBe(null);
        expect(pace().ms).toBe("");
        wrapper.unmount();
    });
});
