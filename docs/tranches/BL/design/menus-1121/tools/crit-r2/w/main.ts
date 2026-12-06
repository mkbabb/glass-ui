// The round-2 critic page (copied from the seat's r2 page): /w/?c=<mount>[&scheme=dark][&page=white|black|cream], one mount per cell.
// Each mount sets window.__m to its actions and marks itself [data-ready].
import "../demo/demo.css";
import "./w.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
        __m?: Record<string, (...a: unknown[]) => unknown>;
    }
}
const params = new URLSearchParams(window.location.search);
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const ground = params.get("page");
if (ground) document.documentElement.dataset.page = ground;
const mounts = import.meta.glob("./mounts/*.vue");
const name = params.get("c") ?? "menu";
const load = mounts[`./mounts/${name}.vue`];
const Page = defineAsyncComponent((load ?? (() => Promise.reject(new Error(`no mount ${name}`)))) as () => Promise<Component>);
const app = createApp({ render: () => h("main", { "data-c": name }, [h(Page)]) });
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
app.mount("#app");
void (async () => {
    await nextTick();
    const t0 = performance.now();
    while (!document.querySelector("[data-ready]") && performance.now() - t0 < 8000) await new Promise((r) => setTimeout(r, 30));
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
})();
