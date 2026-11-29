import "../demo.css";
import { createApp } from "vue";
import V11 from "./V11.vue";

const app = createApp(V11);
app.config.errorHandler = (err) => {
    console.error("[v11] app error", err);
};
app.mount("#app");
