// The round-3 critic's copy of the lane's round-3 page (tools/r3/page), with one switch added:
// `observe=1` counts the child-list records on the witness's root (the shadow root, or the
// document's body) in `window.__rootRecords`, as a host observing its own root would see them.
// The lane's page is the round-2 critic's witness page (tools/critic-r2/page), with one switch added for round 3:
// `noclock=1` leaves the dock's reduced clock unresolved (`--spring-dock-exit-duration` set to
// `initial` where the sheet states it). `shadow=1` mounts the witness inside a shadow root,
// as Home Assistant mounts its dock. The page's stylesheets are
// read, disabled on the document, and adopted by the shadow root with every bare `:root` also
// naming `:host`; the `@property` rules go on the document, where a shadow tree reads them.
// This is Home Assistant's own split (frontend/src/core/sheet.ts on hassos/master).
// /page/?cell=<site|vert|rtl|fit|wrap>&n=<seats>&cur=<1-based>&mount=<open|closed>[&scheme=dark][&shadow=1][&plain=1][&noclock=1]
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Witness from "./mounts/cells.vue";

declare global {
    interface Window {
        __ready?: boolean;
        __errors?: string[];
        __root?: Document | ShadowRoot;
    }
}
window.__errors = [];
window.addEventListener("error", (e) => window.__errors!.push(String(e.message)));
window.addEventListener("unhandledrejection", (e) => window.__errors!.push(String(e.reason)));
const q = new URLSearchParams(window.location.search);
const dark = q.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";

let at: Element = document.getElementById("app")!;
window.__root = document;
if (q.get("shadow") === "1") {
    const BARE_ROOT = /(?<=(?:^|[{};,])\s*):root(?=\s*\{|\s*,(?!\s*:host\b))/g;
    const scoped: string[] = [];
    const props: string[] = [];
    for (const sheet of [...document.styleSheets]) {
        for (const rule of [...sheet.cssRules]) {
            (rule.cssText.startsWith("@property") ? props : scoped).push(rule.cssText);
        }
        sheet.disabled = true;
    }
    const docSheet = new CSSStyleSheet();
    docSheet.replaceSync(props.join("\n"));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, docSheet];
    const shadowSheet = new CSSStyleSheet();
    shadowSheet.replaceSync(
        scoped.join("\n").replace(BARE_ROOT, ":root,:host") +
            (q.get("noclock") === "1" ? "\n:host { --spring-dock-exit-duration: initial; }" : ""),
    );
    const shadow = at.attachShadow({ mode: "open" });
    shadow.adoptedStyleSheets = [shadowSheet];
    const inner = document.createElement("div");
    shadow.appendChild(inner);
    at = inner;
    window.__root = shadow;
}

if (q.get("noclock") === "1" && q.get("shadow") !== "1") {
    const unset = document.createElement("style");
    unset.textContent = ":root:root { --spring-dock-exit-duration: initial; }";
    document.head.appendChild(unset);
}

if (q.get("observe") === "1") {
    const w = window as unknown as { __rootRecords: number };
    w.__rootRecords = 0;
    const target = window.__root instanceof ShadowRoot ? window.__root : document.body;
    new MutationObserver((records) => {
        w.__rootRecords += records.length;
    }).observe(target, { childList: true });
}

const app = createApp({ render: () => h(Witness, { cell: q.get("cell") ?? "site" }) });
app.config.errorHandler = (err) => {
    window.__errors!.push(String(err));
};
app.mount(at);
void nextTick().then(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
