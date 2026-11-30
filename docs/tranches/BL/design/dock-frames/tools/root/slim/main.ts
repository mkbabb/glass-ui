// The witness page: /slim/?c=<fourier-dock|dock|group-dock|tip-dock|r2-*>[&scheme=dark].
import "../demo/demo.css";
import "./anim.css";
import { createApp, defineAsyncComponent, h, nextTick, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

declare global {
    interface Window {
        __animReady?: boolean;
        __animError?: string;
    }
}
const PAGES: Record<string, () => Promise<unknown>> = {
    "fourier-dock": () => import("./mounts/fourier-dock.vue"),
    dock: () => import("./mounts/dock.vue"),
    "group-dock": () => import("./mounts/group-dock.vue"),
    "tip-dock": () => import("./mounts/tip-dock.vue"),
    "r2-fold": () => import("./mounts/r2-fold.vue"),
    "r2-tips": () => import("./mounts/r2-tips.vue"),
    "r2-rail": () => import("./mounts/r2-rail.vue"),
    "r2-geom": () => import("./mounts/r2-geom.vue"),
    "r2-aurora": () => import("./mounts/r2-aurora.vue"),
    "r2-shadow": () => import("./mounts/r2-shadow.vue"),
    "r2-spring": () => import("./mounts/r2-spring.vue"),
    "r3-exit": () => import("./mounts/r3-exit.vue"),
    "r3-squeeze": () => import("./mounts/r3-squeeze.vue"),
    "r7-sort": () => import("./mounts/r7-sort.vue"),
    "r7-turn": () => import("./mounts/r7-turn.vue"),
};
const params = new URLSearchParams(window.location.search);
const name = params.get("c") ?? "dock";
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const loader = PAGES[name];
if (!loader) {
    window.__animError = `unknown page ${name}`;
    window.__animReady = true;
} else {
    const Page = defineAsyncComponent(loader as () => Promise<Component>);
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:p(.*)*", component: { render: () => null } }] });
    const app = createApp({ render: () => h("main", { class: "anim-root", "data-c": name }, [h(Page)]) });
    app.use(router);
    app.config.errorHandler = (err) => {
        window.__animError = String(err);
    };
    void router.push("/").then(async () => {
        app.mount("#app");
        await nextTick();
        const t0 = performance.now();
        while (!document.querySelector(".glass-dock, [data-r2-ready]") && performance.now() - t0 < 8000) await new Promise((r) => setTimeout(r, 30));
        await document.fonts?.ready;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        window.__animReady = true;
    });
}
