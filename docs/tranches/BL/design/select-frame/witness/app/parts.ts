// The other parts in the same figure. ?part=
import "./app.css";
import { createApp, h, ref } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogDescription } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { GlassDock, DockControl } from "@glass/components/dock";
import { Toaster, toast } from "@glass/components/toast";
const p = new URLSearchParams(location.search), part = p.get("part"), y = +(p.get("y") ?? 157);
const open = ref(false), rows = (n: number) => Array.from({ length: n }, (_, i) => h("p", { style: "margin:0;height:44px" }, `Line ${i}`));
const at = { style: `position:absolute;left:16px;top:${y}px;height:40px`, id: "t" };
const title = () => [h(DialogTitle, null, () => "A title"), h(DialogDescription, null, () => "What it holds")];
const S: Record<string, () => any> = {
    dialog: () => h(Dialog, null, () => [h(DialogTrigger, at, () => "Open"), h(DialogContent as any, { "data-it": "" }, () => [...title(), ...rows(5)])]),
    sheet: () => h(Dialog, null, () => [h(DialogTrigger, at, () => "Open"), h(SheetContent as any, { side: "bottom", "data-it": "" }, () => [...title(), ...rows(5)])]),
    command: () => [h("button", { ...at, onClick: () => (open.value = true) }, "Open"), h(CommandDialog as any, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [h(CommandInput as any, { placeholder: "Find" }), h(CommandList as any, null, () => Array.from({ length: 30 }, (_, i) => h(CommandItem as any, { value: `c${i}` }, () => `Command ${i}`)))])],
    menu: () => h(DropdownMenu, null, () => [h("div", at, h(DropdownMenuTrigger as any, { style: "height:40px" }, () => "Open")), h(DropdownMenuContent as any, null, () => Array.from({ length: 13 }, (_, i) => h(DropdownMenuItem as any, null, () => `Item ${i}`)))]),
    popover: () => h(Popover, null, () => [h("div", at, h(PopoverTrigger as any, { style: "height:40px" }, () => "Open")), h(PopoverContent as any, null, () => rows(8))]),
    dock: () => [h("button", at, "Open"), h("div", { style: "position:fixed;bottom:16px;left:50%;translate:-50% 0" }, h(GlassDock as any, { collapse: false }, () => ["A", "B", "C"].map((x) => h(DockControl as any, { "aria-label": x }, () => x))))],
    toast: () => [h("button", { ...at, onClick: () => toast({ title: "Saved", description: "The figure is saved." }) }, "Open"), h(Toaster as any)],
};
createApp(() => S[part!]!()).mount("#app");
const sel: Record<string, string> = { dialog: '[data-slot="dialog-content"]', sheet: '[data-slot="sheet-content"]', command: '[data-slot="dialog-content"]', menu: '[data-slot="menu-content"]', popover: '[data-slot="popover-content"]', dock: ".glass-dock", toast: '[data-slot="toast"]' };
const any = () => document.querySelector(sel[part!]!) ?? document.querySelector('[role="dialog"],[role="menu"],[data-reka-popper-content-wrapper]>*,li[data-state="open"]');
(window as any).w = { read: () => { const r = any()?.getBoundingClientRect(); return r ? { t: r.top, b: r.bottom, slot: (any() as HTMLElement).dataset.slot ?? "" } : null; } };
