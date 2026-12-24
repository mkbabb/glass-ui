// The tile lane's page: /?scheme=light|dark. tools/build.sh copies this folder into the
// tree's demo/__tile/ and builds it with the demo's own plugins and stylesheet.
import "../demo.css";
import "./h.css";
import { createApp } from "vue";
import App from "./App.vue";
const dark = new URLSearchParams(location.search).get("scheme") === "dark";
document.documentElement.classList.toggle("dark", dark);
document.documentElement.style.colorScheme = dark ? "dark" : "light";
createApp(App).mount("#app");
void document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => ((window as any).__ready = true))));
