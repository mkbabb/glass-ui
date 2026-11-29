// run3.mjs --engine chromium|webkit --base <dist-demo> --cure <dist-demo> --out <dir> [--quick]
// Serves both built trees on two local ports, runs each probe as a child, one at a time
// (one browser at a time), and stops both servers in a finally. Run under the guard; a
// WebKit run under `guarded --exclusive webkit`.
//   the build seat's btnstate.mjs (B1, B2) on four grounds;
//   crit3.mjs (this seat's cells) on four grounds;
//   the build seat's witness.mjs (round 1's) on the cure, dark plain and light busy, and
//   on the base, dark plain.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, resolve, dirname } from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const engine = flag("--engine", "chromium");
const out = resolve(flag("--out"));
const HERE = dirname(fileURLToPath(import.meta.url));
const SPEC = resolve(HERE, "../../..");
const R3 = join(SPEC, "harness/r3");
const WITNESS = join(SPEC, "harness/witness.mjs");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json" };
const ALL = "dark-busy,dark-plain,light-busy,light-plain";

function serve(root) {
    const server = createServer(async (req, res) => {
        try {
            let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
            if (p.endsWith("/")) p += "index.html";
            let file = join(root, p);
            try { if (!(await stat(file)).isFile()) file = join(root, "index.html"); } catch { file = join(root, "index.html"); }
            const body = await readFile(file);
            res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
            res.end(body);
        } catch (e) { res.writeHead(500); res.end(String(e)); }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}
const run = (argv) => new Promise((ok) => {
    const child = spawn("node", argv, { stdio: "inherit" });
    child.on("exit", (code) => ok(code));
});

const servers = [];
try {
    const b = await serve(resolve(flag("--base"))); servers.push(b);
    const c = await serve(resolve(flag("--cure"))); servers.push(c);
    const bu = `http://127.0.0.1:${b.address().port}`; const cu = `http://127.0.0.1:${c.address().port}`;
    console.log("base", bu, "cure", cu, new Date().toISOString());
    const pair = ["--base", bu, "--cure", cu, "--engine", engine, "--grounds", ALL];
    console.log("crit3 exit", await run([join(HERE, "crit3.mjs"), ...pair, "--out", join(out, `crit3-${engine}.json`)]), new Date().toISOString());
    console.log("btn exit", await run([join(R3, "btnstate.mjs"), ...pair, "--out", join(out, `btn-${engine}.json`)]), new Date().toISOString());
    for (const [t, u, g] of [["cure", cu, "dark-plain"], ["cure", cu, "light-busy"], ["base", bu, "dark-plain"]]) {
        const code = await run([WITNESS, "--url", u, "--engine", engine, "--grounds", g, "--out", join(out, `witness-${t}-${engine}-${g}.json`)]);
        console.log("witness", t, g, "exit", code, new Date().toISOString());
    }
} finally {
    for (const s of servers) s.close();
}
