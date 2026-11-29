// The round-6 hosts page: /?r8=1&c=<cell>. Copied into <tree>/demo/__hosts/ by
// build-r8.sh, beside the record's own page, which it leaves unchanged.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Hosts from "./Hosts.vue";

export async function boot(): Promise<void> {
    const app = createApp(Hosts);
    app.config.errorHandler = (err) => {
        (window as unknown as { __psError?: string }).__psError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    (window as unknown as { __psReady?: boolean }).__psReady = true;
}
