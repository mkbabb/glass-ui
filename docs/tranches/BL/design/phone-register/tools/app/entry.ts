// The phone-register page boot: /?pr=1&s=<scenario>. Copied into <tree>/demo/__pr/ by
// build.sh; the tree's demo/main.ts is wrapped so this runs only when ?pr= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __prReady?: boolean;
        __prError?: string;
    }
}

export async function boot(): Promise<void> {
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[pr] app error", info, err);
        window.__prError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__prReady = true;
}
