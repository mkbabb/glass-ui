// widths.mjs <chromium|webkit> <out.json> [cell,...]: a reading for G-C1-1, 98 and atlas's
// rc.1 note (a dock's box stepping in one frame at the ends of a morph). For each cell on
// stack3's page (trees/d1/page2-dist-stack) and round 3's cure (page2-dist): rest open, fold
// by a press outside, rest folded, open by hover; every frame, the painted box of the root
// and of the dock's own plate (getBoundingClientRect: width, height, left, right, top,
// bottom). Reports, per morph, the change from the last rest frame to the first morph
// frame ("onset"), from the last morph frame to the first rest frame ("settle"), and the
// largest change between two morph frames ("inner"), for the root's and the plate's main
// extent and both of its edges. Served through page.route; one browser per run; a new
// context per cell and tree, each closed in a finally; the browser closed in a finally.
// Viewport 1440 x 900.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const DISTS = { stack3: join(TREE, "page2-dist-stack"), cure3: join(TREE, "page2-dist") };
const TREES = (process.env.TREES ?? "stack3,cure3").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = only ? only.split(",") : ["fit-pill-h-none", "fit-pill-v-none", "fit-card-h-none", "cap-pill-h-none", "plain-pill-h-none"];

async function open(browser, dist, cell) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=${cell}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

const READ = () => {
    const dock = document.querySelector(".glass-dock");
    const plate = dock.querySelector(":scope > .dock-plate:not([data-copy])");
    const box = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom].map((v) => +v.toFixed(2)); };
    return {
        p: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
        root: box(dock),
        plate: plate ? box(plate) : null,
    };
};

async function sample(page, action, ms) {
    await page.evaluate((SRC) => {
        const read = new Function(`return (${SRC})()`);
        window.__f = []; window.__on = true;
        const tick = () => { window.__f.push(read()); if (window.__on) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(60);
    await action();
    await sleep(ms);
    return page.evaluate(() => { window.__on = false; return window.__f; });
}

// For one element's box series: the onset, settle and inner steps of its main extent and
// of its two main-axis edges.
function steps(fr, key, vertical) {
    const [a, b] = vertical ? [2, 3] : [0, 1];
    const ext = (x) => x[key][b] - x[key][a];
    const m = fr.map((x, i) => (x.p === "m" ? i : -1)).filter((i) => i >= 0);
    if (!m.length || !fr[0][key]) return null;
    const first = m[0], last = m.at(-1);
    const d = (i, j, f) => +Math.abs(f(fr[j]) - f(fr[i])).toFixed(2);
    const fs = { extent: ext, start: (x) => x[key][a], end: (x) => x[key][b] };
    const res = {};
    for (const [n, f] of Object.entries(fs)) {
        let inner = 0;
        for (let i = first + 1; i <= last; i++) inner = Math.max(inner, d(i - 1, i, f));
        res[n] = {
            onset: first > 0 ? d(first - 1, first, f) : null,
            settle: last + 1 < fr.length ? d(last, last + 1, f) : null,
            inner: +inner.toFixed(2),
            from: +f(fr[Math.max(0, first - 1)]).toFixed(1),
            to: +f(fr[Math.min(fr.length - 1, last + 1)]).toFixed(1),
        };
    }
    res.frames = m.length;
    return res;
}

async function cell(browser, dist, name) {
    const vertical = name.split("-")[2] === "v";
    const { ctx, page } = await open(browser, dist, name);
    try {
        await sleep(700);
        const fold = await sample(page, () => page.click("[data-testid=away]"), 1300);
        await page.mouse.move(5, 5);
        await sleep(300);
        const b = await page.locator(".glass-dock .dock-layer--summary").boundingBox();
        const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
        const openF = await sample(page, async () => {
            await page.mouse.move(cx - 6, cy, { steps: 3 });
            for (let i = 0; i < 6; i++) { await sleep(40); await page.mouse.move(cx + (i % 2 ? 2 : -2), cy); }
        }, 1800);
        return {
            fold: { root: steps(fold, "root", vertical), plate: steps(fold, "plate", vertical) },
            open: { root: steps(openF, "root", vertical), plate: steps(openF, "plate", vertical) },
            errors: await page.evaluate(() => window.__errors),
        };
    } finally { await ctx.close(); }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), viewport: "1440x900", cells: {} };
try {
    for (const name of CELLS) {
        res.cells[name] = {};
        for (const t of TREES) {
            try { res.cells[name][t] = await cell(browser, DISTS[t], name); }
            catch (e) { res.cells[name][t] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
for (const [name, v] of Object.entries(res.cells))
    for (const [t, x] of Object.entries(v)) {
        if (x.error) { console.log(name, t, x.error); continue; }
        for (const mv of ["fold", "open"])
            for (const el of ["root", "plate"]) {
                const s = x[mv][el];
                if (!s) continue;
                const f = (k) => `${k} ${s[k].from}->${s[k].to} onset ${s[k].onset} settle ${s[k].settle} inner ${s[k].inner}`;
                console.log(`${name.padEnd(18)} ${t.padEnd(6)} ${mv.padEnd(4)} ${el.padEnd(5)} frames ${s.frames} | ${f("extent")} | ${f("start")} | ${f("end")}`);
            }
    }
