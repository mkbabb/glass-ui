// serve.mjs <root> <port>: serves <root>/<label>/... for every built label (copied from the sheet lane's r9/serve.mjs), with each
// label's index.html for any path under it that names no file. Started as a child of a
// guarded run and stopped by it.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const [root, port] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    const parts = url.pathname.split("/").filter(Boolean);
    const label = parts[0];
    if (!label) return res.writeHead(404).end();
    let file = normalize(join(root, ...parts));
    if (!file.startsWith(normalize(root))) return res.writeHead(403).end();
    try {
        if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    } catch {
        file = join(root, label, "index.html");
    }
    try {
        const body = await readFile(file);
        res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
        res.end(body);
    } catch {
        res.writeHead(404).end();
    }
}).listen(Number(port), "127.0.0.1", () => console.log(`serving ${root} on ${port}`));
