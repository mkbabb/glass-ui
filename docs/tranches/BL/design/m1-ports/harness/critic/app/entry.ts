// Critic round 1 page boot: /?crit=1&s=<scenario>. Copied into <tree>/demo/__crit/ by
// build-crit.sh; the tree's demo/main.ts is wrapped so this runs only when ?crit= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __critReady?: boolean;
        __critError?: string;
    }
}

export async function boot(): Promise<void> {
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[crit] app error", info, err);
        window.__critError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__critReady = true;
}
