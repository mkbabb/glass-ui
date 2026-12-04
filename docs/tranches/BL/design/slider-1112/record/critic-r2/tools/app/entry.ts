// The slider lane's page boot: /?sl=1&s=<scenario>. Copied into <tree>/demo/__sl/ by
// build.sh; the tree's demo/main.ts is wrapped so this runs only when ?sl= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __slReady?: boolean;
        __slError?: string;
    }
}

export async function boot(): Promise<void> {
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[sl] app error", info, err);
        window.__slError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__slReady = true;
}
