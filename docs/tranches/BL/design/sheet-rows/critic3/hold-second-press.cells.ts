
// The round-3 critic's cells: a press that holds the open, and a second press before the open
// runs on. Appended to sheet-travel.test.ts's harness (its first 130 lines).
describe("a second press while a press holds the open (critic, round 3)", () => {
    async function heldOpen() {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                        <DialogTitle>Hold</DialogTitle>
                        <button type="button" data-test-clear>Clear</button>
                        <button type="button" data-test-act>Act</button>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        const el = plate()!;
        el.getBoundingClientRect = () =>
            ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
        await flush();
        await new Promise((r) => setTimeout(r, 40));
        const first = slides()[0]!;
        const step = Math.floor((first.frames.length - 1) / 3);
        first.currentTime = step * STEP;
        const down = (sel: string, id: number) =>
            el.querySelector(sel)!.dispatchEvent(new PointerEvent("pointerdown", { pointerId: id, button: 0, bubbles: true }));
        const up = (id: number) => window.dispatchEvent(new PointerEvent("pointerup", { pointerId: id, button: 0, bubbles: true }));
        return { wrapper, first, down, up };
    }

    it("runs the open on once both presses of two pointers have ended", async () => {
        const { wrapper, first, down, up } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            down("[data-test-act]", 6);
            up(6);
            up(5);
            await new Promise((r) => setTimeout(r, 60));
            await flush();
            // The open runs on: a second slide from where the box held.
            expect([first.paused, slides().length]).toEqual([false, 2]);
        } finally {
            wrapper.unmount();
        }
    });

    it("runs the open on after one pointer's press, its end and a second press, all before a frame", async () => {
        const { wrapper, first, down, up } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            up(5);
            down("[data-test-clear]", 5);
            up(5);
            expect(first.paused).toBe(true);
            await new Promise((r) => setTimeout(r, 60));
            await flush();
            expect([first.paused, slides().length]).toEqual([false, 2]);
        } finally {
            wrapper.unmount();
        }
    });
});
