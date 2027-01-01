// The rail draws as many dots as its seat holds. The track asks for the room of every dot
// and its length says how many fit, so the reading is one length, one cell and one gap; a
// real engine's seats are read in the lane's own witness. Here the lengths are stubbed.
import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import PagerDots from "@glass/components/pager-dots/PagerDots.vue";

let room = 0;
let resized: (() => void)[] = [];
const wrappers: VueWrapper[] = [];

beforeEach(() => {
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
        const style = real(el, pseudo);
        if (!el.classList.contains("pager-track")) return style;
        return new Proxy(style, {
            get: (at, key) => (key === "rowGap" ? "4px" : key === "gridTemplateRows" || key === "gridTemplateColumns" ? "24px" : Reflect.get(at, key)),
        });
    });
    for (const side of ["clientWidth", "clientHeight"] as const)
        vi.spyOn(HTMLElement.prototype, side, "get").mockImplementation(function (this: HTMLElement) {
            return this.classList.contains("pager-track") ? room : 0;
        });
    resized = [];
    vi.stubGlobal(
        "ResizeObserver",
        class {
            private tell: () => void;
            constructor(tell: (entries: unknown[]) => void) {
                this.tell = () => tell([{ contentRect: { width: room, height: room } }]);
            }
            observe(el: Element) {
                if (el.classList.contains("pager-track")) resized.push(this.tell);
            }
            unobserve() {}
            disconnect() {}
        },
    );
});
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

async function rail(px: number, props: Record<string, unknown> = {}) {
    room = px;
    const w = mount(PagerDots, { props: { count: 20, active: 9, ...props } });
    wrappers.push(w);
    await nextTick();
    return w;
}
const names = (w: VueWrapper) => w.findAll('[data-slot="pager-dot"]').map((d) => d.attributes("aria-label"));

describe("PagerDots in its seat", () => {
    it("draws the dots its seat holds, round the active one, each named with the count", async () => {
        // Seven cells of 24 and six gaps of 4 are 192.
        const w = await rail(192);
        expect(names(w)).toEqual([7, 8, 9, 10, 11, 12, 13].map((n) => `Go to slide ${n} of 20`));
        expect(names(await rail(191))).toHaveLength(6);
        expect(names(await rail(219))).toHaveLength(7);
        expect(names(await rail(220))).toHaveLength(8);
    });

    it("draws them all where they fit, and before there is a layout", async () => {
        expect(names(await rail(20 * 28 - 4))).toHaveLength(20);
        expect(names(await rail(0))).toHaveLength(20);
    });

    it("never draws none", async () => {
        expect(names(await rail(6))).toEqual(["Go to slide 10 of 20"]);
    });

    it("follows its seat, by its height when it stands", async () => {
        const w = await rail(192, { orientation: "vertical" });
        room = 80;
        for (const tell of resized) tell();
        await nextTick();
        expect(names(w)).toEqual([9, 10, 11].map((n) => `Go to slide ${n} of 20`));
    });

    it("marks the end dots where more follow, and moves no pip when the seat changes size", async () => {
        const w = await rail(192);
        const edges = () => w.findAll(".goo-dot").filter((d) => d.attributes("data-edge") !== undefined).length;
        expect(edges()).toBe(2);
        room = 80;
        for (const tell of resized) tell();
        await nextTick();
        await nextTick();
        expect(w.findAll(".goo-dot[data-flip]")).toHaveLength(0);
    });
});
