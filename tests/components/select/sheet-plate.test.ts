// Below 30rem the Select listbox takes the firm plate (`data-plate="firm"`: the overlay
// rung's glass, firmed toward the card) in either form: a long list rises from the
// viewport foot at full width (the sheet form), and a short one opens at its trigger, over
// whatever ground the page has there. Above 30rem the anchored form keeps the floating
// plate. A DropdownMenu a dock opened covers the page the same way below 30rem, so the
// register stamps the firm plate from the dock stamp and the width. Neither is the opaque
// surface rung, and the content carries no `surface` prop (public-contracts.test-d.ts).
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { GlassDock } from "@glass/components/dock";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const mounted: { unmount(): void }[] = [];
afterEach(() => {
    for (const w of mounted.splice(0)) w.unmount();
    vi.restoreAllMocks();
});

async function settle() {
    for (let i = 0; i < 4; i++) await nextTick();
}

// The sheet form is read as the overlay opens, before its content renders, so the plate
// carries its form from its first frame: wait for the open plate, not a clock.
async function openPlate(slot: string) {
    await settle();
    await vi.waitFor(() =>
        expect(document.querySelector(`[data-slot='${slot}'][data-state='open']`)).not.toBeNull(),
    );
    return document.querySelector<HTMLElement>(`[data-slot='${slot}']`);
}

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

/** `n` options: a list of seven or fewer opens at its trigger at any width. */
const items = (n: number) => Array.from({ length: n }, (_, i) => h(SelectItem, { value: String.fromCharCode(97 + i) }, () => `Option ${i + 1}`));

async function openSelect(n = 8) {
    const open = ref(false);
    const Host = defineComponent(() => () =>
        h(Select, { modelValue: "a", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
            h(SelectTrigger, { "aria-label": "Pick" }, () => h(SelectValue)),
            h(SelectContent, {}, () => items(n)),
        ]),
    );
    mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
    await settle();
    open.value = true;
    return openPlate("select-content");
}

describe("below 30rem a Select takes the firm plate in either form", () => {
    it("below 30rem the sheet-form plate is the firm plate", async () => {
        narrow(true);
        const plate = await openSelect();
        expect(plate).not.toBeNull();
        expect(plate!.getAttribute("data-form")).toBe("sheet");
        expect(plate!.getAttribute("data-plate")).toBe("firm");
        expect(plate!.hasAttribute("data-surface")).toBe(false);
    });

    it("below 30rem a short list, seven options or fewer, opens at its trigger on the firm plate", async () => {
        narrow(true);
        const plate = await openSelect(7);
        expect(plate).not.toBeNull();
        expect(plate!.hasAttribute("data-form")).toBe(false);
        expect(plate!.getAttribute("data-plate")).toBe("firm");
        expect(plate!.hasAttribute("data-surface")).toBe(false);
    });

    it("above 30rem the anchored plate keeps the glass rung (no surface stamp)", async () => {
        narrow(false);
        const plate = await openSelect();
        expect(plate).not.toBeNull();
        expect(plate!.hasAttribute("data-form")).toBe(false);
        expect(plate!.hasAttribute("data-plate")).toBe(false);
        expect(plate!.hasAttribute("data-surface")).toBe(false);
    });
});

async function openMenu(inDock: boolean) {
    const open = ref(false);
    const menu = () =>
        h(DropdownMenu, { open: open.value, modal: false, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
            h(DropdownMenuTrigger, { "aria-label": "More" }, () => "M"),
            h(DropdownMenuContent, {}, () => [h(DropdownMenuItem, {}, () => "One")]),
        ]);
    const Host = defineComponent(() => () =>
        h("div", null, [inDock ? h(GlassDock, null, { default: () => [menu()] }) : menu()]),
    );
    mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } }));
    await settle();
    open.value = true;
    return openPlate("menu-content");
}

describe("a dock menu at sheet width takes the firm plate", () => {
    it("below 30rem a menu a dock opened is the firm plate", async () => {
        narrow(true);
        const plate = await openMenu(true);
        expect(plate).not.toBeNull();
        expect(plate!.hasAttribute("data-glass-dock-portal")).toBe(true);
        // It grows from its trigger, so the glass is a layer of its own in it.
        expect(plate!.querySelector(".grow-glass")!.getAttribute("data-plate")).toBe("firm");
        expect(plate!.hasAttribute("data-surface")).toBe(false);
    });

    it("above 30rem a dock menu keeps the glass rung", async () => {
        narrow(false);
        const plate = await openMenu(true);
        expect(plate).not.toBeNull();
        expect(plate!.querySelector(".grow-glass")!.hasAttribute("data-plate")).toBe(false);
    });

    it("below 30rem a menu outside a dock keeps the glass rung", async () => {
        narrow(true);
        const plate = await openMenu(false);
        expect(plate).not.toBeNull();
        expect(plate!.hasAttribute("data-plate")).toBe(false);
    });
});

describe("the Select sheet form opens without the hover scroll buttons", () => {
    async function scrollButtons(phone: boolean) {
        narrow(phone);
        const open = ref(false);
        const Host = defineComponent(() => () =>
            h(Select, { modelValue: "a", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                h(SelectTrigger, { "aria-label": "Pick" }, () => h(SelectValue)),
                h(SelectContent, {}, () => items(8)),
            ]),
        );
        // A stub renders whether or not the list overflows, which jsdom cannot lay out.
        mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false, SelectScrollButton: true } } }));
        await settle();
        open.value = true;
        await openPlate("select-content");
        return document.querySelectorAll("select-scroll-button-stub").length;
    }

    it("renders none in the sheet form and both in the anchored form", async () => {
        expect(await scrollButtons(true)).toBe(0);
        for (const w of mounted.splice(0)) w.unmount();
        expect(await scrollButtons(false)).toBe(2);
    });
});
