// c8-wide.mjs (round 8 build seat): on the frames where WebKit reports a header cell of glass's
// 120-row fold table as wider than the viewport (2^25 px), where does a press land?
//   node c8-wide.mjs <webkit|chromium> <port> <out.json>
// Cells: wide-resize-1440 (the fold, host 1100 -> 1088 -> 1100) and wide-rm-1440 (the same under
// Reduce Motion). Each frame, read after its rendering update, gives every header cell's box and
// opacity; on a frame with a cell wider than the viewport it also gives elementFromPoint at the
// centre of every other header cell inside the viewport (each inside the wide cell's reported box,
// which WebKit reports ending at the cell's drawn edge), half a pixel inside that edge, and in the
// first body row under each, with the section and column each hit belongs to. One browser, a new
// context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
if (!engine || !port || !out) {
    console.error("usage: node c8-wide.mjs <webkit|chromium> <port> <out.json>");
    process.exit(2);
}
const base = `http://127.0.0.1:${port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function installReader() {
    const r1 = (v) => Math.round(v * 100) / 100;
    const read = () => {
        const vp = document.querySelector('[data-slot="table-container"]');
        const heads = Array.from(document.querySelectorAll("thead th"));
        const boxes = heads.map((th) => th.getBoundingClientRect());
        const vr = vp.getBoundingClientRect();
        const row = { ws: boxes.map((b) => r1(b.width)), os: heads.map((th) => r1(Number(getComputedStyle(th).opacity))), sw: vp.scrollWidth, cw: vp.clientWidth };
        const wide = boxes.findIndex((b) => b.width > vr.width);
        if (wide < 0) return row;
        const owner = (el) => {
            if (!el) return null;
            const cell = el.closest("td, th");
            if (cell) return { part: cell.closest("thead") ? "head" : "body", col: Array.from(cell.parentElement.children).indexOf(cell) };
            return { tag: el.tagName, cls: String(el.className).slice(0, 40) };
        };
        const at = (x, y) => owner(document.elementFromPoint(x, y));
        const b = boxes[wide];
        const firstRow = document.querySelector("tbody tr");
        const rowY = firstRow ? firstRow.getBoundingClientRect().top + firstRow.getBoundingClientRect().height / 2 : null;
        const probes = [];
        if (b.right - 0.5 > vr.left && b.right - 0.5 < vr.right) probes.push({ at: "edge", x: r1(b.right - 0.5), head: at(b.right - 0.5, b.top + b.height / 2) });
        for (let i = 0; i < boxes.length; i++) {
            if (i === wide) continue;
            const c = boxes[i];
            const x = c.left + c.width / 2;
            if (x < vr.left || x > vr.right) continue;
            probes.push({ at: i, x: r1(x), head: at(x, c.top + c.height / 2), body: rowY == null ? null : at(x, rowY) });
        }
        return { ...row, wide, wideBox: [r1(b.left), r1(b.width)], wideOpacity: row.os[wide], probes };
    };
    let samples = [];
    let on = true;
    const channel = new MessageChannel();
    let frameAt = 0;
    channel.port1.onmessage = () => samples.push({ ft: r1(frameAt), ...read() });
    const loop = (ft) => {
        frameAt = ft;
        channel.port2.postMessage(0);
        if (on) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.__c8WideStop = () => {
        on = false;
        return samples;
    };
}

async function cell(browser, name) {
    const reduced = name.startsWith("wide-rm");
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: reduced ? "reduce" : "no-preference" });
    const errors = [];
    try {
        const page = await context.newPage();
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`${base}?am=r3-fold&layout=glass&w=1100&fig=139`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
        const error = await page.evaluate(() => window.__amError ?? null);
        if (error) throw new Error(`page error: ${error}`);
        await sleep(600);
        const phases = {};
        for (const [phase, w] of [["fold", 1088], ["back", 1100]]) {
            await page.evaluate(installReader);
            await sleep(100);
            await page.evaluate((x) => window.__r3Width(x), w);
            await sleep(1500);
            const s = await page.evaluate(() => window.__c8WideStop());
            const wideFrames = s.filter((f) => f.wide != null);
            const hits = [];
            for (const f of wideFrames) for (const p of f.probes) hits.push({ ft: f.ft, wide: f.wide, at: p.at, x: p.x, head: p.head, body: p.body });
            // A press at another column's centre lands on that column's own header and body cells;
            // one at the wide cell's drawn edge is reported as it falls.
            const astray = hits.filter((h) => h.at !== "edge" && (h.head?.part !== "head" || h.head?.col !== h.at || (h.body && (h.body.part !== "body" || h.body.col !== h.at))));
            const edge = hits.filter((h) => h.at === "edge").map((h) => JSON.stringify(h.head));
            phases[phase] = {
                frames: s.length,
                wideFrames: wideFrames.length,
                wideBoxes: [...new Set(wideFrames.map((f) => JSON.stringify(f.wideBox)))].slice(0, 6),
                wideOpacity: [...new Set(wideFrames.map((f) => f.wideOpacity))],
                overflow: s.filter((f) => f.sw > f.cw).length,
                probes: hits.length,
                astray: astray.slice(0, 12),
                astrayCount: astray.length,
                edge: [...new Set(edge)],
                series: s.map((f) => [f.ft, f.ws.join(" "), f.wide ?? -1]),
            };
        }
        return { reduced, phases, errors };
    } finally {
        await context.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = { engine, version: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    for (const name of ["wide-resize-1440", "wide-rm-1440"]) {
        try {
            results.cells[name] = await cell(browser, name);
        } catch (e) {
            results.cells[name] = { error: String(e).slice(0, 400) };
        }
        const c = results.cells[name];
        console.log(name, c.error ?? Object.entries(c.phases).map(([k, p]) => `${k}: ${p.wideFrames}/${p.frames} wide frames, ${p.probes} presses, ${p.astrayCount} astray, edge ${p.edge.join("|")}, overflow ${p.overflow}`).join("; "));
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
