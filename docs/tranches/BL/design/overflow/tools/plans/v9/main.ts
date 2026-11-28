import "../demo.css";
import { createApp } from "vue";
import V9 from "./V9.vue";

const app = createApp(V9);
app.config.errorHandler = (err) => {
    console.error("[sci9] app error", err);
};
app.mount("#app");
