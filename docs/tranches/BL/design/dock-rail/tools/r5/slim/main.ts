// Round 5's witness page: the round-4 critic's pages and the seat's keyframes dock:
// /slim/?c=<crim|pdock|kdock|trig|chev>[&scheme=dark][&busy=1].
// busy=1: a busy page. 1600 painted tiles behind the dock, 16 ms of script on every scroll
// event, and 6 ms of script in every animation frame, as a page with its own scroll work
// and its own animation (a canvas, a field) runs.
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
    trig: () => import("./mounts/trig.vue"),
    chev: () => import("./mounts/chev.vue"),
    kdock: () => import("./mounts/kdock.vue"),
};
const params = new URLSearchParams(window.location.search);
const name = params.get("c") ?? "crim";
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
if (params.get("busy") === "1") {
    const burn = (ms: number) => {
        const t = performance.now();
        while (performance.now() - t < ms);
    };
    const tiles = document.createElement("div");
    tiles.className = "busy-tiles";
    tiles.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 1600; i++) {
        const tile = document.createElement("span");
        tile.style.setProperty("--h", String((i * 37) % 360));
        tiles.append(tile);
    }
    document.body.prepend(tiles);
    const css = document.createElement("style");
    css.textContent =
        ".busy-tiles{position:absolute;inset:0 0 auto 0;display:grid;grid-template-columns:repeat(40,1fr);gap:4px;padding:4px;z-index:-1;pointer-events:none}" +
        ".busy-tiles>span{block-size:36px;border-radius:8px;background:linear-gradient(135deg,hsl(var(--h) 70% 55%),hsl(calc(var(--h) + 90) 70% 40%));box-shadow:0 2px 6px rgb(0 0 0/.35)}";
    document.head.append(css);
    addEventListener("scroll", () => burn(16), { passive: true });
    const frame = () => {
        burn(6);
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}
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
