// A Select's phone sheet says which field it sets: the trigger's own name, over the list,
// naming the listbox. The anchored form has its label beside it and adds no line.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, type VNode } from "vue";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
    vi.restoreAllMocks();
});

function narrow(matches: boolean) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (query: string) =>
            ({
                matches: query === "(width < 30rem)" ? matches : false,
                media: query,
                onchange: null,
                addEventListener: () => {},
                removeEventListener: () => {},
                addListener: () => {},
                removeListener: () => {},
                dispatchEvent: () => false,
            }) as unknown as MediaQueryList,
    );
}

async function openWith(trigger: () => VNode, before: () => VNode[] = () => []) {
    const open = ref(false);
    const Host = defineComponent(() => () => [
        ...before(),
        h(Select, { modelValue: "a", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
            trigger(),
            h(SelectContent, {}, () => [
                h(SelectItem, { value: "a" }, () => "Linear"),
                h(SelectItem, { value: "b" }, () => "Spring"),
                // Eight options: a list of seven or fewer opens at its trigger.
                ...["c", "d", "e", "f", "g", "h"].map((v) => h(SelectItem, { value: v }, () => v)),
            ]),
        ]),
    ]);
    mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
    for (let i = 0; i < 3; i++) await nextTick();
    open.value = true;
    await vi.waitFor(() => expect(document.querySelector("[data-slot='select-content']")).not.toBeNull());
    for (let i = 0; i < 3; i++) await nextTick();
    return document.querySelector<HTMLElement>("[data-slot='select-content']")!;
}

describe("a Select's phone sheet names its field", () => {
    it("from the trigger's aria-label", async () => {
        narrow(true);
        const plate = await openWith(() => h(SelectTrigger, { "aria-label": "Easing" }, () => h(SelectValue)));
        const line = plate.querySelector<HTMLElement>("[data-slot='select-name']");
        expect(line?.textContent?.trim()).toBe("Easing");
        expect(plate.getAttribute("aria-labelledby")).toBe(line!.id);
    });

    it("from a label for the trigger", async () => {
        narrow(true);
        const plate = await openWith(
            () => h(SelectTrigger, { id: "curve-field" }, () => h(SelectValue)),
            () => [h("label", { for: "curve-field" }, "Curve")],
        );
        expect(plate.querySelector("[data-slot='select-name']")?.textContent?.trim()).toBe("Curve");
    });

    it("adds no line to the anchored form", async () => {
        narrow(false);
        const plate = await openWith(() => h(SelectTrigger, { "aria-label": "Easing" }, () => h(SelectValue)));
        expect(plate.querySelector("[data-slot='select-name']")).toBeNull();
        expect(plate.hasAttribute("aria-labelledby")).toBe(false);
    });
});
