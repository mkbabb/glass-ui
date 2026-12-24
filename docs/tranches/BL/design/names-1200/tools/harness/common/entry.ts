// The harness entry. build.sh copies harness/common and harness/<side> into the tree's
// demo/__names/ and wraps the demo entry, so /?c=<page> boots a page here and any other URL
// boots the demo. window.__ready turns true once the page has settled.
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { setupTheme } from "./theme";
const PAGES = { ...import.meta.glob<{ default: Component }>("./pages/*.vue"), ...import.meta.glob<{ default: Component }>("./side/*.vue") };
export async function boot(c: string, params: URLSearchParams): Promise<void> {
    setupTheme(params.get("scheme") === "dark");
    const load = PAGES[`./pages/${c}.vue`] ?? PAGES[`./side/${c}.vue`]!;
    const Page = (await load()).default;
    // The faces first: a face that lands under a mark's draw ends the draw, so a page still loading its fonts draws or not by chance.
    await Promise.all([...document.fonts].map((f) => f.load().catch(() => null)));
    createApp({ render: () => h("main", [h(Page)]) }).mount("#app");
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 300));
    (window as unknown as { __ready: boolean }).__ready = true;
}
