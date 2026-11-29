// The witness page's boot: the builder's page, the round-2 critic's page for ?am=sci-*,
// round 3's page for ?am=r3-*, and the round-3 critic's page for ?am=s4-*.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import SciPage from "./SciPage.vue";
import R3Page from "./R3Page.vue";
import S4Page from "./S4Page.vue";

declare global {
    interface Window {
        __amReady?: boolean;
        __amError?: string;
    }
}

export async function boot(): Promise<void> {
    const mode = new URLSearchParams(window.location.search).get("am") ?? "";
    const page = mode.startsWith("s4-") ? S4Page : mode.startsWith("r3-") ? R3Page : mode.startsWith("sci-") ? SciPage : Page;
    const app = createApp(page);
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
