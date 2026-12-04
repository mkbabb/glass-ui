
// The round-4 critic's cell, appended to sheet-travel.test.ts's harness (its first 130 lines).
// A Dialog root with `unmount-on-hide` false keeps its scrim mounted, hidden, across a close.
// The close's fade is played on that scrim with `fill: "both"`; if it is never lifted, it keeps
// writing its last keyframe (0) over the scrim's own opacity on every later open, once that
// open's own fade is lifted at its rest.
describe("a close that has landed leaves nothing on a scrim the root keeps", () => {
    it("lifts the close's fade from the scrim once the sheet has gone", async () => {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open }),
            template: `
                <Dialog v-model:open="open" :unmount-on-hide="false">
                    <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                        <DialogTitle>Slide</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const rest = () => {
            const el = plate();
            if (el)
                el.getBoundingClientRect = () =>
                    ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
        };
        try {
            open.value = true;
            await nextTick();
            rest();
            await flush();
            slides()[0]!.finish();
            await flush();
            open.value = false;
            await flush();
            const fade = scrims().at(-1)!;
            expect(fade.timing.fill).toBe("both");
            slides().at(-1)!.finish();
            await new Promise((r) => setTimeout(r, 40));
            await flush();
            expect(plate(), "the sheet has gone").toBeNull();
            const scrim = document.querySelector(".bg-overlay-scrim");
            expect(scrim, "the root keeps its scrim").not.toBeNull();
            expect(fade.el).toBe(scrim);
            expect(fade.cancelled, "the close's fade is lifted from the scrim once the sheet has gone").toBe(true);
        } finally {
            wrapper.unmount();
        }
    });
});
