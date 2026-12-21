// The round-2 critic's entry, copied over demo/main.ts in the critic's own tree only.
//   /?which=dialog|page[&scheme=dark][&site=stadium]
// window.__ready turns true once the page has mounted, fonts have loaded and two frames
// have passed.
import "./demo.css";
import { createApp, h } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import Page from "./__crit/Page.vue";

declare global {
    interface Window {
        __ready?: boolean;
    }
}

const params = new URLSearchParams(window.location.search);
const root = document.documentElement;
const dark = params.get("scheme") === "dark";
root.classList.toggle("dark", dark);
root.style.colorScheme = dark ? "dark" : "light";
if (params.get("site") === "stadium") {
    const style = document.createElement("style");
    style.textContent = ":root { --radius-control: var(--radius-stadium); }";
    document.head.appendChild(style);
}
const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/:rest(.*)*", component: { render: () => null } }],
});
const app = createApp({
    render: () => h("main", { style: "padding: 24px; box-sizing: border-box;" }, [h(Page, { which: params.get("which") ?? "" })]),
});
app.use(router);
app.mount("#app");
void (async () => {
    await router.isReady();
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 400));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__ready = true;
})();
