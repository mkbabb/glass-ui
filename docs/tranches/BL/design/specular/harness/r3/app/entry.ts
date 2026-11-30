// The specular witness page boot: /?sp=1&m=dark|light&g=busy|plain mounts round 2's page
// unchanged; ?sp=3 mounts round 3's (Page3.vue: the critic's round-2 cells and the glass
// Buttons that hold a state). Copied into <tree>/demo/__spec/ by r3/build-tree.sh; the
// tree's demo/main.ts is wrapped so this runs only when ?sp= is set.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";
import Page3 from "./Page3.vue";

declare global {
    interface Window {
        __spReady?: boolean;
        __spError?: string;
    }
}

export async function boot(): Promise<void> {
    const params = new URLSearchParams(window.location.search);
    document.documentElement.classList.toggle("dark", params.get("m") === "dark");
    const app = createApp(params.get("sp") === "3" ? Page3 : Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[sp] app error", info, err);
        window.__spError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__spReady = true;
}
