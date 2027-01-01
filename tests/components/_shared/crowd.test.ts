// A touch area stops at the edge of the control beside it, so a press on what a control paints
// is always that control's. The boxes are given, since the test page lays nothing out.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { joinCrowd } from "@glass/components/_shared/hit/crowd";

type Box = [x: number, y: number, w: number, h: number];
let leaves: (() => void)[] = [];
let views: ((isIntersecting: boolean) => void)[] = [];

function control([x, y, w, h]: Box, tag = "button"): HTMLElement {
    const el = document.createElement(tag);
    el.getBoundingClientRect = () => new DOMRect(x, y, w, h);
    Object.defineProperty(el, "offsetWidth", { value: w });
    const area = document.createElement("glass-hit");
    el.append(area);
    document.body.append(el);
    leaves.push(joinCrowd(area));
    return el;
}
const limits = (el: HTMLElement) =>
    ["top", "right", "bottom", "left"].map((side) =>
        (el.querySelector("glass-hit") as HTMLElement).style.getPropertyValue(`--_hit-${side}`),
    );
const settle = () => vi.advanceTimersByTime(100);
function touch(clientX: number, clientY: number): Event {
    const down = new Event("touchstart");
    Object.defineProperty(down, "changedTouches", { value: [{ clientX, clientY }] });
    return down;
}

beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("ResizeObserver", class { constructor(private run: () => void) {} observe() { this.run(); } unobserve() {} disconnect() {} });
    views = [];
    vi.stubGlobal("IntersectionObserver", class {
        constructor(private run: (e: { target: Element; isIntersecting: boolean }[]) => void) {}
        observe(target: Element) { this.run([{ target, isIntersecting: target.getBoundingClientRect().top < 800 }]); views.push((isIntersecting) => this.run([{ target, isIntersecting }])); }
        unobserve() {} disconnect() {}
    });
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    document.elementsFromPoint = () => [];
    const real = getComputedStyle;
    // The shared rule carries a 44px target; every other box is static and cuts nothing.
    vi.stubGlobal("getComputedStyle", (el: Element) => {
        const { clipPath, position, overflowX, pointerEvents, visibility } = real(el);
        return { scrollMarginTop: "44px", zIndex: "auto", position, pointerEvents, visibility, clipPath: clipPath || "none", overflowX: overflowX || "visible" };
    });
});
afterEach(() => {
    leaves.forEach((leave) => leave());
    leaves = [];
    document.body.innerHTML = "";
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

describe("a touch area beside a neighbour", () => {
    it("stops a pixel short of the next control in a row, and in a column", () => {
        const [one, two] = [control([0, 0, 28, 50]), control([32, 0, 28, 50])];
        const [up, down] = [control([200, 0, 80, 32]), control([200, 36, 80, 32])];
        settle();
        expect(limits(one)).toEqual(["", "-3px", "", ""]);
        expect(limits(two)).toEqual(["", "", "", "-3px"]);
        expect(limits(up)).toEqual(["", "", "-3px", ""]);
        expect(limits(down)).toEqual(["-3px", "", "", ""]);
    });

    it("keeps its whole reach where nothing stands in it, over a field it stands on, and past text", () => {
        const alone = control([0, 0, 28, 28]);
        const field = document.createElement("input");
        field.getBoundingClientRect = () => new DOMRect(100, 0, 300, 40);
        const text = document.createElement("p");
        text.getBoundingClientRect = () => new DOMRect(30, 0, 60, 28);
        document.body.append(field, text);
        const clear = control([360, 6, 28, 28]);
        settle();
        expect(limits(alone)).toEqual(["", "", "", ""]);
        expect(limits(clear)).toEqual(["", "", "", ""]);
    });

    it("isn't stopped by a label that names it, or one that names nothing, and is by another's", () => {
        const label = (y: number, htmlFor?: string) => {
            const el = document.createElement("label");
            if (htmlFor) el.htmlFor = htmlFor;
            el.getBoundingClientRect = () => new DOMRect(0, y, 200, 20);
            document.body.append(el);
        };
        const own = control([0, 40, 200, 12]);
        own.id = "own";
        label(16, "own");
        label(56);
        const other = control([400, 0, 28, 28]);
        other.id = "other";
        settle();
        expect(limits(own)).toEqual(["", "", "", ""]);
        label(56, "other");
        window.dispatchEvent(touch(30, 46));
        expect(limits(own)).toEqual(["", "", "-3px", ""]);
    });

    it("gives the reach back when the neighbour leaves", () => {
        const one = control([0, 0, 28, 28]);
        const two = control([32, 0, 28, 28]);
        settle();
        expect(limits(one)[1]).toBe("-3px");
        two.remove();
        leaves.pop()!();
        settle();
        expect(limits(one)[1]).toBe("");
    });

    it("reads what is on the screen, and the rest once it comes into view", () => {
        const [one] = [control([0, 2000, 28, 28]), control([32, 2000, 28, 28])];
        settle();
        expect(limits(one!)[1]).toBe("");
        views.forEach((view) => view(true));
        settle();
        expect(limits(one!)[1]).toBe("-3px");
    });

    it("reads the areas a finger can reach as it goes down, and no others", () => {
        const [near, far] = [control([0, 0, 28, 28]), control([0, 400, 28, 28])];
        settle();
        for (const y of [0, 400]) {
            const late = document.createElement("a");
            late.setAttribute("href", "#");
            late.getBoundingClientRect = () => new DOMRect(32, y, 28, 28);
            document.body.append(late);
        }
        window.dispatchEvent(touch(30, 14));
        expect(limits(near)[1]).toBe("-3px");
        expect(limits(far)[1]).toBe("");
    });

    it("isn't stopped by a row its own scroller has cut off", () => {
        const foot = control([0, 40, 28, 28]);
        const list = document.createElement("div");
        list.style.overflowX = "auto";
        const row = document.createElement("button");
        row.getBoundingClientRect = () => new DOMRect(0, 4, 28, 32);
        list.append(row);
        document.body.append(list);
        document.elementsFromPoint = () => [document.body];
        settle();
        expect(limits(foot)[0]).toBe("");
    });

    it.each([
        ["hidden", (el: HTMLElement) => (el.style.visibility = "hidden")],
        ["clipped away", (el: HTMLElement) => (el.style.clipPath = "inset(50%)")],
        ["inert", (el: HTMLElement) => el.setAttribute("inert", "")],
        ["in an inert box", (el: HTMLElement) => el.parentElement!.setAttribute("inert", "")],
    ])("isn't stopped by a neighbour that is %s", (_, hide) => {
        const one = control([0, 0, 28, 28]);
        const box = document.createElement("div");
        const two = control([32, 0, 28, 28]);
        document.body.append(box);
        box.append(two);
        document.elementsFromPoint = () => [document.body];
        settle();
        // Two controls in one layer are not hit tested, so a drawn one counts.
        expect(limits(one)[1]).toBe("-3px");
        hide(two);
        window.dispatchEvent(touch(30, 14));
        expect(limits(one)[1]).toBe("");
    });
});
