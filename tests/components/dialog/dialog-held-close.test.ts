// A host that keeps its content mounted until the leave has finished: the content sits
// under `v-if` on a held value, and `open` follows a live one that the close clears in
// the same flush (a route's query, read back on its pop). The plate then plays its exit
// and says so through `leave-finished`, on every way a reader closes it, and the host
// lets go there. Without the hold the content would unmount in the close's own tick.

import { mount, type VueWrapper } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, shallowRef, type Component } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

type Close = "escape" | "outside" | "button" | "pop";

function host(Content: Component, contentProps: Record<string, unknown> = {}, hold = true) {
    const live = shallowRef<string | null>(null);
    const held = shallowRef<string | null>(null);
    const left = vi.fn();
    const Host = defineComponent({
        setup() {
            const open = computed(() => live.value != null);
            return () =>
                h(
                    Dialog,
                    {
                        open: open.value,
                        "onUpdate:open": (next: boolean) => {
                            if (!next) live.value = null;
                        },
                    },
                    () =>
                        (hold ? held.value : live.value)
                            ? [
                                  h(
                                      Content,
                                      {
                                          ...contentProps,
                                          class: "held-plate",
                                          onLeaveFinished: () => {
                                              left();
                                              if (!live.value) held.value = null;
                                          },
                                      },
                                      () => [
                                          h(DialogTitle, () => `Rows of ${held.value}`),
                                          h(DialogDescription, { class: "sr-only" }, () => "Rows."),
                                      ],
                                  ),
                              ]
                            : [],
                );
        },
    });
    const wrapper: VueWrapper = mount(Host, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
    return {
        wrapper,
        left,
        held,
        async open() {
            live.value = "fig-1";
            held.value = live.value;
            await nextTick();
            await nextTick();
        },
        async close(how: Close) {
            const plate = document.querySelector(".held-plate") as HTMLElement;
            if (how === "escape")
                document.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
                );
            else if (how === "outside")
                document.body.dispatchEvent(
                    new PointerEvent("pointerdown", { bubbles: true, cancelable: true }),
                );
            else if (how === "button")
                (plate.querySelector('[data-slot="dialog-close"]') as HTMLElement).click();
            else live.value = null;
            await nextTick();
        },
    };
}

const plate = () => document.querySelector(".held-plate") as HTMLElement | null;
let current: VueWrapper | null = null;

afterEach(() => {
    try {
        current?.unmount();
    } catch {
        /* a portal torn down mid-exit */
    }
    current = null;
});

describe("a host that renders from the live value", () => {
    it("loses the plate in the close's own tick, so no exit plays", async () => {
        const t = host(DialogContent as Component, {}, false);
        current = t.wrapper;
        await t.open();
        expect(plate()).not.toBeNull();
        await t.close("pop");
        expect(plate()).toBeNull();
    });
});

describe.each([
    ["DialogContent", DialogContent, {}],
    ["SheetContent at detents [1]", SheetContent, { side: "bottom", detents: [1] }],
] as const)("%s held until leave-finished", (_name, Content, contentProps) => {
    it.each(["escape", "outside", "button", "pop"] as const)(
        "plays its exit and announces its end once, closed by %s",
        async (how) => {
            const t = host(Content as Component, contentProps);
            current = t.wrapper;
            await t.open();
            expect(plate()).not.toBeNull();
            // The plate enters before it is closed (its clock is the wall clock's), and reka
            // arms its outside press a task after the open.
            await new Promise((resolve) => setTimeout(resolve, 250));

            await t.close(how);
            // The close's own tick: the plate is still in the page, closing, and inert.
            const closing = plate();
            expect(closing).not.toBeNull();
            expect(closing!.hasAttribute("inert")).toBe(true);
            expect(t.left).not.toHaveBeenCalled();

            // Its exit runs, it announces the end once, and the host lets it go.
            await vi.waitFor(() => expect(t.left).toHaveBeenCalledTimes(1), { timeout: 3000 });
            await nextTick();
            expect(t.held.value).toBeNull();
            expect(plate()).toBeNull();
            expect(t.left).toHaveBeenCalledTimes(1);
        },
    );
});
