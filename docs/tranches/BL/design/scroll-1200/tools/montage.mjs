// montage.mjs <out.png> <width> <png...>: pictures side by side in one headless page, for reading by eye.
import { createRequire } from "node:module"; import { readFileSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const [out, w, ...f] = process.argv.slice(2);
const b = await pw.chromium.launch();
try { const p = await b.newPage({ viewport: { width: 1600, height: 800 } });
await p.setContent(`<body style="margin:8px;background:#c66;display:flex;flex-wrap:wrap;gap:8px;align-items:start">${f.map((x) => `<img style="width:${w}px" src="data:image/png;base64,${readFileSync(x).toString("base64")}">`).join("")}`);
await p.waitForTimeout(300); await p.screenshot({ path: out, fullPage: true }); } finally { await b.close(); }
