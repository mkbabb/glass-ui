// serve.mjs — a plain static server for a built demo tree, used by the witness
// and capture scripts in-process. `serve(dist)` resolves to a listening server on a free
// port; any path that is not a file serves index.html (the demo's history routes).
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json", ".wasm": "application/wasm" };

export function serve(dist) {
    const DIST = resolve(dist);
    const server = createServer((req, res) => {
        const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
        let file = join(DIST, path);
        if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = [join(DIST, "index.html"), join(DIST, "demo/__own/index.html")].find(existsSync);
        res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        createReadStream(file).pipe(res);
    });
    return new Promise((r) => server.listen(0, "127.0.0.1", () => r(server)));
}
