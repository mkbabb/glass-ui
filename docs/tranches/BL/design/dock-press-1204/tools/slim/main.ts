// The witness pages: /slim/?mode=fourier|keepalive|select[&fold][&scheme=dark].
//   fourier    fourier's app dock: Home, the Sections menu, a rule, About, the theme seat, the seal
//   keepalive  the guard's own test dock: two buttons, one whose press folds the dock
//   select     a dock with a Select seat, whose pick folds the dock
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import Fourier from "./mounts/fourier.vue";
import Keepalive from "./mounts/keepalive.vue";
import SelectDock from "./mounts/select.vue";
import { startLog } from "./mounts/log";

declare global {
    interface Window {
        __ready?: boolean;
        __error?: string;
    }
}
const params = new URLSearchParams(window.location.search);
const dark = params.get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
const mode = params.get("mode") ?? "fourier";
const view = mode === "keepalive" ? Keepalive : mode === "select" ? SelectDock : Fourier;
startLog();
const app = createApp({ render: () => h(view) });
app.config.errorHandler = (err) => {
    window.__error = String(err);
};
app.mount("#app");
void nextTick().then(async () => {
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__ready = true;
});
