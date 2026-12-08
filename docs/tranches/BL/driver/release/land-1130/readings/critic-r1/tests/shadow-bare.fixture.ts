// Critic fixture: glass in an open shadow root in Home Assistant's form (the same adoption as
// tests/components/_shared/shadow-root.fixture.ts), with surfaces opened by their `open` prop
// and NO trigger, as Home Assistant's sheet host mounts them, and the same surfaces mounted
// already open.

import "../components/_shared/shadow-root.fixture.css";
import { ConfigProvider } from "reka-ui";
import { createApp, h, ref } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

export type Scene = "dialog" | "sheet" | "detented";

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;

let shadow: ShadowRoot;
let inner: HTMLElement;
const open = ref(false);

function inShadow(at: HTMLElement): HTMLElement {
    const scoped: string[] = [];
    const props: string[] = [];
    for (const sheet of [...document.styleSheets]) {
        for (const rule of [...sheet.cssRules]) (rule.cssText.startsWith("@property") ? props : scoped).push(rule.cssText);
        sheet.disabled = true;
    }
    const docSheet = new CSSStyleSheet();
    docSheet.replaceSync(props.join("\n"));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, docSheet];
    const shadowSheet = new CSSStyleSheet();
    shadowSheet.replaceSync(
        scoped.join("\n").replace(BARE_ROOT, ":root,:host").replace(FLIP_ROOT, ":where(:root:not([data-glass-scheme-flip]), :host)"),
    );
    shadow = at.attachShadow({ mode: "open" });
    shadow.adoptedStyleSheets = [shadowSheet];
    inner = document.createElement("div");
    inner.className = "glass-root";
    shadow.append(inner);
    return inner;
}

export function mount(name: Scene, dark: boolean, openAtMount: boolean): void {
    if (dark) document.documentElement.classList.add("dark");
    open.value = openAtMount;
    const host = document.createElement("div");
    document.body.append(host);
    const at = inShadow(host);
    const layer = ref<HTMLElement>();
    const content = () =>
        name === "dialog"
            ? h(DialogContent, { "aria-describedby": undefined }, () => [h(DialogTitle, () => "People")])
            : h(
                  SheetContent,
                  name === "sheet" ? { side: "right" } : { side: "bottom", detents: [0.4, 0.9], detent: 0.4 },
                  () => [h(DialogTitle, () => "People")],
              );
    createApp({
        render: () =>
            h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () => [
                h(Dialog, { open: open.value, modal: true, "onUpdate:open": (v: boolean) => (open.value = v) }, () => content()),
                h("div", { ref: layer, class: "glass-layer" }),
            ]),
    }).mount(at);
}

/** What the shadow root's own tree resolves: its background token and colour scheme. */
export function scheme(): { background: string; colorScheme: string; color: string } {
    const cs = getComputedStyle(inner);
    return {
        background: cs.getPropertyValue("--background").trim(),
        colorScheme: cs.colorScheme,
        color: cs.color,
    };
}

export const q = (selector: string): HTMLElement | null => shadow.querySelector(selector);
export const setOpen = (next: boolean): void => void (open.value = next);
