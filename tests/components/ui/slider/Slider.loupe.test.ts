/**
 * A held Slider mounts no lens and no frost, with or without `loupe`, and is never
 * raised over the page by an inline z-index. `loupe` does nothing: the expanded view is
 * the held view, and its body floats in the top layer.
 */
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "@glass/components/slider";

async function grasp(props: Record<string, unknown>) {
    const wrapper = mount(Slider, {
        props: { modelValue: [40], "aria-label": "Grasp", ...props },
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
    const root = wrapper.element as HTMLElement;
    root.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 1 }));
    await nextTick();
    await nextTick();
    return { wrapper, root };
}

const count = (selector: string) => document.querySelectorAll(selector).length;

afterEach(() => {
    window.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 1 }));
    document.body.innerHTML = "";
});

describe("Slider · no lens", () => {
    for (const [name, props] of [
        ["by default", {}],
        ["with loupe", { loupe: true }],
        ["with loupe, vertical", { loupe: true, orientation: "vertical" }],
    ] as const) {
        it(`${name}: a grasp mounts no lens and no frost, and the root is not raised`, async () => {
            const { wrapper, root } = await grasp(props);
            expect(root.getAttribute("data-held")).toBe("true");
            expect(count(".glass-loupe")).toBe(0);
            expect(count(".glass-focus-veil")).toBe(0);
            expect(root.hasAttribute("data-focus-veil")).toBe(false);
            expect(root.style.zIndex).toBe("");
            expect(root.hasAttribute("loupe")).toBe(false);
            expect(root.hasAttribute("data-expand")).toBe(true);
            wrapper.unmount();
        });
    }
});
