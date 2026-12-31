// A Slider with stops: which values it rests on, and what it draws for each. Without the
// prop it draws none of it.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import { Slider } from "@glass/components/slider";
import { fitWords, resolveStops, wordPitch } from "@glass/components/slider/stops";

const at = (props: Record<string, unknown>, slots = {}) =>
    mount(Slider, { props: { "aria-label": "Level", ...props }, slots });

describe("the values a Slider can rest on", () => {
    const values = (...args: Parameters<typeof resolveStops>) => resolveStops(...args).map((s) => s.value);

    it("counts whole steps through floating point, and rounds each as the Slider does", () => {
        expect(values(true, 0, 1.5, 0.1)).toHaveLength(16);
        expect(values("auto", 0, 0.3, 0.1)).toEqual([0, 0.1, 0.2, 0.3]);
        expect(resolveStops(true, 1, 5, 1).map((s) => s.position)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    });

    it("takes 16 stops or fewer, cut evenly, under auto", () => {
        expect(values("auto", 1, 16, 1)).toHaveLength(16);
        expect(values("auto", 1, 17, 1)).toEqual([]);
        expect(values("auto", 0, 10, 3)).toEqual([]);
        expect(values(true, 0, 10, 3)).toEqual([0, 3, 6, 9, 10]);
        expect(values(true, 1, 17, 1)).toHaveLength(17);
        expect(values(true, 1, 1, 1)).toEqual([]);
        expect(values(false, 1, 5, 1)).toEqual([]);
    });
});

describe("words that never meet", () => {
    it("asks for the pitch its widest pair needs", () => {
        const words = [{ at: 0, width: 74 }, { at: 0.5, width: 86 }, { at: 1, width: 29 }];
        // 74 from the band's start, 8 clear, 43 to the middle word's centre, less half the band.
        expect(wordPitch(words, 2, 28, 8)).toBe(111);
        // A pair two stops apart shares the need between them.
        expect(wordPitch([words[0], { at: 1, width: 74 }], 2, 28, 8)).toBe(64);
        expect(wordPitch([], 2, 28, 8)).toBe(0);
    });

    it("leaves out the fewest, evenly, and keeps the last", () => {
        const at = (...boxes: [number, number][]) => boxes.map(([start, end], index) => ({ index, start, end }));
        expect([...fitWords(at([0, 40], [50, 90], [100, 140]), 8)]).toEqual([]);
        expect([...fitWords(at([0, 40], [45, 85], [90, 130]), 8)]).toEqual([1]);
        // Right to left, the same boxes the other way.
        expect([...fitWords(at([90, 130], [45, 85], [0, 40]), 8)]).toEqual([1]);
        expect([...fitWords(at([0, 40], [30, 70], [60, 100], [90, 130]), 8)]).toEqual([1, 2]);
        expect([...fitWords(at([0, 40], [30, 70]), 8)]).toEqual([0]);
    });
});

describe("a press beside the value", () => {
    const box = (left: number, width: number) =>
        ({ x: left, y: 0, left, top: 0, right: left + width, bottom: 28, width, height: 28 }) as DOMRect;
    let id = 900;

    /** Presses at `x` and lets go, 5 of 12 at rest: a 248px band, a stop every 20px, the cap at 80 to 108. */
    async function press(x: number, pointerType: string, stops: boolean) {
        id++;
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
            return this.matches(".slider-thumb") ? box(80, 28) : box(0, 248);
        });
        const wrapper = mount(Slider, {
            props: { "aria-label": "Colors", modelValue: [5], min: 1, max: 12, step: 1, stops },
            attachTo: document.body,
        });
        const thumb = wrapper.get(".slider-thumb").element;
        Object.defineProperty(thumb, "clientWidth", { value: 28 });
        for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
        for (const type of ["pointerdown", "pointerup"]) {
            const event = new PointerEvent(type, {
                bubbles: true, cancelable: true, pointerId: id, pointerType, clientX: x, clientY: 14, button: 0,
                buttons: type === "pointerup" ? 0 : 1,
            });
            Object.defineProperty(event, "isTrusted", { value: true });
            // A touch's release goes to the thumb it landed on; a mouse's, to what took the press.
            const track = wrapper.get(".slider-track").element;
            (pointerType === "mouse" && track.hasPointerCapture(id) ? track : thumb).dispatchEvent(event);
            if (pointerType === "mouse") await nextTick();
        }
        await nextTick();
        const said = { commit: wrapper.emitted("valueCommit"), releases: wrapper.emitted("release")?.length };
        wrapper.unmount();
        return said;
    }
    afterEach(() => void vi.restoreAllMocks());

    it("takes the next stop, once, though the thumb's target lies over it", async () => {
        expect(await press(114, "touch", true)).toEqual({ commit: [[[6]]], releases: 1 });
        expect(await press(74, "touch", true)).toEqual({ commit: [[[4]]], releases: 1 });
        expect(await press(94, "touch", true)).toEqual({ commit: undefined, releases: 1 });
        // A mouse on a touch screen.
        expect((await press(114, "mouse", true)).commit).toEqual([[[6]]]);
        // Without stops the thumb keeps the tap, as today.
        expect((await press(114, "touch", false)).commit).toBeUndefined();
    });
});

describe("a Slider with stops", () => {
    afterEach(() => void vi.restoreAllMocks());

    it("draws nothing new, and marks nothing on its root, unless it is asked", () => {
        const wrapper = at({ modelValue: [2], min: 1, max: 5, step: 1, marks: [2, 3] });
        expect(wrapper.find(".slider-stop").exists()).toBe(false);
        expect(wrapper.findAll(".glass-value-mark")).toHaveLength(2);
        expect(wrapper.html()).not.toMatch(/data-(stops|marked|worded|recut)|--slider-cuts/);
    });

    it("draws a dot at each, passed up to the value, and no mark beside them", () => {
        const wrapper = at({ modelValue: [3], min: 1, max: 5, step: 1, stops: true, marks: [2] });
        expect(wrapper.attributes("data-stops")).toBe("");
        expect(wrapper.findAll(".glass-value-mark")).toHaveLength(5);
        expect(wrapper.findAll(".slider-stop[data-passed]")).toHaveLength(3);
        const range = at({ modelValue: [2, 4], min: 1, max: 5, step: 1, stops: "fill" });
        expect(range.attributes("data-stops")).toBe("fill");
        expect(range.findAll(".slider-stop").map((s) => s.attributes("data-passed"))).toEqual([
            undefined, "true", "true", "true", undefined,
        ]);
        expect(at({ variant: "spectrum", max: 5, stops: true }).find(".slider-stop").exists()).toBe(false);
    });

    it("hands a slot each stop, keeps words flush at the ends and drops the readout", () => {
        const words = ["Low", "Medium", "High"];
        const wrapper = at(
            { modelValue: [1], max: 2, step: 1, stops: true, valueText: (v: number) => words[v] },
            {
                stop: (p: { index: number; passed: boolean; current: boolean }) => h("i", `${p.index}${p.passed}${p.current}`),
                word: (p: { value: number }) => words[p.value],
            },
        );
        expect(wrapper.findAll(".slider-seat").map((s) => s.text())).toEqual(["0truefalse", "1truetrue", "2falsefalse"]);
        const row = wrapper.findAll(".slider-word");
        expect(row.map((w) => w.text())).toEqual(words);
        expect(row.map((w) => w.attributes("data-edge"))).toEqual(["start", undefined, "end"]);
        expect(row[1].attributes("data-current")).toBe("true");
        expect(wrapper.find(".slider-readout").exists()).toBe(false);
        expect(wrapper.get('[role="slider"]').attributes("aria-valuetext")).toBe("Medium");
    });

    it("warns where a word reaches the eye alone", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        at({ max: 2, stops: true }, { word: () => "x" });
        expect(warn.mock.calls.flat().join()).toContain("`#word` without `valueText`");
    });
});
