// Round 6's witness page: the round-5 critic's page, with keyframes' dock shape (kdock) as
// round 5 had it: /slim/?c=<crim|pdock|kdock|trig|chev>[&scheme=dark].
import "../demo/demo.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
    }
}
const PAGES: Record<string, () => Promise<unknown>> = {
    crim: () => import("./mounts/crim.vue"),
    pdock: () => import("./mounts/pdock.vue"),
    kdock: () => import("./mounts/kdock.vue"),
    trig: () => import("./mounts/trig.vue"),
    chev: () => import("./mounts/chev.vue"),
};
const params = new URLSearchParams(window.location.search);
const name = params.get("c") ?? "crim";
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const loader = PAGES[name];
if (!loader) {
    window.__error = `unknown page ${name}`;
    window.__ready = true;
} else {
    const Page = defineAsyncComponent(loader as () => Promise<Component>);
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:p(.*)*", component: { render: () => null } }] });
    const app = createApp({ render: () => h("main", { "data-c": name }, [h(Page)]) });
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
}
