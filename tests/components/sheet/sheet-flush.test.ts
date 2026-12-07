// A sheet flush with the viewport's edge says so (`data-flush`), and the stylesheet squares
// its corners on that edge and pads a bottom one for the home bar; a sheet set in from its
// edge (a phone sheet lifted above a menu bar, a side sheet inset by its family space) keeps
// all four corners and its own pad. An open sheet that the site moves, as a phone's keyboard
// lifts it, is read again when the viewport changes or the plate crosses its edge.
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent, type SidePlacement } from "@glass/components/sheet";
import { TestIntersectionObserver } from "../../setup";

// The visual viewport, as a phone's keyboard moves it: an event target the sheet listens on.
let view: EventTarget;
beforeEach(() => {
    view = new EventTarget();
    Object.defineProperty(window, "visualViewport", { configurable: true, value: view });
});

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

/** Lays every box out `gap` px in from the `side` edge of the viewport. */
function layOut(side: SidePlacement, gap: number) {
    vi.restoreAllMocks();
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => {
        const r = { left: 100, top: 100, right: w - 100, bottom: h - 100 };
        if (side === "bottom") r.bottom = h - gap;
        if (side === "top") r.top = gap;
        if (side === "left") r.left = gap;
        if (side === "right") r.right = w - gap;
        return { ...r, x: r.left, y: r.top, width: r.right - r.left, height: r.bottom - r.top, toJSON: () => r } as DOMRect;
    });
}

async function open(side: SidePlacement, detents?: number[]) {
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogTitle },
        setup: () => ({ side, detents }),
        template: `
            <Dialog :default-open="true">
                <SheetContent :side="side" :detents="detents" motion="off">
                    <DialogTitle>Filters</DialogTitle>
                </SheetContent>
            </Dialog>
        `,
    });
    const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
    for (let i = 0; i < 4; i++) await nextTick();
    const plate = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
    return { wrapper, plate };
}

/** A frame for the sheet's read, then the render it causes. */
async function nextFrame() {
    await new Promise((done) => requestAnimationFrame(() => done(null)));
    await nextTick();
}

describe("a sheet's flush edge", () => {
    for (const side of ["bottom", "top", "left", "right"] as const)
        for (const detents of [undefined, [0.5, 1]])
            it(`${side}${detents ? ", detented" : ""}: flush at its edge, not when set in from it`, async () => {
                layOut(side, 0);
                const flush = await open(side, detents);
                expect(flush.plate.hasAttribute("data-flush"), "flush").toBe(true);
                flush.wrapper.unmount();
                document.body.innerHTML = "";
                layOut(side, 80);
                const set = await open(side, detents);
                expect(set.plate.hasAttribute("data-flush"), "set in 80 px").toBe(false);
                set.wrapper.unmount();
            });

    for (const detents of [undefined, [0.12, 0.5, 1]])
        it(`bottom${detents ? ", detented" : ""}: an open sheet lifted and lowered by the site follows the viewport's resize`, async () => {
            layOut("bottom", 0);
            const { wrapper, plate } = await open("bottom", detents);
            expect(plate.hasAttribute("data-flush"), "opened flush").toBe(true);

            // The keyboard rises: the visual viewport resizes and the site lifts the sheet.
            layOut("bottom", 300);
            view.dispatchEvent(new Event("resize"));
            await nextFrame();
            expect(plate.hasAttribute("data-flush"), "lifted 300 px").toBe(false);

            // The keyboard goes: the sheet is back on the edge.
            layOut("bottom", 0);
            view.dispatchEvent(new Event("resize"));
            await nextFrame();
            expect(plate.hasAttribute("data-flush"), "back on the edge").toBe(true);

            // A pan of the visual viewport and a resize of the window are read the same way.
            layOut("bottom", 120);
            view.dispatchEvent(new Event("scroll"));
            await nextFrame();
            expect(plate.hasAttribute("data-flush"), "after a pan").toBe(false);
            layOut("bottom", 0);
            window.dispatchEvent(new Event("resize"));
            await nextFrame();
            expect(plate.hasAttribute("data-flush"), "after a window resize").toBe(true);
            wrapper.unmount();
        });

    for (const detents of [undefined, [0.12, 0.5, 1]])
        it(`bottom${detents ? ", detented" : ""}: a move with no resize is read where the plate crosses its edge`, async () => {
            layOut("bottom", 0);
            const { wrapper, plate } = await open("bottom", detents);
            const edge = TestIntersectionObserver.instances.find((o) => o.options?.rootMargin === "-99.9% 0px 0px 0px");
            expect(edge?.observe, "the plate is watched against a strip along the bottom edge").toHaveBeenCalledWith(plate);

            // The site sets its own variable: the plate leaves the strip, with no resize.
            layOut("bottom", 300);
            edge!.trigger(plate, false);
            await nextTick();
            expect(plate.hasAttribute("data-flush"), "lifted 300 px").toBe(false);

            layOut("bottom", 0);
            edge!.trigger(plate, true);
            await nextTick();
            expect(plate.hasAttribute("data-flush"), "back on the edge").toBe(true);
            wrapper.unmount();
        });

    it("stops listening once the plate is gone", async () => {
        layOut("bottom", 0);
        const add = vi.spyOn(view, "addEventListener");
        const remove = vi.spyOn(view, "removeEventListener");
        const { wrapper } = await open("bottom");
        const edge = TestIntersectionObserver.instances.find((o) => o.options?.rootMargin === "-99.9% 0px 0px 0px")!;
        expect(add.mock.calls.map((c) => c[0]).sort()).toEqual(["resize", "scroll"]);
        wrapper.unmount();
        expect(remove.mock.calls.map((c) => c[0]).sort()).toEqual(["resize", "scroll"]);
        expect(edge.disconnect).toHaveBeenCalled();
    });
});
