// The round-6 critic's page: /?k6=1&c=<cell>. Copied into <tree>/demo/__critic6/ by
// build-k6.sh, beside the record's own page, which it leaves unchanged.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Critic from "./Critic.vue";

export async function boot(): Promise<void> {
    const app = createApp(Critic);
    app.config.errorHandler = (err) => {
        (window as unknown as { __psError?: string }).__psError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    (window as unknown as { __psReady?: boolean }).__psReady = true;
}
