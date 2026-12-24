import "./app.css";
import { createApp } from "vue";
import App from "./App.vue";
const q = new URLSearchParams(location.search); const root = document.documentElement;
root.classList.toggle("dark", q.get("t") === "dark"); root.style.colorScheme = q.get("t") === "dark" ? "dark" : "light";
if (q.get("dir")) root.dir = q.get("dir")!;
if (q.get("root")) root.style.fontSize = q.get("root")!;
if (q.get("base")) root.style.setProperty("--ui-base-size", q.get("base")!);
createApp(App).mount("#app");
