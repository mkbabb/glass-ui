// Pairs for the owner: v11.4.0 left, this minor right. node capture.mjs → ../captures/*.jpg
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { serve, sleep } from "./lib.mjs";
const HERE = path.dirname(new URL(import.meta.url).pathname); const OUT = HERE + "/../captures"; fs.mkdirSync(OUT, { recursive: true });
const pw = createRequire(HERE + "/../trees/tree/package.json")("playwright");
const S = {}; for (const k of ["demo-base", "demo-cure", "w-base", "w-cure"]) { const s = await serve(`${HERE}/../trees/${k}`); S[k] = [s, `http://127.0.0.1:${s.address().port}`]; }
const ROUTES = ["/", "/display/card", "/display/buttons", "/containers/dialog", "/containers/sheet", "/containers/dropdown-menu", "/feedback/toast", "/navigation/tabs", "/navigation/carousel", "/forms/select", "/forms/labeled-field", "/forms/chip", "/data/timeline", "/data/sortable-list", "/foundations/typography", "/dock"];
const W = [["parts-rtl", "s=parts&dir=rtl"], ["parts-base-14", "s=parts&base=14px"], ["parts-base-20", "s=parts&base=20px"], ["fields-rtl", "s=fields&dir=rtl"], ["dialog", "s=dialog"], ["sheet", "s=sheet"], ["toast", "s=toast"], ["menu", "s=menu"], ["options", "s=options"], ["rim", "s=rim"], ["near", "s=near"], ["more-rtl", "s=more&dir=rtl"]];
const browser = await pw.chromium.launch();
try {
    for (const [w, h, touch] of [[390, 844, true], [1440, 900, false]]) for (const theme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, colorScheme: theme, reducedMotion: "reduce", deviceScaleFactor: 1 });
        await ctx.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme);
        try {
            const jobs = [...ROUTES.map((r) => [r === "/" ? "home" : r.slice(1).replace("/", "-"), "demo", r, "main h1"]), ...W.map(([n, q]) => [n, "w", `/?t=${theme}&${q}`, "[data-p=state]"])];
            for (const [name, kind, url, sel] of jobs) {
                const shots = [];
                for (const b of ["base", "cure"]) { const p = await ctx.newPage(); await p.goto(S[`${kind}-${b}`][1] + url, { waitUntil: "load" }); await p.waitForSelector(sel, { state: "attached", timeout: 15000 }); await sleep(900); shots.push((await p.screenshot({ type: "jpeg", quality: 80 })).toString("base64")); await p.close(); }
                const p = await browser.newPage({ viewport: { width: w * 2 + 12, height: h } }); await p.setContent(`<body style="margin:0;display:flex;gap:12px;background:#888">${shots.map((s) => `<img width=${w} height=${h} src="data:image/jpeg;base64,${s}">`).join("")}`); await sleep(100); await p.screenshot({ path: `${OUT}/${name}-${w}-${theme}.jpg`, type: "jpeg", quality: 72 }); await p.close();
            }
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); for (const [s] of Object.values(S)) { s.close(); s.closeAllConnections?.(); } }
console.log("captured", fs.readdirSync(OUT).length); process.exit(0);
