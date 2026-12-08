// The page the dock-host browser tests drive: a dock in a site's form, on the page or in an
// open shadow root. Home first, six page seats in the run (page `current` the current one,
// and `window.setCurrent` moves it), day and night and the song in the capsule, a face for the
// folded dock; mounted open or folded, opening on hover. The nav takes
// day and night's click and turns the theme itself in a view transition, as a site's own
// theme turn does, with a site's 610 ms cross-fade, with motion on and under Reduce Motion.
//
// In a shadow root the page is in a house's form: every sheet on the page is disabled on the
// document, its `@property` rules go on the document, and the rest is adopted by the shadow
// root alone, each bare `:root` also naming `:host`, and glass's root outside a scheme flip
// paired with `:host`.

import "./dock-host.fixture.css";
import { createApp, h, ref, type ComponentPublicInstance } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { useGlobalDark } from "@glass/composables/dark";

export type Where = "page" | "shadow";

type Dock = ComponentPublicInstance & { collapse: () => void; expand: () => void };
type Page = Window & { dock?: Dock; root?: Document | ShadowRoot; setCurrent?: (page: number) => void };

const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;

/** Moves every sheet on the page into an open shadow root on `at`, as a house does; returns
 *  the element inside it to mount on. */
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

export function mount(where: Where, collapse: "open" | "closed", start = 2): void {
    const page = window as Page;
    const before = document.createElement("button");
    before.dataset.testid = "before";
    before.textContent = "Before";
    const host = document.createElement("div");
    document.body.append(before, host);
    const at = where === "shadow" ? inShadow(host) : host;
    page.root = where === "shadow" ? host.shadowRoot! : document;
    // On the document, where the transition's pseudo-elements are.
    const crossFade = document.createElement("style");
    crossFade.textContent = "::view-transition-old(root),::view-transition-new(root){animation-duration:610ms}";
    document.head.append(crossFade);

    const App = {
        setup() {
            const { toggleDark } = useGlobalDark();
            const current = ref(start);
            page.setCurrent = (k) => (current.value = k);
            const dock = ref<Dock | null>(null);
            const turn = (event: MouseEvent) => {
                if (!(event.target instanceof Element) || !event.target.closest(".theme-seat")) return;
                event.stopPropagation();
                event.preventDefault();
                const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
                if (doc.startViewTransition) doc.startViewTransition(() => toggleDark());
                else toggleDark();
            };
            const seats = () =>
                ["One", "Two", "Three", "Four", "Five", "Six"].map((word, i) =>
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
                                current.value = i + 1;
                            },
                        },
                        () => word[0],
                    ),
                );
            return () =>
                h("nav", { "aria-label": "Site", style: "position:fixed;inset-inline:1rem;inset-block-end:1rem;display:flex;justify-content:center", onClickCapture: turn }, [
                    h(
                        GlassDock,
                        {
                            ref: (el: unknown) => {
                                dock.value = el as Dock | null;
                                page.dock = el as Dock;
                            },
                            collapse,
                            expandOn: "hover",
                            fitContent: true,
                            shape: "pill",
                            backdropMode: "static",
                            "aria-label": "Pages, day and night, and the song",
                            collapsedLabel: "Open the dock",
                            "data-testid": "dock",
                        },
                        {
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
