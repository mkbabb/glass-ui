// The chip flood witness: /w/?c=<mount>[&scheme=dark], one mount per page. A mount marks itself
// [data-ready]; the page then sets window.__ready.
import "../demo/demo.css";
import "./w.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
    }
}
const params = new URLSearchParams(window.location.search);
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const mounts = import.meta.glob("./mounts/*.vue");
const name = params.get("c") ?? "flood";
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
