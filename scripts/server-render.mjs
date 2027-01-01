// Every page of the demo rendered where there is no DOM, as a site that prerenders
// (vite-ssg) asks of every part it uses. Prints one JSON line: the pages rendered and each
// fault. `tests/demo/server-render.test.ts` runs it.
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { createServer } from "vite";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const server = await createServer({
    root,
    configFile: false,
    appType: "custom",
    logLevel: "error",
    plugins: [vue()],
    resolve: { alias: { "@glass": resolve(root, "src") } },
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, watch: null, ws: false },
});
const faults = [];
let pages = [];
try {
    const load = (path) => server.ssrLoadModule(path);
    const { default: App } = await load("/demo/App.vue");
    const { router } = await load("/demo/router.ts");
    const { CATEGORIES } = await load("/demo/stories/manifest.ts");
    pages = ["/", ...CATEGORIES.flatMap((c) => [`/${c.id}`, ...c.stories.map((s) => `/${c.id}/${s.id}`)])];
    for (const page of pages) {
        const app = createSSRApp(App).use(router);
        app.config.errorHandler = (error) => faults.push(`${page}: ${error?.stack ?? error}`.slice(0, 600));
        app.config.warnHandler = (message) => faults.push(`${page}: ${message}`);
        await router.push(page);
        const html = await renderToString(app);
        if (!html.includes('id="demo-main"')) faults.push(`${page}: rendered no page`);
    }
} finally {
    await server.close();
}
console.log(JSON.stringify({ pages: pages.length, faults }));
process.exit(faults.length ? 1 : 0);
