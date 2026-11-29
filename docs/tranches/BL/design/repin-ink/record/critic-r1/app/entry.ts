// The critic's page boot: /?crit=1&s=<cell>&scheme=<light|dark>. Copied into
// <tree>/demo/__crit/ by build-tree.sh; the tree's demo/main.ts is wrapped so this runs
// only when ?crit= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __critReady?: boolean;
    }
}

export async function boot(): Promise<void> {
    const scheme = new URLSearchParams(window.location.search).get("scheme");
    if (scheme) document.documentElement.classList.toggle("dark", scheme === "dark");
    createApp(Page).mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__critReady = true;
}
