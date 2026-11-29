// The ports page boot: /?pt=1&s=<scenario>. Copied into <tree>/demo/__pt/ by
// build-tree.sh; the tree's demo/main.ts is wrapped so this runs only when ?pt= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __ptReady?: boolean;
        __ptError?: string;
    }
}

export async function boot(): Promise<void> {
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[pt] app error", info, err);
        window.__ptError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ptReady = true;
}
