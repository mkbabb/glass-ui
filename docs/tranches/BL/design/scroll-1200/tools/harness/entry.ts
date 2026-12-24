// The scroll-1200 lane's harness entry. build.sh copies this folder into the tree's
// demo/__scroll/ and wraps the demo entry, so /?c=<page>&which=<section> boots a page here and
// any other URL boots the demo. window.__ready turns true once the page has settled.
import "../demo.css";
import { createApp, h, type Component } from "vue";

const PAGES = import.meta.glob<{ default: Component }>("./pages/*.vue");
declare global {
    interface Window {
        __ready?: boolean;
    }
}
export async function boot(c: string, params: URLSearchParams): Promise<void> {
    const dark = params.get("scheme") === "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    if (params.get("dir")) root.dir = params.get("dir")!;
    const Page = (await PAGES[`./pages/${c}.vue`]!()).default;
    createApp({ render: () => h("main", [h(Page, { which: params.get("which") ?? "" })]) }).mount("#app");
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 300));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__ready = true;
}
