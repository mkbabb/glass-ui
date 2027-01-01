// A navigation run's mark. The seat that carries `aria-current` paints its own fill
// (controls/mark.css). When the attribute moves, one inert element (`.dock-run-mark`) crosses
// from the old seat to the new one and is gone when it lands; both seats hold their fill clear
// on the way. It is no seat: nothing that counts or roves the run's seats sees it. A current
// item inside a composite that is no seat of the run (a pager, a step list), or inside a
// scroller of its own, draws no crossing. `travel.fixture.ts` plays the crossing on the test's
// clock, from the boxes the test gives.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick, ref, type VNode } from "vue";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import DockControl from "@glass/components/dock/DockControl.vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";
import { isRunSeat } from "@glass/components/dock/composables/useDockRunMark";
import { playsAnimations, type Played } from "./travel.fixture";

const RUN_CSS = readFileSync(resolve(process.cwd(), "src/components/dock/styles/run.css"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");

/** A stage scales the page by this. */
let zoom = 1;
/** Seats of 60 by 40, 8 apart, from the run's start. */
const boxes = (el: Element) => {
    const k = zoom;
    const at = (left: number, top: number, width: number, height: number) => ({ left: left * k, top: top * k, width: width * k, height: height * k });
    const run = el.closest(".dock-run");
    if (!run || el === run) return at(100, 800, 320, 52);
    const seats = [...run.querySelectorAll("[data-n]")];
    const i = seats.indexOf(el);
    return i < 0 ? at(100, 800, 0, 0) : at(100 + i * 68, 806, 60, 40);
};

const markOf = (run: Element): HTMLElement | null => run.querySelector(":scope > .dock-run-mark > span");
const tab = (i: number, current: number | null): VNode =>
    h(DockControl, { shape: "tab", "data-n": i, "aria-current": current === i ? "page" : undefined }, () => `T${i}`);

describe("the run's mark", () => {
    let played: Played[];
    let restore: () => void;
    beforeEach(() => {
        zoom = 1;
        vi.useFakeTimers();
        ({ played, restore } = playsAnimations(boxes));
        // happy-dom reads no `overflow` from a sheet (""), which the mark would take for a scroller.
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation(
            (el, pseudo) =>
                new Proxy(real(el, pseudo), {
                    get(target, prop) {
                        const value = Reflect.get(target, prop, target);
                        if ((prop === "overflowX" || prop === "overflowY") && value === "") return "visible";
                        return typeof value === "function" ? value.bind(target) : value;
                    },
                }),
        );
        Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, get(this: HTMLElement) { return this.matches(".dock-run") ? 320 : 0; } });
    });
    afterEach(() => {
        Reflect.deleteProperty(HTMLElement.prototype, "offsetWidth");
        vi.restoreAllMocks();
        restore();
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    async function dock(slot: () => VNode | VNode[]) {
        const wrapper = mount(GlassDock, { props: { collapse: "open" as const }, slots: { default: slot }, attachTo: document.body });
        await vi.advanceTimersByTimeAsync(20);
        const run = wrapper.find(".dock-run").element as HTMLElement;
        const move = async (write: () => void) => {
            write();
            await nextTick();
            await vi.advanceTimersByTimeAsync(0);
            await nextTick();
        };
        return { wrapper, run, move };
    }
    const land = () => vi.advanceTimersByTimeAsync(3000);

    it("crosses from the old seat to the new one, and is in the page only while it does", async () => {
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => [0, 1, 2].map((i) => tab(i, current.value)));
        expect(markOf(run), "at rest the seat paints itself").toBeNull();
        await move(() => (current.value = 2));
        const mark = markOf(run)!;
        expect(mark).not.toBeNull();
        expect(mark.parentElement!.getAttribute("aria-hidden")).toBe("true");
        // Laid where it lands: the third seat, 136 px along, less the run's own start.
        expect([mark.style.left, mark.style.top]).toEqual(["136px", "6px"]);
        const travel = played.filter((p) => p.el === mark && !p.pseudo).at(-1)!;
        expect(travel.frames[0]).toEqual({ translate: "-136.000px 0.000px" });
        expect(travel.frames.at(-1)).toEqual({ translate: "0.000px 0.000px" });
        // Both seats hold their own fill clear meanwhile.
        const held = played.filter((p) => p.state === "running" && p.el.matches("[data-n]")).map((p) => p.el.getAttribute("data-n"));
        expect(played.filter((p) => p.el.matches("[data-n]") && JSON.stringify(p.frames) === '{"backgroundColor":["transparent","transparent"]}').map((p) => p.el.getAttribute("data-n")).sort()).toEqual(["0", "2"]);
        expect(held.every((n) => n === "0" || n === "2")).toBe(true);
        await land();
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it("turns to a third seat from where it is drawn", async () => {
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => [0, 1, 2].map((i) => tab(i, current.value)));
        await move(() => (current.value = 2));
        await vi.advanceTimersByTimeAsync(80);
        await move(() => (current.value = 0));
        const travel = played.filter((p) => p.el === markOf(run) && !p.pseudo).at(-1)!;
        const from = Number.parseFloat(String(travel.frames[0]!.translate));
        expect(from).toBeGreaterThan(1);
        expect(from).toBeLessThan(136);
        await land();
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it("draws no crossing where nothing was current before, or nothing is after", async () => {
        const current = ref<number | null>(null);
        const { wrapper, run, move } = await dock(() => [0, 1].map((i) => tab(i, current.value)));
        await move(() => (current.value = 1));
        expect(markOf(run)).toBeNull();
        await move(() => (current.value = null));
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it.each([
        ["a scroller of its own", (kids: VNode[]) => h("div", { style: "overflow-x: auto" }, kids), false],
        ["a group a site makes of the seats", (kids: VNode[]) => h("div", { role: "group", "aria-label": "Sections" }, kids), true],
    ])("the seats in %s", async (_, wrap, crosses) => {
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => wrap([0, 1, 2].map((i) => tab(i, current.value))));
        await move(() => (current.value = 1));
        expect(markOf(run) !== null).toBe(crosses);
        wrapper.unmount();
    });

    it("reads the current link inside a declared seat", async () => {
        const current = ref(0);
        const { wrapper, run, move } = await dock(() =>
            [0, 1].map((i) => h("div", { "data-glass-dock-seat": "" }, h("a", { href: "#", "data-n": i, "aria-current": current.value === i ? "page" : undefined }, `L${i}`))),
        );
        await move(() => (current.value = 1));
        expect(markOf(run)).not.toBeNull();
        wrapper.unmount();
    });

    it("a composite's own current item is not the run's", async () => {
        const step = ref(0);
        const { wrapper, run, move } = await dock(() => [
            h("button", { type: "button" }, "Back"),
            h("div", { role: "group", "aria-label": "Steps" }, [0, 1].map((i) => h("button", { type: "button", "data-n": i, "aria-current": step.value === i ? "true" : undefined }, `${i}`))),
        ]);
        await move(() => (step.value = 1));
        expect(markOf(run)).toBeNull();
        wrapper.unmount();
    });

    it("crosses between real destinations with a pager's current dot before them", async () => {
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => [h(PagerDots, { count: 4 }), ...[0, 1].map((i) => tab(i, current.value))]);
        expect(run.querySelector('[data-slot="pager-dots"] [aria-current="true"]')).not.toBeNull();
        await move(() => (current.value = 1));
        expect(markOf(run)?.style.left).toBe("68px");
        wrapper.unmount();
    });

    it("is no seat: not a roving stop, and the run stays a toolbar of its seats", async () => {
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => [0, 1, 2].map((i) => tab(i, current.value)));
        await move(() => (current.value = 1));
        const mark = markOf(run)!.parentElement!;
        expect(isRunSeat(mark)).toBe(false);
        expect([...run.children].filter(isRunSeat)).toHaveLength(3);
        expect(run.getAttribute("role")).toBe("toolbar");
        expect(mark.hasAttribute("tabindex")).toBe(false);
        wrapper.unmount();
    });

    it("mounts and crosses without a ResizeObserver", async () => {
        const saved = globalThis.ResizeObserver;
        // @ts-expect-error: a host with no ResizeObserver
        delete globalThis.ResizeObserver;
        try {
            const current = ref<number | null>(0);
            const { wrapper, run, move } = await dock(() => [0, 1].map((i) => tab(i, current.value)));
            await move(() => (current.value = 1));
            expect(markOf(run)).not.toBeNull();
            wrapper.unmount();
        } finally {
            globalThis.ResizeObserver = saved;
        }
    });

    it("reads layout lengths, so a zoom above the run scales it once", async () => {
        zoom = 1.25;
        const current = ref<number | null>(0);
        const { wrapper, run, move } = await dock(() => [0, 1, 2].map((i) => tab(i, current.value)));
        await move(() => (current.value = 1));
        const { left, top } = markOf(run)!.style;
        expect([Number.parseFloat(left), Number.parseFloat(top)]).toEqual([68, 6]);
        wrapper.unmount();
    });

    it("lies under the seats, and `:has()` never asks about it", () => {
        const mark = RUN_CSS.match(/\.glass-dock :where\(\.dock-layers\) > \.dock-run > \.dock-run-mark\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(mark).toMatch(/position:\s*absolute/);
        expect(mark).toMatch(/z-index:\s*-1/);
        expect(mark).toMatch(/pointer-events:\s*none/);
        // What it draws is ink, and adds no length to the run.
        expect(mark).toMatch(/contain:\s*layout/);
        // A `:has()` about the mark restyled every seat each time it came and went.
        expect(RUN_CSS).not.toMatch(/:has\(> \.dock-run-mark\)/);
        expect(RUN_CSS).toMatch(/\.dock-run:has\(> :not\(\.dock-run-mark\)\)::before/);
        expect(RUN_CSS).not.toMatch(/\.dock-run:has\(> \*\)/);
    });

    it("rides the dock's spring preset, never a literal", () => {
        const read = (f: string) => readFileSync(resolve(process.cwd(), f), "utf8");
        expect(read("src/components/dock/composables/useDockRunMark.ts")).toMatch(/playTravel\(new Map/);
        expect(read("src/composables/motion/morph/playTravel.ts")).toMatch(/const SPRING = springPreset\("dock"\);/);
    });
});
