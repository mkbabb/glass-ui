// ExpandableContainer's origin, `@settle` and `data-phase`, and the shared origin rule.
// The per-frame travel and its opacity are read in a browser; here the DOM has no
// transitions, so each edge settles in the tick after it is marked, unless a case holds one.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import { readOrigin } from "@glass/components/_shared/overlay/origin";

afterEach(() => {
    document.body.innerHTML = "";
    document.documentElement.style.overflow = "";
    vi.restoreAllMocks();
});

const flush = async () => {
    for (let i = 0; i < 4; i++) await nextTick();
    await new Promise((r) => setTimeout(r, 0));
};

function mountEC(props: Record<string, unknown> = {}) {
    const host = document.createElement("div");
    document.body.append(host);
    return mount(ExpandableContainer, {
        attachTo: host,
        props,
        global: { stubs: { teleport: false } },
        slots: { default: () => h("div", { "data-content": "" }, "Chart") },
    });
}

const root = () => document.querySelector(".expandable-container")!;

function opener(rect = { x: 40, y: 300, width: 320, height: 180 }) {
    const el = document.createElement("div");
    document.body.append(el);
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue(
        DOMRectReadOnly.fromRect(rect),
    );
    return el;
}

describe("the shared origin rule", () => {
    it("reads a connected element and a rect of at least a pixel, and nothing else", () => {
        const el = opener();
        expect(readOrigin(el)).toMatchObject({ x: 40, y: 300, width: 320, height: 180 });
        el.remove();
        expect(readOrigin(el)).toBeNull();
        expect(readOrigin(DOMRectReadOnly.fromRect({ x: 0, y: 0, width: 0.5, height: 20 }))).toBeNull();
        expect(readOrigin(null)).toBeNull();
        expect(readOrigin(undefined)).toBeNull();
    });

    it("asks a function at each read", () => {
        const el = opener();
        let row: Element | null = null;
        expect(readOrigin(() => row)).toBeNull();
        row = el;
        expect(readOrigin(() => row)).toMatchObject({ width: 320 });
    });
});

describe("ExpandableContainer's phase and settle", () => {
    it("walks collapsed, opening, open, closing, collapsed and settles once per edge", async () => {
        const w = mountEC();
        expect(root().getAttribute("data-phase")).toBe("collapsed");
        await w.setProps({ open: true });
        expect(root().getAttribute("data-phase")).toBe("opening");
        await flush();
        expect(root().getAttribute("data-phase")).toBe("open");
        expect(w.emitted("settle")).toEqual([["open"]]);
        await w.setProps({ open: false });
        await flush();
        expect(root().getAttribute("data-phase")).toBe("collapsed");
        expect(w.emitted("settle")).toEqual([["open"], ["closed"]]);
        w.unmount();
    });

    it("emits only closed for an open turned round by a close", async () => {
        const w = mountEC({ moved: () => new Promise(() => {}) });
        await w.setProps({ open: true });
        await w.setProps({ open: false });
        await flush();
        expect(w.emitted("settle")).toEqual([["closed"]]);
        expect(root().getAttribute("data-phase")).toBe("collapsed");
        w.unmount();
    });

    it("starts open when mounted open", () => {
        const w = mountEC({ open: true });
        expect(root().getAttribute("data-phase")).toBe("open");
        w.unmount();
    });
});

describe("ExpandableContainer's origin", () => {
    it("grows from an origin and marks the layer", async () => {
        const w = mountEC({ origin: opener() });
        await w.setProps({ open: true });
        expect(root().hasAttribute("data-origin")).toBe(true);
        await w.setProps({ open: false });
        await flush();
        expect(root().hasAttribute("data-origin")).toBe(false);
        w.unmount();
    });

    it("grows in place with no origin, or an origin that has left the page", async () => {
        const gone = opener();
        gone.remove();
        const w = mountEC({ origin: gone });
        await w.setProps({ open: true });
        expect(root().hasAttribute("data-origin")).toBe(false);
        w.unmount();
    });

    it("sets the origin aside under reduced motion", async () => {
        const real = window.matchMedia;
        window.matchMedia = ((q: string) => ({
            ...real.call(window, q),
            matches: q.includes("prefers-reduced-motion: reduce"),
        })) as typeof window.matchMedia;
        try {
            const w = mountEC({ origin: opener() });
            await w.setProps({ open: true });
            expect(root().hasAttribute("data-origin")).toBe(false);
            w.unmount();
        } finally {
            window.matchMedia = real;
        }
    });
});

describe("ExpandableContainer's moved hook", () => {
    it("holds the panel until the hook's promise settles and a frame is shown", async () => {
        let done!: () => void;
        const moved = vi.fn(() => new Promise<void>((r) => (done = r)));
        const w = mountEC({ moved });
        await w.setProps({ open: true });
        await flush();
        expect(moved).toHaveBeenCalledTimes(1);
        expect(root().hasAttribute("data-hold")).toBe(true);
        expect(w.emitted("settle")).toBeUndefined();
        done();
        await flush();
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        await flush();
        expect(root().hasAttribute("data-hold")).toBe(false);
        expect(w.emitted("settle")).toEqual([["open"]]);
        w.unmount();
    });

    it("lets the panel in when the hook throws", async () => {
        const w = mountEC({
            moved: () => {
                throw new Error("redraw failed");
            },
        });
        await w.setProps({ open: true });
        await flush();
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        await flush();
        expect(root().hasAttribute("data-hold")).toBe(false);
        expect(w.emitted("settle")).toEqual([["open"]]);
        w.unmount();
    });

    it("holds nothing without a hook", async () => {
        const w = mountEC();
        await w.setProps({ open: true });
        expect(root().hasAttribute("data-hold")).toBe(false);
        w.unmount();
    });
});
