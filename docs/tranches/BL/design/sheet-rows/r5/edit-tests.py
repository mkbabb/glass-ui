# edit-tests.py <tree>: round 5's cells in sheet-travel.test.ts: the hold's harness at module
# scope with a native select added; the hold's ends (a select, a click); and the close that
# leaves nothing on a scrim the root keeps.
import sys
p = sys.argv[1] + "/tests/components/sheet/sheet-travel.test.ts"
s = open(p).read()

old_head = '''describe("a second press while a press holds the open joins the hold", () => {
    /** The sheet opened, its open slide moved a third of its path, and two controls to press. */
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
        const frame = async () => {
            await new Promise((r) => setTimeout(r, 60));
            await flush();
        };
        return { wrapper, first, down, up, frame };
    }

'''
new_head = '''/** The sheet opened, its open slide moved a third of its path, and controls to press: two
 *  buttons and a native select. */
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
                    <select data-test-pick><option>One</option><option>Two</option></select>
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
    const down = (sel: string, id: number, pointerType = "mouse") =>
        el
            .querySelector(sel)!
            .dispatchEvent(new PointerEvent("pointerdown", { pointerId: id, pointerType, button: 0, bubbles: true }));
    const up = (id: number) => window.dispatchEvent(new PointerEvent("pointerup", { pointerId: id, button: 0, bubbles: true }));
    const frame = async () => {
        await new Promise((r) => setTimeout(r, 60));
        await flush();
    };
    return { wrapper, el, first, down, up, frame };
}

describe("a second press while a press holds the open joins the hold", () => {
'''
assert s.count(old_head) == 1
s = s.replace(old_head, new_head)

anchor = '''describe("a rung written under a press that holds the open waits for the press to end", () => {'''
assert s.count(anchor) == 1
ends = '''describe("a press that holds the open ends on its release or its click", () => {
    it("does not hold the open under a mouse's or a pen's press on a native select", async () => {
        const { wrapper, first, down, frame } = await heldOpen();
        try {
            // Its menu opens on the press and keeps the release, so nothing would end a hold.
            down("[data-test-pick]", 7, "mouse");
            expect(first.paused).toBe(false);
            down("[data-test-pick]", 8, "pen");
            expect(first.paused).toBe(false);
            await frame();
            expect([first.paused, first.cancelled, slides().length]).toEqual([false, false, 1]);
        } finally {
            wrapper.unmount();
        }
    });

    it("holds it under a touch on a native select until the touch ends", async () => {
        const { wrapper, first, down, up, frame } = await heldOpen();
        try {
            down("[data-test-pick]", 9, "touch");
            expect(first.paused).toBe(true);
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            up(9);
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
        } finally {
            wrapper.unmount();
        }
    });

    it("ends a press on its click when its release does not reach the page", async () => {
        const { wrapper, el, first, down, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            const clear = el.querySelector("[data-test-clear]")!;
            // A click that names another pointer, or none, ends nothing.
            clear.dispatchEvent(new PointerEvent("click", { pointerId: 6, bubbles: true }));
            clear.dispatchEvent(new MouseEvent("click", { bubbles: true }));
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            // The press's own click ends it: the open runs on from where it held.
            clear.dispatchEvent(new PointerEvent("click", { pointerId: 5, bubbles: true }));
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });
});

'''
s = s.replace(anchor, ends + anchor)

anchor2 = '''describe("the scrim's floor rides the slide and the script after it", () => {'''
assert s.count(anchor2) == 1
kept = '''describe("a close that has landed leaves nothing on a scrim the root keeps", () => {
    // A Dialog root with `unmount-on-hide` false keeps its scrim mounted, hidden, across a
    // close. The close's fade holds its last frame (`fill: "both"`) until it is lifted; left
    // on that scrim, it would write its 0 over the dim of every later open once that open's
    // own fade is lifted at rest.
    it("lifts the close's fade once the sheet has gone, and a later open rests at its dim", async () => {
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
        const scrim = () => document.querySelector<HTMLElement>(".bg-overlay-scrim");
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
            expect(scrim(), "the root keeps its scrim").not.toBeNull();
            expect(fade.el).toBe(scrim());
            expect(fade.cancelled, "the close's fade is lifted once the sheet has gone").toBe(true);
            expect(shownDim(), "the scrim's own opacity with the sheet gone").toBe(0);
            // The next open rests at its dim, with no fade left over it.
            open.value = true;
            await nextTick();
            rest();
            await flush();
            slides().at(-1)!.finish();
            await flush();
            expect(played.filter((p) => p.el === scrim() && !p.cancelled)).toHaveLength(0);
            expect(shownDim()).toBeCloseTo(LAW(1), 5);
        } finally {
            wrapper.unmount();
        }
    });
});

'''
s = s.replace(anchor2, kept + anchor2)

old_doc = '''// and a finger that catches it leave the dim where it was; a press that is not a drag holds
// the slide where it stands until it ends, a rung written under it included.'''
new_doc = '''// and a finger that catches it leave the dim where it was; a press that is not a drag holds
// the slide where it stands until it ends, a rung written under it included. A close that
// has landed lifts its fade from a scrim the root keeps.'''
assert s.count(old_doc) == 1
s = s.replace(old_doc, new_doc)
open(p, "w").write(s)
print("ok")
