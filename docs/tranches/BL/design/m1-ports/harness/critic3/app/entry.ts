// Round 3's critic page boot: /?c3=1&s=<scenario>. Copied into <tree>/demo/__c3/ by
// build-c3.sh; the tree's demo/main.ts is wrapped so this runs only when ?c3= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __c3Ready?: boolean;
        __c3Error?: string;
    }
}

export async function boot(): Promise<void> {
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[c3] app error", info, err);
        window.__c3Error = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__c3Ready = true;
}
