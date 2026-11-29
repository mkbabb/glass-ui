// The round-2 critic's page boot: /?critic=1&s=<cell>&scheme=<light|dark>.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __crReady?: boolean;
        __crError?: string;
    }
}

export async function boot(): Promise<void> {
    const scheme = new URLSearchParams(window.location.search).get("scheme");
    if (scheme) document.documentElement.classList.toggle("dark", scheme === "dark");
    const app = createApp(Page);
    app.config.errorHandler = (err) => {
        window.__crError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__crReady = true;
}
