// probe-c1.mjs: the critic's three edge cells, on record/critic-r1/app's page.
//
//   node probe-c1.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One headless browser per run, a new context per cell, each context and the browser
// closed in finally. Viewports as harness/probe.mjs: 1440 with a mouse, 390 with
// isMobile and hasTouch (taps by touchscreen.tap), light and dark.
//   sheet-label    in a detented bottom Sheet: a press on a <Label for> beside a
//                  Checkbox, and a press on a div role="button" row with a click handler.
//                  GREEN: the checkbox turns on and the row's handler runs.
//   sheet-close-z  a gripless Sheet whose header is sticky at z-index 10: the share of
//                  the close button's face that hit-tests to it. GREEN: all 17 points.
//   cmd-seed       an inline Command bound to "Wake" whose host term starts empty: the
//                  field's text after mount (a reading, no verdict).
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["sheet-label", "sheet-close-z", "cmd-seed"];
// sheet-label-nodet: the same page with no detents (the control for sheet-label).
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

function contextOptions(vp, scheme) {
    if (vp === "1440") return { viewport: { width: 1440, height: 900 }, colorScheme: scheme };
    return {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent: IPHONE_UA,
        colorScheme: scheme,
    };
}

async function open(page, s, extra = "") {
    await page.goto(`http://127.0.0.1:${port}/?pt=1&s=${s}${extra}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
}

async function tap(page, vp, x, y) {
    if (vp === "390") await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
}

const cells = {
    async "sheet-label"(page, { vp, extra = "" }) {
        await open(page, "sheet-label", extra);
        await page.waitForSelector('[data-slot="sheet-content"]');
        await sleep(1500);
        const lb = await page.locator('[data-k="label"]').boundingBox();
        await tap(page, vp, lb.x + lb.width * 0.6, lb.y + lb.height / 2);
        await sleep(400);
        const rb = await page.locator('[data-k="rowbtn"]').boundingBox();
        await tap(page, vp, rb.x + rb.width / 2, rb.y + rb.height / 2);
        await sleep(400);
        const res = await page.evaluate(() => ({
            checked: window.__pt.checked,
            rowClicks: window.__pt.rowClicks,
            open: window.__pt.open,
        }));
        const green = res.checked === true && res.rowClicks === 1;
        return { ...res, verdict: green ? "GREEN" : "RED" };
    },

    async "sheet-label-nodet"(page, ctx) {
        return cells["sheet-label"](page, { ...ctx, extra: "&det=0" });
    },

    async "sheet-close-z"(page, { vp }) {
        const side = vp === "1440" ? "right" : "bottom";
        await open(page, "sheet-close-z", `&side=${side}`);
        await page.waitForSelector('[data-slot="sheet-content"] [data-slot="dialog-close"]');
        await sleep(1500);
        const face = await page.evaluate(() => {
            const btn = document.querySelector('[data-slot="sheet-content"] > [data-slot="dialog-close"]');
            const r = btn.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const R = Math.min(r.width, r.height) / 2 - 3;
            const pts = [[cx, cy]];
            for (const k of [0.5, 1])
                for (let a = 0; a < 8; a++)
                    pts.push([cx + Math.cos((a * Math.PI) / 4) * R * k, cy + Math.sin((a * Math.PI) / 4) * R * k]);
            let inside = 0;
            const over = {};
            for (const [x, y] of pts) {
                const hit = document.elementFromPoint(x, y);
                if (hit && btn.contains(hit)) inside += 1;
                else {
                    const k = hit?.closest("[data-slot]")?.getAttribute("data-slot") ?? hit?.tagName ?? "none";
                    over[k] = (over[k] ?? 0) + 1;
                }
            }
            return { inside, total: pts.length, over, zIndex: getComputedStyle(btn).zIndex };
        });
        return { side, face, verdict: face.inside === face.total ? "GREEN" : "RED" };
    },

    async "cmd-seed"(page) {
        await open(page, "cmd-seed");
        await sleep(300);
        const field = await page.evaluate(() => document.querySelector('[data-k="seed"]')?.value ?? null);
        return { field, verdict: "READING" };
    },
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const cell of CELLS) {
        const vps = cell === "cmd-seed" ? ["1440"] : ["1440", "390"];
        for (const vp of vps) {
            for (const scheme of ["light", "dark"]) {
                const ctx = await browser.newContext(contextOptions(vp, scheme));
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e)));
                const row = { cell, engine, vp, scheme };
                try {
                    Object.assign(row, await cells[cell](page, { vp }));
                } catch (e) {
                    row.verdict = "ERROR";
                    row.error = String(e).slice(0, 400);
                } finally {
                    row.errors = errors.slice(0, 5);
                    await ctx.close();
                }
                results.push(row);
                console.log(`${engine} ${cell} ${vp} ${scheme}: ${row.verdict} ${JSON.stringify(row.face ?? row.field ?? { c: row.checked, r: row.rowClicks })}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
