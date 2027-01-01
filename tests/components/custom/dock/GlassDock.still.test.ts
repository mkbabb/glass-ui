// A side dock folds round its chosen place where that place stands (dockStill.ts).
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import DockControl from "../../../../src/components/dock/DockControl.vue";
import GlassDock from "../../../../src/components/dock/GlassDock.vue";
import { createDockStill } from "../../../../src/components/dock/composables/dockStill";

const icon = (d: string, weight = 2) => `<svg stroke-width="${weight}"><path d="${d}"></path></svg>`;
/** A dock's run and face, its seats 48 px apart in a port `room` px long. */
function lay(face: string, seats: string[], room = 1000, scroll = 0) {
    document.body.innerHTML = `<div class="glass-dock" data-stands><div class="run" style="overflow-y: auto">${seats.join("")}</div><div class="face">${face}</div></div>`;
    const [root, run, summary] = [".glass-dock", ".run", ".face"].map((s) => document.querySelector<HTMLElement>(s)!);
    run.scrollTop = scroll;
    const box = (top: number, height: number) => ({ top, bottom: top + height, height, left: 0, right: 40, width: 40 }) as DOMRect;
    vi.spyOn(run, "getBoundingClientRect").mockImplementation(() => box(0, room));
    const all = [...run.querySelectorAll<HTMLElement>("button")];
    all.forEach((el, i) => {
        vi.spyOn(el, "getBoundingClientRect").mockImplementation(() => box(i * 48 - run.scrollTop, 40));
        vi.spyOn(el, "getClientRects").mockImplementation(() => [box(0, 40)] as unknown as DOMRectList);
    });
    return { still: createDockStill(() => root, () => run, () => summary), run, all };
}
const seat = (d: string, attrs = "") => `<button ${attrs}>${icon(d, attrs ? 2.6 : 2)}</button>`;

describe("the seat a folded side dock stands at", () => {
    afterEach(() => vi.restoreAllMocks());

    it("is the chosen one, and its own icon is the face, whatever its weight", () => {
        const { still, run, all } = lay(icon("b"), [seat("a"), seat("b", 'aria-current="page"'), seat("c")]);
        expect(still.choose()).toBe(true);
        expect(still.place()).toBe(all[1]);
        expect(still.kept()).toBe(all[1]);
        expect(all[1]!.hasAttribute("data-dock-kept")).toBe(true);
        expect(run.hasAttribute("data-keeps")).toBe(true);
        expect(still.stale()).toBe(false);
    });

    it("moves with the choice, and one seat is kept", () => {
        const { still, run, all } = lay(icon("b"), [seat("a"), seat("b", 'aria-current="page"')]);
        still.choose();
        all[1]!.removeAttribute("aria-current");
        all[0]!.setAttribute("aria-current", "page");
        document.querySelector(".face")!.innerHTML = icon("a");
        expect(still.stale()).toBe(true);
        expect(still.choose()).toBe(true);
        expect(still.kept()).toBe(all[0]);
        expect(run.querySelectorAll("[data-dock-kept]")).toHaveLength(1);
    });

    it("keeps no seat where the face says something else, and stands at the chosen one", () => {
        const { still, run, all } = lay("<span>3 of 9</span>", [seat("a", 'aria-pressed="false"'), seat("b", 'aria-pressed="true"')]);
        still.choose();
        expect(still.kept()).toBeNull();
        expect(still.place()).toBe(all[1]);
        expect(run.hasAttribute("data-keeps")).toBe(false);
    });

    it("with none chosen, is the seat the face shows, or the first", () => {
        const shown = lay(icon("c"), [seat("a"), seat("b"), seat("c")]);
        shown.still.choose();
        expect(shown.still.kept()).toBe(shown.all[2]);
        const other = lay(icon("z"), [seat("a"), seat("b")]);
        other.still.choose();
        expect(other.still.place()).toBe(other.all[0]);
        expect(other.still.kept()).toBeNull();
    });

    it("where the run has scrolled it away, is the seat at that end, and the chosen one is brought there", () => {
        const { still, run, all } = lay(icon("a"), [seat("a", 'aria-current="page"'), ...["b", "c", "d", "e", "f"].map((d) => seat(d))], 136, 96);
        still.choose();
        expect(still.kept()).toBeNull();
        expect(still.place()).toBe(all[2]);
        still.bringIn();
        expect(run.scrollTop).toBe(0);
        expect(still.place()).toBe(all[0]);
        still.choose();
        expect(still.kept()).toBe(all[0]);
    });
});

describe("which docks stand", () => {
    const dock = (props: Record<string, unknown>, slots: Record<string, () => unknown>) =>
        mount(GlassDock, { props, slots: { default: () => h(DockControl, { "aria-label": "One" }), ...slots } as never }).find(".glass-dock");

    it("a side dock with a folded face of its own, and no other", () => {
        const collapsed = () => h("svg");
        expect(dock({ orientation: "vertical" }, { collapsed }).attributes("data-stands")).toBe("");
        expect(dock({ orientation: "horizontal" }, { collapsed }).attributes("data-stands")).toBeUndefined();
        expect(dock({ orientation: "vertical" }, {}).attributes("data-stands")).toBeUndefined();
        expect(dock({ orientation: "vertical" }, { collapsed, "persistent-end": () => h("b") }).attributes("data-stands")).toBeUndefined();
        expect(dock({ orientation: "vertical" }, { collapsed, rim: () => h("i") }).attributes("data-stands")).toBeUndefined();
    });

    it("a side dock that opens and folds in a page with no animations lands in each posture", async () => {
        const host = mount(
            defineComponent({
                setup: (_, { expose }) => {
                    const el = ref<{ expand(): void; collapse(): void }>();
                    expose({ el });
                    return () => h(GlassDock, { ref: el, orientation: "vertical" }, { default: () => h(DockControl, { "aria-label": "One" }), collapsed: () => h("svg") });
                },
            }),
        );
        const inner = (host.vm as unknown as { el: { expand(): void; collapse(): void } }).el;
        inner.expand();
        await nextTick();
        expect(host.find(".glass-dock").classes()).toContain("expanded");
        inner.collapse();
        await nextTick();
        expect(host.find(".glass-dock").classes()).toContain("collapsed");
    });

    it("opened by a key, gives the focus to its chosen seat, where a row gives it to the first", async () => {
        for (const [orientation, at] of [["vertical", "Two"], ["horizontal", "One"]] as const) {
            const host = mount(GlassDock, {
                attachTo: document.body,
                props: { orientation },
                slots: { default: () => [h(DockControl, { "aria-label": "One" }), h(DockControl, { "aria-label": "Two", "aria-current": "page" })], collapsed: () => h("svg") },
            });
            await nextTick();
            await host.find(".dock-layer--summary").trigger("keydown", { key: "Enter" });
            await nextTick();
            await nextTick();
            expect(document.activeElement?.getAttribute("aria-label")).toBe(at);
            host.unmount();
        }
    });
});
