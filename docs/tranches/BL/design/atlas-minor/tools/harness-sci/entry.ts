// The witness page's boot: the builder's page, and the SCI critic's page for ?am=sci-*.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import SciPage from "./SciPage.vue";

declare global {
    interface Window {
        __amReady?: boolean;
        __amError?: string;
    }
}

export async function boot(): Promise<void> {
    const sci = (new URLSearchParams(window.location.search).get("am") ?? "").startsWith("sci-");
    const app = createApp(sci ? SciPage : Page);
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
