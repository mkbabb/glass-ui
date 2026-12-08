import "./probe.css";
import { createApp } from "vue";
import Probe from "./Probe.vue";

const q = new URLSearchParams(location.search);
if (q.get("theme") === "dark") {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
} else document.documentElement.style.colorScheme = "light";
// The site's flattening: both floating radii zeroed.
document.documentElement.style.setProperty("--glass-blur-floating-radius", "0px");
document.documentElement.style.setProperty("--glass-blur-overlay-radius", "0px");
createApp(Probe, { opaque: q.get("opaque") === "1", which: q.get("which") ?? "all" }).mount("#app");
