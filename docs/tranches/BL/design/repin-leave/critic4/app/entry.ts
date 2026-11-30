// The repin-leave page boot: /?rl=1&s=<surface>. Copied into <tree>/demo/__rl/ by
// build-tree.sh; the tree's demo/main.ts is wrapped so this runs only when ?rl= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __rlReady?: boolean;
        __rlError?: string;
    }
}

export async function boot(): Promise<void> {
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[rl] app error", info, err);
        window.__rlError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__rlReady = true;
}
