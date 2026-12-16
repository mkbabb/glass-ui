// The rows-1140 lane's harness entry. It stands in for the animation harness's entry,
// which went with an untracked folder; build.sh copies this folder into a tree's
// demo/__anim/ and wraps the demo entry so /?c=<name> boots one page here.
//
//   /?c=<name>[&scheme=dark][&page params...]
//
// Each page mounts bare on the demo's own stylesheet (no shell, no dock of the demo's),
// under a memory router for any page that reads a route. window.__animReady turns true
// once the page has mounted, the fonts have loaded and two frames have passed.
import "../demo.css";
import "./anim.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

const PAGES: Record<string, () => Promise<{ default: Component }>> = {
    "carousel-hero": () => import("./mounts/carousel-hero.vue"),
    carousel: () => import("../stories/navigation/carousel.stage.vue"),
    "rows-card": () => import("./mounts/rows-card.vue"),
    "rows-format": () => import("./mounts/rows-format.vue"),
    "rows-dialog": () => import("./mounts/rows-dialog.vue"),
    "rows-toggle": () => import("./mounts/rows-toggle.vue"),
    "rows-select": () => import("./mounts/rows-select.vue"),
};

declare global {
    interface Window {
        __animReady?: boolean;
    }
}

export async function boot(c: string, params: URLSearchParams): Promise<void> {
    const dark = params.get("scheme") === "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    const load = PAGES[c];
    if (!load) throw new Error(`no harness page "${c}"`);
    const Page = (await load()).default;
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: "/:rest(.*)*", component: { render: () => null } }],
    });
    const app = createApp({
        render: () => h("main", { class: "anim-root", "data-testid": "anim-root" }, [h(Page)]),
    });
    app.use(router);
    app.mount("#app");
    await router.isReady();
    await document.fonts.ready;
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__animReady = true;
}
