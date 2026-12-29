import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, shallowRef } from "vue";
import { useScrollChrome } from "@glass/composables/motion/scroll/useScrollChrome";
import { mountComposable } from "../../utils/mountComposable";

// The bar's collapse is a state: `data-collapsed`, set once per change of scroll direction
// and never while the scroll merely moves. How a change plays is the stylesheet's.

// A bounded scroll-port stub (happy-dom does not lay out): a div whose scrollTop we drive.
function makeScrollPort(): HTMLElement {
    const el = document.createElement("div");
    document.body.appendChild(el);
    let top = 0;
    Object.defineProperty(el, "scrollTop", {
        get: () => top,
        set: (v: number) => {
            top = v;
        },
        configurable: true,
    });
    Object.defineProperty(el, "scrollHeight", { get: () => 2000, configurable: true });
    Object.defineProperty(el, "clientHeight", { get: () => 400, configurable: true });
    return el;
}

async function frame(): Promise<void> {
    await new Promise<void>((r) => requestAnimationFrame(() => r()));
    await nextTick();
}

async function scrollTo(el: HTMLElement, pos: number): Promise<void> {
    el.scrollTop = pos;
    el.dispatchEvent(new Event("scroll"));
    await frame();
}

afterEach(() => {
    document.body.innerHTML = "";
});

function setup(opts: { at?: number; collapse?: boolean; flip?: number } = {}) {
    const port = makeScrollPort();
    port.scrollTop = opts.at ?? 0;
    const bar = document.createElement("header");
    document.body.append(bar);
    const { result, unmount } = mountComposable(() =>
        useScrollChrome(port, {
            collapseOnScroll: opts.collapse ?? true,
            chromeRef: bar,
            flipDeltaPx: opts.flip,
        }),
    );
    return { port, bar, result, unmount };
}

describe("useScrollChrome", () => {
    it("collapses on the way down, expands on the way up, and writes once a turn", async () => {
        const { port, bar, result, unmount } = setup();
        await frame();
        const toggle = vi.spyOn(bar, "toggleAttribute");

        for (let y = 20; y <= 600; y += 20) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        expect(result.collapsed.value).toBe(true);
        expect(toggle).toHaveBeenCalledTimes(1);

        for (let y = 580; y >= 300; y -= 20) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        expect(toggle).toHaveBeenCalledTimes(2);

        for (let y = 320; y <= 600; y += 20) await scrollTo(port, y);
        expect(toggle).toHaveBeenCalledTimes(3);
        expect(toggle.mock.calls).toEqual([
            ["data-collapsed", true],
            ["data-collapsed", false],
            ["data-collapsed", true],
        ]);
        expect(bar.getAttribute("style")).toBeNull();
        unmount();
    });

    it("does not turn on a jitter shorter than the flip distance", async () => {
        const { port, bar, unmount } = setup();
        await frame();
        for (const y of [100, 200]) await scrollTo(port, y);
        for (const y of [195, 200, 194, 200]) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        unmount();
    });

    it("expands at the top, however short the last step, and collapses again from there", async () => {
        const { port, bar, unmount } = setup();
        await frame();
        for (const y of [20, 40, 11]) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        for (const y of [30, 60, 9]) await scrollTo(port, y);
        for (const y of [30, 13, 7, 2]) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        for (const y of [6, 9, 12, 30]) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        unmount();
    });

    it.each([
        [4, 13, 7, 9, 7, 9, 7, 9],
        [4, 13, 6, 12, 6, 12],
    ])("collapses and expands once while the scroll rocks across the top", async (...walk) => {
        const { port, bar, result, unmount } = setup();
        await frame();
        const toggle = vi.spyOn(bar, "toggleAttribute");
        for (const y of walk) await scrollTo(port, y);
        expect(toggle).toHaveBeenCalledTimes(2);
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        expect(result.direction.value).toBe("up");
        // From its last low point the bar collapses again after the flip distance.
        const from = walk.at(-2)!;
        await scrollTo(port, from + 7);
        expect(toggle).toHaveBeenCalledTimes(2);
        await scrollTo(port, from + 8);
        expect(toggle).toHaveBeenCalledTimes(3);
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        unmount();
    });

    it("stays expanded within the top, however short the flip distance", async () => {
        const { port, bar, unmount } = setup({ flip: 2 });
        await frame();
        const toggle = vi.spyOn(bar, "toggleAttribute");
        for (const y of [2, 4, 7, 5, 7]) await scrollTo(port, y);
        expect(toggle).not.toHaveBeenCalled();
        for (const y of [9, 12]) await scrollTo(port, y);
        expect(toggle).toHaveBeenCalledTimes(1);
        unmount();
    });

    it("answers a page that opens part way down", async () => {
        const { port, bar, unmount } = setup({ at: 500 });
        await frame();
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        await scrollTo(port, 540);
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        unmount();
    });

    it("stays expanded unless the page asks for the collapse", async () => {
        const { port, bar, result, unmount } = setup({ collapse: false });
        await frame();
        for (const y of [100, 300, 600]) await scrollTo(port, y);
        expect(bar.hasAttribute("data-collapsed")).toBe(false);
        expect(result.direction.value).toBe("down");
        unmount();
    });

    it("carries the state onto a bar that arrives late, and names a component with no root element", async () => {
        const port = makeScrollPort();
        const chrome = shallowRef<HTMLElement | null>(null);
        const { unmount } = mountComposable(() =>
            useScrollChrome(port, { collapseOnScroll: true, chromeRef: chrome }),
        );
        await frame();
        for (const y of [100, 200]) await scrollTo(port, y);
        const bar = document.createElement("header");
        chrome.value = bar;
        await nextTick();
        expect(bar.hasAttribute("data-collapsed")).toBe(true);
        unmount();

        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const fragment = shallowRef<unknown>(null);
        const Bare = defineComponent({ render: () => [h("i"), h("b")] });
        const host = mountComposable(() =>
            useScrollChrome(port, { chromeRef: () => fragment.value as never }),
        );
        fragment.value = { $el: document.createTextNode(""), $: Bare };
        await nextTick();
        expect(warn).toHaveBeenCalledTimes(1);
        warn.mockRestore();
        host.unmount();
    });
});
