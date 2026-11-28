import "../demo.css";
import { createApp } from "vue";
import Crit6 from "./Crit6.vue";

const app = createApp(Crit6);
app.config.errorHandler = (err) => {
    console.error("[crit6] app error", err);
};
app.mount("#app");
