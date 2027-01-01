// A site's unit tests run in a DOM with no Web Animations: no `animate`, no `getAnimations`, no
// `document.timeline`, and in jsdom no `matchMedia`, no `CSS` and no box for a range either. A
// surface that grows opens and closes there with no motion, and throws nothing.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref, type Ref, type VNode } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const missing: [object, string][] = [
    [HTMLElement.prototype, "animate"],
    [HTMLElement.prototype, "getAnimations"],
    [Element.prototype, "animate"],
    [Element.prototype, "getAnimations"],
    [document, "timeline"],
    [Range.prototype, "getBoundingClientRect"],
];
let kept: [object, string, PropertyDescriptor | undefined][] = [];
const thrown = vi.fn();
let page: { unmount(): void } | undefined;
beforeEach(() => {
    kept = missing.map(([on, name]) => [on, name, Object.getOwnPropertyDescriptor(on, name)]);
    for (const [on, name] of missing) Object.defineProperty(on, name, { configurable: true, writable: true, value: undefined });
    vi.stubGlobal("matchMedia", undefined);
    vi.stubGlobal("CSS", undefined);
    process.on("unhandledRejection", thrown);
});
afterEach(() => {
    page?.unmount();
    for (const [on, name, was] of kept) was ? Object.defineProperty(on, name, was) : delete (on as Record<string, unknown>)[name];
    vi.unstubAllGlobals();
    process.off("unhandledRejection", thrown);
});

type Root = { open: boolean };
const parts: Record<string, [slot: string, render: (root: Root, grow: object) => unknown]> = {
    popover: ["popover-content", (root, grow) => h(Popover, { ...root, ...grow }, () => [h(PopoverTrigger, () => "Open"), h(PopoverContent, () => h("p", "Words"))])],
    menu: ["menu-content", (root, grow) => h(DropdownMenu, { ...root, ...grow }, () => [h(DropdownMenuTrigger, () => "Open"), h(DropdownMenuContent, () => h(DropdownMenuItem, () => "Print"))])],
    select: ["select-content", (root, grow) => h(Select, { ...root, ...grow, modelValue: "a" }, () => [h(SelectTrigger, { "aria-label": "Year" }, () => h(SelectValue)), h(SelectContent, () => h(SelectItem, { value: "a" }, () => "A"))])],
    dialog: ["dialog-content", (root, grow) => h(Dialog, { ...root, ...grow }, () => [h(DialogTrigger, () => "Open"), h(DialogContent, () => h(DialogTitle, () => "Words"))])],
};
const box = () => new DOMRect(10, 10, 80, 40);
const cells = Object.keys(parts).flatMap((part): [string, string, object][] => [
    [part, "grow", { grow: true }],
    ...(part === "select" ? [] : ([[part, "an origin", { origin: box }], [part, "a null origin", { origin: null }]] as [string, string, object][])),
]);

describe("with no Web Animations", () => {
    it.each(cells)("a %s with %s opens and closes", async (part, _name, grow) => {
        const [slot, render] = parts[part]!;
        const open: Ref<boolean> = ref(false);
        const errorHandler = vi.fn();
        const Host = defineComponent(() => () => h("main", [render({ open: open.value }, grow) as VNode]));
        page = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false }, config: { errorHandler } },
        });
        const plate = () => document.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
        for (let round = 0; round < 2; round++) {
            open.value = true;
            await vi.waitFor(() => expect(plate()).not.toBeNull());
            // Past the frame it sets out in.
            await new Promise((done) => setTimeout(done, 40));
            expect(plate()!.querySelector("[data-waits]") ?? plate()!.closest("[data-waits]")).toBeNull();
            expect(plate()!.style.visibility).not.toBe("hidden");
            open.value = false;
            await nextTick();
            await vi.waitFor(() => expect(plate()).toBeNull());
            expect(document.querySelector("[data-grow-lent]")).toBeNull();
        }
        expect(errorHandler).not.toHaveBeenCalled();
        expect(thrown).not.toHaveBeenCalled();
    });
});
