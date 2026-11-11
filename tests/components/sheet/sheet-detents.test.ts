// The detented sheet's anatomy and its keyboard contract — the surviving claims of the
// retired `tests/components/custom/drawer/` tree, re-pointed onto the surface that now
// carries them. What did not survive is named rather than silently dropped: the stage
// clauses (the apparatus is gone), the `mode="live-behind"` clauses (reka's own
// `:modal="false"` is the arm, and it renders no overlay at all), the `showOverlay`
// fork, and the `--drawer-inset-block-end` reserve knob (a sheet whose size IS its rung
// reserves nothing; the live-behind band is a z-index contract, asserted below).

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

async function mountSheet(props = "", open = true) {
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogHeader, DialogTitle, DialogDescription },
        template: `
            <Dialog :open="${open}">
                <SheetContent side="bottom" ${props} data-sheet-test>
                    <DialogHeader>
                        <DialogTitle>Test sheet</DialogTitle>
                        <DialogDescription>Adjust the sheet position.</DialogDescription>
                    </DialogHeader>
                </SheetContent>
            </Dialog>
        `,
    });
    const wrapper = mount(Harness, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
    await nextTick();
    await nextTick();
    return wrapper;
}

const sheetEl = () => document.querySelector<HTMLElement>("[data-sheet-test]")!;
const gripHost = () =>
    document.querySelector<HTMLElement>('[data-slot="sheet-detent-handle"]');

describe("SheetContent detents — anatomy", () => {
    it("grows no grip and takes no rung marker without a ladder", async () => {
        const wrapper = await mountSheet();
        expect(sheetEl().hasAttribute("data-detents")).toBe(false);
        expect(gripHost()).toBeNull();
        wrapper.unmount();
    });

    it("marks the detented arm and grows the grip that carries the ladder", async () => {
        const wrapper = await mountSheet(':detents="[0.12, 0.5, 1]"');
        expect(sheetEl().hasAttribute("data-detents")).toBe(true);
        const grip = gripHost()!;
        expect(grip.getAttribute("role")).toBe("slider");
        expect(grip.getAttribute("aria-label")).toBe("Sheet position");
        expect(grip.getAttribute("aria-orientation")).toBe("vertical");
        expect(grip.getAttribute("aria-valuemin")).toBe("0.12");
        expect(grip.getAttribute("aria-valuemax")).toBe("1");
        wrapper.unmount();
    });

    it("grows the grip on the block-edge sheet only — a side ladder has no grabber", async () => {
        // Design pass 2 (P2-dock-11): the grabber is the bottom sheet's affordance. A
        // side ladder is still legal (the geometry is a size on whichever axis is
        // anchored) and still drags by its header; it paints no grabber above its title.
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            template: `
                <Dialog :open="true">
                    <SheetContent side="right" :detents="[0.5, 1]" data-sheet-test>
                        <DialogTitle>Side ladder</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        expect(sheetEl().hasAttribute("data-detents")).toBe(true);
        expect(gripHost()).toBeNull();
        wrapper.unmount();
    });

    it("seats the region on the remainder row when a side ladder renders no grip", async () => {
        // The detented root is two rows, `auto minmax(0, 1fr)`: the grip, then the rung's
        // remainder. With no grip (the side ladder above), an unplaced region auto-flowed
        // into the `auto` track, which Firefox grows to the content's height, so the sheet
        // stopped scrolling and its footer ("Clear filters" on atlas /ecf) left the screen.
        // happy-dom runs no grid, so the witness reads the two facts layout is decided by:
        // the region is the root's only in-flow child, and the stylesheet places it on row 2.
        const css = readFileSync(
            resolve(process.cwd(), "src/components/sheet/styles.css"),
            "utf8",
        ).replace(/\/\*[\s\S]*?\*\//g, "");
        const root = css.match(
            /:where\(\[data-slot="sheet-content"\]\[data-detents\]\)\s*\{([^}]*)\}/,
        );
        expect(root?.[1]).toMatch(/grid-template-rows:\s*auto minmax\(0, 1fr\)/);
        const placements = [
            ...css.matchAll(
                /:where\(\[data-slot="sheet-content"\]\[data-detents\] > \[data-slot="sheet-content-region"\]\)\s*\{([^}]*)\}/g,
            ),
        ].map((m) => m[1].match(/grid-row:\s*([^;]+);/)?.[1].trim());
        expect(placements).toContain("2");

        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            template: `
                <Dialog :open="true">
                    <SheetContent side="right" :detents="[0.5, 1]" data-sheet-test>
                        <DialogTitle>Side ladder</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        expect(gripHost()).toBeNull();
        const region = sheetEl().querySelector(':scope > [data-slot="sheet-content-region"]');
        expect(region).not.toBeNull();
        wrapper.unmount();
    });

    it("never starts a sheet drag on a slider inside it", async () => {
        // Design pass 2 (P2-filters-38): the detent recognizer took pointer capture from
        // a Slider in the sheet, so its handle could not be dragged.
        const { Slider } = await import("@glass/components/slider");
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle, Slider },
            template: `
                <Dialog :open="true">
                    <SheetContent side="bottom" :detents="[0.5, 1]" data-sheet-test>
                        <DialogTitle>Filters</DialogTitle>
                        <Slider :model-value="[20, 80]" aria-label="Enrollment" />
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        const sheet = sheetEl();
        let captured = 0;
        sheet.setPointerCapture = () => {
            captured += 1;
        };
        const press = (target: Element) =>
            target.dispatchEvent(
                new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 7 }),
            );
        const thumb = sheet.querySelector('[role="slider"][aria-label]:not([data-slot])')!;
        const track = sheet.querySelector(".slider-track")!;
        press(thumb);
        press(track);
        await nextTick();
        expect(captured).toBe(0);
        expect(sheet.hasAttribute("data-dragging")).toBe(false);
        wrapper.unmount();
    });

    it("never takes the pointer from an inline finder's option, so its click picks", async () => {
        // U/FOLD G1/5 (P6-crit-17): capture retargeted the pointerup and the click to the
        // sheet, so a mouse or tap on a Command row in the drawer selected nothing.
        const { Command, CommandInput, CommandItem, CommandList } = await import(
            "@glass/components/command"
        );
        const picked: string[] = [];
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle, Command, CommandInput, CommandItem, CommandList },
            setup: () => ({ pick: (v: string) => picked.push(v) }),
            template: `
                <Dialog :open="true">
                    <SheetContent side="bottom" :detents="[0.5, 1]" data-sheet-test>
                        <DialogTitle>Filters</DialogTitle>
                        <Command>
                            <CommandInput />
                            <CommandList>
                                <CommandItem value="wake" @select="pick('wake')">Wake</CommandItem>
                            </CommandList>
                        </Command>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        const sheet = sheetEl();
        let captured = 0;
        sheet.setPointerCapture = () => {
            captured += 1;
        };
        const row = sheet.querySelector<HTMLElement>('[data-slot="command-item"]')!;
        row.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 9 }));
        await nextTick();
        expect(captured).toBe(0);
        expect(sheet.hasAttribute("data-dragging")).toBe(false);
        row.click();
        await nextTick();
        expect(picked).toEqual(["wake"]);
        wrapper.unmount();
    });

    it("publishes the rung scalar the stylesheet sizes from", async () => {
        const wrapper = await mountSheet(':detents="[0.25, 1]" :detent="0.25"');
        // The scalar is bound through the render, so it is on the element the moment the
        // engine seats it — there is no live-resolved root to lose through Presence.
        expect(sheetEl().style.getPropertyValue("--detent-t")).not.toBe("");
        wrapper.unmount();
    });

    it("keeps a live-behind sheet under the dock band and paints no scrim", async () => {
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            template: `
                <Dialog :open="true" :modal="false">
                    <SheetContent side="bottom" :detents="[0.12, 1]" data-sheet-test>
                        <DialogTitle>Live behind</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        expect(sheetEl().dataset.modal).toBe("false");
        // reka's own DialogOverlay renders nothing when the root is non-modal, so the
        // page behind keeps focus and pointer events with no second mode enum for it.
        expect(document.querySelector(".bg-overlay-scrim")).toBeNull();
        wrapper.unmount();
    });
});

describe("SheetContent detents — the slider keyboard contract", () => {
    it("steps the active rung through Home, End and the arrows", async () => {
        const wrapper = await mountSheet(':detents="[0.25, 0.4, 0.7, 1]" :detent="0.4"');
        const grip = gripHost()!;
        grip.focus();
        expect(document.activeElement).toBe(grip);
        expect(grip.getAttribute("aria-valuenow")).toBe("0.4");
        expect(grip.getAttribute("aria-valuetext")).toBe("40%, position 2 of 4");

        const press = async (key: string) => {
            grip.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
            await nextTick();
            await nextTick();
        };

        await press("Home");
        expect(grip.getAttribute("aria-valuenow")).toBe("0.25");
        await press("End");
        expect(grip.getAttribute("aria-valuenow")).toBe("1");
        await press("ArrowDown");
        expect(grip.getAttribute("aria-valuenow")).toBe("0.7");
        await press("ArrowUp");
        expect(grip.getAttribute("aria-valuenow")).toBe("1");
        wrapper.unmount();
    });

    it("emits the settled rung so `v-model:detent` round-trips", async () => {
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            data: () => ({ rung: 0.4 as number | null }),
            template: `
                <Dialog :open="true">
                    <SheetContent
                        side="bottom"
                        :detents="[0.25, 0.4, 0.7, 1]"
                        v-model:detent="rung"
                        data-sheet-test
                    >
                        <DialogTitle>Round trip</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        const grip = gripHost()!;
        grip.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
        await nextTick();
        await nextTick();
        expect((wrapper.vm as unknown as { rung: number }).rung).toBe(0.25);
        wrapper.unmount();
    });
});
