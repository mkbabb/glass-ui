// Round 2's critic page. `w.mount(scene)`, `w.s` the open states.
import "./app.css";
import { createApp, h, reactive } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { ExpandableContainer } from "@glass/components/expandable-container";
const s = reactive<Record<string, boolean>>({ dlg: false, sheet: false, ec: false, sel: false, menu: false, tip: false, pop: false });
const bind = (k: string) => ({ open: s[k], "onUpdate:open": (v: boolean) => (s[k] = v) });
const btn = (p: string) => h("button", { type: "button", "data-p": p, class: "border rounded px-3 py-2" }, p);
const live = () => h(Dialog, { ...bind("sheet"), modal: false }, () => [h(DialogTrigger, { asChild: true }, () => btn("sheett")), h(SheetContent, { "data-p": "sheet", side: "right" }, () => [h(DialogTitle, null, () => "Live"), btn("sheetin")])]);
const parts = () => [
    h(Select, { ...bind("sel"), defaultValue: "v1" }, () => [h(SelectTrigger, { "data-p": "selt", class: "w-40", "aria-label": "A choice" }, () => h(SelectValue)), h(SelectContent, { "data-p": "sel" }, () => Array.from({ length: 8 }, (_, i) => h(SelectItem, { value: `v${i}` }, () => `Row ${i}`)))]),
    h(DropdownMenu, bind("menu"), () => [h(DropdownMenuTrigger, { asChild: true }, () => btn("menut")), h(DropdownMenuContent, { "data-p": "menu" }, () => Array.from({ length: 8 }, (_, i) => h(DropdownMenuItem, null, () => `Item ${i}`)))]),
    h(Tooltip, bind("tip"), () => [h(TooltipTrigger, { asChild: true }, () => btn("tipt")), h(TooltipContent, { "data-p": "tip" }, () => "A hint of a few words")]),
    h(Popover, bind("pop"), () => [h(PopoverTrigger, { asChild: true }, () => btn("popt")), h(PopoverContent, { "data-p": "pop", ariaLabel: "p" }, () => Array.from({ length: 6 }, (_, i) => h("p", null, `Line ${i} of a panel`)))]),
];
const scenes: Record<string, () => any> = {
    figure: () => h("div", { style: "width:320px;height:160px" }, h(ExpandableContainer, { ...bind("ec"), "data-p": "ec" }, { default: () => h("div", { class: "bg-card p-8", style: "height:100%" }, [h("p", { "data-p": "fig" }, "A figure"), live()]) })),
    dialog: () => h(Dialog, bind("dlg"), () => [h(DialogTrigger, { asChild: true }, () => btn("dlgt")), h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "A dialog"), h("p", { "data-p": "dlgp" }, "Text"), live()])]),
    page: () => live(),
    auto: () => h(Dialog, bind("dlg"), () => [h(DialogTrigger, { asChild: true }, () => btn("dlgt")), h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "A dialog"), h("p", null, "Text"), h("input", { "data-p": "field", autofocus: true })])]),
    kept: () => h(Dialog, { ...bind("dlg"), unmountOnHide: false }, () => [h(DialogTrigger, { asChild: true }, () => btn("dlgt")), h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "A dialog"), btn("dlgin")])]),
    tall: () => h(Dialog, bind("dlg"), () => [h(DialogTrigger, { asChild: true }, () => btn("dlgt")), h(DialogContent, { "data-p": "dlg" }, () => [h(DialogTitle, null, () => "A dialog"), ...Array.from({ length: 60 }, (_, i) => h("p", null, `Line ${i}`))])]),
    parts,
};
const q = (p: string) => document.querySelector(`[data-p="${p}"]`) as HTMLElement | null;
(window as any).w = { s, q, mount(scene: string, box?: string) {
    let host: HTMLElement = document.createElement("div"); host.style.padding = "40px"; document.body.append(host);
    if (box) { const b = document.createElement(box === "dialog" ? "dialog" : "div"); b.dataset.p = "box"; b.style.cssText = "width:560px;height:140px;margin:80px 0 0 80px;padding:16px;inset:0 auto auto 0"; document.body.append(b);
        if (box === "dialog") (b as HTMLDialogElement).showModal(); else { b.setAttribute("popover", "manual"); b.showPopover(); }
        host = document.createElement("div"); host.style.cssText = "display:flex;gap:12px"; b.append(host); }
    createApp({ setup: () => () => h(TooltipProvider, { delayDuration: 0 }, () => scenes[scene]!()) }).mount(host);
},
    /** How much of `p` a reader sees: the share of a grid of points on it that land on it. */
    seen(p: string) { const el = q(p); if (!el) return null; const was = document.createElement("style"); was.textContent = "*{pointer-events:auto!important}"; document.head.append(was);
        const r = el.getBoundingClientRect(); let n = 0, k = 0; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const x = r.left + ((i + 0.5) / 12) * r.width, y = r.top + ((j + 0.5) / 12) * r.height; k++; const at = document.elementFromPoint(x, y); if (at && (el === at || el.contains(at))) n++; }
        was.remove(); return { share: Math.round((100 * n) / k), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), scroll: el.scrollHeight, room: getComputedStyle(el).getPropertyValue("--reka-popper-available-height") }; },
};
