// The page shadow-root.browser.test.ts drives: one glass surface in an open shadow root, in a
// house's form, as Home Assistant mounts glass. Every sheet on the page is disabled on the
// document, its `@property` rules go on the document, and the rest is adopted by the shadow
// root alone, each bare `:root` also naming `:host`. Overlays teleport to a layer inside the
// shadow root. The document resolves none of glass's tokens.

import "./shadow-root.fixture.css";
import { ConfigProvider } from "reka-ui";
import { createApp, h, ref, shallowRef, type Ref } from "vue";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { SegmentedTabs } from "@glass/components/tabs";
import { Slider } from "@glass/components/slider";
import { PagerDots } from "@glass/components/pager-dots";
import { Popover, PopoverContent } from "@glass/components/popover";
import { useLiquidReveal } from "@glass/composables/motion/reveal/useLiquidReveal";

export type Scene = "dialog" | "sheet" | "detented" | "reveal" | "menu" | "popover" | "tabs" | "slider" | "pager";

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;

let shadow: ShadowRoot;
const open = ref(false);
const value = ref("one");
const active = ref(0);
const source = shallowRef<HTMLElement | null>(null);
const opener = shallowRef<HTMLElement | null>(null);
let reveal = (): void => {};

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
    const inner = document.createElement("div");
    inner.className = "glass-root";
    shadow.append(inner);
    return inner;
}

const button = (testid: string, text: string, extra: Record<string, unknown> = {}) =>
    h("button", { type: "button", "data-testid": testid, ...extra }, text);

function scene(name: Scene, layer: Ref<HTMLElement | undefined>) {
    switch (name) {
        case "dialog":
        case "sheet":
        case "detented": {
            const content = () =>
                name === "dialog"
                    ? h(DialogContent, null, () => [h(DialogTitle, () => "People"), button("inside", "Inside")])
                    : h(
                          SheetContent,
                          name === "sheet"
                              ? { side: "right" }
                              : { side: "bottom", detents: [0.4, 0.9], detent: 0.4 },
                          () => [h(DialogTitle, () => "People"), button("inside", "Inside")],
                      );
            return h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                h(DialogTrigger, { asChild: true }, () => button("trigger", "Open")),
                content(),
            ]);
        }
        case "menu":
            return h(DropdownMenu, null, () => [
                h(DropdownMenuTrigger, { asChild: true }, () => button("trigger", "Actions")),
                h(DropdownMenuContent, null, () =>
                    ["Copy", "Paste", "Delete"].map((word) => h(DropdownMenuItem, { key: word }, () => word)),
                ),
            ]);
        case "popover":
            // Opened by the page with no trigger, against a reference: the close hands focus
            // back to where it was at the open.
            return [
                h(
                    "button",
                    { type: "button", "data-testid": "opener", ref: opener, onClick: () => (open.value = true) },
                    "Details",
                ),
                h(Popover, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () =>
                    h(PopoverContent, { reference: opener.value ?? undefined }, () => button("inside", "Inside")),
                ),
            ];
        case "tabs":
            return h(SegmentedTabs, {
                options: [
                    { value: "one", label: "One" },
                    { value: "two", label: "Two" },
                    { value: "three", label: "Three" },
                ],
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => (value.value = v),
                semantics: "tabs",
                activation: "manual",
            });
        case "slider":
            return h("div", { style: "width: 320px; padding: 24px" }, [
                button("before", "Before"),
                h(Slider, { defaultValue: [40], "aria-label": "Volume" }),
            ]);
        case "pager":
            return h(PagerDots, {
                count: 12,
                windowFit: 5,
                active: active.value,
                "onUpdate:active": (v: number) => (active.value = v),
            });
        case "reveal":
            return h("div", { style: "display: grid; gap: 16px; padding: 24px" }, [
                button("a", "A", { onClick: (e: Event) => ((source.value = e.currentTarget as HTMLElement), reveal()) }),
                button("b", "B", {
                    style: "margin-left: 600px",
                    onClick: (e: Event) => ((source.value = e.currentTarget as HTMLElement), reveal()),
                }),
                h(Reveal),
            ]);
    }
    return layer.value;
}

const Reveal = {
    setup() {
        const surface = ref<HTMLElement | null>(null);
        reveal = useLiquidReveal(surface, { trigger: source }).reveal;
        return () =>
            h("div", {
                ref: surface,
                "data-testid": "surface",
                style: "width: 240px; height: 160px; background: var(--card); border-radius: 16px",
            });
    },
};

export function mount(name: Scene, dark: boolean): void {
    if (dark) document.documentElement.classList.add("dark");
    const host = document.createElement("div");
    document.body.append(host);
    const at = inShadow(host);
    const layer = ref<HTMLElement>();
    createApp({
        render: () =>
            h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () => [
                scene(name, layer),
                h("div", { ref: layer, class: "glass-layer" }),
            ]),
    }).mount(at);
}

/** The element in the shadow root that holds focus, read through each shadow root. */
export function focused(): string {
    let at: Element | null = document.activeElement;
    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
    if (!at || at === document.body) return "body";
    if (at === shadow.host) return "host";
    return (at as HTMLElement).dataset.testid ?? at.getAttribute("role") ?? at.tagName.toLowerCase();
}

export const q = (selector: string): HTMLElement | null => shadow.querySelector(selector);
export const setOpen = (next: boolean): void => void (open.value = next);
export const setValue = (next: string): void => void (value.value = next);
export const setActive = (next: number): void => void (active.value = next);
