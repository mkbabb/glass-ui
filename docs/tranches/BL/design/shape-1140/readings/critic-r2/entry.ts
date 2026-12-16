// Critic round 2 harness. /?c=critic&which=<overlay>&pill=1&kf=1&ha=1&opaque=1&scheme=dark
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
declare global { interface Window { __ready?: boolean } }
export async function boot(c: string, p: URLSearchParams): Promise<void> {
    const root = document.documentElement;
    const dark = p.get("scheme") === "dark";
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    if (p.get("pill")) root.style.setProperty("--radius-control", "var(--radius-pill)");
    if (p.get("opaque")) root.setAttribute("data-glass", "opaque");
    const extra: string[] = [];
    if (p.get("kf")) extra.push(":root{--radius-pill:1rem;--radius-card:1rem;}");
    if (p.get("ha")) extra.push('[data-slot="dialog-content"].sheet{--radius-ctx:var(--radius-3xl);}');
    if (extra.length) { const s = document.createElement("style"); s.textContent = extra.join("\n"); document.head.appendChild(s); }
    const Page = (await import("./page.vue")).default as Component;
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:r(.*)*", component: { render: () => null } }] });
    const app = createApp({ render: () => h("main", { style: "padding:24px" }, [h(Page, { which: p.get("which") ?? "", ha: !!p.get("ha") })]) });
    app.use(router); app.mount("#app"); await router.isReady(); await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 600));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__ready = true;
}
