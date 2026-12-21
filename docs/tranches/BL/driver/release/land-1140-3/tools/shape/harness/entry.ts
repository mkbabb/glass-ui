// The shape-1140 lane's harness entry. build.sh copies this folder into a tree's
// demo/__shape/ and wraps the demo entry, so /?c=<name> boots one page here and any
// other URL boots the demo itself.
//
//   /?c=<name>[&scheme=dark][&theme=4][&bar=2][&opaque=root|div][&which=<overlay>]
//
// theme=N   sets --radius-mark, --radius-control and --radius-surface to N px on <html>
// bar=N     sets --radius-bar to N px on <html>
// opaque    root: data-glass="opaque" on <html>; div: on the page's wrapper only
// site=S    one site's own lines, or a line a letter offers, in an unlayered <style> as the
//           site's sheet has them (SITE_LINES); `ha` and `has` also put Home Assistant's
//           class `sheet` on the sites page's DialogContent and SheetContent
// window.__shapeReady turns true once the page has mounted, fonts have loaded and two
// frames have passed.
import "../demo.css";
import { createApp, h, type Component } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

const PAGES: Record<string, () => Promise<{ default: Component }>> = {
    controls: () => import("./pages/controls.vue"),
    seated: () => import("./pages/seated.vue"),
    dock: () => import("./pages/dock.vue"),
    surfaces: () => import("./pages/surfaces.vue"),
    sites: () => import("./pages/sites.vue"),
    flip: () => import("./pages/flip.vue"),
    label: () => import("./pages/label.vue"),
};

// Each site's lines as its own stylesheet states them (SITES.md cites the file and line),
// and each line a letter offers in their place.
const SITE_LINES: Record<string, string> = {
    // the line every letter gives for rounder controls, and its stadium form
    pill: ":root { --radius-control: var(--radius-pill); }",
    stadium: ":root { --radius-control: var(--radius-stadium); }",
    // a 2 px control corner alone (the landing's option cell)
    ctl2: ":root { --radius-control: 2px; }",
    // keyframes.js critical-css.ts:57-58; then the letter's line in place of the card line
    kf: ":root { --radius-pill: 1rem; --radius-card: 1rem; }",
    kfs: ":root { --radius-pill: 1rem; --radius-surface: 1rem; }",
    // Home Assistant sheet.css:18-20; then the letter's line in its place
    ha: '[data-slot="dialog-content"].sheet { --radius-ctx: var(--radius-3xl); }',
    has: ".sheet { --radius-surface: var(--radius-3xl); }",
    // the wedding tracker's :root card line; then the letter's line in its place
    tr: ":root { --radius-card: var(--radius-3xl); }",
    trs: ":root { --radius-surface: var(--radius-3xl); }",
    // the invitation admin/style.css:119-122; then the letter's line in place of card and dialog
    inv: ":root { --radius: 0.875rem; --radius-card: 1.75rem; --radius-dialog: 1.75rem; --radius-field: 1.125rem; }",
    invs: ":root { --radius: 0.875rem; --radius-surface: 1.75rem; --radius-field: 1.125rem; }",
};

declare global {
    interface Window {
        __shapeReady?: boolean;
    }
}

export async function boot(c: string, params: URLSearchParams): Promise<void> {
    const dark = params.get("scheme") === "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    const theme = params.get("theme");
    if (theme) {
        for (const t of ["--radius-mark", "--radius-control", "--radius-surface"]) root.style.setProperty(t, `${theme}px`);
    }
    const bar = params.get("bar");
    if (bar) root.style.setProperty("--radius-bar", `${bar}px`);
    if (params.get("opaque") === "root") root.setAttribute("data-glass", "opaque");
    const site = params.get("site");
    if (site) {
        const css = SITE_LINES[site];
        if (!css) throw new Error(`no site lines "${site}"`);
        const style = document.createElement("style");
        style.textContent = css;
        document.head.appendChild(style);
    }
    const load = PAGES[c];
    if (!load) throw new Error(`no harness page "${c}"`);
    const Page = (await load()).default;
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: "/:rest(.*)*", component: { render: () => null } }],
    });
    const app = createApp({
        render: () =>
            h(
                "main",
                {
                    class: "shape-root",
                    "data-testid": "shape-root",
                    "data-glass": params.get("opaque") === "div" ? "opaque" : undefined,
                    style: "padding: 24px; box-sizing: border-box;",
                },
                [h(Page, { which: params.get("which") ?? "", ha: site === "ha" || site === "has" })],
            ),
    });
    app.use(router);
    app.mount("#app");
    await router.isReady();
    await document.fonts.ready;
    await new Promise<void>((r) => setTimeout(r, 400));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.__shapeReady = true;
}
