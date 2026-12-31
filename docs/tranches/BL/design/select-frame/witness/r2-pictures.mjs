// node r2-pictures.mjs: the pictures, two shots side by side at 390 px each, drawn in one headless page.
import { createRequire } from "node:module"; import { existsSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), S = `${here}../readings/shots/`, pw = createRequire(`${here}../trees/base-1150/package.json`)("playwright");
const jobs = [20, 50, 85].flatMap((p) => [[`trigger-at-${p}-percent`, `844-${p}-finger-y157-base-1150-chromium`, `844-${p}-finger-y157-cure-1150-chromium`]]).concat([["short-list-at-50-percent", "short-7-50-base-1150-chromium", "short-7-50-short-1150-chromium"], ["short-list-at-70-percent", "short-4-70-base-1150-chromium", "short-4-70-short-1150-chromium"]]);
const b = await pw.chromium.launch();
try { const p = await (await b.newContext({ viewport: { width: 800, height: 844 } })).newPage();
    for (const [out, ...two] of jobs) { if (!two.every((f) => existsSync(`${S}${f}.png`))) { console.log(`no shot for ${out}`); continue; }
        await p.setContent(`<body style="margin:0;display:flex;gap:20px;background:#888">${two.map((f) => `<img width=390 height=844 src="data:image/png;base64,${readFileSync(`${S}${f}.png`).toString("base64")}">`).join("")}`); await p.waitForFunction(() => [...document.images].every((i) => i.complete)); await p.screenshot({ path: `${here}../pictures/${out}.png` }); console.log(out); }
} finally { await b.close(); }
