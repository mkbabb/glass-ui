import "./app.css";
import { createApp } from "vue";
import App from "./App.vue";
document.documentElement.classList.toggle("dark", new URLSearchParams(location.search).get("t") === "dark");
createApp(App).mount("#app");
