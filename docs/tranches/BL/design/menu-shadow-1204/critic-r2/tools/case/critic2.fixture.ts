// Critic round 2: the page critic2.browser.test.ts drives. One surface on its default
// spring (or with `motion="off"`), its trigger, a button beside it in the same tree, a
// button on the page. Every change of the trigger's `aria-expanded` is logged in
// `window.flips` from its oldValue chain, so a close and a reopen inside one press show.
import { createApp, h } from "vue";
import { ConfigProvider } from "reka-ui";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

export type Surface = "menu" | "popover" | "dialog" | "sheet";
export type Where = "page" | "root" | "root-body";

const trigger = { "data-testid": "trigger" };

function surface(kind: Surface, motion?: "off") {
    if (kind === "menu")
        return h(DropdownMenu, null, () => [
            h(DropdownMenuTrigger, trigger, () => "Open"),
            h(DropdownMenuContent, null, () => h(DropdownMenuItem, () => "One")),
        ]);
    if (kind === "popover")
        return h(Popover, null, () => [
            h(PopoverTrigger, trigger, () => "Open"),
            h(PopoverContent, { ariaLabel: "Panel" }, () =>
                h("button", { "data-testid": "inner" }, "Inner"),
            ),
        ]);
    const Content = kind === "dialog" ? DialogContent : SheetContent;
    return h(Dialog, { modal: false }, () => [
        h(DialogTrigger, trigger, () => "Open"),
        h(Content, { motion }, () => h(DialogTitle, () => "Panel")),
    ]);
}

interface Win {
    flips: string[];
    reset: () => void;
    deep: () => string;
}

export function mount(kind: Surface, where: Where, motion?: "off"): void {
    document.body.style.margin = "0";
    const outside = document.createElement("button");
    outside.dataset.testid = "outside";
    outside.textContent = "On the page";
    outside.style.cssText = "position:fixed;left:16px;bottom:16px";
    const host = document.createElement("div");
    // The page button first, so the trigger is the last tabbable before a portal in body.
    document.body.append(outside, host);
    const tree = where === "page" ? host : host.attachShadow({ mode: "open" });
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:240px;padding:24px";
    const at = document.createElement("div");
    const beside = document.createElement("button");
    beside.dataset.testid = "beside";
    beside.textContent = "Beside";
    const layer = document.createElement("div");
    row.append(beside, at);
    tree.append(row, layer);
    const config = where === "root" ? { teleportTo: layer } : {};
    createApp({ render: () => h(ConfigProvider, config, () => surface(kind, motion)) }).mount(at);
    const w = window as unknown as Win;
    let olds: string[] = [];
    const t = at.querySelector("[data-testid=trigger]")!;
    new MutationObserver((records) => {
        for (const r of records) olds.push(String(r.oldValue));
    }).observe(t, { attributes: true, attributeFilter: ["aria-expanded"], attributeOldValue: true });
    Object.defineProperty(w, "flips", {
        get: () => [...olds, String(t.getAttribute("aria-expanded"))],
    });
    w.reset = () => void (olds = []);
    w.deep = () => {
        let a: Element | null = document.activeElement;
        while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
        if (!a || a === document.body) return "body";
        return (
            (a as HTMLElement).dataset?.testid ??
            a.getAttribute("data-slot") ??
            a.tagName.toLowerCase()
        );
    };
}
