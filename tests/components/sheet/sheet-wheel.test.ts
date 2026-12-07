// A sheet keeps a wheel that lands on it: one that nothing in the sheet can scroll is
// cancelled, so it never scrolls the page behind a sheet that holds no lock (a
// `modal={false}` sheet a mouse opened). A box in the sheet that can take the wheel
// scrolls, to its end, inside a component's open shadow root too; a pinch is the
// browser's; the page's own wheel is its own. A modal sheet, which the root lock holds,
// binds no wheel listener at all.

import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

async function mountSheet(props: string, modal = false) {
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogHeader, DialogTitle, DialogFooter },
        template: `
            <div>
                <p data-test-page>Page</p>
                <Dialog :open="true" :modal="${modal}">
                    <SheetContent ${props} data-sheet-test>
                        <DialogHeader data-test-head>
                            <DialogTitle>Filters</DialogTitle>
                        </DialogHeader>
                        <div data-test-list style="overflow-y: auto">
                            <p data-test-row>Row</p>
                        </div>
                        <div data-test-host></div>
                        <DialogFooter data-test-foot>Foot</DialogFooter>
                    </SheetContent>
                </Dialog>
            </div>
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

/** Gives the list a scroll box: `total` tall in a `client` view, scrolled to `top`. */
function size(el: Element, client: number, total: number, top: number) {
    Object.defineProperty(el, "clientHeight", { configurable: true, value: client });
    Object.defineProperty(el, "scrollHeight", { configurable: true, value: total });
    Object.defineProperty(el, "scrollTop", { configurable: true, value: top });
}

/** Wheels `target` by `deltaY`; true when the wheel was cancelled. */
function wheel(target: Element, deltaY: number, ctrlKey = false): boolean {
    const event = new WheelEvent("wheel", { bubbles: true, cancelable: true, composed: true, deltaY });
    // happy-dom's WheelEvent drops `ctrlKey` from its init.
    Object.defineProperty(event, "ctrlKey", { value: ctrlKey });
    target.dispatchEvent(event);
    return event.defaultPrevented;
}

const q = (selector: string) => document.querySelector(selector)!;

describe.each([
    ["a sliding side sheet", 'side="right"'],
    ["a detented bottom sheet", 'side="bottom" :detents="[0.5, 1]"'],
])("SheetContent wheel — %s", (_name, props) => {
    it("cancels a wheel nothing in the sheet can scroll", async () => {
        const wrapper = await mountSheet(props);
        try {
            size(q("[data-test-list]"), 200, 200, 0);
            expect(wheel(q("[data-test-head]"), 120)).toBe(true);
            expect(wheel(q("[data-test-foot]"), -120)).toBe(true);
            expect(wheel(q("[data-sheet-test]"), 120)).toBe(true);
            // A list that fits.
            expect(wheel(q("[data-test-row]"), 120)).toBe(true);
        } finally {
            wrapper.unmount();
        }
    });

    it("leaves a wheel to a list that can take it, to its end", async () => {
        const wrapper = await mountSheet(props);
        try {
            const list = q("[data-test-list]");
            size(list, 200, 600, 0);
            expect(wheel(q("[data-test-row]"), 120)).toBe(false);
            expect(wheel(q("[data-test-row]"), -120)).toBe(true);
            size(list, 200, 600, 400);
            expect(wheel(q("[data-test-row]"), 120)).toBe(true);
            expect(wheel(q("[data-test-row]"), -120)).toBe(false);
        } finally {
            wrapper.unmount();
        }
    });

    it("leaves a wheel to a list inside a component's shadow root, to its end", async () => {
        // In a browser the wheel reaches the sheet retargeted to the shadow root's host, so
        // a walk up from its target never met the list. The sheet walks the composed path.
        const wrapper = await mountSheet(props);
        try {
            const root = q("[data-test-host]").attachShadow({ mode: "open" });
            root.innerHTML = '<div style="overflow-y: auto"><p>Row</p></div>';
            const list = root.firstElementChild!;
            size(list, 200, 600, 0);
            expect(wheel(list.firstElementChild!, 120)).toBe(false);
            size(list, 200, 600, 400);
            expect(wheel(list.firstElementChild!, 120)).toBe(true);
        } finally {
            wrapper.unmount();
        }
    });

    it("leaves a pinch to the browser and the page's wheel to the page", async () => {
        const wrapper = await mountSheet(props);
        try {
            expect(wheel(q("[data-test-head]"), 120, true)).toBe(false);
            expect(wheel(q("[data-test-page]"), 120)).toBe(false);
        } finally {
            wrapper.unmount();
        }
    });
});

describe.each([
    ["a sliding side sheet", 'side="right"'],
    ["a detented bottom sheet", 'side="bottom" :detents="[0.5, 1]"'],
])("SheetContent wheel, modal — %s", (_name, props) => {
    it("binds no wheel listener: its root lock holds the page", async () => {
        const wrapper = await mountSheet(props, true);
        try {
            size(q("[data-test-list]"), 200, 200, 0);
            expect(wheel(q("[data-test-head]"), 120)).toBe(false);
            expect(wheel(q("[data-test-foot]"), -120)).toBe(false);
            expect(wheel(q("[data-test-row]"), 120)).toBe(false);
        } finally {
            wrapper.unmount();
        }
    });
});
