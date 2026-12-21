// The hint-strip-1140 lane's harness entry. build.sh copies this folder into a tree's
// demo/__hint/ and wraps the demo entry, so /?c=<page>&which=<section> boots one section
// of one page here and any other URL boots the demo itself.
//
//   /?c=hints|strip|rail[&which=<section>][&scheme=dark]
//
// window.__hintReady turns true once the page has mounted, fonts have loaded and two
// frames have passed.
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

// A page a ref cannot build (the rail needs an export the base lacks) is left out of
// the copy by build.sh, so the pages are globbed rather than listed.
const PAGES = import.meta.glob<{ default: Component }>("./pages/*.vue");

declare global {
    interface Window {
        __hintReady?: boolean;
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
    const app = createApp({
        render: () =>
            h(
                "main",
                { "data-testid": "hint-root", style: "padding: 24px; box-sizing: border-box;" },
                [h(Page, { which: params.get("which") ?? "" })],
            ),
    });
    app.use(router);
    app.mount("#app");
    await router.isReady();
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 300));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__hintReady = true;
}
