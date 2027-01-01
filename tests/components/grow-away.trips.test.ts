// The trips of a plate that rests away from what was pressed, on a clock the test turns: out, back,
// turned round, a late size and an origin that is gone. What is drawn is read in a browser; here,
// that each trip ends once and leaves nothing behind.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, shallowRef, type Component, type Ref } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { ExpandableContainer } from "@glass/components/expandable-container";

let now = 0;
let live: Played[] = [];
let frames = new Map<number, FrameRequestCallback>();
let id = 0;
class Played {
    startTime: number | null = null;
    at = now;
    playState = "running";
    settle!: () => void;
    drop!: (e: unknown) => void;
    finished = new Promise<void>((yes, no) => ((this.settle = yes), (this.drop = no)));
    effect: unknown;
    constructor(
        readonly el: Element,
        readonly keys: Keyframe[],
        readonly time: number,
    ) {
        this.effect = {
            getComputedTiming: () => ({ endTime: time, progress: 1 }),
            getTiming: () => ({ duration: time }),
            getKeyframes: () => keys.map((key) => ({ ...key, computedOffset: key.offset })),
        };
        this.finished.catch(() => {});
        live.push(this);
    }
    get currentTime() {
        return Math.min(this.time, now - this.at);
    }
    cancel() {
        if (this.playState === "running") this.drop(new Error("cancelled"));
        this.playState = "idle";
    }
}
const run = async (ms: number) => {
    for (const end = now + ms; now < end; ) {
        now += 1000 / 60;
        for (const a of live)
            if (a.playState === "running" && now - a.at >= a.time) {
                a.playState = "finished";
                a.settle();
            }
        const due = [...frames.values()];
        frames = new Map();
        for (const f of due) f(now);
        for (let i = 0; i < 6; i++) await nextTick();
        await new Promise((r) => setTimeout(r, 0));
    }
};
const boxes = new Map<string, DOMRect>();
beforeEach(() => {
    now = 0;
    live = [];
    frames = new Map();
    boxes.clear();
    boxes.set(".row", new DOMRect(100, 300, 800, 44));
    boxes.set(".card", new DOMRect(100, 100, 300, 200));
    boxes.set('[data-slot="dialog-content"]', new DOMRect(256, 134, 512, 500));
    boxes.set('[data-slot="sheet-content"]', new DOMRect(640, 0, 384, 768));
    boxes.set(".expandable-container__plate", new DOMRect(-1, -1, 1026, 770));
    boxes.set('.expandable-container[data-state="expanded"] > [data-part="panel"]', new DOMRect(0, 0, 1024, 768));
    const of = (el: Element) => [...boxes].find(([q]) => el.matches(q))?.[1] ?? new DOMRect(100, 100, 300, 200);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
        return of(this);
    });
    for (const [name, key] of [["offsetWidth", "width"], ["offsetHeight", "height"]] as const)
        vi.spyOn(HTMLElement.prototype, name, "get").mockImplementation(function (this: HTMLElement) {
            return of(this)[key];
        });
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(1024);
    Object.defineProperty(document, "timeline", { configurable: true, value: { get currentTime() { return now; } } });
    vi.spyOn(HTMLElement.prototype, "animate").mockImplementation(function (this: HTMLElement, keys, o) {
        return new Played(this, keys as Keyframe[], typeof o === "number" ? o : (o!.duration as number)) as unknown as Animation;
    });
    vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => (frames.set(++id, f), id));
    vi.stubGlobal("cancelAnimationFrame", (n: number) => frames.delete(n));
    vi.stubGlobal("innerHeight", 768);
});
afterEach(() => {
    delete (document as { timeline?: unknown }).timeline;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

let open: Ref<boolean>;
let row: Ref<HTMLElement | null>;
let settled: string[];
const page = (part: "Dialog" | "Sheet" | "card") => {
    settled = [];
    const onSettle = (x: string) => settled.push(x);
    return mount(
        defineComponent({
            setup() {
                open = ref(false);
                row = shallowRef(null);
                const find = () => row.value;
                return () => h("main", [
                    h("div", { class: "row", ref: (el) => void (part !== "card" && (row.value = el as HTMLElement)) }),
                    part === "card"
                        ? h("div", { class: "card", ref: (el) => void (row.value = el as HTMLElement) }, [
                              h(ExpandableContainer, { open: open.value, origin: find, onSettle }, () => h("p", { class: "content" }, "Chart")),
                          ])
                        : h(Dialog, { open: open.value, origin: find }, () => [
                              h((part === "Sheet" ? SheetContent : DialogContent) as Component, { onSettle }, () => h(DialogTitle, () => "Durham")),
                          ]),
                ]);
            },
        }),
        { attachTo: document.body, global: { stubs: { teleport: false } } },
    );
};
const left = () => document.querySelectorAll('[data-grow-lent], [data-growing], .grow-line, [data-slot="dialog-content"], [data-slot="sheet-content"], .expandable-container__plate').length;
const lent = () => row.value!.hasAttribute("data-grow-lent");
const set = async (on: boolean) => {
    open.value = on;
    for (let i = 0; i < 6; i++) await nextTick();
};

describe.each(["Dialog", "Sheet", "card"] as const)("a %s and what was pressed", (part) => {
    it("goes out, keeps it away, and goes back into it", async () => {
        const w = page(part);
        await nextTick();
        await set(true);
        expect(lent()).toBe(false);
        await run(600);
        expect(lent()).toBe(true);
        expect(settled).toEqual(["open"]);
        expect(document.querySelectorAll("[data-growing], .grow-line")).toHaveLength(0);
        await set(false);
        await run(600);
        expect(settled).toEqual(["open", "closed"]);
        expect(left()).toBe(0);
        expect(lent()).toBe(false);
        expect(row.value!.style.opacity).toBe("");
        w.unmount();
    });
    it.each([30, 100, 180])("turned round %s ms out, and round again, ends where it was sent", async (ms) => {
        const w = page(part);
        await nextTick();
        await set(true);
        await run(ms);
        await set(false);
        await run(40);
        await set(true);
        await run(700);
        expect(settled.at(-1)).toBe("open");
        expect(lent()).toBe(true);
        await set(false);
        await run(ms);
        await set(true);
        await run(20);
        await set(false);
        await run(700);
        expect(settled.at(-1)).toBe("closed");
        expect(left()).toBe(0);
        expect(lent()).toBe(false);
        w.unmount();
    });
    it("leaves all the same when what was pressed is gone", async () => {
        const w = page(part);
        await nextTick();
        await set(true);
        await run(600);
        row.value = null;
        await set(false);
        await run(700);
        expect(settled).toEqual(["open", "closed"]);
        expect(left()).toBe(0);
        w.unmount();
    });
    it("puts back what was pressed when it is unmounted open", async () => {
        const w = page(part);
        await nextTick();
        const el = row.value!;
        await set(true);
        await run(600);
        w.unmount();
        expect(el.hasAttribute("data-grow-lent")).toBe(false);
    });
});

it("moves a card's content once it is covered, and home before it is seen again", async () => {
    const w = page("card");
    await nextTick();
    const inCard = () => !!document.querySelector(".card .content");
    await set(true);
    expect(inCard()).toBe(true);
    await run(30);
    expect(inCard()).toBe(true);
    await run(60);
    expect(inCard()).toBe(false);
    expect(document.querySelector(".card .expandable-container__place")).not.toBeNull();
    await run(600);
    await set(false);
    await run(60);
    expect(inCard()).toBe(false);
    await run(600);
    expect(inCard()).toBe(true);
    w.unmount();
});

it("travels to a late size and back to a shorter one, and holds nothing after", async () => {
    const plate = '[data-slot="dialog-content"]';
    const grown: Element[] = [];
    const w = page("Dialog");
    await nextTick();
    await set(true);
    await run(600);
    const tell = () => {
        const el = document.querySelector(plate)!;
        for (const o of (ResizeObserver as unknown as { instances: Set<{ callback: ResizeObserverCallback; targets: Set<Element> }> }).instances)
            if (o.targets.has(el)) o.callback([{ target: el, contentRect: el.getBoundingClientRect(), borderBoxSize: [{ inlineSize: 512, blockSize: el.getBoundingClientRect().height }] } as unknown as ResizeObserverEntry], o as unknown as ResizeObserver);
        grown.push(el);
    };
    tell();
    boxes.set(plate, new DOMRect(256, 34, 512, 700));
    tell();
    expect(document.querySelectorAll("[data-growing]")).toHaveLength(1);
    // The head stands where it stood: the plate is carried by what it moved up.
    const carried = live.filter((a) => a.keys && a.playState === "running").flatMap((a) => (a.keys[0] as { translate?: string }).translate ?? []);
    expect(carried).toEqual([expect.stringContaining("100.000px")]);
    await run(600);
    expect(document.querySelectorAll("[data-growing]")).toHaveLength(0);
    boxes.set(plate, new DOMRect(256, 134, 512, 500));
    tell();
    expect(document.querySelector<HTMLElement>(plate)!.style.minBlockSize).toBe("700px");
    await run(600);
    expect(document.querySelector<HTMLElement>(plate)!.style.minBlockSize).toBe("");
    await set(false);
    await run(600);
    expect(left()).toBe(0);
    w.unmount();
});

it("stands a card's scrim and plate under its content", async () => {
    const w = page("card");
    await nextTick();
    await set(true);
    await run(600);
    const z = (q: string) => document.querySelector<HTMLElement>(q)!.style.zIndex;
    expect([z(".expandable-container__scrim"), z(".expandable-container__plate")]).toEqual(["calc(var(--z-modal) - 1)", "calc(var(--z-modal) - 1)"]);
    expect(document.querySelector<HTMLElement>(".expandable-container")!.style.getPropertyValue("--overlay-z")).toBe("var(--z-modal)");
    w.unmount();
});

it("cuts a Sheet inside its own box, round at every corner until it meets the window's edge", async () => {
    boxes.set(".row", new DOMRect(600, 700, 80, 40));
    // What `border-radius` says of a sheet on the right: round on its inner side alone.
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el, x) => {
        const style = real(el, x);
        if (!el.matches('[data-slot="sheet-content"]')) return style;
        return new Proxy(style, { get: (t, k) => (k === "getPropertyValue" ? (n: string) => (/^border-.*-radius$/.test(n) ? (n.includes("left") ? "28px" : "0px") : t.getPropertyValue(n)) : Reflect.get(t, k, t)) });
    });
    const w = page("Sheet");
    await nextTick();
    await set(true);
    const cuts = live.find((a) => a.el.matches('[data-slot="sheet-content"]') && "clipPath" in a.keys[0]!)!.keys;
    const moves = live.find((a) => a.el.matches('[data-slot="sheet-content"]') && "translate" in a.keys[0]!)!.keys;
    for (const [i, key] of cuts.entries()) {
        const [sides, round] = /inset\((.*) round (.*)\)/.exec(String(key.clipPath))!.slice(1).map((x) => x.split(" ").map(Number.parseFloat));
        expect(Math.min(...sides!)).toBeGreaterThanOrEqual(0);
        const left = -Number(/([-\d.]+)px\)/.exec(String(moves[i]!.translate))![1]);
        // As far from the window's edge as its corner is round, and round again before that.
        expect(round![1]! + 0.1).toBeGreaterThanOrEqual(Math.min(28, left));
    }
    expect(String(cuts.at(-1)!.clipPath)).toContain("round 28.00px 0.00px 0.00px 28.00px");
    w.unmount();
});

it.each([["Dialog", DialogContent], ["Sheet", SheetContent]] as const)("opens a %s from a second row pressed while the first goes back", async (_name, Content) => {
    boxes.delete(".row");
    boxes.set(".r0", new DOMRect(100, 300, 800, 44));
    boxes.set(".r1", new DOMRect(100, 600, 800, 44));
    const [on, at, rows] = [ref(false), shallowRef<HTMLElement | null>(null), [] as HTMLElement[]];
    const w = mount(
        defineComponent({
            setup: () => () =>
                h("main", [
                    ...[0, 1].map((i) => h("div", { class: `r${i}`, ref: (el) => void (rows[i] = el as HTMLElement) })),
                    h(Dialog, { open: on.value, origin: at.value }, () => [h(Content as Component, () => h(DialogTitle, () => "Durham"))]),
                ]),
        }),
        { attachTo: document.body, global: { stubs: { teleport: false } } },
    );
    const press = async (i: number | null) => {
        if (i !== null) at.value = rows[i]!;
        on.value = i !== null;
        for (let k = 0; k < 6; k++) await nextTick();
    };
    const away = () => rows.map((r) => r.hasAttribute("data-grow-lent"));
    await nextTick();
    await press(0);
    await run(600);
    expect(away()).toEqual([true, false]);
    await press(null);
    await run(80);
    await press(1);
    await run(600);
    expect(away()).toEqual([false, true]);
    await press(null);
    await run(600);
    expect(away()).toEqual([false, false]);
    expect(rows.map((r) => r.style.opacity)).toEqual(["", ""]);
    expect(left()).toBe(0);
    w.unmount();
});
