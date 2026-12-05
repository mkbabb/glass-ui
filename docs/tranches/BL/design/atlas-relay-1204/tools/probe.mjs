// probe.mjs <engine> <port> <out.json> <labels> [scenes]: the relay triage's cells, one browser
// for the run and a new context per cell, both closed in finally.
//   dock (1440 x 900): atlas's figure dock, end-anchored. Three paths from a neutral point, each
//     resting 1.6 s: "pad" rests 2 px past Enlarge (the census stop), "handle" rests on More,
//     "seat" rests on Enlarge. Per frame: the dock's box, its posture, Table's and Enlarge's boxes.
//   sheet (390 x 844, touch): atlas's phone detail sheet seated above a 72 px foot bar, closed by
//     its close button, by Escape and by a drag on its grip. Per frame: the plate's box.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, labelsArg, scenesArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const scenes = (scenesArg ?? "dock,sheet").split(",");
const base = `http://127.0.0.1:${port}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const DOCK_VARIANTS = [
    { name: "cockpit-tray1", q: "tray=1" },
    { name: "cockpit-tray2", q: "tray=2" },
    { name: "house-tray1", q: "tray=1&preset=none" },
];
const DOCK_PATHS = ["pad", "handle", "seat"];
const SHEET_CLOSES = ["x", "esc", "drag"];

async function ready(page) {
    await page.waitForFunction(() => window.__cReady === true || !!window.__cError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__cError ?? null);
    if (err) throw new Error(`page error: ${err}`);
}

function sumDock(rec) {
    const f = rec.frames.filter((x) => x.dock && x.table && x.enlarge);
    if (!f.length) return { error: "no frames" };
    const first = f[0];
    const openAt = f.find((x) => x.folded === false)?.t ?? null;
    const dx = (k) => Math.max(...f.map((x) => Math.abs(x[k][0] - first[k][0])));
    const last = f[f.length - 1];
    return {
        opened: openAt !== null,
        openAt,
        tableMoved: +dx("table").toFixed(2),
        enlargeMoved: +dx("enlarge").toFixed(2),
        width: [first.dock[2], last.dock[2]],
        widthMax: Math.max(...f.map((x) => x.dock[2])),
        frames: f.length,
    };
}

function sumSheet(rec, vh) {
    const f = rec.frames;
    const lastPresent = f.map((x) => x.present).lastIndexOf(true);
    const goneAt = lastPresent >= 0 && lastPresent < f.length - 1 ? f[lastPresent + 1].t : null;
    if (lastPresent < 0) return { error: "never present" };
    const end = f[lastPresent];
    let still = 1;
    for (let i = lastPresent - 1; i >= 0; i--) {
        if (!f[i].present || Math.abs(f[i].plate[1] - end.plate[1]) > 0.5 || Math.abs(f[i].plate[3] - end.plate[3]) > 0.5) break;
        still++;
    }
    const stillFrom = f[lastPresent - still + 1].t;
    return {
        lastBox: end.plate,
        visibleAtRest: +Math.max(0, vh - end.plate[1]).toFixed(2),
        stillFrames: still,
        stillMs: +(end.t - stillFrom).toFixed(1),
        goneAt,
        frames: f.length,
    };
}

const result = { engine, when: new Date().toISOString(), cells: [] };
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    for (const label of labels) {
        if (scenes.includes("dock")) {
            for (const v of DOCK_VARIANTS) {
                for (const path of DOCK_PATHS) {
                    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
                    try {
                        const page = await ctx.newPage();
                        await page.goto(`${base}/${label}/?c=1&s=dock&${v.q}`);
                        await ready(page);
                        await page.mouse.move(100, 100);
                        await sleep(300);
                        const at = await page.evaluate((p) => {
                            const r = (s) => document.querySelector(s).getBoundingClientRect();
                            const e = r('[data-c="enlarge"]');
                            const m = r('[data-c="more"]');
                            const d = r(".glass-dock");
                            const y = d.top + d.height / 2;
                            if (p === "pad") return { x: e.right + 2, y };
                            if (p === "handle") return { x: m.left + m.width / 2, y };
                            return { x: e.left + e.width / 2, y };
                        }, path);
                        await page.evaluate(() => window.__c.rec.start());
                        await page.mouse.move(at.x, at.y, { steps: 6 });
                        await sleep(1600);
                        const rec = await page.evaluate(() => window.__c.rec.stop());
                        const cell = { label, scene: "dock", variant: v.name, path, at, ...sumDock(rec) };
                        result.cells.push(cell);
                        console.log(JSON.stringify(cell));
                    } catch (e) {
                        result.cells.push({ label, scene: "dock", variant: v.name, path, error: String(e) });
                        console.log(`error ${label} dock ${v.name} ${path}: ${e}`);
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
        if (scenes.includes("sheet")) {
            for (const how of SHEET_CLOSES) {
                const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: engine === "chromium" });
                try {
                    const page = await ctx.newPage();
                    await page.goto(`${base}/${label}/?c=1&s=sheet`);
                    await ready(page);
                    await page.tap("#open");
                    await page.waitForSelector('[data-slot="sheet-content"]');
                    await sleep(1400);
                    const rest = await page.evaluate(() => {
                        const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect();
                        return [r.left, r.top, r.width, r.height];
                    });
                    await page.evaluate(() => window.__c.rec.start());
                    if (how === "x") await page.tap('[data-slot="dialog-close"]');
                    else if (how === "esc") await page.keyboard.press("Escape");
                    else {
                        const g = await page.evaluate(() => {
                            const r = document.querySelector('[data-slot="sheet-detent-handle"]').getBoundingClientRect();
                            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
                        });
                        await page.mouse.move(g.x, g.y);
                        await page.mouse.down();
                        for (let i = 1; i <= 6; i++) {
                            await page.mouse.move(g.x, g.y + i * 50);
                            await sleep(16);
                        }
                        await page.mouse.up();
                    }
                    await sleep(1600);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    const cell = { label, scene: "sheet", close: how, rest, ...sumSheet(rec, 844) };
                    result.cells.push(cell);
                    console.log(JSON.stringify(cell));
                } catch (e) {
                    result.cells.push({ label, scene: "sheet", close: how, error: String(e) });
                    console.log(`error ${label} sheet ${how}: ${e}`);
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser?.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
