/**
 * The touch outside (`_shared/overlay/outside.ts`): the input a surface opens under
 * decides whether it holds the page and lays its outside layer, never the width.
 */
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { useOverlayOutside } from "@glass/components/_shared/overlay";

function stubPointer(coarse: boolean): void {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (query: string) =>
            ({
                matches: query === "(pointer: coarse)" ? coarse : false,
                media: query,
                addEventListener: () => {},
                removeEventListener: () => {},
            }) as unknown as MediaQueryList,
    );
}

function lastPress(pointerType: string): void {
    document.dispatchEvent(new PointerEvent("pointerdown", { pointerType, bubbles: true }));
}

function surface(modal = false) {
    const open = ref(false);
    let state!: ReturnType<typeof useOverlayOutside>;
    const wrapper = mount(
        defineComponent({
            setup() {
                state = useOverlayOutside(
                    () => open.value,
                    () => modal,
                );
                return () => h("div");
            },
        }),
    );
    return { open, state: () => state, wrapper };
}

describe("useOverlayOutside (the input decides)", () => {
    beforeEach(() => {
        document.documentElement.style.overflow = "";
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("holds nothing when a mouse opened it on a fine pointer, at any width", async () => {
        stubPointer(false);
        const { open, state } = surface();
        lastPress("mouse");
        open.value = true;
        await nextTick();
        expect(state().layer.value).toBe(false);
        expect(state().held.value).toBe(false);
        expect(document.documentElement.style.overflow).toBe("");
    });

    it("holds the page and lays the layer when a touch opened it, and lets go on close", async () => {
        stubPointer(false);
        const { open, state } = surface();
        lastPress("touch");
        open.value = true;
        await nextTick();
        expect(state().layer.value).toBe(true);
        expect(document.documentElement.style.overflow).toBe("hidden");
        open.value = false;
        await nextTick();
        expect(state().layer.value).toBe(false);
        expect(document.documentElement.style.overflow).toBe("");
    });

    it("holds the page on a coarse primary pointer whatever pressed last", async () => {
        stubPointer(true);
        const { open, state } = surface();
        lastPress("mouse");
        open.value = true;
        await nextTick();
        expect(state().held.value).toBe(true);
        expect(document.documentElement.style.overflow).toBe("hidden");
        open.value = false;
        await nextTick();
    });

    it("lays the layer for a modal surface and leaves its hold to reka", async () => {
        stubPointer(false);
        const { open, state } = surface(true);
        lastPress("touch");
        open.value = true;
        await nextTick();
        expect(state().layer.value).toBe(true);
        expect(state().held.value).toBe(false);
        expect(document.documentElement.style.overflow).toBe("");
        open.value = false;
        await nextTick();
    });

    it("reads the input once, as the surface opens", async () => {
        stubPointer(false);
        const { open, state } = surface();
        lastPress("mouse");
        open.value = true;
        await nextTick();
        lastPress("touch");
        await nextTick();
        expect(state().held.value).toBe(false);
        open.value = false;
        await nextTick();
    });
});
