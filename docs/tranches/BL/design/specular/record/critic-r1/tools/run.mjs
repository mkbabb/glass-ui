// run.mjs --engine chromium|webkit --base <dist-demo> --cure <dist-demo> --out <dir>
//         [--grounds dark-busy,...] [--witness] [--crit]
// The critic's runner: serves the two built trees on two local ports, runs the build
// seat's witness.mjs (base, then cure) and crit.mjs as child processes, one at a time,
// and stops both servers in a finally. Run it under the guard (one browser at a time).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, resolve, dirname } from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes(n);
const engine = flag("--engine", "chromium");
const out = resolve(flag("--out"));
const grounds = flag("--grounds", "dark-busy,dark-plain,light-busy,light-plain");
const HERE = dirname(fileURLToPath(import.meta.url));
const WITNESS = resolve(HERE, "../../../harness/witness.mjs");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json" };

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
const run = (cmd, argv) => new Promise((ok) => {
    const child = spawn(cmd, argv, { stdio: "inherit" });
    child.on("exit", (code) => ok(code));
});

const servers = [];
try {
    const b = await serve(resolve(flag("--base"))); servers.push(b);
    const c = await serve(resolve(flag("--cure"))); servers.push(c);
    const bu = `http://127.0.0.1:${b.address().port}`; const cu = `http://127.0.0.1:${c.address().port}`;
    console.log("base", bu, "cure", cu);
    if (has("--witness")) for (const g of grounds.split(",")) for (const [t, u] of [["base", bu], ["cure", cu]]) {
        const code = await run("node", [WITNESS, "--url", u, "--engine", engine, "--grounds", g, "--out", join(out, `witness-${t}-${engine}-${g}.json`)]);
        console.log("witness", t, g, "exit", code);
    }
    if (has("--crit")) {
        const code = await run("node", [join(HERE, "crit.mjs"), "--base", bu, "--cure", cu, "--engine", engine, "--grounds", grounds, "--out", join(out, `crit-${engine}.json`)]);
        console.log("crit exit", code);
    }
    if (has("--crit2")) {
        const code = await run("node", [join(HERE, "crit2.mjs"), "--base", bu, "--cure", cu, "--engine", engine, "--grounds", grounds, "--out", join(out, `crit2-${engine}.json`)]);
        console.log("crit2 exit", code);
    }
    if (has("--crit3")) {
        const code = await run("node", [join(HERE, "crit3.mjs"), "--base", bu, "--cure", cu, "--engine", engine, "--grounds", grounds, "--out", join(out, `crit3-${engine}.json`)]);
        console.log("crit3 exit", code);
    }
    if (has("--shift")) for (const m of ["dark", "light"]) for (const [t, u] of [["base", bu], ["cure", cu]]) {
        const gate = resolve(HERE, "../../../../../audit/hover-shift/tools/shift-gate.mjs");
        const code = await run("node", [gate, `${u}/?sp=1&m=${m}&g=plain`, "--engine", engine, "--root", ".sp-page", "--json", join(out, `shift-${t}-${engine}-${m}.json`)]);
        console.log("shift", t, m, "exit", code);
    }
    if (has("--crit4")) {
        const code = await run("node", [join(HERE, "crit4.mjs"), "--base", bu, "--cure", cu, "--engine", engine, "--grounds", grounds, "--out", join(out, `crit4-${engine}.json`)]);
        console.log("crit4 exit", code);
    }
} finally {
    for (const s of servers) s.close();
}
