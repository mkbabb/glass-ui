// demo.mjs — serves the built demo on a free port for the scripts beside it.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const DIST = join(resolve(import.meta.dirname, "../.."), "dist-demo");
const TYPES = {
    ".css": "text/css",
    ".html": "text/html",
    ".js": "text/javascript",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
};

export async function serveDemo() {
    if (!existsSync(join(DIST, "index.html"))) {
        console.error("no dist-demo: run `npm run demo:dist:build` first");
        process.exit(1);
    }
    const server = createServer((req, res) => {
        const asked = join(DIST, new URL(req.url, "http://x").pathname);
        const file = existsSync(asked) && statSync(asked).isFile() ? asked : join(DIST, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
        createReadStream(file).pipe(res);
    });
    await new Promise((done) => server.listen(0, "127.0.0.1", done));
    return { server, base: `http://127.0.0.1:${server.address().port}` };
}
