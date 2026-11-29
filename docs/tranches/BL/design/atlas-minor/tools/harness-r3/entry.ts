// The witness page's boot: the builder's page, the SCI critic's page for ?am=sci-*, and
// round 3's page for ?am=r3-*.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import SciPage from "./SciPage.vue";
import R3Page from "./R3Page.vue";

declare global {
    interface Window {
        __amReady?: boolean;
        __amError?: string;
    }
}

export async function boot(): Promise<void> {
    const mode = new URLSearchParams(window.location.search).get("am") ?? "";
    const app = createApp(mode.startsWith("r3-") ? R3Page : mode.startsWith("sci-") ? SciPage : Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[am] app error", info, err);
        window.__amError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__amReady = true;
}
