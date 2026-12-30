import { createApp } from "vue";
import "./probe.css";
import App from "./App.vue";
if (new URLSearchParams(location.search).get("theme") === "dark") document.documentElement.classList.add("dark");
createApp(App).mount("#app");
(window as unknown as { __ready: boolean }).__ready = true;
