import "./app.css";
import { createApp } from "vue";
import App from "./App.vue";
const q = new URLSearchParams(location.search);
document.documentElement.classList.toggle("dark", q.get("t") === "dark");
createApp(App).mount("#app");
