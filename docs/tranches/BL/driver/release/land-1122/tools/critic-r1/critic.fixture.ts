// The critic's page: dock-host.fixture.ts's form, with an orientation, a seat count and a cap.
// Horizontal: Home, a separator, n page seats in the run, day and night and the song in the
// capsule. Vertical: n rungs in the run, capped at `--dock-max-block-size`, pinned top left.

import "./dock-host.fixture.css";
import { createApp, h, ref, type ComponentPublicInstance } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { useGlobalDark } from "@glass/composables/dark";

export type Where = "page" | "shadow";
type Dock = ComponentPublicInstance & { collapse: () => void; expand: () => void };
type W = Window & { dock?: Dock; root?: Document | ShadowRoot; setCurrent?: (k: number) => void; clicks?: number[] };

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;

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
    const shadow = at.attachShadow({ mode: "open" });
    shadow.adoptedStyleSheets = [shadowSheet];
    const inner = document.createElement("div");
    shadow.append(inner);
    return inner;
}

export function mount(
    where: Where,
    o: { collapse: "open" | "closed"; current: number; n: number; vertical: boolean; cap?: number },
): void {
    const page = window as W;
    const host = document.createElement("div");
    document.body.append(host);
    const at = where === "shadow" ? inShadow(host) : host;
    page.root = where === "shadow" ? host.shadowRoot! : document;
    page.clicks = [];
    const crossFade = document.createElement("style");
    crossFade.textContent = "::view-transition-old(root),::view-transition-new(root){animation-duration:610ms}";
    document.head.append(crossFade);
    const WORDS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen"];

    const App = {
        setup() {
            const { toggleDark } = useGlobalDark();
            const current = ref(o.current);
            page.setCurrent = (k) => (current.value = k);
            const turn = (event: MouseEvent) => {
                if (!(event.target instanceof Element) || !event.target.closest(".theme-seat")) return;
                event.stopPropagation();
                event.preventDefault();
                const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
                if (doc.startViewTransition) doc.startViewTransition(() => toggleDark());
                else toggleDark();
            };
            const seats = () =>
                WORDS.slice(0, o.n).map((word, i) =>
                    h(
                        DockControl,
                        {
                            as: "a",
                            href: `#${i + 1}`,
                            "aria-label": word,
                            "data-page": i + 1,
                            "aria-current": current.value === i + 1 ? "true" : undefined,
                            onClick: (event: MouseEvent) => {
                                event.preventDefault();
                                page.clicks!.push(i + 1);
                                current.value = i + 1;
                            },
                        },
                        () => word[0],
                    ),
                );
            const navStyle = o.vertical
                ? "position:fixed;inset-inline-start:1rem;inset-block-start:1rem;display:flex"
                : "position:fixed;inset-inline:1rem;inset-block-end:1rem;display:flex;justify-content:center";
            return () =>
                h("nav", { "aria-label": "Site", style: navStyle, onClickCapture: turn }, [
                    h(
                        GlassDock,
                        {
                            ref: (el: unknown) => {
                                page.dock = el as Dock;
                            },
                            collapse: o.collapse,
                            expandOn: "hover",
                            fitContent: !o.vertical,
                            orientation: o.vertical ? "vertical" : "horizontal",
                            anchor: o.vertical ? "start" : undefined,
                            shape: o.vertical ? "rounded" : "pill",
                            backdropMode: "static",
                            style: o.vertical && o.cap ? `--dock-max-block-size:${o.cap}px` : undefined,
                            "aria-label": "Pages",
                            collapsedLabel: "Open the dock",
                            "data-testid": "dock",
                        },
                        o.vertical
                            ? {
                                  default: seats,
                                  collapsed: () => h("span", { "data-testid": "face" }, "P"),
                              }
                            : {
                                  persistent: () => [h(DockControl, { as: "a", href: "#home", "aria-label": "Home", "data-testid": "home" }, () => "H"), h(DockSeparator)],
                                  default: seats,
                                  capsule: () => [
                                      h(DarkModeToggle, { "data-glass-dock-seat": "", size: "dock", class: "theme-seat", "data-testid": "theme", "aria-label": "Day and night" }),
                                      h(DockControl, { "data-testid": "song", "aria-label": "The song" }, () => "S"),
                                  ],
                                  collapsed: () => h("span", { "data-testid": "face", style: "padding-inline:0.75rem" }, "Two"),
                              },
                    ),
                ]);
        },
    };
    createApp(App).mount(at);
}
