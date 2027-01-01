import { afterEach, describe, expect, it, vi } from "vitest";
import { springKeyframes } from "@mkbabb/keyframes.js";
import { playSpring } from "@glass/composables/motion/spring/playSpring";
import { springPreset } from "@glass/composables/motion/spring/springPresets";

// The settle player hands the browser keyframes keyframes.js samples from the row's closed
// form. Here the browser's player is a stand-in that records what it was given and lets the
// test set its clock, so the keyframes, the state and a retarget are read exactly. As in a
// browser, a cancelled animation's clock reads nothing. `own` stands in for the node's own CSS
// transitions, which a write of the property starts.
type Frame = { offset: number; [property: string]: number | string };
type OwnTransition = { transitionProperty: string; cancel: ReturnType<typeof vi.fn> };
function stage(finishes = false) {
    const played: { frames: Frame[]; options: KeyframeAnimationOptions; animation: { currentTime: number | null } }[] = [];
    const own: OwnTransition[] = [];
    const el = document.createElement("div");
    el.getAnimations = (() => own) as unknown as HTMLElement["getAnimations"];
    el.animate = ((frames: Frame[], options: KeyframeAnimationOptions) => {
        const animation: { currentTime: number | null; [key: string]: unknown } = {
            currentTime: 0,
            startTime: 0,
            playState: "running",
            finished: finishes ? Promise.resolve() : new Promise(() => {}),
            cancel: vi.fn(() => {
                animation.currentTime = null;
                animation.playState = "idle";
            }),
            commitStyles: vi.fn(),
        };
        played.push({ frames, options, animation });
        return animation;
    }) as unknown as HTMLElement["animate"];
    return { el, played, own };
}
const px = (x: number) => `${x}px 0`;
const value = (frame: Frame) => Number.parseFloat(String(frame.translate ?? frame.scale ?? frame.opacity));

afterEach(() => vi.unstubAllGlobals());

describe("playSpring", () => {
    it("plays a release from its speed and lands within half a pixel of its rest", () => {
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240, velocity: 900 });
        const [{ frames, options }] = played;
        expect(options.easing).toBe("linear");
        expect(value(frames[0]!)).toBe(0);
        expect(value(frames.at(-1)!)).toBe(240);
        // The spring the keyframes were sampled from is at rest within half a pixel when they end.
        played[0]!.animation.currentTime = Number(options.duration);
        expect(Math.abs(run.state().value - 240)).toBeLessThanOrEqual(0.5);
        // The release's speed is in the keyframes: the first segment carries it.
        const first = (value(frames[1]!) - value(frames[0]!)) / ((frames[1]!.offset * Number(options.duration)) / 1000);
        expect(first).toBeGreaterThan(450);
    });

    it("keeps its speed across a retarget, with no step between the two sampled runs", () => {
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 200 });
        played[0]!.animation.currentTime = 60;
        const before = run.state();
        run.retarget(-40);
        const second = played[1]!;
        // The second run starts where the body was drawn, at the speed it had.
        expect(value(second.frames[0]!)).toBeCloseTo(before.value, 9);
        const dock = springPreset("dock");
        const resampled = springKeyframes({
            response: dock.response,
            dampingFraction: dock.dampingFraction,
            initial: before.value,
            initialVelocity: before.velocity,
            target: -40,
            tolerance: 0.25,
            settleThreshold: 0.5,
            velocitySettleThreshold: Number.POSITIVE_INFINITY,
        });
        expect(resampled.at(0).velocity).toBeCloseTo(before.velocity, 9);
        expect(before.velocity).toBeGreaterThan(100);
    });

    it("never passes a control's rest", () => {
        const { el, played } = stage();
        playSpring(el, { property: "translate", format: px, row: "press", from: 0, to: 30, velocity: 600, clamp: true });
        for (const frame of played[0]!.frames) expect(value(frame)).toBeLessThanOrEqual(30);
        // The same release unclamped passes it.
        playSpring(el, { property: "translate", format: px, row: "press", from: 0, to: 30, velocity: 600 });
        expect(Math.max(...played[1]!.frames.map(value))).toBeGreaterThan(30);
    });

    it("dips under Reduce Motion: it fades out where it is, lands hidden and fades in, 100 ms each way", () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const { el, played } = stage();
        playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 120, velocity: 400 });
        const [{ frames, options }] = played;
        expect(options.duration).toBe(200);
        // The last frame names no opacity: the dip fades back in to the node's own.
        expect(frames.map((f) => [f.offset, f.opacity, f.translate])).toEqual([
            [0, "1", "0px 0"],
            [0.5, 0, "0px 0"],
            [0.5, 0, "120px 0"],
            [1, undefined, "120px 0"],
        ]);
        // An opacity change fades within 150 ms.
        playSpring(el, { property: "opacity", format: String, row: "present", from: 0, to: 1 });
        expect(played[1]!.options.duration).toBe(150);
    });

    it("ends a dip by writing the moved property alone, never the node's opacity", async () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const { el } = stage(true);
        playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 120 });
        await Promise.resolve();
        await Promise.resolve();
        expect(el.style.getPropertyValue("translate")).toBe("120px 0");
        expect(el.style.getPropertyValue("opacity")).toBe("");
    });

    it("keeps its rest once the settle lands: it reads still there, and a retarget sets out from it", async () => {
        const { el, played } = stage(true);
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240, velocity: 900 });
        await Promise.resolve();
        await Promise.resolve();
        expect(played[0]!.animation.currentTime).toBeNull();
        expect(run.state()).toEqual({ value: 240, velocity: 0 });
        run.retarget(100);
        const next = played[1]!;
        expect(value(next.frames[0]!)).toBe(240);
        expect(value(next.frames.at(-1)!)).toBe(100);
        // From still: the keyframes are the spring sampled from the rest at speed 0.
        const dock = springPreset("dock");
        const still = springKeyframes({
            response: dock.response,
            dampingFraction: dock.dampingFraction,
            initial: 240,
            initialVelocity: 0,
            target: 100,
            tolerance: 0.25,
            settleThreshold: 0.5,
            velocitySettleThreshold: Number.POSITIVE_INFINITY,
        });
        expect(next.frames.length).toBe(still.values.length);
        next.frames.forEach((frame, i) => expect(value(frame)).toBeCloseTo(still.values[i]!, 9));
    });

    it("holds where stop() left the body, still, and a retarget sets out from there", () => {
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240 });
        played[0]!.animation.currentTime = 90;
        const drawn = run.state().value;
        expect(drawn).toBeGreaterThan(20);
        run.stop();
        expect(played[0]!.animation.currentTime).toBeNull();
        expect(run.state()).toEqual({ value: drawn, velocity: 0 });
        run.retarget(-40);
        expect(value(played[1]!.frames[0]!)).toBeCloseTo(drawn, 9);
    });

    it("holds where stop() left a dip, and a retarget dips from there", () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 120 });
        // Stopped in the dip's first half, while the body is still drawn where it was.
        played[0]!.animation.currentTime = 40;
        run.stop();
        expect(el.style.getPropertyValue("translate")).toBe("0px 0");
        expect(run.state()).toEqual({ value: 0, velocity: 0 });
        run.retarget(200);
        const next = played.at(-1)!;
        expect(next.frames[0]!.translate).toBe("0px 0");
        expect(next.frames.at(-1)!.translate).toBe("200px 0");
    });

    it("writes nothing for a playback cancelled once its end was queued", async () => {
        const { el, played } = stage(true);
        playSpring(el, { property: "opacity", format: String, row: "dock", from: 1, to: 0 });
        (played[0]!.animation as unknown as { cancel(): void }).cancel();
        await Promise.resolve();
        await Promise.resolve();
        expect(el.style.getPropertyValue("opacity")).toBe("");
    });

    // commitStyles() throws on a node that is not rendered, so the player writes the value.
    it("writes the rest it lands on to the node's own style, whether or not the node is rendered", async () => {
        const { el, played } = stage(true);
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240, velocity: 900 });
        await Promise.resolve();
        await Promise.resolve();
        expect(el.style.getPropertyValue("translate")).toBe("240px 0");
        expect(played[0]!.animation.currentTime).toBeNull();
        expect(run.state()).toEqual({ value: 240, velocity: 0 });
    });

    it("writes the place stop() held the body to the node's own style", () => {
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240 });
        played[0]!.animation.currentTime = 90;
        const drawn = run.state().value;
        run.stop();
        expect(el.style.getPropertyValue("translate")).toBe(px(drawn));
    });

    it("writes a reduced fade's end to the node's own opacity", async () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const { el } = stage(true);
        playSpring(el, { property: "opacity", format: String, row: "present", from: 0, to: 1 });
        await Promise.resolve();
        await Promise.resolve();
        expect(el.style.getPropertyValue("opacity")).toBe("1");
    });

    // A browser's style reads nothing on a node off the page (a view a KeepAlive has put
    // away); the stand-in reads "" there, as Chromium and WebKit do.
    it("keeps a reduced fade where it landed when stop() comes off the page", async () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const read = window.getComputedStyle.bind(window);
        vi.stubGlobal("getComputedStyle", (node: Element) =>
            node.isConnected ? read(node) : ({ opacity: "", getPropertyValue: () => "" } as unknown as CSSStyleDeclaration),
        );
        const { el } = stage(true);
        const run = playSpring(el, { property: "opacity", format: String, row: "present", from: 0, to: 1 });
        await Promise.resolve();
        await Promise.resolve();
        run.stop();
        expect(run.state()).toEqual({ value: 1, velocity: 0 });
        expect(el.style.getPropertyValue("opacity")).toBe("1");
    });

    // WebKit starts a part's own transition from the style under the animation, the start.
    it("ends the node's own transition on the property it settles on, and leaves the others", async () => {
        const { el, own } = stage(true);
        own.push({ transitionProperty: "translate", cancel: vi.fn() }, { transitionProperty: "opacity", cancel: vi.fn() });
        playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 240, velocity: 900 });
        await Promise.resolve();
        await Promise.resolve();
        expect(own[0]!.cancel).toHaveBeenCalledTimes(1);
        expect(own[1]!.cancel).not.toHaveBeenCalled();
    });

    it("ends the node's own transition on a dip's moved property at the dip's end", async () => {
        vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
        const { el, own } = stage(true);
        own.push({ transitionProperty: "translate", cancel: vi.fn() });
        playSpring(el, { property: "translate", format: px, row: "dock", from: 0, to: 120 });
        await Promise.resolve();
        await Promise.resolve();
        expect(own[0]!.cancel).toHaveBeenCalledTimes(1);
    });

    it("reads a control held at its rest as still", () => {
        const { el, played } = stage();
        const run = playSpring(el, { property: "translate", format: px, row: "press", from: 0, to: 30, velocity: 900, clamp: true });
        const { frames, options } = played[0]!;
        // A time the clamp holds the body at its rest, after the spring under it has passed it.
        const heldAt = frames.find((f) => value(f) >= 30 && f.offset > 0)!.offset * Number(options.duration);
        played[0]!.animation.currentTime = heldAt + 8;
        expect(run.state()).toEqual({ value: 30, velocity: 0 });
    });
});
