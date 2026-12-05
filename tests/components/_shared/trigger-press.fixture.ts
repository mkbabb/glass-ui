// The page `trigger-press.browser.test.ts` drives: one surface, its trigger, a button
// beside the trigger in the same tree, and a button on the page. The surface is mounted
// on the page or in an open shadow root; in a shadow root its content goes into a layer
// in that root (where a web component carrying its own styles puts it) or to `body`.
import { createApp, h } from "vue";
import { ConfigProvider } from "reka-ui";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

export type Surface = "menu" | "popover" | "dialog" | "sheet";
export type Where =
    | "on the page"
    | "in a shadow root"
    | "in a shadow root, its content in body";

const trigger = { "data-testid": "trigger" };
const content = { "data-testid": "content" };

function surface(kind: Surface, motion?: "off") {
    if (kind === "menu")
        return h(DropdownMenu, null, () => [
            h(DropdownMenuTrigger, trigger, () => "Open"),
            h(DropdownMenuContent, content, () => h(DropdownMenuItem, () => "One")),
        ]);
    if (kind === "popover")
        return h(Popover, null, () => [
            h(PopoverTrigger, trigger, () => "Open"),
            h(PopoverContent, { ...content, ariaLabel: "Panel" }, () => "Panel"),
        ]);
    const Content = kind === "dialog" ? DialogContent : SheetContent;
    return h(Dialog, { modal: false }, () => [
        h(DialogTrigger, trigger, () => "Open"),
        h(Content, { ...content, motion }, () => h(DialogTitle, () => "Panel")),
    ]);
}

export function mount(kind: Surface, where: Where, motion?: "off"): void {
    document.body.style.margin = "0";
    const outside = document.createElement("button");
    outside.dataset.testid = "outside";
    outside.textContent = "On the page";
    outside.style.cssText = "position:fixed;right:16px;bottom:16px";
    const host = document.createElement("div");
    document.body.append(host, outside);
    const tree = where === "on the page" ? host : host.attachShadow({ mode: "open" });
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:240px;padding:24px";
    const at = document.createElement("div");
    const beside = document.createElement("button");
    beside.dataset.testid = "beside";
    beside.textContent = "Beside";
    const layer = document.createElement("div");
    row.append(at, beside);
    tree.append(row, layer);
    const config = where === "in a shadow root" ? { teleportTo: layer } : {};
    const render = () => h(ConfigProvider, config, () => surface(kind, motion));
    createApp({ render }).mount(at);
}
