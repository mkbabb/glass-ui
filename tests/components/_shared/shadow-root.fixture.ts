// The page shadow-root.browser.test.ts drives: one glass surface in an open shadow root, in a
// house's form, as Home Assistant mounts glass. Every sheet on the page is disabled on the
// document, its `@property` rules go on the document, and the rest is adopted by the shadow
// root alone, each bare `:root` also naming `:host`. The box glass is drawn in sits in the
// shadow root and carries `dark` in dark, and overlays teleport to a layer inside it. The
// document resolves none of glass's tokens.
//
// A Dialog or a Sheet is opened as a site opens it (`Mode`): by a trigger; by its `open`, with
// no trigger; mounted open into a box already on the page, as Home Assistant's sheet is; or
// mounted open in the same render as the box and its layer.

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
import { useElementMorph } from "@glass/composables/motion/morph/useElementMorph";

export type Scene = "dialog" | "sheet" | "detented" | "reveal" | "menu" | "popover" | "tabs" | "slider" | "pager";
export type Mode = "trigger" | "prop" | "mounted" | "together";

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;

let shadow: ShadowRoot;
let box: HTMLElement;
let start = (): void => {};
const open = ref(false);
const shown = ref(true);
const value = ref("one");
const active = ref(0);
const source = shallowRef<HTMLElement | null>(null);
const opener = shallowRef<HTMLElement | null>(null);
let reveal = (): void => {};

function inShadow(at: HTMLElement, dark: boolean): HTMLElement {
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
    // Glass's dark material is keyed on a `.dark` ancestor, and `<html>` is no ancestor of
    // anything in a shadow root, so the box carries it, as Home Assistant's does.
    box = document.createElement("div");
    box.className = dark ? "glass-root dark" : "glass-root";
    shadow.append(box);
    return box;
}

const button = (testid: string, text: string, extra: Record<string, unknown> = {}) =>
    h("button", { type: "button", "data-testid": testid, ...extra }, text);

function scene(name: Scene, mode: Mode, layer: Ref<HTMLElement | undefined>) {
    switch (name) {
        case "dialog":
        case "sheet":
        case "detented": {
            if (!shown.value) return null;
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
            return h(Dialog, { open: open.value, modal: true, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                mode === "trigger" ? h(DialogTrigger, { asChild: true }, () => button("trigger", "Open")) : null,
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
                    { value: "one", label: "One", controls: "panel" },
                    { value: "two", label: "Two", controls: "panel" },
                    { value: "three", label: "Three", controls: "panel" },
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
                // Room for five dots.
                style: "max-inline-size: 160px",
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
        reveal = useElementMorph(surface, {
            source,
            destination: "self",
            preset: "bloom",
            channels: { opacity: true, blur: 4 },
        }).play;
        return () =>
            h("div", {
                ref: surface,
                "data-testid": "surface",
                style: "width: 240px; height: 160px; background: var(--card); border-radius: 16px",
            });
    },
};

/** Builds the page for `name`. A Dialog or a Sheet opened by `mode` "together" is mounted by
 *  `show()`, with the box; every other page is mounted here. */
export function mount(name: Scene, dark: boolean, mode: Mode = "trigger"): void {
    const host = document.createElement("div");
    document.body.append(host);
    const at = inShadow(host, dark);
    const layer = ref<HTMLElement>();
    open.value = mode === "together";
    shown.value = mode !== "mounted";
    const app = createApp({
        render: () =>
            h(ConfigProvider, layer.value ? { teleportTo: layer.value } : {}, () => [
                scene(name, mode, layer),
                h("div", { ref: layer, class: "glass-layer" }),
            ]),
    });
    start = () => {
        if (mode === "together") app.mount(at);
        else if (mode === "mounted") {
            open.value = true;
            shown.value = true;
        } else if (mode === "trigger") q('[data-testid="trigger"]')!.click();
        else open.value = true;
    };
    if (mode !== "together") app.mount(at);
}

/** Opens the Dialog or the Sheet as its mode opens it. */
export const show = (): void => start();

/** The colour scheme `selector` resolves in the shadow root, or the box's. */
export function scheme(selector?: string): string {
    const el = (selector ? shadow.querySelector(selector) : null) ?? box;
    return getComputedStyle(el).colorScheme;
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
