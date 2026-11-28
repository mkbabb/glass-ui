import "../demo.css";
import { createApp } from "vue";
import Crit5 from "./Crit5.vue";

const app = createApp(Crit5);
app.config.errorHandler = (err) => {
    console.error("[crit5] app error", err);
};
app.mount("#app");
