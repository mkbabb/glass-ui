// TextMark in happy-dom: the mount reads nothing, the server renders it, `drawn` fires once
// per draw a frame after the last line lands, the copies live only under the one inert layer,
// and the props admit only what the mark draws.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h, nextTick } from "vue";
import { mount, type VueWrapper } from "@vue/test-utils";
import { renderToString } from "vue/server-renderer";
import { TextMark } from "@glass/components/text-mark";

// ── a hand-driven IntersectionObserver ────────────────────────────────────────
type IOCallback = (entries: IntersectionObserverEntry[]) => void;
const observers: { cb: IOCallback; els: Set<Element> }[] = [];
class FakeIO {
    els = new Set<Element>();
    constructor(public cb: IOCallback) {
        observers.push(this);
    }
    observe(el: Element) {
        this.els.add(el);
    }
    unobserve(el: Element) {
        this.els.delete(el);
    }
    disconnect() {
        this.els.clear();
    }
    takeRecords() {
        return [];
    }
}
function enter(el: Element, isIntersecting = true) {
    for (const o of observers)
        if (o.els.has(el))
            o.cb([{ target: el, isIntersecting, intersectionRatio: isIntersecting ? 0.25 : 0 } as never]);
}

// ── layout reads, counted ─────────────────────────────────────────────────────
let reads = 0;
const restore: (() => void)[] = [];
function count(proto: object, key: string) {
    const d = Object.getOwnPropertyDescriptor(proto, key);
    if (!d) return;
    if (typeof d.value === "function") {
        const f = d.value;
        Object.defineProperty(proto, key, {
            ...d,
            value(this: unknown, ...a: unknown[]) {
                reads++;
                return f.apply(this, a);
            },
        });
    } else if (d.get) {
        const g = d.get;
        Object.defineProperty(proto, key, {
            ...d,
            get(this: unknown) {
                reads++;
                return g.call(this);
            },
        });
    }
    restore.push(() => Object.defineProperty(proto, key, d));
}

let motion = true;
let frames: FrameRequestCallback[] = [];
function flushFrame() {
    const f = frames;
    frames = [];
    f.forEach((cb) => cb(0));
}

beforeEach(() => {
    // The component keeps one observer for the page, so the list is never cleared.
    frames = [];
    motion = true;
    reads = 0;
    vi.stubGlobal("IntersectionObserver", FakeIO);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal("matchMedia", (q: string) => ({
        matches: q.includes("prefers-reduced-motion: no-preference") ? motion : false,
        media: q,
        addEventListener() {},
        removeEventListener() {},
    }));
    // happy-dom gives inline boxes no geometry; one 120 x 20 line per host.
    const rect = { left: 10, top: 10, right: 130, bottom: 30, width: 120, height: 20, x: 10, y: 10 };
    vi.spyOn(Element.prototype, "getClientRects").mockImplementation(
        () => [rect] as unknown as DOMRectList,
    );
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(() => rect as DOMRect);
    count(Element.prototype, "getBoundingClientRect");
    count(Element.prototype, "getClientRects");
    count(Range.prototype, "getClientRects");
    for (const k of ["offsetWidth", "offsetHeight", "offsetTop", "offsetLeft"])
        count(HTMLElement.prototype, k);
    for (const k of ["clientWidth", "clientHeight", "scrollWidth", "scrollHeight", "scrollTop"])
        count(Element.prototype, k);
    // happy-dom computes no display for an inline element; an inline host reads "inline"
    // unless its own style says otherwise.
    const gcs = window.getComputedStyle.bind(window);
    vi.stubGlobal("getComputedStyle", (el: Element) => {
        reads++;
        const cs = gcs(el);
        return new Proxy(cs, {
            get: (t, k) =>
                k === "display" ? (el as HTMLElement).style.display || "inline" : Reflect.get(t, k),
        });
    });
});

afterEach(() => {
    restore.splice(0).forEach((r) => r());
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

function marks(n: number, props: Record<string, unknown> = {}) {
    const drawn: number[] = Array(n).fill(0);
    const w = mount(
        defineComponent({
            render: () =>
                h(
                    "p",
                    Array.from({ length: n }, (_, i) =>
                        h(TextMark, { ...props, onDrawn: () => drawn[i]++ }, () => `run ${i}`),
                    ),
                ),
        }),
        { attachTo: document.body },
    );
    return { w, drawn, hosts: () => w.findAll("[data-ink]").map((x) => x.element as HTMLElement) };
}

function land(host: HTMLElement) {
    // The draw's last line ends; happy-dom runs no CSS animation, so the event is sent by hand.
    for (let i = 0; i < host.querySelectorAll(".mark-line").length; i++) {
        const e = new Event("animationend", { bubbles: true }) as AnimationEvent;
        Object.defineProperty(e, "animationName", { value: "text-mark-window" });
        host.dispatchEvent(e);
    }
}

let wrapper: VueWrapper | null = null;
afterEach(() => {
    wrapper?.unmount();
    wrapper = null;
});

describe("TextMark: the mount reads nothing", () => {
    it("eleven marks read no layout until the observer reports, and none from the first draw frame to drawn", async () => {
        const { w, drawn, hosts } = marks(11);
        wrapper = w;
        await nextTick();
        expect(reads).toBe(0);
        hosts().forEach((el) => enter(el));
        await nextTick();
        const afterRead = reads;
        expect(afterRead).toBeGreaterThan(0);
        hosts().forEach((el) => expect(el.dataset.ink).toBe("draw"));
        hosts().forEach(land);
        await nextTick();
        flushFrame();
        expect(reads).toBe(afterRead);
        expect(drawn).toEqual(Array(11).fill(1));
    });
});

describe("TextMark: on a server", () => {
    const DOM = ["window", "document", "navigator", "getComputedStyle", "matchMedia", "requestAnimationFrame"];
    async function ssr(props: Record<string, unknown>, text: string) {
        const app = createSSRApp({ render: () => h(TextMark, props, () => text) });
        for (const name of DOM) vi.stubGlobal(name, undefined);
        try {
            return await renderToString(app);
        } finally {
            vi.unstubAllGlobals();
        }
    }
    it("renders the underline's host, its slot and one empty layer, and nothing else", async () => {
        expect(await ssr({}, "4,485")).toBe(
            '<span class="mark-underline" data-ink="wait"><!--[-->4,485<!--]--><span class="mark-layer" aria-hidden="true" inert></span></span>',
        );
    });
    it("renders the highlight as a mark", async () => {
        expect(await ssr({ shape: "highlight" }, "Wake County")).toBe(
            '<mark class="mark-highlight" data-ink="wait"><!--[-->Wake County<!--]--><span class="mark-layer" aria-hidden="true" inert></span></mark>',
        );
    });
    it("renders the clear seat's class, and a mark that does not draw with no layer", async () => {
        expect(await ssr({ seat: "clear", draw: false }, "by program")).toBe(
            '<span class="mark-underline mark-clear" data-ink="rest"><!--[-->by program<!--]--><!--v-if--></span>',
        );
    });
});

describe("TextMark: drawn", () => {
    it("fires one frame after the last line lands, not inside the animationend handler", async () => {
        const { w, drawn, hosts } = marks(1);
        wrapper = w;
        await nextTick();
        enter(hosts()[0]);
        await nextTick();
        land(hosts()[0]);
        expect(drawn[0]).toBe(0);
        await nextTick();
        expect(hosts()[0].dataset.ink).toBe("rest");
        flushFrame();
        expect(drawn[0]).toBe(1);
    });
    it("fires at mount when draw is off, and when the draw's media does not match", async () => {
        const off = marks(1, { draw: false });
        await nextTick();
        flushFrame();
        expect(off.drawn[0]).toBe(1);
        off.w.unmount();
        motion = false;
        const still = marks(1);
        wrapper = still.w;
        await nextTick();
        expect(still.hosts()[0].dataset.ink).toBe("rest");
        flushFrame();
        expect(still.drawn[0]).toBe(1);
    });
    it("a host that is not inline stands drawn at its first observation, with one warning", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const { w, drawn, hosts } = marks(1);
        wrapper = w;
        await nextTick();
        hosts()[0].style.display = "inline-block";
        enter(hosts()[0]);
        await nextTick();
        expect(hosts()[0].dataset.ink).toBe("rest");
        expect(hosts()[0].querySelector(".mark-line")).toBeNull();
        flushFrame();
        expect(drawn[0]).toBe(1);
        expect(warn).toHaveBeenCalledTimes(1);
    });
    it("fires again after each retrigger cycle", async () => {
        const { w, drawn, hosts } = marks(1, { retrigger: true });
        wrapper = w;
        for (let cycle = 1; cycle <= 2; cycle++) {
            await nextTick();
            enter(hosts()[0]);
            await nextTick();
            land(hosts()[0]);
            await nextTick();
            flushFrame();
            expect(drawn[0]).toBe(cycle);
            enter(hosts()[0], false);
            await nextTick();
            expect(hosts()[0].dataset.ink).toBe("wait");
        }
    });
});

describe("TextMark: the text", () => {
    it("holds the slot's text before the draw and at rest, and copies only under the inert layer while drawing", async () => {
        const w = mount(
            defineComponent({
                render: () => h(TextMark, { "data-x": "1", style: "color: red" }, () => "4,485"),
            }),
            { attachTo: document.body },
        );
        wrapper = w;
        const host = w.element as HTMLElement;
        await nextTick();
        expect(host.textContent).toBe("4,485");
        enter(host);
        await nextTick();
        const layers = host.querySelectorAll(".mark-layer");
        expect(layers).toHaveLength(1);
        expect(layers[0].getAttribute("aria-hidden")).toBe("true");
        expect(layers[0].hasAttribute("inert")).toBe(true);
        const copies = layers[0].querySelectorAll(".mark-slide > *");
        expect(copies.length).toBeGreaterThan(0);
        for (const c of copies) expect(c.getAttributeNames().sort()).toEqual(["class", "style"]);
        // A consumer's data-* selector matches the host and no copy.
        expect(document.querySelectorAll("[data-x]")).toHaveLength(1);
        land(host);
        await nextTick();
        expect(host.textContent).toBe("4,485");
        expect(host.querySelector(".mark-layer")).toBeNull();
        expect(host.children).toHaveLength(0);
    });
});

describe("TextMark: the props", () => {
    it("admits only the two shapes and the two seats", () => {
        type Props = InstanceType<typeof TextMark>["$props"];
        const ok: Props[] = [{ shape: "underline" }, { shape: "highlight", seat: "clear" }, { draw: false, retrigger: true }];
        expect(ok).toHaveLength(3);
        // @ts-expect-error the strike and ring are not marks
        const circle: Props = { shape: "circle" };
        // @ts-expect-error a seat is skip or clear
        const deep: Props = { seat: "deep" };
        // @ts-expect-error the weight is a token
        const weight: Props = { weight: 3 };
        // @ts-expect-error the ink is a token
        const color: Props = { color: "red" };
        // @ts-expect-error there is no seed
        const seed: Props = { seed: 1 };
        // @ts-expect-error the draw runs on entry
        const trigger: Props = { trigger: "load" };
        expect([circle, deep, weight, color, seed, trigger]).toHaveLength(6);
    });
});
