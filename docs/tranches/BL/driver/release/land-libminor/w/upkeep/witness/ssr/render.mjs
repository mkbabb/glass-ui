// Every demo page rendered on the server, in plain Node (no DOM): BUILD=<name>.
import fs from "node:fs"; import path from "node:path";
const out = path.resolve(import.meta.dirname, "../../trees/ssr-" + process.env.BUILD);
const { render, pages } = await import(out + "/server/server.js");
const man = JSON.parse(fs.readFileSync(out + "/client/.vite/manifest.json")); const entry = Object.values(man).find((c) => c.isEntry);
const css = new Set(); const seen = new Set(); (function walk(c) { if (seen.has(c)) return; seen.add(c); (c.css ?? []).forEach((f) => css.add(f)); (c.imports ?? []).forEach((i) => walk(man[i])); })(entry);
fs.rmSync(out + "/pages", { recursive: true, force: true }); let bad = 0; const rows = [];
for (const url of pages) {
    try {
        const { html, teleports, warns } = await render(url);
        const doc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${[...css].map((f) => `<link rel="stylesheet" href="/${f}">`).join("")}</head><body>${teleports.body ?? ""}<div id="app">${html}</div><script type="module" src="/${entry.file}"></script></body></html>`;
        const f = `${out}/pages${url === "/" ? "/index" : url}.html`; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, doc);
        const w = [...new Set(warns)]; rows.push({ url, bytes: html.length, teleports: Object.keys(teleports), warns: w }); if (w.length) { bad++; console.log("WARN", url, w.slice(0, 3)); }
    } catch (e) { bad++; rows.push({ url, error: String(e?.stack ?? e).split("\n").slice(0, 4).join(" | ") }); console.log("FAIL", url, rows.at(-1).error.slice(0, 330)); }
}
fs.writeFileSync(path.resolve(import.meta.dirname, `../../readings/ssr-render-${process.env.BUILD}.json`), JSON.stringify({ at: new Date().toString(), node: process.version, rows }, null, 1));
console.log(`${pages.length - bad}/${pages.length} pages render`); process.exit(bad ? 1 : 0);
