// resize14.mjs <port> <tag> <log.json> [--engine chromium|webkit]: MEASURE-14 part H.3 (RU-422): the resize witness's at-rest
// leg. On the measure page's standard dock (w-std, which folds and opens; dock-comp's nav dock never folds), at rest, the window is resized from 1440 to 1180 px, so the
// dock's rest moves; 600 ms later the dock is opened by a hover and folded by a press outside; then the same with the dock
// open when the window is resized back to 1440 (fold by a press, open by a hover). Per frame (requestAnimationFrame) the
// plate's start and end edges, with three rest frames before each act, so m14/cont14.py reads the travel's first painted
// frame against the plate's rest after the resize by RU-384's continuity clause. The plant ru422-nostale (readStale's read
// out) starts the travel from the box held before the resize.
import { writeFileSync } from "node:fs";
import { launch14, sleep } from "./dock14.mjs";
const DOCK = "[data-testid=w-std]";
import { rendererOf } from "./blur14.mjs";
const a = process.argv.slice(2); const [port, tag, logf] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const b = await launch14(engine); const out = { engine, tag, renderer: rendererOf(b, engine), records: [] };
const REC = ([D, ms]) => new Promise((res) => { const d = document.querySelector(D); const pl = d.querySelector(":scope > .dock-plate"); const rows = [], t0 = performance.now(); const tick = () => { const r = pl.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), src: "frame", plate: [+r.left.toFixed(2), +r.right.toFixed(2)], open: d.classList.contains("expanded") }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-std`); await p.waitForSelector(DOCK, { timeout: 60000 }); await sleep(2000);
        await p.mouse.move(4, 4); await sleep(300);
        const center = () => p.evaluate((D) => { const r = document.querySelector(D).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, l: r.left }; }, DOCK);
        const step = async (name, act) => { const rp = p.evaluate(REC, [DOCK, 900]); await sleep(50); await act(); const rows = await rp; out.records.push({ cell: tag, phase: name, rows }); await sleep(400); };
        const c0 = await center();
        await p.setViewportSize({ width: 1180, height: 900 }); await sleep(600);
        const c1 = await center();
        console.log(`resize14 ${engine} ${tag}: the folded dock's start ${c0.l.toFixed(1)} -> ${c1.l.toFixed(1)} after the resize at rest`);
        await step("open by a hover after a resize at rest (folded)", async () => { await p.mouse.move(c1.x - 8, c1.y); await p.mouse.move(c1.x, c1.y, { steps: 3 }); });
        await sleep(600);
        await step("fold by a press outside", async () => { await p.mouse.click(4, 4); });
        await sleep(2600);
        const c2 = await center(); await p.mouse.move(c2.x - 8, c2.y); await p.mouse.move(c2.x, c2.y, { steps: 3 }); await sleep(1200); await p.mouse.move(c2.x, c2.y - 2);
        await p.setViewportSize({ width: 1440, height: 900 }); await sleep(600);
        await step("fold by a press after a resize at rest (open)", async () => { await p.mouse.click(4, 4); });
        await sleep(2600);
        const c3 = await center();
        await step("open by a hover after it", async () => { await p.mouse.move(c3.x - 8, c3.y); await p.mouse.move(c3.x, c3.y, { steps: 3 }); });
        for (const r of out.records) console.log(`  ${r.phase}: ${r.rows.length} frames, the plate's start ${r.rows[0].plate[0]} -> ${r.rows.at(-1).plate[0]}, end ${r.rows[0].plate[1]} -> ${r.rows.at(-1).plate[1]}`);
    } finally { await c.close(); }
} finally { await b.close(); writeFileSync(logf, JSON.stringify(out)); }
