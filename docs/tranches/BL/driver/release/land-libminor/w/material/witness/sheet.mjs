// sheet.mjs <scheme> <width> <out> <names,…>: before and after side by side, for review.
import path from "node:path"; import fs from "node:fs"; import { HERE, chromium } from "./lib.mjs";
const [scheme, w, out, names] = process.argv.slice(2); const cap = path.join(HERE, "../captures"); const k = w === "390" ? 230 : 760;
const img = (d, n) => `<img width=${k} src="data:image/jpeg;base64,${fs.readFileSync(path.join(cap, d, `${n}-${scheme}-${w}.jpg`)).toString("base64")}">`;
const b = await chromium.launch(); try { const p = await b.newPage({ viewport: { width: w === "390" ? 1900 : 1540, height: 600 } }); await p.setContent(`<body style="margin:4px;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:4px">${names.split(",").map((n) => `<div>${n}<br>${img("before", n)} ${img("after", n)}</div>`).join("")}`); await p.screenshot({ path: out, fullPage: true }); } finally { await b.close(); }
