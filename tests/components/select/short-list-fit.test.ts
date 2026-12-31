// Below 30rem a short list opens at its trigger where one side of the screen holds the whole of
// it, and in the sheet where neither does. In a frame it stays at its trigger.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

/** An 844px screen, the trigger's top at `at`, and a list `tall` px tall. */
async function openAt(at: number, tall: number, { narrow = true, framed = false, n = 4 } = {}) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (query: string) =>
            ({
                matches: query === "(width < 30rem)" && narrow,
                media: query,
                addEventListener: () => {},
                removeEventListener: () => {},
            }) as unknown as MediaQueryList,
    );
    if (framed) vi.spyOn(window, "top", "get").mockReturnValue({} as Window);
    vi.stubGlobal("innerHeight", 844);
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(tall);
    const open = ref(false);
    const Host = defineComponent(() => () =>
        h(Select, { modelValue: "o0", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
            h(SelectTrigger, { "aria-label": "Show" }, () => h(SelectValue)),
            h(SelectContent, {}, () =>
                Array.from({ length: n }, (_, i) => h(SelectItem, { value: `o${i}` }, () => `Option ${i}`)),
            ),
        ]),
    );
    const host = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
    mounted.push(host);
    for (let i = 0; i < 4; i++) await nextTick();
    host.get("button").element.getBoundingClientRect = () => new DOMRect(16, at, 200, 50);
    open.value = true;
    await nextTick();
    const plate = document.querySelector<HTMLElement>("[data-slot='select-content']")!;
    await nextTick();
    return plate;
}

describe("a short Select below 30rem", () => {
    // A trigger from 400 to 450 has 374 px below it and 380 above, once the edge and the gap are off.
    it.each([
        ["fits above and not below", 376, undefined],
        ["fits on neither side", 400, "sheet"],
    ])("%s", async (_, tall, form) => {
        const plate = await openAt(400, tall as number);
        expect(plate.dataset.form).toBe(form);
    });

    it("stands at the foot of the screen in the sheet, whichever half its trigger is in", async () => {
        const plate = await openAt(500, 600);
        expect(plate.dataset.form).toBe("sheet");
        expect(plate.hasAttribute("data-seated")).toBe(false);
        expect(plate.querySelector("[data-slot='select-name']")?.textContent?.trim()).toBe("Show");
    });

    it("leaves a long list's sheet clear of its trigger", async () => {
        const plate = await openAt(500, 600, { n: 8 });
        expect(plate.hasAttribute("data-seated")).toBe(true);
    });

    it("stays at its trigger in a frame, and above 30rem", async () => {
        expect((await openAt(400, 600, { framed: true })).dataset.form).toBeUndefined();
        for (const w of mounted.splice(0)) w.unmount();
        vi.restoreAllMocks();
        expect((await openAt(400, 600, { narrow: false })).dataset.form).toBeUndefined();
    });
});
