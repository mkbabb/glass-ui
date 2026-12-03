// Round 2 page boot: /?r2=1&s=<scenario>. Copied into <tree>/demo/__r2/ by
// build-r2.sh; the tree's demo/main.ts is wrapped so this runs only when ?r2= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __r2Ready?: boolean;
        __r2Error?: string;
    }
}

export async function boot(): Promise<void> {
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[r2] app error", info, err);
        window.__r2Error = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__r2Ready = true;
}
