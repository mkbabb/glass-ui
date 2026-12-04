// The capsule's witness page: /slim/?cap=<0|1>&collapse=<open|closed>&on=<hover|press>
// &place=<centred|end>&orient=<horizontal|vertical>[&scheme=dark]. One dock, over the tree's
// own src. `window.__dock` drives it by script.
import "../../demo/demo.css";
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
const Page = defineAsyncComponent(() => import("./mounts/dock.vue") as Promise<{ default: Component }>);
const app = createApp({ render: () => h("main", [h(Page)]) });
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
