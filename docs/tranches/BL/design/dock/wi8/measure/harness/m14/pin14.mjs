// pin14.mjs <chromium|webkit> <wdist-dir> <label> <out.json>: MEASURE-14 part H.4 (RU-407 as amended M13-9, C13-6): the
// pinned arm on keyframes's form, a GlassDock with :collapse="false" (the invitation-form page with `mount=false`, m14/wpage)
// whose ref's expand() is called (window.__dock, the page's ref): before and after the call, and 300 ms after it,
// `expanded`, `isPinned`, the root's class list and every class change of the root during the call (a MutationObserver),
// 1440 fine and 390 coarse. Read on the tip's build and on the build with the arm out (m14/plant14.py ru407-arm): if
// nothing differs, the arm changes nothing on the page.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { launch14, sleep } from "./dock14.mjs";
import { rendererOf } from "./blur14.mjs";
const [eng, dist, label, outFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await launch14(eng); const out = { engine: eng, label, renderer: rendererOf(b, eng), cells: [] };
try {
    for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
        const c = await b.newContext({ viewport: o.w === 390 ? { width: 390, height: 844 } : { width: 1440, height: 900 }, ...(o.coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}) });
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
        try {
            const p = await c.newPage(); await p.goto("http://w.test/?n=6&mount=false&compact=0&cur=1");
            await p.waitForFunction(() => !!window.__dock, null, { timeout: 15000 }); await sleep(900);
            const r = await p.evaluate(async () => {
                const d = window.__dock; const root = window.__root.querySelector(".glass-dock");
                const v = (x) => (x && typeof x === "object" && "value" in x ? x.value : x);
                const snap = () => ({ expanded: v(d.expanded), isPinned: v(d.isPinned), cls: [...root.classList].filter((k) => !/^(w-|dock--)/.test(k)).sort().join(" ") });
                const changes = []; const mo = new MutationObserver((ms) => ms.forEach((m) => changes.push(root.className)));
                const before = snap(); mo.observe(root, { attributes: true, attributeFilter: ["class", "data-morphing"] });
                d.expand(); const sync = snap();
                await new Promise((res) => setTimeout(res, 300)); const later = snap(); mo.disconnect();
                return { before, sync, later, changes: changes.length };
            });
            out.cells.push({ w: o.w, ...r });
            console.log(`pin14 ${eng} ${label} ${o.w}: before expand() ${JSON.stringify(r.before)}; right after ${JSON.stringify(r.sync)}; 300 ms after ${JSON.stringify(r.later)}; root class/morph changes ${r.changes}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
