// The round-3 witness page: /slim/?[scheme=dark]. One hover dock between two plain buttons.
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Witness from "./mounts/witness.vue";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
    }
}
const dark = new URLSearchParams(window.location.search).get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const app = createApp({ render: () => h(Witness) });
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
app.mount("#app");
void nextTick().then(async () => {
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
