import "../demo.css";
import { createApp } from "vue";
import Crit7 from "./Crit7.vue";

const app = createApp(Crit7);
app.config.errorHandler = (err) => {
    console.error("[crit7] app error", err);
};
app.mount("#app");
