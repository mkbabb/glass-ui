// The 11.2.2 landing's witness page, over a tree's own src (the `@glass` alias).
// /?n=<pages>&cur=<1-based>&mount=<open|closed>[&scheme=dark][&shadow=1][&turn=vt|site|none][&toggle=capsule|run][&props=0][&plain=1]
// `shadow=1` mounts the witness in an open shadow root in the house's form (Home Assistant,
// frontend/src/core/sheet.ts): every stylesheet on the page is read and disabled on the
// document; its `@property` rules go on the document; the rest is adopted by the shadow root
// with each bare `:root` also naming `:host`, and glass's root outside a scheme flip paired
// with `:host`. `props=0` leaves the `@property` rules out (a host that does not hoist them).
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Witness from "./mounts/w.vue";

declare global {
    interface Window {
        __ready?: boolean;
        __errors?: string[];
        __root?: Document | ShadowRoot;
        __host?: HTMLElement | null;
    }
}
window.__errors = [];
window.addEventListener("error", (e) => window.__errors!.push(String(e.message)));
window.addEventListener("unhandledrejection", (e) => window.__errors!.push(String(e.reason)));
const q = new URLSearchParams(window.location.search);
const dark = q.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
localStorage.setItem("vueuse-color-scheme", dark ? "dark" : "light");

let at: Element = document.getElementById("app")!;
window.__root = document;
window.__host = null;
if (q.get("shadow") === "1") {
    const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
    const FLIP_ROOT = /:where\(:root:not\(\[data-glass-scheme-flip\]\)\)/g;
    const scoped: string[] = [];
    const props: string[] = [];
    for (const sheet of [...document.styleSheets]) {
        for (const rule of [...sheet.cssRules]) {
            (rule.cssText.startsWith("@property") ? props : scoped).push(rule.cssText);
        }
        sheet.disabled = true;
    }
    if (q.get("props") !== "0") {
        const docSheet = new CSSStyleSheet();
        docSheet.replaceSync(props.join("\n"));
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, docSheet];
    }
    const shadowSheet = new CSSStyleSheet();
    shadowSheet.replaceSync(
        scoped
            .join("\n")
            .replace(BARE_ROOT, ":root,:host")
            .replace(FLIP_ROOT, ":where(:root:not([data-glass-scheme-flip]), :host)"),
    );
    const shadow = at.attachShadow({ mode: "open" });
    shadow.adoptedStyleSheets = [shadowSheet];
    const inner = document.createElement("div");
    shadow.appendChild(inner);
    window.__host = at as HTMLElement;
    at = inner;
    window.__root = shadow;
}

// The site's cross-fade (610 ms, 233 under Reduce Motion), on the document, where the
// transition's pseudo-elements are.
const vt = document.createElement("style");
vt.textContent =
    "::view-transition-old(root),::view-transition-new(root){animation-duration:610ms}" +
    "@media (prefers-reduced-motion: reduce){::view-transition-old(root),::view-transition-new(root){animation-duration:233ms}}";
document.head.appendChild(vt);

const app = createApp({ render: () => h(Witness) });
app.config.errorHandler = (err) => {
    window.__errors!.push(String(err));
};
app.mount(at);
void nextTick().then(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
