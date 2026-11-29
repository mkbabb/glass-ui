import "./harness.css";
import { createApp } from "vue";
import App from "./App.vue";

const cell = new URLSearchParams(location.search).get("cell") ?? "";
if (cell.startsWith("dlg")) document.documentElement.setAttribute("data-classic-bar", "");
// GL-18's page layouts: a page that scrolls on the body, atlas's root, and a root and
// body that hide sideways, which makes the body a scroll container as tall as its content.
if (["body-scroll", "clip-page", "xhidden-page"].includes(cell)) document.documentElement.setAttribute(`data-${cell}`, "");

const w = window as unknown as { __errors: string[]; __ready: boolean };
w.__errors = [];
const app = createApp(App);
app.config.errorHandler = (err, _i, info) => {
    w.__errors.push(`${info}: ${String(err)}`);
};
app.mount("#app");
requestAnimationFrame(() => requestAnimationFrame(() => (w.__ready = true)));
