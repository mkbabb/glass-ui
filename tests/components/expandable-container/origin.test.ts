// ExpandableContainer's origin, `@settle` and `data-phase`, and the shared origin rule.
// The per-frame travel and its opacity are read in a browser; here the DOM has no
// transitions, so each edge settles in the tick after it is marked, unless a case holds one.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import ExpandableContainer from "@glass/components/expandable-container/ExpandableContainer.vue";
import { originFrame, readOrigin } from "@glass/components/_shared/overlay/origin";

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

    it("lays the resting box over the origin at 1 and leaves it at 0", () => {
        const from = { x: 40, y: 300, width: 320, height: 180 };
        const rest = { x: 0, y: 0, width: 1280, height: 720 };
        expect(originFrame(from, rest, 0)).toBe("translate(0px, 0px) scale(1, 1)");
        // Centres (200, 390) and (640, 360); sizes a quarter each way.
        expect(originFrame(from, rest, 1)).toBe("translate(-440px, 30px) scale(0.25, 0.25)");
        expect(originFrame(from, rest, 0.5)).toBe("translate(-220px, 15px) scale(0.625, 0.625)");
        // A spring that peaks past its rest draws the surface at its own box, never larger.
        expect(originFrame(from, rest, -0.0015)).toBe(originFrame(from, rest, 0));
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

    it("sets the origin aside at the close when Reduce Motion came on while open", async () => {
        // The close is held open on one running transition, so the closing render is read.
        let release!: () => void;
        const finished = new Promise<void>((r) => (release = r));
        const g = globalThis as { CSSTransition?: unknown };
        const hadTransition = "CSSTransition" in g;
        class Running {
            finished = finished;
            effect = { target: root() };
        }
        if (!hadTransition) g.CSSTransition = Running;
        const Kind = g.CSSTransition as new () => object;
        const proto = HTMLElement.prototype;
        const own = Object.getOwnPropertyDescriptor(proto, "getAnimations");
        const real = window.matchMedia;
        let reduced = false;
        window.matchMedia = ((q: string) => ({
            ...real.call(window, q),
            matches: reduced && q.includes("prefers-reduced-motion: reduce"),
        })) as typeof window.matchMedia;
        try {
            const w = mountEC({ origin: opener() });
            await w.setProps({ open: true });
            await flush();
            expect(root().hasAttribute("data-origin")).toBe(true);
            Object.defineProperty(proto, "getAnimations", {
                configurable: true,
                value() {
                    const a = Object.create(Kind.prototype) as Running;
                    Object.assign(a, new Running());
                    return this === root() ? [a] : [];
                },
            });
            reduced = true;
            await w.setProps({ open: false });
            expect(root().getAttribute("data-phase")).toBe("closing");
            expect(root().hasAttribute("data-leaving")).toBe(true);
            expect(root().hasAttribute("data-origin")).toBe(false);
            const panel = root().querySelector<HTMLElement>('[data-part="panel"]')!;
            expect(panel.style.transform).toBe("");
            release();
            await flush();
            expect(w.emitted("settle")).toEqual([["open"], ["closed"]]);
            w.unmount();
        } finally {
            window.matchMedia = real;
            if (own) Object.defineProperty(proto, "getAnimations", own);
            else delete (proto as { getAnimations?: unknown }).getAnimations;
            if (!hadTransition) delete g.CSSTransition;
        }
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
