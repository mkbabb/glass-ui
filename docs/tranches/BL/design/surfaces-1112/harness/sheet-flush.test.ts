// A sheet flush with the viewport's edge says so (`data-flush`), and the stylesheet squares
// its corners on that edge and pads a bottom one for the home bar; a sheet set in from its
// edge (a phone sheet lifted above a menu bar, a side sheet inset by its family space) keeps
// all four corners and its own pad.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent, type SidePlacement } from "@glass/components/sheet";

const sheetStyles = readFileSync("src/components/sheet/styles.css", "utf8");

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

/** Lays every box out `gap` px in from the `side` edge of the viewport. */
function layOut(side: SidePlacement, gap: number) {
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

describe("a sheet's flush edge", () => {
    for (const side of ["bottom", "top", "left", "right"] as const)
        for (const detents of [undefined, [0.5, 1]])
            it(`${side}${detents ? ", detented" : ""}: flush at its edge, not when set in from it`, async () => {
                layOut(side, 0);
                const flush = await open(side, detents);
                expect(flush.plate.hasAttribute("data-flush"), "flush").toBe(true);
                flush.wrapper.unmount();
                vi.restoreAllMocks();
                document.body.innerHTML = "";
                layOut(side, 80);
                const set = await open(side, detents);
                expect(set.plate.hasAttribute("data-flush"), "set in 80 px").toBe(false);
                set.wrapper.unmount();
            });

    it("squares the edge's corners and pads for the home bar only on a flush plate", () => {
        for (const side of ["top", "bottom", "left", "right"])
            expect(sheetStyles).toMatch(
                new RegExp(`\\n\\s*\\[data-slot="sheet-content"\\]\\[data-flush\\]\\[data-side="${side}"\\]\\s*\\{[^}]*radius:\\s*0`),
            );
        expect(sheetStyles).toMatch(
            /\[data-flush\]\[data-side="bottom"\]\s*\{[^}]*padding-block-end:\s*calc\(var\(--space-family\) \+ env\(safe-area-inset-bottom, 0px\)\)/,
        );
        expect(sheetStyles).not.toMatch(/\n\s*\[data-slot="sheet-content"\]\[data-side="bottom"\]\s*\{[^}]*safe-area-inset-bottom/);
    });
});
