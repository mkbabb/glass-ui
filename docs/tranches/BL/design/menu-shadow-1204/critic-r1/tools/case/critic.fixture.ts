// Critic round 1: the page the critic's browser test drives. One case per mount: a
// surface, its trigger, a button beside it in the same tree, a button on the page.
import { createApp, h, ref } from "vue";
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

export type Kind =
    | "menu"
    | "popover"
    | "dialog"
    | "sheet"
    | "menu-pd"
    | "popover-ref"
    | "two-menus";
export type Where = "page" | "shadow" | "shadow-body" | "nested" | "nested-body" | "closed";
export interface Opts {
    motion?: boolean;
    css?: string;
}

const open = ref(false);
let roots: ShadowRoot[] = [];

function surface(kind: Kind, motion: boolean, anchor: () => Element | undefined) {
    const t = (id = "trigger") => ({ "data-testid": id });
    if (kind === "menu" || kind === "menu-pd")
        return h(DropdownMenu, null, () => [
            h(
                DropdownMenuTrigger,
                { ...t(), action: kind === "menu-pd" ? "pointerdown" : "click" },
                () => "Open",
            ),
            h(DropdownMenuContent, { "data-testid": "content" }, () =>
                h(DropdownMenuItem, { "data-testid": "item" }, () => "One"),
            ),
        ]);
    if (kind === "two-menus")
        return h("div", { style: "display:flex;gap:120px" }, [
            h(DropdownMenu, null, () => [
                h(DropdownMenuTrigger, t("trigger"), () => "A"),
                h(DropdownMenuContent, null, () => h(DropdownMenuItem, () => "A1")),
            ]),
            h(DropdownMenu, null, () => [
                h(DropdownMenuTrigger, t("trigger-b"), () => "B"),
                h(DropdownMenuContent, null, () => h(DropdownMenuItem, () => "B1")),
            ]),
        ]);
    if (kind === "popover")
        return h(Popover, null, () => [
            h(PopoverTrigger, t(), () => "Open"),
            h(PopoverContent, { ariaLabel: "Panel" }, () => "Panel"),
        ]);
    if (kind === "popover-ref")
        return h(
            Popover,
            { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) },
            () => [
                h("span", { "data-testid": "trigger", "aria-expanded": String(open.value) }, "ref"),
                h(PopoverContent, { ariaLabel: "Panel", reference: anchor() }, () => "Panel"),
            ],
        );
    const Content = kind === "dialog" ? DialogContent : SheetContent;
    return h(Dialog, { modal: false }, () => [
        h(DialogTrigger, t(), () => "Open"),
        h(Content, motion ? {} : { motion: "off" }, () => h(DialogTitle, () => "Panel")),
    ]);
}

function style(into: Document | ShadowRoot, css?: string) {
    if (!css) return;
    const s = document.createElement("style");
    s.textContent = css;
    (into instanceof Document ? into.head : into).append(s);
}

export function mount(kind: Kind, where: Where, opts: Opts = {}): void {
    document.body.style.margin = "0";
    style(document, opts.css);
    const outside = document.createElement("button");
    outside.dataset.testid = "outside";
    outside.textContent = "On the page";
    outside.style.cssText = "position:fixed;left:16px;bottom:16px";
    const host = document.createElement("div");
    document.body.append(host, outside);
    roots = [];
    let tree: Element | ShadowRoot = host;
    if (where !== "page") {
        const r = host.attachShadow({ mode: where === "closed" ? "closed" : "open" });
        roots.push(r);
        style(r, opts.css);
        tree = r;
        if (where.startsWith("nested")) {
            const inner = document.createElement("div");
            r.append(inner);
            const r2 = inner.attachShadow({ mode: "open" });
            roots.push(r2);
            style(r2, opts.css);
            tree = r2;
        }
    }
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:240px;padding:24px";
    const at = document.createElement("div");
    const beside = document.createElement("button");
    beside.dataset.testid = "beside";
    beside.textContent = "Beside";
    const layer = document.createElement("div");
    row.append(at, beside);
    tree.append(row, layer);
    const inRoot = where === "shadow" || where === "nested" || where === "closed";
    const config = inRoot ? { teleportTo: layer } : {};
    const render = () =>
        h(ConfigProvider, config, () => surface(kind, !!opts.motion, () => beside));
    createApp({ render }).mount(at);
    (window as unknown as { __roots: ShadowRoot[] }).__roots = roots;
}

/** Opens the reference-anchored popover from script (it has no trigger). */
export function openRef(): void {
    open.value = true;
}

/** Deepest active element and what it is. */
export function focusState(): { active: string; focusVisible: boolean; expanded: string | null } {
    let a: Element | null = document.activeElement;
    while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
    for (const r of roots) if (r.activeElement && r.contains(r.activeElement)) a = r.activeElement;
    const find = (sel: string) =>
        document.querySelector(sel) ?? roots.map((r) => r.querySelector(sel)).find(Boolean);
    const trigger = find('[data-testid="trigger"]');
    const id =
        a === trigger
            ? "trigger"
            : a === document.body
              ? "body"
              : (a?.getAttribute("data-testid") ?? a?.getAttribute("data-slot") ?? a?.tagName ?? "null");
    return {
        active: id,
        focusVisible: !!a && a !== document.body && a.matches(":focus-visible"),
        expanded: trigger?.getAttribute("aria-expanded") ?? null,
    };
}

/** The box of the element named `testid`, in the page or any of the case's roots. */
export function box(testid: string): { x: number; y: number } | null {
    const sel = `[data-testid="${testid}"]`;
    const el =
        document.querySelector(sel) ?? roots.map((r) => r.querySelector(sel)).find(Boolean);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
}
