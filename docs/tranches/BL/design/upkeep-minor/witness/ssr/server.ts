import { createSSRApp } from "vue"; import { renderToString } from "vue/server-renderer";
import App from "@demo/App.vue"; import { router } from "@demo/router"; import { CATEGORIES } from "@demo/stories/manifest";
export const pages = ["/", ...CATEGORIES.flatMap((c: any) => [`/${c.id}`, ...c.stories.map((s: any) => `/${c.id}/${s.id}`)])];
export async function render(url: string) {
    const warns: string[] = []; const app = createSSRApp(App).use(router);
    app.config.warnHandler = (m) => { warns.push(m); }; let err: any; app.config.errorHandler = (e) => { err ??= e; };
    await router.push(url); await router.isReady();
    const ctx: any = {}; const html = await renderToString(app, ctx); if (err) throw err;
    return { html, teleports: ctx.teleports ?? {}, warns };
}
