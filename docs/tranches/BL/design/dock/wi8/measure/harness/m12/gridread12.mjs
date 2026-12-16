// gridread12.mjs <port> <out-dir> <log.json> [--engine chromium|webkit]: MEASURE-12 part H.4 (RU-305 as amended R2, M9),
// the grid-light 1.001 read for cause on the current build: the nav page on the white grid ground in light (dock-comp's
// nav, ground=grid), the dock open, Reports current. Three shots of the page: the pointer resting on the last seat (Home
// and Reports at rest), the pointer resting on Home 700 ms (its hover settled) and again 700 ms later (the hover unmoved).
// For Home and Reports in each shot, from its pixels: the three commonest colours of the seat's box with the share of the
// box each fills (ink9's modal takes the first), the ring 2 to 4 px outside the box (its local ground) with the same, and
// each fill's contrast against its own local ground and against the other seat's. Crops of Home and Reports side by side
// go to <out-dir>. One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, outDir, logFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
mkdirSync(outDir, { recursive: true });
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const out = {};
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=nav&ground=grid`); await p.waitForSelector("[data-story-stage] .glass-dock", { timeout: 20000 }); await p.waitForTimeout(1500);
    const D = "[data-story-stage] .glass-dock";
    const db = await p.locator(D).first().boundingBox(); await p.mouse.move(db.x + db.width / 2, db.y + db.height / 2); await p.waitForTimeout(1500);
    const seats = await p.evaluate((d) => [...document.querySelector(d).querySelectorAll(".dock-tab-button, .dock-icon-button, [data-glass-dock-seat]")].filter((e) => e.getBoundingClientRect().width > 0).map((e) => ({ name: e.getAttribute("aria-label") || e.textContent.trim(), cur: e.matches("[aria-current='page'], [aria-current='true'], [aria-pressed='true']"), r: (({ left, top, width, height }) => ({ left, top, width, height }))(e.getBoundingClientRect()) })), D);
    const home = seats.find((s) => /^home/i.test(s.name)) ?? seats[0], rep = seats.find((s) => s.cur) ?? seats[1], last = seats.at(-1);
    out.seats = seats.map((s) => s.name + (s.cur ? " (current)" : ""));
    const read = async (tag) => {
        const shot = (await p.screenshot()).toString("base64");
        const r = await p.evaluate(async ([s64, h, rp]) => {
            const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(s64), (x) => x.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0); const I = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth;
            const px = (x, y) => { const i = (y * I.width + x) * 4; return [I.data[i], I.data[i + 1], I.data[i + 2]]; };
            const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
            const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
            const CR = (u, v) => { const x = L(u), y = L(v); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(3); };
            const modes = (pts) => { const m = new Map(); for (const q of pts) { const k = q.join(","); m.set(k, (m.get(k) ?? 0) + 1); } const all = pts.length; return [...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, n]) => ({ rgb: k.split(",").map(Number), share: +(n / all).toFixed(3) })); };
            const box = (r) => { const pts = []; for (let y = Math.round(r.top * sx); y < Math.round((r.top + r.height) * sx); y++) for (let x = Math.round(r.left * sx); x < Math.round((r.left + r.width) * sx); x++) pts.push(px(x, y)); return pts; };
            const ring = (r) => { const pts = []; const o = (v) => Math.round(v * sx); for (let y = o(r.top - 4); y < o(r.top + r.height + 4); y++) for (let x = o(r.left - 4); x < o(r.left + r.width + 4); x++) { if (x >= o(r.left - 2) && x < o(r.left + r.width + 2) && y >= o(r.top - 2) && y < o(r.top + r.height + 2)) continue; pts.push(px(x, y)); } return pts; };
            const H = { box: modes(box(h)), ring: modes(ring(h)) }, R = { box: modes(box(rp)), ring: modes(ring(rp)) };
            return { home: H, reports: R, homeVsReports: CR(H.box[0].rgb, R.box[0].rgb), homeVsGround: CR(H.box[0].rgb, H.ring[0].rgb), reportsVsGround: CR(R.box[0].rgb, R.ring[0].rgb), groundVsGround: CR(H.ring[0].rgb, R.ring[0].rgb) };
        }, [shot, home.r, rep.r]);
        out[tag] = r;
        const l = Math.min(home.r.left, rep.r.left) - 10, t = Math.min(home.r.top, rep.r.top) - 10, rr = Math.max(home.r.left + home.r.width, rep.r.left + rep.r.width) + 10, bb = Math.max(home.r.top + home.r.height, rep.r.top + rep.r.height) + 10;
        await p.screenshot({ path: `${outDir}/${tag}.${engine}.png`, clip: { x: l, y: t, width: rr - l, height: bb - t } });
        console.log(`${tag}: Home box modes ${JSON.stringify(r.home.box)}, ring ${JSON.stringify(r.home.ring.slice(0, 2))}; Reports box ${JSON.stringify(r.reports.box)}, ring ${JSON.stringify(r.reports.ring.slice(0, 2))}; Home against Reports ${r.homeVsReports}, Home against its ground ${r.homeVsGround}, Reports against its ground ${r.reportsVsGround}, the two grounds ${r.groundVsGround}`);
    };
    console.log(`seats: ${out.seats.join(" | ")}`);
    await p.mouse.move(last.r.left + last.r.width / 2, last.r.top + last.r.height / 2); await p.waitForTimeout(800); await read("rest");
    await p.mouse.move(home.r.left + home.r.width / 2, home.r.top + home.r.height / 2, { steps: 3 }); await p.waitForTimeout(700); await read("hover");
    await p.waitForTimeout(700); await read("hover-later");
    await c.close();
} finally { await b.close(); }
writeFileSync(logFile, JSON.stringify(out, null, 1));
