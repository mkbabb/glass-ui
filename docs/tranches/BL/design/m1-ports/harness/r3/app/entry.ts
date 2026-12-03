// Build round 3's page boot: /?r3=1&s=<scenario>. Copied into <tree>/demo/__r3/ by
// build-r3.sh; the tree's demo/main.ts is wrapped so this runs only when ?r3= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __r3Ready?: boolean;
        __r3Error?: string;
    }
}

export async function boot(): Promise<void> {
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[r3] app error", info, err);
        window.__r3Error = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__r3Ready = true;
}
