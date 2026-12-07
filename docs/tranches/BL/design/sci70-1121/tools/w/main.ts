// The sci70 lane's witness page: /w/?c=<mount>[&scheme=dark][&ink=paper][&slice=1], one mount per
// cell. Each mount sets window.__m to its actions and marks itself [data-ready].
import "../demo/demo.css";
import "./w.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
        __m?: Record<string, (...a: unknown[]) => unknown>;
        __log?: string[];
    }
}
const params = new URLSearchParams(window.location.search);
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
// Atlas's static-dock paper, verbatim (atlas design/tokens/elevation.css).
if (params.get("ink") === "paper") {
    const s = document.createElement("style");
    s.textContent =
        ':root { --dock-paper: var(--card); } .glass-dock[data-backdrop-mode="static"] { --glass-veil-ink: var(--dock-paper); }';
    document.head.append(s);
}
// sci's critical slice: the token :root blocks and the coarse block, inlined after the sheet.
if (params.get("slice") === "1") {
    const s = document.createElement("style");
    s.textContent =
        ":root { --type-caption-floor: 0.75rem; } @media (pointer: coarse) { :root { --type-caption-floor: 0.875rem; } }";
    document.head.append(s);
}
const mounts = import.meta.glob("./mounts/*.vue");
const name = params.get("c") ?? "dock";
const load = mounts[`./mounts/${name}.vue`];
const Page = defineAsyncComponent(
    (load ?? (() => Promise.reject(new Error(`no mount ${name}`)))) as () => Promise<Component>,
);
const app = createApp({ render: () => h("main", { "data-c": name }, [h(Page)]) });
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
app.mount("#app");
void (async () => {
    await nextTick();
    const t0 = performance.now();
    while (!document.querySelector("[data-ready]") && performance.now() - t0 < 8000)
        await new Promise((r) => setTimeout(r, 30));
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
})();
