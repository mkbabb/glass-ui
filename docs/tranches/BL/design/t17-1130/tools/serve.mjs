// serve.mjs <dir> <port>: a static file server for one built page set, stopped by its run script.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const [dir, port] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".wasm": "application/wasm" };
createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    let p = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    let f = join(dir, p);
    try {
        if ((await stat(f)).isDirectory()) f = join(f, "index.html");
    } catch {
        // an app route: the SPA's index
        f = join(dir, "index.html");
    }
    try {
        const body = await readFile(f);
        res.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream", "cache-control": "no-store" });
        res.end(body);
    } catch {
        res.writeHead(404);
        res.end();
    }
}).listen(Number(port), "127.0.0.1");
