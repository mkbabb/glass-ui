// The 11.2.1 sheets lane page boot: /<label>/?c=1&s=<scenario>[&dark=1]. Copied into
// <tree>/demo/__c/ by tools/build.sh; the tree's demo/main.ts is wrapped so this runs only when ?c= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __cReady?: boolean;
        __cError?: string;
    }
}

export async function boot(): Promise<void> {
    if (new URLSearchParams(window.location.search).get("dark")) {
        document.documentElement.classList.add("dark");
        document.documentElement.style.colorScheme = "dark";
    }
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[c] app error", info, err);
        window.__cError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__cReady = true;
}
