// h5dev11.mjs <port> <label> <out.json>: MEASURE-11 part H5, RU-194 and RU-202's dev-server reading. p10-edge-fine's page
// (`/?c=dock`, the fixed dock `dock-h-closed`, 1440 by 900, fine) read from the navigation: every frame for 4 s after the
// page's load event, the dock root's and its plate's boxes, with what else changed in that frame: a stylesheet or style
// element added to the document, a font's `loadingdone`, the window's size. Then the scenario's hover-open and the press
// outside, the plate's edge against the root's per frame (edge10's reading in small). Run on the dev server (5594) and on
// the build (5591) to say whether the dev server's 83.5 px is the root moving at rest after mount, and why.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const [, , port, label, out] = process.argv;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const res = { label, port };
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await c.addInitScript(() => {
        window.__ev = []; const t0 = performance.now();
        const note = (k, v) => window.__ev.push({ t: +(performance.now() - t0).toFixed(1), k, v });
        new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeName === "STYLE" || (n.nodeName === "LINK" && n.rel === "stylesheet")) note("sheet", (n.getAttribute?.("data-vite-dev-id") || n.href || "").split("/").slice(-2).join("/")); }).observe(document, { childList: true, subtree: true });
        document.fonts?.addEventListener("loadingdone", (e) => note("fonts", e.fontfaces?.length));
        addEventListener("resize", () => note("resize", `${innerWidth}x${innerHeight}`));
        const tick = () => { const d = document.querySelector("[data-testid=dock-h-closed]"); if (d) { const r = d.getBoundingClientRect(); const pl = d.querySelector(":scope > .dock-plate")?.getBoundingClientRect(); const v = `${r.left.toFixed(1)},${r.top.toFixed(1)},${r.width.toFixed(1)} plate ${pl ? `${pl.left.toFixed(1)},${pl.width.toFixed(1)}` : "-"}`; if (v !== window.__last) { note("box", v); window.__last = v; } } if (performance.now() - t0 < 6000) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
    });
    const p = await c.newPage();
    const t0 = Date.now();
    await p.goto(`http://127.0.0.1:${port}/?c=dock`, { waitUntil: "load" });
    await p.waitForSelector("[data-testid=dock-h-closed]", { timeout: 60000 });
    res.loadMs = Date.now() - t0;
    await sleep(4500);
    res.ev = await p.evaluate(() => window.__ev);
    // the open: the root's and the plate's left and right edges per frame for 700 ms from the hover
    const bx = await p.locator("[data-testid=dock-h-closed]").boundingBox();
    const sP = p.evaluate(() => new Promise((ok) => { const d = document.querySelector("[data-testid=dock-h-closed]"); const rows = []; const t0 = performance.now(); const tick = () => { const r = d.getBoundingClientRect(), pl = d.querySelector(":scope > .dock-plate").getBoundingClientRect(); const cs = getComputedStyle(d); rows.push({ t: +(performance.now() - t0).toFixed(1), rl: +r.left.toFixed(2), rr: +r.right.toFixed(2), pl: +pl.left.toFixed(2), pr: +pl.right.toFixed(2), pos: cs.position, left: cs.left, right: cs.right, ml: cs.marginLeft, parent: getComputedStyle(d.parentElement).display + "/" + getComputedStyle(d.parentElement).justifyContent }); if (performance.now() - t0 < 700) requestAnimationFrame(tick); else ok(rows); }; requestAnimationFrame(tick); }));
    await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2);
    const rows = await sP;
    res.open = { first: rows[0], last: rows.at(-1), leftMoves: +(Math.max(...rows.map((r) => r.pl)) - Math.min(...rows.map((r) => r.pl))).toFixed(2), rightMoves: +(Math.max(...rows.map((r) => r.pr)) - Math.min(...rows.map((r) => r.pr))).toFixed(2) };
    await c.close();
} finally { await b.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
const boxes = res.ev.filter((e) => e.k === "box");
console.log(`${label} (${port}): load ${res.loadMs} ms; ${boxes.length} distinct dock boxes from the first frame; sheets added after load ${res.ev.filter((e) => e.k === "sheet").length}; font loads ${res.ev.filter((e) => e.k === "fonts").length}; resizes ${res.ev.filter((e) => e.k === "resize").length}`);
for (const e of res.ev.slice(0, 40)) console.log(`   ${e.t} ms ${e.k} ${e.v ?? ""}`);
console.log(`   open: the plate's left edge moves ${res.open.leftMoves} px, its right ${res.open.rightMoves} px; at rest ${JSON.stringify(res.open.first)}; open ${JSON.stringify(res.open.last)}`);
