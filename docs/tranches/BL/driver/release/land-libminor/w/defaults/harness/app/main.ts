import "./app.css";
import { createApp } from "vue";
import App from "./App.vue";
const q = new URLSearchParams(location.search);
document.documentElement.classList.toggle("dark", q.get("theme") === "dark");
if (q.get("dir")) document.documentElement.dir = q.get("dir")!;
await Promise.all([400, 500, 600, 700].flatMap((w) => [document.fonts.load(`${w} 16px "Plus Jakarta Sans"`), document.fonts.load(`${w} 16px "Fira Code"`)]));
createApp(App, { scene: q.get("s") ?? "weight" }).mount("#app");
requestAnimationFrame(() => requestAnimationFrame(() => document.fonts.ready.then(() => ((window as any).__ready = true))));
