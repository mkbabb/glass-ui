// A navigation run's active mark. A run whose destination carries `aria-current` paints
// ONE selected plate (an inert `.dock-run-mark` element the run renders while marked) and
// moves it between seats on the dock spring; the marked seat stops painting its own
// selected fill. The mark is no seat: the horizontal run's `::before` and `::after` stay
// its reserve boxes, and no seat enumeration counts it. A seat inside its own scroller is
// not on the run's coordinates and keeps its own plate. The glide itself (intermediate
// positions, reduced motion cutting it) is measured in the engines, not here.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { h, nextTick, ref } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import { isRunSeat } from "@glass/components/dock/composables/useDockRunMark";

const RUN_CSS = readFileSync(resolve(process.cwd(), "src/components/dock/styles/run.css"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");

const frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

async function settle(): Promise<void> {
    await nextTick();
    await nextTick();
    await frame();
}

const markOf = (run: Element): Element | null => run.querySelector(":scope > .dock-run-mark");

// happy-dom reads no `overflow` from a stylesheet (""), which the mark would take for a
// scroller around a seat nested in the run; a browser reads `visible`, so resolve it the same way.
function visibleOverflow() {
    const real = window.getComputedStyle.bind(window);
    return vi.spyOn(window, "getComputedStyle").mockImplementation(
        (el, pseudo) =>
            new Proxy(real(el, pseudo), {
                get(target, prop) {
                    const value = Reflect.get(target, prop, target);
                    if ((prop === "overflowX" || prop === "overflowY") && value === "") return "visible";
                    return typeof value === "function" ? value.bind(target) : value;
                },
            }),
    );
}

function navDock(current: { value: number | null }, wrap?: "scroller") {
    const tabs = () =>
        ["A", "B", "C"].map((label, i) =>
            h(
                DockControl,
                { shape: "tab", "aria-current": current.value === i ? "page" : undefined },
                () => label,
            ),
        );
    return mount(GlassDock, {
        props: { collapse: "open" as const },
        slots: {
            default: () => (wrap ? h("div", { style: "overflow-x: auto" }, tabs()) : tabs()),
        },
        attachTo: document.body,
    });
}

describe("the run's active mark", () => {
    it("is drawn while a seat is the run's destination, and only then", async () => {
        const current = ref<number | null>(1);
        const wrapper = navDock(current);
        await settle();
        const run = wrapper.find(".dock-run").element as HTMLElement;
        const mark = markOf(run);
        expect(mark).not.toBeNull();
        expect(mark?.getAttribute("aria-hidden")).toBe("true");
        expect(mark?.hasAttribute("tabindex")).toBe(false);
        for (const prop of ["x", "y", "w", "h", "r"])
            expect(run.style.getPropertyValue(`--dock-run-mark-${prop}`)).toMatch(/px$/);

        current.value = null;
        await settle();
        await new Promise((r) => setTimeout(r, 0));
        await nextTick();
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it("takes its first measure in the next frame, not in the mount task", async () => {
        const current = ref<number | null>(1);
        const wrapper = navDock(current);
        await nextTick();
        const run = wrapper.find(".dock-run").element as HTMLElement;
        expect(markOf(run)).toBeNull();
        await frame();
        await nextTick();
        expect(markOf(run)).not.toBeNull();
        wrapper.unmount();
    });

    it("leaves a destination inside its own scroller to paint itself", async () => {
        const current = ref<number | null>(0);
        const wrapper = navDock(current, "scroller");
        await settle();
        expect(markOf(wrapper.find(".dock-run").element)).toBeNull();
        wrapper.unmount();
    });

    it("is one plate on the run, under the seats, and the marked seat paints no plate of its own", () => {
        const mark =
            RUN_CSS.match(/\.glass-dock :where\(\.dock-layers\) > \.dock-run > \.dock-run-mark\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(mark).toMatch(/position:\s*absolute/);
        expect(mark).toMatch(/z-index:\s*-1/);
        expect(mark).toMatch(/pointer-events:\s*none/);
        // Logical offsets: a live change of direction mirrors the mark with the seats.
        expect(mark).toMatch(/inset-inline-start:\s*var\(--dock-run-mark-x\)/);
        expect(mark).toMatch(/inset-block-start:\s*var\(--dock-run-mark-y\)/);
        expect(mark).not.toMatch(/translate:|\bleft:/);
        expect(mark).toMatch(/background:\s*var\(--dock-control-active-bg\)/);
        expect(RUN_CSS).toMatch(
            /\.dock-run\[data-marked\] \[data-glass-dock-seat\] \[aria-current\]:not\(\[aria-current="false"\]\)\s*\{\s*background-color:\s*transparent;\s*box-shadow:\s*none;\s*backdrop-filter:\s*none;/,
        );
        // Only the seats the mark can reach give up their plate, or take it back under
        // reduced motion: a composite's own current item keeps its marker.
        expect(RUN_CSS).not.toMatch(/\[data-marked\] \[aria-current\]/);
        // The run says it is marked on its own element (GlassDock), so no rule asks a
        // `:has()` about the mark: a `> *` subject part after one restyled the run's
        // seats on every insertion in a page that marks its root as a `:has()` subject.
        expect(RUN_CSS).not.toMatch(/:has\(> \.dock-run-mark\)/);
        // No pseudo-element of the run is the mark: `::before` and `::after` are the
        // horizontal run's reserve boxes, gated on a seat, never on the mark.
        expect(RUN_CSS).not.toMatch(/data-run-mark/);
        expect(RUN_CSS).toMatch(/\.dock-run:has\(> :not\(\.dock-run-mark\)\)::before/);
        expect(RUN_CSS).not.toMatch(/\.dock-run:has\(> \*\)/);
    });

    it("a current item inside a seat that is not the run's destination draws no mark", async () => {
        // A composite in the run (a pager, a step list) marks its own current item; it is
        // no seat, so the mark neither lands there nor passes over a current seat after it.
        const spy = visibleOverflow();
        const width = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth");
        Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
            configurable: true,
            get(this: HTMLElement) {
                return this.matches("a") ? 77 : 24;
            },
        });
        const home = ref(false);
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: () => [
                    h("button", { type: "button" }, "Back"),
                    h("div", { role: "group", "aria-label": "Steps" }, [
                        h("button", { type: "button" }, "1"),
                        h("button", { type: "button", "aria-current": "true" }, "2"),
                    ]),
                    h("a", { href: "#home", "aria-current": home.value ? "page" : undefined }, "Home"),
                ],
            },
            attachTo: document.body,
        });
        try {
            await settle();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            expect(markOf(run)).toBeNull();
            expect(run.hasAttribute("data-marked")).toBe(false);
            home.value = true;
            await settle();
            await nextTick();
            expect(markOf(run)).not.toBeNull();
            expect(run.style.getPropertyValue("--dock-run-mark-w")).toBe("77px");
        } finally {
            wrapper.unmount();
            spy.mockRestore();
            if (width) Object.defineProperty(HTMLElement.prototype, "offsetWidth", width);
            else delete (HTMLElement.prototype as unknown as Record<string, unknown>).offsetWidth;
        }
    });

    it.each([
        [
            "a declared seat that a site holds in a group of its own",
            () =>
                h("div", { role: "group", "aria-label": "Sections" }, ["A", "B", "C"].map((label, i) =>
                    h(DockControl, { shape: "tab", "aria-current": i === 1 ? "location" : undefined }, () => label),
                )),
        ],
        [
            "the current link inside a declared seat",
            () => h("div", { "data-glass-dock-seat": "" }, h("a", { href: "#home", "aria-current": "page" }, "Home")),
        ],
    ])("still marks %s", async (_, slot) => {
        const spy = visibleOverflow();
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: { default: slot },
            attachTo: document.body,
        });
        try {
            await settle();
            await nextTick();
            expect(markOf(wrapper.find(".dock-run").element)).not.toBeNull();
        } finally {
            wrapper.unmount();
            spy.mockRestore();
        }
    });

    it("is no seat: not a roving stop, and the run stays a toolbar of its seats", async () => {
        const current = ref<number | null>(1);
        const wrapper = mount(GlassDock, {
            props: { collapse: "open" as const },
            slots: {
                default: () =>
                    ["A", "B", "C"].map((label, i) =>
                        h(
                            DockControl,
                            { label, "aria-current": current.value === i ? "page" : undefined },
                            () => label,
                        ),
                    ),
            },
            attachTo: document.body,
        });
        await settle();
        await nextTick();
        const run = wrapper.find(".dock-run").element as HTMLElement;
        const mark = markOf(run);
        expect(mark).not.toBeNull();
        expect(isRunSeat(mark as Element)).toBe(false);
        expect([...run.children].filter(isRunSeat)).toHaveLength(3);
        expect(run.getAttribute("role")).toBe("toolbar");
        expect(mark?.hasAttribute("tabindex")).toBe(false);
        wrapper.unmount();
    });

    it("mounts and marks without a ResizeObserver", async () => {
        const saved = globalThis.ResizeObserver;
        // @ts-expect-error: a host with no ResizeObserver
        delete globalThis.ResizeObserver;
        try {
            const current = ref<number | null>(1);
            const wrapper = navDock(current);
            await settle();
            await nextTick();
            expect(markOf(wrapper.find(".dock-run").element)).not.toBeNull();
            wrapper.unmount();
        } finally {
            globalThis.ResizeObserver = saved;
        }
    });

    it("re-measures when any seat resizes, not only the run and the destination", async () => {
        // A seat BEFORE the destination that widens shifts the destination along a run
        // whose own size holds (a phone-width or fixed-width dock): its resize must reach
        // the mark. The stub records what the mark's own observer watches (other dock
        // composables observe seats for their own reasons).
        const saved = globalThis.ResizeObserver;
        let observed = new Set<Element>();
        globalThis.ResizeObserver = class {
            own = new Set<Element>();
            observe(el: Element) {
                this.own.add(el);
                if (new Error().stack?.includes("useDockRunMark")) observed = this.own;
            }
            unobserve(el: Element) {
                this.own.delete(el);
            }
            disconnect() {
                this.own.clear();
            }
        } as unknown as typeof ResizeObserver;
        try {
            const current = ref<number | null>(2);
            const wrapper = navDock(current);
            await settle();
            await nextTick();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            const seats = [...run.children].filter(isRunSeat);
            expect(seats.length).toBe(3);
            for (const seat of seats) expect(observed.has(seat)).toBe(true);
            expect(observed.has(run)).toBe(true);
            expect(observed.has(markOf(run) as Element)).toBe(false);
            wrapper.unmount();
        } finally {
            globalThis.ResizeObserver = saved;
        }
    });

    it("measures layout boxes, so a zoom or a transform above the run scales the plate once", async () => {
        // The dock sits in a stage scaled by 1.25: every viewport rect is the layout box
        // times 1.25, and the run lays out and then scales the mark's lengths itself. So
        // the lengths written on the run are the seat's layout box, not its rect.
        const K = 1.25;
        const seatBox = { left: 40, top: 4, width: 100, height: 36 };
        const proto = HTMLElement.prototype;
        const saved = new Map<PropertyKey, PropertyDescriptor | undefined>();
        const stub = (key: string, get: (el: HTMLElement) => unknown) => {
            saved.set(key, Object.getOwnPropertyDescriptor(proto, key));
            Object.defineProperty(proto, key, { configurable: true, get() { return get(this); } });
        };
        const current = (el: HTMLElement) => el.matches('[aria-current="page"]');
        stub("offsetParent", (el) => (current(el) ? el.closest(".dock-run") : null));
        stub("offsetLeft", (el) => (current(el) ? seatBox.left : 0));
        stub("offsetTop", (el) => (current(el) ? seatBox.top : 0));
        stub("offsetWidth", (el) => (current(el) ? seatBox.width : 0));
        stub("offsetHeight", (el) => (current(el) ? seatBox.height : 0));
        const rect = Element.prototype.getBoundingClientRect;
        Element.prototype.getBoundingClientRect = function (this: Element) {
            const b = current(this as HTMLElement) ? seatBox : { left: 0, top: 0, width: 0, height: 0 };
            return DOMRect.fromRect({ x: b.left * K, y: b.top * K, width: b.width * K, height: b.height * K });
        };
        try {
            const wrapper = navDock(ref<number | null>(1));
            await settle();
            await nextTick();
            const run = wrapper.find(".dock-run").element as HTMLElement;
            const read = (k: string) => run.style.getPropertyValue(`--dock-run-mark-${k}`);
            expect([read("x"), read("y"), read("w"), read("h")]).toEqual(["40px", "4px", "100px", "36px"]);
            wrapper.unmount();
        } finally {
            Element.prototype.getBoundingClientRect = rect;
            for (const [key, desc] of saved) {
                if (desc) Object.defineProperty(proto, key, desc);
                else delete (proto as unknown as Record<PropertyKey, unknown>)[key];
            }
        }
    });

    it("glides on the dock spring preset, never a literal", () => {
        const src = readFileSync(
            resolve(process.cwd(), "src/components/dock/composables/useDockRunMark.ts"),
            "utf8",
        );
        expect(src).toMatch(/useDockSpring\(DOCK_SPRING\)/);
        const constants = readFileSync(resolve(process.cwd(), "src/components/dock/constants.ts"), "utf8");
        expect(constants).toMatch(/springPreset\("dock"\)\.response/);
    });
});
