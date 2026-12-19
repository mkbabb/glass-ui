// ha13.mjs <chromium|webkit> <label=hadist-dir,...> <out.json>: MEASURE-13 part H.2, RU-346 as amended M8. w-ha (m13/hapage,
// names both trees export) built on the tip's tree and on v11.2.2's, served from disk through the context's routes; one
// browser per run, a context per cell, closed in finally. Cells: 390 coarse and 1000, 1440 and 2560 fine, the current
// tab Home and Rooms, the dock opened (a hover, or a tap on a coarse pointer), its fades settled. Per cell: the root's
// box, the plate's, the content's outer edges (the first and last seat), the root's inline pads, whether the run fits
// (scrollWidth within its client box). RU-346's clause, judged on the tip with v11.2.2's twin read in the same cell:
//   (1) where the run does not fit, the root's box equals v11.2.2's (the room) within 0.5 px;
//   (2) where it fits, the root's box is its content and its pads within 0.5 px, v11.2.2's root printed beside with
//       the difference named.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [eng, labels, outFile] = process.argv.slice(2);
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const f2 = (v) => +(+v).toFixed(2);
const res = [];
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [w, coarse] of [[390, true], [1000, false], [1440, false], [2560, false]]) for (const ha of ["home", "rooms"]) for (const [label, dist] of Object.entries(DIST)) {
        const c = await b.newContext({ viewport: { width: w, height: 900 }, ...(coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto(`http://w.test/?ha=${ha}`); await p.waitForSelector("[data-testid=w-ha]", { timeout: 15000 }); await p.evaluate(() => document.fonts.ready); await sleep(700);
            const bx = await p.locator("[data-testid=w-ha]").boundingBox();
            if (coarse) await p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); else await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 2 });
            await p.waitForFunction(() => document.querySelector("[data-testid=w-ha]").classList.contains("expanded"), null, { timeout: 6000 }).catch(() => {});
            await sleep(1200);
            const r = await p.evaluate(() => {
                const d = document.querySelector("[data-testid=w-ha]"); const B = (e) => { const q = e.getBoundingClientRect(); return [q.left, q.right]; };
                const seats = [...d.querySelectorAll("[data-ha-seat]")].map(B); const run = d.querySelector(".dock-run"); const cs = getComputedStyle(d);
                return { open: d.classList.contains("expanded"), root: B(d), plate: B(d.querySelector(":scope > .dock-plate")), content: [Math.min(...seats.map((s) => s[0])), Math.max(...seats.map((s) => s[1]))], pad: [parseFloat(cs.paddingInlineStart), parseFloat(cs.paddingInlineEnd)], fits: run ? run.scrollWidth <= run.clientWidth + 1 : true, runBox: run ? B(run) : null };
            });
            res.push({ label, w, coarse, ha, ...r });
        } finally { await c.close(); }
    }
} finally { await b.close(); }
let bad = 0;
for (const r of res.filter((x) => x.label === "tip")) {
    const v = res.find((x) => x.label !== "tip" && x.w === r.w && x.ha === r.ha);
    const vb = v ? `v11.2.2's root ${f2(v.root[0])}..${f2(v.root[1])} (${f2(v.root[1] - v.root[0])})` : "no v11.2.2 twin";
    let verdict;
    if (!r.fits) { const off = v ? Math.max(Math.abs(r.root[0] - v.root[0]), Math.abs(r.root[1] - v.root[1])) : null; verdict = off == null ? "printed" : off <= 0.5 ? "(1) pass" : `(1) FAIL by ${f2(off)} px`; if (off > 0.5) bad++; }
    else { const s0 = r.content[0] - r.root[0] - r.pad[0], s1 = r.root[1] - r.content[1] - r.pad[1]; const ok = Math.abs(s0) <= 0.5 && Math.abs(s1) <= 0.5; verdict = `(2) ${ok ? "pass" : "FAIL"} (content to root ${f2(s0)}/${f2(s1)} past the pads ${r.pad.join("/")})`; if (!ok) bad++; if (v) verdict += `; the difference from v11.2.2's: ${f2((r.root[1] - r.root[0]) - (v.root[1] - v.root[0]))} px`; }
    r.verdict = verdict;
    console.log(`ha13 ${eng} ${r.w}${r.coarse ? " coarse" : ""} ${r.ha}${r.open ? "" : " (NOT OPEN)"}: the run ${r.fits ? "fits" : "does not fit"}; root ${f2(r.root[0])}..${f2(r.root[1])} (${f2(r.root[1] - r.root[0])}), plate ${f2(r.plate[0])}..${f2(r.plate[1])}, content ${f2(r.content[0])}..${f2(r.content[1])}; ${vb} -> ${verdict}`);
}
console.log(`${bad} cell(s) fail`);
writeFileSync(outFile, JSON.stringify(res, null, 1));
