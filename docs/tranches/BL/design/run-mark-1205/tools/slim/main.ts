// The witness pages: /slim/index.html?mode=<mode>[&scheme=dark].
//   atlas      atlas's home deck dock: a quiet icon Button, a PagerDots (group, no ring, named
//              dots) and a Button, as its HeroStage writes it
//   link       two RouterLinks and a PagerDots; the route moves Home to About
//   composite  a RouterLink, a step list that paints its own current step, a RouterLink
//   alone      a Button and the same step list, no seat current
//   wrap       two declared seats, each holding a RouterLink, and a PagerDots
//   pagerseat  atlas's dock with the PagerDots declared as a seat (data-glass-dock-seat)
//   pagerlink  two RouterLinks and a PagerDots declared as a seat; the route moves Home to About
//   nested     two RouterLinks, each in a plain span (no seat), and a PagerDots
//   tabs       three DockControl tabs, one current (the run mark's own cells)
//   gregg      Gregg's page dock: three DockControl tabs in a group of its own
//   tracker    the tracker's NavDock: three link DockControls in a display: contents group
//   type       a -sm Button, a Badge sm, a menu secondary (label and shortcut) and a caption
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import Page from "./mounts/page.vue";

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
const blank = { render: () => null };
const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: "/", component: blank },
        { path: "/about", component: blank },
    ],
});
(window as unknown as { __router: typeof router }).__router = router;
const app = createApp({ render: () => h(Page) });
app.use(router);
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
void router.push("/").then(async () => {
    await router.isReady();
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
