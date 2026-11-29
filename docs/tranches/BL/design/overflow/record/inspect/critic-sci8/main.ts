import "../demo.css";
import { createApp } from "vue";
import Crit8 from "./Crit8.vue";

const app = createApp(Crit8);
app.config.errorHandler = (err) => {
    console.error("[crit8] app error", err);
};
app.mount("#app");
