// The M1 ports page boot: /?m1=1&s=<scenario>. Copied into <tree>/demo/__m1/ by build.sh;
// the tree's demo/main.ts is wrapped so this runs only when ?m1= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __m1Ready?: boolean;
        __m1Error?: string;
    }
}

export async function boot(): Promise<void> {
    // The scheme is the context's: glass-ui reads `.dark` on the root.
    document.documentElement.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[m1] app error", info, err);
        window.__m1Error = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__m1Ready = true;
}
