// serve.mjs: serve a tree's built witness page (dist-safari) to a Playwright context
// through page routes, with no server process. `routeTree(ctx, tree)` answers every
// request to http://<label>.dock.test/ from <tree>/dist-safari.
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".json": "application/json" };

export async function routeTree(ctx, label, tree) {
    const root = join(tree, "dist-safari");
    await ctx.route(`http://${label}.dock.test/**`, async (route) => {
        const url = new URL(route.request().url());
        let path = normalize(decodeURIComponent(url.pathname)).replace(/^\/+/, "");
        if (!path || path.endsWith("/")) path += "index.html";
        try {
            const body = await readFile(join(root, path));
            await route.fulfill({ status: 200, body, contentType: TYPES[extname(path)] ?? "application/octet-stream" });
        } catch {
            await route.fulfill({ status: 404, body: "not found" });
        }
    });
    return `http://${label}.dock.test`;
}
