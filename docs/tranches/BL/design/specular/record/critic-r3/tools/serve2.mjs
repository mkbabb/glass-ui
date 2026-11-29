// serve2.mjs <base dist> <cure dist> <script> [args...]: serves both trees, runs the script
// with --base and --cure set, then stops both servers.
import { createServer } from "node:http"; import { readFile, stat } from "node:fs/promises"; import { join, extname, resolve } from "node:path"; import { spawn } from "node:child_process";
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const serve = (root) => new Promise((ok) => { const s = createServer(async (q, r) => { let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; let f = join(root, p); try { if (!(await stat(f)).isFile()) f = join(root, "index.html"); } catch { f = join(root, "index.html"); } r.writeHead(200, { "content-type": T[extname(f)] ?? "application/octet-stream" }); r.end(await readFile(f)); }); s.listen(0, "127.0.0.1", () => ok(s)); });
const [base, cure, script, ...rest] = process.argv.slice(2); const ss = [];
try { const b = await serve(resolve(base)); ss.push(b); const c = await serve(resolve(cure)); ss.push(c);
  await new Promise((ok) => spawn("node", [script, "--base", `http://127.0.0.1:${b.address().port}`, "--cure", `http://127.0.0.1:${c.address().port}`, ...rest], { stdio: "inherit" }).on("exit", ok));
} finally { for (const s of ss) s.close(); }
