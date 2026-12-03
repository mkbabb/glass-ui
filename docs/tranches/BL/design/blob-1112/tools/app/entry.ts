// The blob lane's page boot: /?bl=1&s=<scenario>. Copied into <tree>/demo/__bl/ by
// build.sh; the tree's demo/main.ts is wrapped so this runs only when ?bl= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __blReady?: boolean;
        __blError?: string;
    }
}

export async function boot(): Promise<void> {
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[bl] app error", info, err);
        window.__blError = String(err);
    };
    app.mount("#app");
    await nextTick();
    window.__blReady = true;
}
