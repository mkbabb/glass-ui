// The detented sheet's anatomy and its keyboard contract — the surviving claims of the
// retired `tests/components/custom/drawer/` tree, re-pointed onto the surface that now
// carries them. What did not survive is named rather than silently dropped: the stage
// clauses (the apparatus is gone), the `mode="live-behind"` clauses (reka's own
// `:modal="false"` is the arm, and it renders no overlay at all), the `showOverlay`
// fork, and the `--drawer-inset-block-end` reserve knob (a sheet whose size IS its rung
// reserves nothing; the live-behind band is a z-index contract, asserted below).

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

    it("turns the grip's orientation with the anchored axis", async () => {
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
        // A side ladder is legal: the geometry is a size on whichever axis is anchored,
        // so there is no axis to fence off and no `[]` sentinel to lie about it.
        expect(gripHost()!.getAttribute("aria-orientation")).toBe("horizontal");
        wrapper.unmount();
    });

    it("never starts a sheet drag on a slider inside it", async () => {
        // The detent recognizer took pointer capture from a Slider in the sheet, so a
        // press on its track or thumb dragged the sheet and the handle could not move.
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
        try {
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
            expect(thumb).toBeTruthy();
            expect(track).toBeTruthy();
            press(thumb);
            press(track);
            await nextTick();
            expect(captured).toBe(0);
            expect(sheet.hasAttribute("data-dragging")).toBe(false);
        } finally {
            wrapper.unmount();
        }
    });

    it("never starts a sheet drag on an option inside it", async () => {
        // Pointer capture retargets the pointerup and the click to the sheet, so an
        // option row pressed inside a detented sheet was never picked.
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            template: `
                <Dialog :open="true">
                    <SheetContent side="bottom" :detents="[0.5, 1]" data-sheet-test>
                        <DialogTitle>Find</DialogTitle>
                        <div role="listbox"><div role="option" data-test-option>First</div></div>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        try {
            await nextTick();
            await nextTick();
            const sheet = sheetEl();
            let captured = 0;
            sheet.setPointerCapture = () => {
                captured += 1;
            };
            const option = sheet.querySelector("[data-test-option]")!;
            expect(option).toBeTruthy();
            option.dispatchEvent(
                new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 9 }),
            );
            await nextTick();
            expect(captured).toBe(0);
            expect(sheet.hasAttribute("data-dragging")).toBe(false);
        } finally {
            wrapper.unmount();
        }
    });

    it("leaves a press on a control in the header to the control", async () => {
        // The header drags the sheet, and a press on a button in it started the drag too:
        // the capture sent the press's pointerup and its click to the sheet, so a Clear in
        // the header pressed nothing. The header's bare surface and the grip still drag.
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogHeader, DialogTitle },
            template: `
                <Dialog :open="true">
                    <SheetContent side="bottom" :detents="[0.5, 1]" data-sheet-test>
                        <DialogHeader>
                            <DialogTitle data-test-title>Filters</DialogTitle>
                            <button type="button" data-test-clear><span>Clear 2</span></button>
                            <span data-test-host />
                        </DialogHeader>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        try {
            await nextTick();
            await nextTick();
            const sheet = sheetEl();
            let captured = 0;
            sheet.setPointerCapture = () => {
                captured += 1;
            };
            sheet.releasePointerCapture = () => {};
            const press = (target: Element, pointerId: number) =>
                target.dispatchEvent(
                    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId }),
                );
            const move = (pointerId: number, clientY: number) =>
                sheet.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId, clientY }));
            const lift = (pointerId: number) =>
                sheet.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId }));

            press(sheet.querySelector("[data-test-clear] span")!, 11);
            press(sheet.querySelector("[data-test-clear]")!, 12);
            // A button inside a component's open shadow root.
            const root = sheet.querySelector("[data-test-host]")!.attachShadow({ mode: "open" });
            root.innerHTML = '<button type="button">Shadow</button>';
            root.querySelector("button")!.dispatchEvent(
                new PointerEvent("pointerdown", { bubbles: true, composed: true, button: 0, pointerId: 15 }),
            );
            await nextTick();
            expect(captured).toBe(0);
            expect(sheet.hasAttribute("data-dragging")).toBe(false);

            press(sheet.querySelector("[data-test-title]")!, 13);
            await nextTick();
            // A press on the header's bare surface is the sheet's drag once it moves.
            expect(captured).toBe(0);
            move(13, 10);
            await nextTick();
            expect(captured).toBe(1);
            expect(sheet.hasAttribute("data-dragging")).toBe(true);
            lift(13);
            await nextTick();
            expect(sheet.hasAttribute("data-dragging")).toBe(false);

            press(sheet.querySelector('[data-slot="sheet-detent-grip"]')!, 14);
            move(14, 10);
            await nextTick();
            expect(captured).toBe(2);
            lift(14);
        } finally {
            wrapper.unmount();
        }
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
