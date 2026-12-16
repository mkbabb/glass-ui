// Critic round 3 harness. /?c=critic&which=<cell>&mode=<plain|pill|s24|s2>&scheme=dark
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
declare global { interface Window { __ready?: boolean } }
const MODES: Record<string, string> = {
    pill: ":root{--radius-control:var(--radius-pill);}",
    s24: ":root{--radius-surface:24px;}",
    s2: ":root{--radius-surface:2px;--radius-control:2px;--radius-mark:2px;}",
    sub: ".sub-theme{--radius-control:12px;--radius-surface:20px;}",
    theme4: ":root{--radius-mark:4px;--radius-control:4px;--radius-surface:4px;}",
    ctl2: ":root{--radius-control:2px;}",
};
export async function boot(c: string, p: URLSearchParams): Promise<void> {
    const root = document.documentElement;
    const dark = p.get("scheme") === "dark";
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    const mode = p.get("mode") ?? "plain";
    if (MODES[mode]) { const s = document.createElement("style"); s.textContent = MODES[mode]; document.head.appendChild(s); }
    const Page = (await import("./page.vue")).default as Component;
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:r(.*)*", component: { render: () => null } }] });
    const app = createApp({ render: () => h("main", { style: "padding:24px" }, [h(Page, { which: p.get("which") ?? "" })]) });
    app.use(router); app.mount("#app"); await router.isReady(); await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 700));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__ready = true;
}
