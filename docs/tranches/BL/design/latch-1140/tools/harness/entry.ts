// The latch-1140 lane's harness entry. build.sh copies this folder into a tree's
// demo/__latch/ and wraps the demo entry, so /?c=latch&which=<layout>&… boots one layout
// of the latch page here and any other URL boots the demo itself.
//
//   /?c=latch&which=cards|tall|glass|scroller|long[&n=3][&h=200][&bar=56][&kind=rise|fade]
//     [&upward=0][&scheme=dark]
//
// window.__latchReady turns true once the page has mounted, fonts have loaded and two
// frames have passed.
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

const PAGES = import.meta.glob<{ default: Component }>("./pages/*.vue");

declare global {
    interface Window {
        __latchReady?: boolean;
    }
}

export async function boot(c: string, params: URLSearchParams): Promise<void> {
    const dark = params.get("scheme") === "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    const load = PAGES[`./pages/${c}.vue`];
    if (!load) throw new Error(`no harness page "${c}"`);
    const Page = (await load()).default;
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: "/:rest(.*)*", component: { render: () => null } }],
    });
    const app = createApp({ render: () => h(Page, { params }) });
    app.use(router);
    app.mount("#app");
    await router.isReady();
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 300));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__latchReady = true;
}
