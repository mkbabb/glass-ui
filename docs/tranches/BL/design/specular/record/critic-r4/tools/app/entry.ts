// The witness page boot (round 3's entry, with ?sp=4 added for the round-4 critic's page).
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import Page3 from "./Page3.vue";
import Page4 from "./Page4.vue";

declare global {
    interface Window {
        __spReady?: boolean;
        __spError?: string;
    }
}

export async function boot(): Promise<void> {
    const params = new URLSearchParams(window.location.search);
    document.documentElement.classList.toggle("dark", params.get("m") === "dark");
    const sp = params.get("sp");
    const app = createApp(sp === "4" ? Page4 : sp === "3" ? Page3 : Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[sp] app error", info, err);
        window.__spError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__spReady = true;
}
