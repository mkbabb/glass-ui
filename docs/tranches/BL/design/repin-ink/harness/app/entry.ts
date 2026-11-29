// The repin-ink page boot: /?ink=1&s=<cell>&scheme=<light|dark>. Copied into
// <tree>/demo/__ink/ by build-tree.sh; the tree's demo/main.ts is wrapped so this runs
// only when ?ink= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __inkReady?: boolean;
        __inkError?: string;
    }
}

export async function boot(): Promise<void> {
    const scheme = new URLSearchParams(window.location.search).get("scheme");
    if (scheme) document.documentElement.classList.toggle("dark", scheme === "dark");
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[ink] app error", info, err);
        window.__inkError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__inkReady = true;
}
