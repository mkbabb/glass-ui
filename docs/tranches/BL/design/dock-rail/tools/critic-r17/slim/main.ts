// The round-17 critic's witness page: tools/r10/slim's main.ts with the pdock page alone,
// whose mount here carries a site's own `style` on the dock and on a seat through Vue
// bindings: /slim/?c=pdock&vs=<box-shadow>&vf=<filter>[&scheme=dark].
import "../demo/demo.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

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
const Page = defineAsyncComponent((() => import("./mounts/pdock.vue")) as () => Promise<Component>);
const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:p(.*)*", component: { render: () => null } }] });
const app = createApp({ render: () => h("main", { "data-c": "pdock" }, [h(Page)]) });
app.use(router);
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
void router.push("/").then(async () => {
    app.mount("#app");
    await nextTick();
    const t0 = performance.now();
    while (!document.querySelector("[data-ready]") && performance.now() - t0 < 8000) await new Promise((r) => setTimeout(r, 30));
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
