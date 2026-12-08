// The trailing press of a double click. A double click opens a confirm on its first press
// and lands its second on the scrim a few ms later; `deliberate` refuses that press for one
// double-click window from the open, and a later outside press dismisses as before. `free`
// takes the same press as a dismissal.

import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, shallowRef } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

let clock = 1000;
let current: VueWrapper | null = null;

function host(dismiss: "free" | "deliberate") {
    const open = shallowRef(false);
    const closed = vi.fn();
    const Host = defineComponent({
        setup: () => () =>
            h(
                Dialog,
                {
                    open: open.value,
                    "onUpdate:open": (next: boolean) => {
                        if (!next) closed();
                        open.value = next;
                    },
                },
                () => [
                    h(DialogContent, { dismiss }, () => [
                        h(DialogTitle, () => "Delete the row?"),
                        h(DialogDescription, () => "It cannot be undone."),
                    ]),
                ],
            ),
    });
    current = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
    return { open, closed };
}

const press = () =>
    document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true }));

async function opened(t: ReturnType<typeof host>) {
    t.open.value = true;
    await nextTick();
    await nextTick();
    // reka arms its outside press a task after the open.
    await new Promise((resolve) => setTimeout(resolve, 20));
}

afterEach(() => {
    try {
        current?.unmount();
    } catch {
        /* a portal torn down mid-exit */
    }
    current = null;
    vi.restoreAllMocks();
});

describe("the press that ends the opening double click", () => {
    it("leaves a deliberate confirm open, and a later outside press dismisses it", async () => {
        vi.spyOn(performance, "now").mockImplementation(() => clock);
        clock = 1000;
        const t = host("deliberate");
        await opened(t);

        clock = 1120;
        press();
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(t.closed).not.toHaveBeenCalled();
        expect(t.open.value).toBe(true);

        clock = 1700;
        press();
        await vi.waitFor(() => expect(t.closed).toHaveBeenCalledTimes(1));
    });

    it("dismisses a free dialog on the same press", async () => {
        vi.spyOn(performance, "now").mockImplementation(() => clock);
        clock = 1000;
        const t = host("free");
        await opened(t);

        clock = 1120;
        press();
        await vi.waitFor(() => expect(t.closed).toHaveBeenCalledTimes(1));
    });
});
