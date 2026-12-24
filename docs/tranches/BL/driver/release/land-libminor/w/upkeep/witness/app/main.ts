import "./app.css";
import { createApp } from "vue";
import App from "./App.vue";
const q = new URLSearchParams(location.search);
document.documentElement.classList.toggle("dark", q.get("t") === "dark");
document.documentElement.style.colorScheme = q.get("t") === "dark" ? "dark" : "light";
createApp(App, { s: q.get("s") ?? "selected" }).mount("#app");
