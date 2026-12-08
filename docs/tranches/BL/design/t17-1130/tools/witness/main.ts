import "./witness.css";
import { createApp } from "vue";
import Witness from "./Witness.vue";

const q = new URLSearchParams(location.search);
if (q.get("theme") === "dark") {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
} else document.documentElement.style.colorScheme = "light";
createApp(Witness, { cell: q.get("cell") ?? "mark" }).mount("#app");
