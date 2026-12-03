// Critic round 2 page boot: /?c2=1&s=<scenario>. Copied into <tree>/demo/__c2/ by
// build-c2.sh; the tree's demo/main.ts is wrapped so this runs only when ?c2= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __c2Ready?: boolean;
        __c2Error?: string;
    }
}

export async function boot(): Promise<void> {
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[c2] app error", info, err);
        window.__c2Error = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__c2Ready = true;
}
