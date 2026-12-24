import "@demo/demo.css"; import { createSSRApp } from "vue"; import App from "@demo/App.vue"; import { router } from "@demo/router";
const app = createSSRApp(App).use(router);
app.config.warnHandler = (m, _i, trace) => { console.warn("[vue] " + m + trace); };
app.config.errorHandler = (e: any) => { console.error("[vue-error] " + (e?.stack ?? e)); };
void router.isReady().then(() => { app.mount("#app"); document.documentElement.dataset.mounted = "1"; });
