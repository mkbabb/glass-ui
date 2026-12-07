// /page/?cell=<name>[&scheme=dark][&dir=rtl]: one cell per load (critic round 4).
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Witness from "./mounts/cells.vue";

declare global {
    interface Window {
        __ready?: boolean;
        __errors?: string[];
    }
}
window.__errors = [];
window.addEventListener("error", (e) => window.__errors!.push(String(e.message)));
window.addEventListener("unhandledrejection", (e) => window.__errors!.push(String(e.reason)));
const q = new URLSearchParams(window.location.search);
const dark = q.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
document.documentElement.dir = q.get("dir") === "rtl" ? "rtl" : "ltr";
const app = createApp({ render: () => h(Witness, { cell: q.get("cell") ?? "" }) });
app.config.errorHandler = (err) => {
    window.__errors!.push(String(err));
};
app.mount("#app");
// No read of document.fonts here: the font cell must not prime the wait it witnesses.
void nextTick().then(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
