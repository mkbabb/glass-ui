import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";

import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";

const STYLES = readFileSync(
    resolve(process.cwd(), "src/components/scroll-progress-rim/styles.css"),
    "utf8",
);

const fillVar = (style: string) =>
    style.match(/--scroll-progress-rim-fill:\s*([^;]+)/)?.[1]?.trim() ?? "";

const reduced = vi.hoisted(() => vi.fn(() => false));
vi.mock("@glass/composables/motion/core/useReducedMotion", async (load) => ({
    ...(await load<object>()),
    readReducedMotion: reduced,
}));

describe("ScrollProgressRim — law-12 fill-pill + dots geometry", () => {
    // Gate (a): no progress indicator renders a partial-arc stroke. The angular
    // conic paint + the border-box mask-xor perimeter trick are the born-RED at
    // HEAD (styles.css:20-24 conic-gradient, :27-34 mask-composite); the fill-pill
    // is a linear paint, so no angular geometry may survive anywhere in the CSS.
    it("carries no angular/perimeter paint — the broken-arc geometry is retired", () => {
        expect(STYLES).not.toMatch(/conic-gradient/);
        expect(STYLES).not.toMatch(/mask-composite/);
        expect(STYLES).not.toMatch(/mask-border/);
    });

    it("paints the spectrum as a linear gradient, never an angular sweep", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 50, max: 100 },
        });
        const style = wrapper.attributes("style") ?? "";
        expect(style).toMatch(/--scroll-progress-rim-spectrum:\s*linear-gradient\(/);
        expect(style).not.toContain("conic-gradient");
    });

    // Gate (b) — the segment arm: the aggregate fill reads its true fraction, NOT
    // the pinned 100% that made "aggregate 52% read near-full" (the dossier's
    // 4-stages card). value 2.07 / max 4 = 51.75%.
    it("drives the segment fill by the true aggregate fraction, not a pinned 100%", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 2.07, max: 4, segments: [1, 0.72, 0.35, 0] },
        });
        const style = wrapper.attributes("style") ?? "";
        expect(fillVar(style)).toBe("51.750%");
        expect(fillVar(style)).not.toBe("100%");
    });

    // Gate (b) — monotonic growth (characterization pin of the new model; the
    // continuous fraction was already monotonic at HEAD, so this is NOT dressed as
    // born-RED — it pins the fill-pill contract across value steps).
    it("grows the fill-pill monotonically with value", () => {
        const at = (value: number) => {
            const wrapper = mount(ScrollProgressRim, {
                props: { value, max: 1 },
            });
            return parseFloat(fillVar(wrapper.attributes("style") ?? ""));
        };
        const [a, b, c] = [at(0.25), at(0.5), at(0.75)];
        expect(a).toBeCloseTo(25, 3);
        expect(b).toBeCloseTo(50, 3);
        expect(c).toBeCloseTo(75, 3);
        expect(a).toBeLessThan(b);
        expect(b).toBeLessThan(c);
    });

    // The dots half of law 12 — discrete positions render as the family's SHARED
    // checkpoint marks, and a mark the pill has passed is CONSUMED. AMENDED at BK
    // #88: the selector follows its moved subject (`.glass-value-mark`, the one
    // register) and the encoding follows the family's one declared law
    // (`[data-consumed]`), replacing this component's private fractional-opacity
    // math. Behaviour-equivalent at the partition level; the crossfade itself
    // changes from fraction-driven to time-based and is a DECLARED paint delta.
    it("renders one mark per segment and consumes the passed ones", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 2.07, max: 4, segments: [1, 0.72, 0.35, 0] },
        });
        const marks = wrapper.findAll(".glass-value-mark");
        expect(marks).toHaveLength(4);

        // mark centres at 12.5 / 37.5 / 62.5 / 87.5% — fill is 51.75%, so the first
        // two are consumed and the last two stay lit.
        expect(
            marks.map((mark) => mark.attributes("data-consumed") !== undefined),
        ).toEqual([true, true, false, false]);
    });

    it("renders no marks for continuous scroll progress", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 40, max: 100 },
        });
        expect(wrapper.findAll(".glass-value-mark")).toHaveLength(0);
        expect(wrapper.find(".glass-value-marks").exists()).toBe(false);
    });

    it("preserves the progressbar semantics and clamps to range", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 120, max: 100 },
            attrs: { "aria-label": "Article progress" },
        });
        expect(wrapper.attributes()).toMatchObject({
            role: "progressbar",
            "aria-label": "Article progress",
            "aria-valuemin": "0",
            "aria-valuenow": "100",
            "aria-valuemax": "100",
        });
        expect(fillVar(wrapper.attributes("style") ?? "")).toBe("100.000%");
        expect(
            wrapper.get(".scroll-progress-rim__track").attributes("aria-hidden"),
        ).toBe("true");
    });

    it("exposes an orientation for the horizontal/vertical fill axis", () => {
        const horizontal = mount(ScrollProgressRim, { props: { value: 1 } });
        expect(horizontal.attributes("data-orientation")).toBe("horizontal");
        const vertical = mount(ScrollProgressRim, {
            props: { value: 1, orientation: "vertical" },
        });
        expect(vertical.attributes("data-orientation")).toBe("vertical");
    });
});

// The border edge: the progress is the host's own border. One stroke the border's width,
// at the host's radius, clipped along the axis; the changing value lives on the stroke,
// so a tick restyles that one element.
describe("ScrollProgressRim edge=\"border\"", () => {
    it("draws one stroke and no track, checkpoint or spectrum", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 0.5, edge: "border", segments: [1, 0.5, 0] },
        });
        expect(wrapper.attributes("data-edge")).toBe("border");
        expect(wrapper.findAll(".scroll-progress-rim__stroke")).toHaveLength(1);
        expect(wrapper.find(".scroll-progress-rim__track").exists()).toBe(false);
        expect(wrapper.find(".glass-value-mark").exists()).toBe(false);
        expect(wrapper.attributes("style") ?? "").not.toContain("--scroll-progress-rim");
    });

    it("writes the fill on the stroke, with the first stop as its one ink", () => {
        const wrapper = mount(ScrollProgressRim, {
            props: { value: 0.5, edge: "border", stops: ["red", "blue"] },
        });
        const style = wrapper.find(".scroll-progress-rim__stroke").attributes("style") ?? "";
        expect(fillVar(style)).toBe("50.000%");
        expect(style).toMatch(/--scroll-progress-rim-ink:\s*red/);
    });

    it("keeps the inset edge as the default", () => {
        const wrapper = mount(ScrollProgressRim, { props: { value: 0.5 } });
        expect(wrapper.attributes("data-edge")).toBe("inset");
        expect(wrapper.find(".scroll-progress-rim__track").exists()).toBe(true);
    });

    it("gives the stroke and the fill the one cut their clips read", () => {
        const rule = STYLES.match(/([^{}]*)\{\s*--_scroll-progress-rim-cut:/)?.[1] ?? "";
        expect(rule).toContain(".scroll-progress-rim__stroke,");
        expect(rule).toContain(".scroll-progress-rim__fill");
    });

    it("is a border-width stroke at the host radius, clipped along the axis, with no transition", () => {
        const stroke = STYLES.match(/\.scroll-progress-rim__stroke\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(stroke).toMatch(/border:\s*var\(--scroll-progress-rim-stroke, 1px\) solid\s+var\(--scroll-progress-rim-ink, var\(--rainbow-violet\)\)/);
        expect(stroke).toMatch(/border-radius:\s*inherit/);
        expect(stroke).toMatch(/clip-path:\s*inset\(0 var\(--_scroll-progress-rim-cut\) 0 0\)/);
        // The cut is the part past the value, less the lag a running glide draws behind it.
        expect(STYLES).toMatch(/--_scroll-progress-rim-cut:\s*calc\(\s*100% - var\(--scroll-progress-rim-fill, 0%\) - var\(--_scroll-progress-rim-lag\) \* 1%\s*\)/);
        expect(STYLES).toMatch(/@property --_scroll-progress-rim-lag \{\s*syntax: "<number>";\s*inherits: true;\s*initial-value: 0;/);
        expect(STYLES).toMatch(/@property --_scroll-progress-rim-glide \{\s*syntax: "<time>";\s*inherits: false;\s*initial-value: 0s;/);
        // Nothing in the stylesheet transitions the clip or the lag: each value is drawn in its
        // frame, and a jump's glide is the script's Web Animation, which no host rule reaches.
        expect(STYLES).not.toMatch(/^\s*transition:/m);
        // The glide's clock: the dock spring, and under reduced motion the control clock.
        expect(STYLES).toMatch(/\.scroll-progress-rim \{\s*--_scroll-progress-rim-glide: var\(--spring-dock-duration\);\s*--_scroll-progress-rim-ease: var\(--spring-dock\);/);
        expect(STYLES).toMatch(/@layer reduced-motion \{\s*@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.scroll-progress-rim \{\s*--_scroll-progress-rim-glide: var\(--duration-control\);\s*--_scroll-progress-rim-ease: var\(--exit-curve\);/);
    });

    it("draws a stream in its frame whatever its step, glides a jump and a wheel's notch, and adds a change to a running glide", async () => {
        // Let any frame count an earlier test started run out first.
        await new Promise((done) => setTimeout(done, 150));
        let now = 1000;
        const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
        // Frames by hand: each `frame()` runs the callbacks queued since the last.
        let queued: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => queued.push(callback));
        const frame = () => {
            const run = queued;
            queued = [];
            for (const callback of run) callback(now);
        };
        const style = vi.spyOn(window, "getComputedStyle").mockImplementation(
            () =>
                ({
                    getPropertyValue: (name: string) =>
                        ({ "--_scroll-progress-rim-glide": "0.43s", "--_scroll-progress-rim-ease": "linear(0, 1)" })[name] ?? "",
                }) as CSSStyleDeclaration,
        );
        // Each glide the rim starts: where it starts the ring behind its value, and whether it
        // was dropped.
        const glides: { by: number; cancelled: boolean; timing: KeyframeAnimationOptions }[] = [];
        const animate = vi.fn(function (keyframes: PropertyIndexedKeyframes, timing: KeyframeAnimationOptions) {
            const glide = { by: Number((keyframes["--_scroll-progress-rim-lag"] as string[])[0]), cancelled: false, timing };
            glides.push(glide);
            return { cancel: () => (glide.cancelled = true) } as unknown as Animation;
        });
        const had = HTMLElement.prototype.animate;
        HTMLElement.prototype.animate = animate as unknown as typeof HTMLElement.prototype.animate;
        try {
            const wrapper = mount(ScrollProgressRim, { props: { value: 0, edge: "border" }, attachTo: document.body });
            let value = 0;
            const wheel = () => window.dispatchEvent(new WheelEvent("wheel", { deltaY: 100 }));
            // A change `frames` frames after the last, the reader's wheel turning or not.
            const at = async (frames: number, next: number, reader = false) => {
                for (let i = 0; i < frames; i++) {
                    now += 16.7;
                    frame();
                }
                if (reader) wheel();
                value = next;
                await wrapper.setProps({ value });
            };
            // Twelve wheel notches 50 ms apart on a page whose notch is 4.8 % of the sweep:
            // each glides, on six tenths of the clock, and none is dropped, so quick ones add up.
            for (let notch = 1; notch <= 12; notch++) await at(notch === 1 ? 30 : 3, notch * 0.048, true);
            expect(glides).toHaveLength(12);
            expect(glides.every((g) => Math.round(g.by * 10) === -48 && !g.cancelled)).toBe(true);
            expect(glides[0].timing).toMatchObject({ easing: "ease-out", duration: 258 });
            // A trackpad's wheel, a step a frame or every second frame: only the first glides,
            // until the next step names it a stream.
            for (const gap of [1, 2]) {
                glides.length = 0;
                for (let step = 0; step < 8; step++) await at(step ? gap : 30, value + 0.01, true);
                expect(glides.map((g) => g.cancelled)).toEqual([true]);
            }
            // A finger's steps are drawn, however far apart, and a wheel's under Reduce Motion.
            glides.length = 0;
            window.dispatchEvent(new Event("touchmove"));
            await at(0, value - 0.04);
            reduced.mockReturnValue(true);
            await at(30, 0.576, true);
            expect(glides).toHaveLength(0);
            // A stream the page writes itself, with no wheel or touch, 3 % a frame. Its first
            // step is not known from a jump and glides; the next frame's step names it a stream,
            // so that glide is dropped and every step is drawn in its frame.
            for (let step = 1; step <= 10; step++) await at(step === 1 ? 30 : 1, value + 0.03);
            expect(glides).toHaveLength(1);
            expect(glides[0].by).toBeCloseTo(-3);
            expect(glides[0].cancelled).toBe(true);
            expect(glides[0].timing).toMatchObject({ easing: "linear(0, 1)", composite: "add", fill: "backwards" });
            expect(glides[0].timing.duration).toBeCloseTo(430);
            // An ease-out the page writes back up, from 80 % to 10 %, its first step the
            // largest: the same.
            await at(30, 0.8, true);
            for (const [i, step] of [7.7, 6.3, 5.1, 4, 3.2, 2.4, 1.8, 1.3, 0.9, 0.6, 0.4, 0.2].entries()) {
                await at(i === 0 ? 30 : 1, value - step / 100);
            }
            expect(glides).toHaveLength(2);
            expect(glides[1].by).toBeCloseTo(7.7);
            expect(glides[1].cancelled).toBe(true);
            // The browser's own End, smooth, after a pause: a first step within 2 %, then steps
            // nine times as large. A stream, whatever its steps' growth: every step is drawn.
            await at(30, 0.1, true);
            for (const [i, step] of [1.5, 13.9, 12, 9, 6, 3, 1].entries()) await at(i === 0 ? 30 : 1, value + step / 100);
            expect(glides).toHaveLength(2);
            // A jump after a pause glides from where the ring stood.
            const from = value;
            await at(30, 0.9);
            const jump = glides.at(-1)!;
            expect(jump.by).toBeCloseTo((from - 0.9) * 100);
            // A write the frame after it, the same way but a small share of it, is drawn in its
            // frame, and the jump's glide runs on.
            await at(1, 0.93);
            expect(jump.cancelled).toBe(false);
            expect(glides.at(-1)).toBe(jump);
            // A jump back 50 ms later adds its own glide, from where the first stands: both run.
            await at(3, 0.2);
            expect(glides.at(-1)!.by).toBeCloseTo(73);
            expect(jump.cancelled).toBe(false);
            // Two writes in one task, each a third of the sweep the same way, are one jump in
            // one frame, not a stream: both glide, and neither is dropped.
            await at(30, 0.4);
            await at(0, 0.73);
            expect(glides.slice(-2).map((g) => [Math.round(g.by), g.cancelled])).toEqual([[-20, false], [-33, false]]);
            // Under reduced motion the wheel inside those glides is drawn step by step.
            const count = glides.length;
            for (let notch = 1; notch <= 6; notch++) await at(3, 0.73 + notch * 0.04, true);
            expect(glides).toHaveLength(count);
            // The same notches on a page whose every frame is 100 ms long: still the reader's.
            await at(30, 0.1, true);
            const long = glides.length;
            for (let notch = 1; notch <= 6; notch++) {
                wheel();
                now += 100;
                await at(1, 0.1 + notch * 0.04);
                await at(3, value);
            }
            expect(glides).toHaveLength(long);
            // A wheel at the page's end moves nothing, and a jump three frames later glides.
            wheel();
            await at(3, 0.97);
            expect(glides).toHaveLength(long + 1);
            // The value lands in the render that carries the change, on the stroke.
            expect(fillVar(wrapper.find(".scroll-progress-rim__stroke").attributes("style") ?? "")).toBe("97.000%");
            wrapper.unmount();
        } finally {
            HTMLElement.prototype.animate = had;
            vi.unstubAllGlobals();
            style.mockRestore();
            clock.mockRestore();
        }
    });

    it("glides a jump on ease-out where the engine cannot read the curve, and never throws", async () => {
        await new Promise((done) => setTimeout(done, 150));
        // Far from any wheel an earlier test turned, so each change below is a jump.
        const clock = vi.spyOn(performance, "now").mockImplementation(() => 1e9);
        const style = vi.spyOn(window, "getComputedStyle").mockImplementation(
            () =>
                ({
                    getPropertyValue: (name: string) =>
                        ({ "--_scroll-progress-rim-glide": "0.43s", "--_scroll-progress-rim-ease": "linear(0, 0.6 30%, 1)" })[name] ?? "",
                }) as CSSStyleDeclaration,
        );
        // Safari 16.4 to 17.1 throw a TypeError on a `linear()` easing; `refuse` throws on any.
        let refuse = false;
        const easings: string[] = [];
        const animate = vi.fn(function (_keyframes: PropertyIndexedKeyframes, timing: KeyframeAnimationOptions) {
            const easing = String(timing.easing);
            if (refuse || easing.startsWith("linear(")) throw new TypeError(`easing: ${easing}`);
            easings.push(easing);
            return { cancel: () => undefined } as unknown as Animation;
        });
        const had = HTMLElement.prototype.animate;
        HTMLElement.prototype.animate = animate as unknown as typeof HTMLElement.prototype.animate;
        try {
            const wrapper = mount(ScrollProgressRim, { props: { value: 0.2, edge: "border" }, attachTo: document.body });
            await wrapper.setProps({ value: 0.8 });
            expect(easings).toEqual(["ease-out"]);
            refuse = true;
            await expect(wrapper.setProps({ value: 0.1 })).resolves.toBeUndefined();
            expect(easings).toEqual(["ease-out"]);
            expect(fillVar(wrapper.find(".scroll-progress-rim__stroke").attributes("style") ?? "")).toBe("10.000%");
            wrapper.unmount();
        } finally {
            HTMLElement.prototype.animate = had;
            style.mockRestore();
            clock.mockRestore();
        }
    });

    it("strokes at the dock plate's own border width inside a GlassDock", () => {
        const shell = readFileSync(resolve(process.cwd(), "src/components/dock/styles/shell.css"), "utf8");
        const dock = readFileSync(resolve(process.cwd(), "src/components/dock/styles/dock.css"), "utf8");
        expect(shell).toMatch(/--scroll-progress-rim-stroke:\s*var\(--dock-plate-border-width\)/);
        expect(dock).toMatch(/border:\s*var\(--dock-plate-border-width\) solid/);
    });
});
