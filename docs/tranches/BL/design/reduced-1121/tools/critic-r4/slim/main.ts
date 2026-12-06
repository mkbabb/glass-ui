// The reduced-motion lane's witness page: /slim/?c=<mount>[&scheme=dark], one mount per cell. Each mount
// sets window.__m to its actions and marks itself [data-ready]; window.__sample reads computed styles each
// animation frame (sampler.ts).
import "../demo/demo.css";
import "./slim.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";
import { install } from "./sampler";

// The package declares no side effects, so the sampler is installed by a call.
install();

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
const name = params.get("c") ?? "dialog";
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
