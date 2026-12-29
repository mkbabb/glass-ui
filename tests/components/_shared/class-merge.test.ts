import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick, type Component, type VNode } from "vue";
import * as A from "@glass/components/accordion";
import { cn } from "@glass/components/_shared/class-names";
import * as Car from "@glass/components/carousel";
import { Chip } from "@glass/components/chip";
import * as Col from "@glass/components/collapsible";
import * as Cmd from "@glass/components/command";
import { DataTable } from "@glass/components/data-table";
import * as D from "@glass/components/dialog";
import * as M from "@glass/components/menu";
import { NumberField, NumberFieldStep } from "@glass/components/number-field";
import { Popover, PopoverContent } from "@glass/components/popover";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import * as S from "@glass/components/select";
import { SheetContent } from "@glass/components/sheet";
import { SegmentedTabs } from "@glass/components/tabs";
import * as T from "@glass/components/toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

/* A site's class on a glass part: a shorthand after a longhand of its family wins, and a
   longhand after the shorthand still refines it. */
describe("cn: a shorthand covers the longhands before it", () => {
    it.each([
        ["px-2 p-4", "p-4"],
        ["pt-1 pe-2 p-4", "p-4"],
        ["pl-1 pr-1 px-4", "px-4"],
        ["pt-1 pb-1 py-4", "py-4"],
        ["mx-auto -mt-2 m-0", "m-0"],
        ["mr-1 mx-2", "mx-2"],
        ["mt-1 my-2", "my-2"],
        ["gap-x-1 gap-y-2 gap-3", "gap-3"],
        ["w-4 h-6 size-8", "size-8"],
        ["overflow-y-auto overflow-hidden", "overflow-hidden"],
        ["rounded-t-none rounded-bl-sm rounded-card", "rounded-card"],
        ["rounded-tl-none rounded-br-sm rounded-t-lg", "rounded-br-sm rounded-t-lg"],
        ["rounded-es-none rounded-s-lg", "rounded-s-lg"],
        ["pbs-1 mbe-1 p-2 m-2", "p-2 m-2"],
        ["border-t-0 border", "border"],
        ["border-b-2 border-0", "border-0"],
        ["border-l-2 border-r border-x-4", "border-x-4"],
        ["border-t-red-500 border-red-600", "border-red-600"],
        // A site's class for a state replaces the part's for that state.
        ["aria-invalid:border-(--destructive) aria-invalid:border-border", "aria-invalid:border-border"],
        ["border-t-border border-border/60 border-[var(--edge)]", "border-[var(--edge)]"],
        ["top-1 inset-0", "inset-0"],
        ["inset-x-1 -start-2 inset-0", "inset-0"],
        ["left-1/2 right-auto inset-x-0", "inset-x-0"],
        ["shrink-0 flex-1", "flex-1"],
        ["grow basis-4 flex-auto", "flex-auto"],
        ["leading-6 text-sm/5", "text-sm/5"],
        ["translate-x-1 -translate-y-1/2 translate-1", "translate-1"],
        ["-translate-x-1/2 translate-none", "translate-none"],
        ["scroll-mt-1 scroll-m-1", "scroll-m-1"],
        ["scroll-pl-1 scroll-px-2", "scroll-px-2"],
        ["overscroll-y-none overscroll-none", "overscroll-none"],
        ["block overflow-auto line-clamp-2", "line-clamp-2"],
        ["md:px-2 md:p-4", "md:p-4"],
        ["!px-2 !p-4", "!p-4"],
        ["px-2! p-4!", "p-4!"],
        ["!leading-6 !leading-4", "!leading-4"],
        ["!top-1 top-2 !top-3", "!top-3"],
        ["!shrink-0 shrink grow flex-1", "!shrink-0 flex-1"],
        ["shrink-0! flex-1!", "flex-1!"],
        ["px-2 !p-4", "!p-4"],
        ["text-sm text-lg!", "text-lg!"],
    ])("%s gives %s", (given, want) => expect(cn(given)).toBe(want));

    it.each([
        "p-4 px-2",
        "px-4 pl-2",
        "m-0 mt-2",
        "gap-3 gap-x-1",
        "size-8 w-4",
        "overflow-hidden overflow-y-auto",
        "rounded-card rounded-t-none",
        "border border-t-0",
        "border-t border-b",
        "border-2 border-red-500",
        "border-b-2 border-red-500",
        "inset-0 top-1",
        "flex-1 shrink-0",
        "flex flex-1",
        "text-lg leading-6",
        "leading-6 text-lg",
        "leading-none text-body",
        "translate-1 translate-x-2",
        "border-red-500 border-spacing-1",
        "border-2 border-dashed border-border",
        "border-border border-[calc(1px+1px)] border-(length:--edge)",
        "aria-invalid:border-(--destructive) focus-visible:border-border",
        "top-bar top-left left-pane",
        "px-2 md:p-4",
        "hover:px-2 p-4",
        "px-2 m-4",
        "!px-2 p-4",
        "!px-2 px-4",
        "px-2! px-4",
        "!leading-6 leading-4",
        "!top-1 top-2",
        "!top-1 inset-0",
        "!shrink-0 shrink",
        "!shrink-0 flex-1",
        "md:!border-t-0 md:border",
        "text-red-500 text-lg!",
        "px-2 pt-1",
        "ps-7 pe-2 px-2.5",
    ])("%s keeps both", (given) => expect(cn(given)).toBe(given));
});

const C = "px-2 p-4";
const on = (part: unknown, props: Record<string, unknown> = {}, slot?: () => unknown): VNode =>
    h(part as Component, { class: C, ...props }, slot ? { default: slot } : undefined);
/** Every element that took the class, by its class list. */
const taken = () =>
    [...document.querySelectorAll('[class*="p-4"], [class*="px-2"]')].map((el) => [...el.classList]);

afterEach(() => {
    document.body.innerHTML = "";
});

/** Parts that stand alone, each mounted with the class. The canvas parts draw nothing here. */
const modules = import.meta.glob<Record<string, unknown>>("@glass/components/*/index.ts", { eager: true });
const NEEDS_A_HOST =
    /^(Accordion.*|Carousel.+|Collapsible.+|Command.+|DeckStage|Dialog.*|DropdownMenu.+|NumberFieldStep|Popover.*|RadioGroupItem|Select.*|Sheet.*|SegmentedTabs|DataTable|Toast.*|Tooltip.*|Constellation)$/;
/** Their class goes to the element as it was written; glass adds nothing of its own beside it that it could meet. */
const PASSES_ON = /^(Checkbox|Progress|Slider)$/;
const alone = Object.values(modules).flatMap((m) =>
    Object.entries(m).filter(
        ([name, c]) =>
            /^[A-Z]/.test(name) &&
            !NEEDS_A_HOST.test(name) &&
            !PASSES_ON.test(name) &&
            typeof c === "object" &&
            c !== null &&
            Object.keys((c as { props?: object }).props ?? {}).includes("class"),
    ),
);

describe("every part that merges a class", () => {
    it.each([...new Map(alone)])("%s", (_name, part) => {
        const wrapper = mount(part as Component, { props: { class: C } as never, attachTo: document.body });
        const lists = taken();
        expect(lists.some((list) => list.includes("p-4"))).toBe(true);
        expect(lists.filter((list) => list.includes("px-2") && list.includes("p-4"))).toEqual([]);
        wrapper.unmount();
    });

    const hosted: Record<string, [number, () => VNode]> = {
        Accordion: [4, () => on(A.Accordion, { type: "single", modelValue: "a" }, () => on(A.AccordionItem, { value: "a" }, () => [on(A.AccordionTrigger, {}, () => "t"), on(A.AccordionContent, {}, () => "c")]))],
        Collapsible: [3, () => on(Col.Collapsible, { open: true }, () => [on(Col.CollapsibleTrigger, {}, () => "t"), on(Col.CollapsibleContent, {}, () => "c")])],
        Carousel: [4, () => on(Car.Carousel, {}, () => [on(Car.CarouselContent, {}, () => on(Car.CarouselItem, {}, () => "1")), on(Car.CarouselPager)])],
        Command: [5, () => on(Cmd.Command, {}, () => [on(Cmd.CommandInput), on(Cmd.CommandList, {}, () => on(Cmd.CommandGroup, { heading: "g" }, () => on(Cmd.CommandItem, { value: "a" }, () => "a")))])],
        Dialog: [3, () => h(D.Dialog, { open: true }, () => on(D.DialogContent, {}, () => [on(D.DialogTitle, {}, () => "t"), on(D.DialogDescription, {}, () => "d")]))],
        Sheet: [1, () => h(D.Dialog, { open: true }, () => on(SheetContent, {}, () => h(D.DialogTitle, () => "t")))],
        Menu: [9, () => h(M.DropdownMenu, { open: true, modal: false }, () => [on(M.DropdownMenuTrigger, {}, () => "t"), on(M.DropdownMenuContent, {}, () => [on(M.DropdownMenuLabel, {}, () => "l"), on(M.DropdownMenuGroup, {}, () => on(M.DropdownMenuItem, {}, () => "i")), on(M.DropdownMenuCheckboxItem, { modelValue: true }, () => "c"), on(M.DropdownMenuSeparator), on(M.DropdownMenuRadioGroup, { modelValue: "a" }, () => on(M.DropdownMenuRadioItem, { value: "a" }, () => "r"))])])],
        Select: [3, () => h(S.Select, { open: true, modelValue: "a" }, () => [on(S.SelectTrigger, {}, () => "t"), on(S.SelectContent, {}, () => on(S.SelectItem, { value: "a" }, () => "a"))])],
        Popover: [1, () => h(Popover, { open: true }, () => on(PopoverContent, {}, () => "c"))],
        Tooltip: [1, () => h(TooltipProvider, () => h(Tooltip, { open: true }, () => [h(TooltipTrigger, () => "t"), on(TooltipContent, {}, () => "c")]))],
        RadioGroupItem: [2, () => on(RadioGroup, { modelValue: "a" }, () => on(RadioGroupItem, { value: "a" }))],
        NumberFieldStep: [2, () => on(NumberField, {}, () => on(NumberFieldStep, { direction: "up" }))],
        SegmentedTabs: [1, () => on(SegmentedTabs, { modelValue: "a", options: [{ value: "a", label: "A" }] })],
        DataTable: [1, () => on(DataTable, { rows: [{ _id: 1, n: "a" }], columns: [{ key: "n", label: "N" }] })],
    };
    it.each(Object.entries(hosted))("%s and its parts", async (_name, [count, tree]) => {
        const wrapper = mount(
            { render: tree },
            { attachTo: document.body, global: { stubs: { teleport: false } } },
        );
        // An overlay's content teleports a few turns after its root opens.
        for (let turn = 0; turn < 20 && taken().length < count; turn += 1) {
            await new Promise((resolve) => setTimeout(resolve, 5));
        }
        const lists = taken();
        expect(lists.filter((list) => list.includes("p-4")).length).toBeGreaterThanOrEqual(count);
        expect(lists.filter((list) => list.includes("px-2") && list.includes("p-4"))).toEqual([]);
        wrapper.unmount();
    });

    it("a site's flex reaches a toast's action, which holds its own shrink", async () => {
        const wrapper = mount(T.Toaster, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const handle = T.toast({ title: "t", action: h(T.ToastAction, { altText: "a", class: "flex-1" }, () => "a") });
        await nextTick();
        const list = [...(document.querySelector(".flex-1")?.classList ?? [])];
        expect(list).toContain("flex-1");
        expect(list).not.toContain("shrink-0");
        handle.dismiss();
        wrapper.unmount();
    });

    it("a part's own longhand gives way to a site's shorthand", () => {
        const wrapper = mount(Chip, { props: { class: "p-0" }, slots: { default: "a" } });
        const list = [...wrapper.element.classList];
        expect(list).toContain("p-0");
        expect(list.filter((name) => /^p[xy]-/.test(name))).toEqual([]);
    });
});
