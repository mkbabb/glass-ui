// shadow.mjs <chromium|webkit> <out.json> [context,...]: the round-3 cells on the round-3 page
// (tools/r3/page) built over each tree (trees/c1/c3page-dist-<tree>), with the witness in the
// document (shadow=0) and in a shadow root (shadow=1), Home Assistant's split.
// Scenes (SCENES, comma list):
//   move     aria-current moves from the first page to the middle one (the page's carousel);
//            the run's offset frame by frame: the travel, the largest one-frame step and its
//            share of the travel, the frames that move; the current seat's end.
//   key      from the third page, current and focused, one ArrowRight: the same readings for
//            the focused seat, which the run brings to the middle.
//   noclock  the dock's reduced clock left unresolved (noclock=1): an aria-current move, then
//            a second; the frames of the first, and the console's warnings from the dock.
// Served through route; no server. One browser per run, a context per cell, each closed in a
// finally; the browser closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const TREES = (process.env.TREES ?? "r3-0,r3-1").split(",");
const SCENES = (process.env.SCENES ?? "move,key,noclock").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-390-fine-reduce,dark-1440-fine-reduce").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

const READER = () => {
    const R = () => window.__root ?? document;
    window.__read = () => {
        const d = R().querySelector('[data-testid="dock"]');
        const run = d.querySelector(".dock-run");
        const rb = run.getBoundingClientRect();
        const portC = rb.left + rb.width / 2;
        const seats = [...run.querySelectorAll("[data-page]")];
        const centre = (s) => {
            const b = s.getBoundingClientRect();
            return +(b.left + b.width / 2 - portC).toFixed(2);
        };
        const active = R().activeElement;
        return {
            t: +performance.now().toFixed(1),
            pos: +run.scrollLeft.toFixed(2),
            max: run.scrollWidth - run.clientWidth,
            port: run.clientWidth,
            off: seats.map(centre),
            cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
            focused: seats.findIndex((s) => s === active || s.contains(active)),
            snap: run.style.scrollSnapType || "",
        };
    };
    window.__rec = (ms) =>
        new Promise((resolve) => {
            const frames = [];
            const t0 = performance.now();
            const step = () => {
                const r = window.__read();
                frames.push({ t: r.t, pos: r.pos });
                if (performance.now() - t0 < ms) requestAnimationFrame(step);
                else resolve(frames);
            };
            requestAnimationFrame(step);
        });
};

async function load(browser, tree, name, query, warns) {
    const o = optionsOf(name);
    const dist = join(TREE, `c3page-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    page.on("console", (m) => {
        if (m.type() === "warning" && m.text().includes("[GlassDock]")) warns.push(m.text());
    });
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(READER);
    return { ctx, page, o };
}

/** Frames' motion: the travel, the largest one-frame step and its share of the travel, and
 *  the frames that move. */
function motion(frames) {
    let big = 0;
    let moving = 0;
    for (let i = 1; i < frames.length; i++) {
        const d = Math.abs(frames[i].pos - frames[i - 1].pos);
        if (d > 0.5) moving++;
        big = Math.max(big, d);
    }
    const travel = Math.abs(frames.at(-1).pos - frames[0].pos);
    return { travel: +travel.toFixed(2), bigStep: +big.toFixed(2), bigShare: travel > 0 ? +(big / travel).toFixed(3) : null, moving };
}

const N = (name) => (name.includes("-1440-") ? 12 : 10);

async function scene(browser, tree, name, s, rows) {
    const n = N(name);
    const mid = Math.ceil(n / 2);
    const run = async (query, body) => {
        const warns = [];
        const { ctx, page, o } = await load(browser, tree, name, `n=${n}&${query}`, warns);
        try {
            await body(page, o, warns);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ tree, cell: `${s}-errors`, errors });
        } finally {
            await ctx.close();
        }
    };
    const read = (page) => page.evaluate(() => window.__read());
    for (const shadow of [0, 1]) {
        if (s === "move") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.evaluate((i) => window.__setCur(i), mid);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                rows.push({ tree, cell: `move-shadow${shadow}`, startDelta: r0.off[r0.cur], endDelta: r.off[r.cur], snap: r.snap, warns: warns.length, ...motion(frames), posFrames: frames.slice(0, 14).map((f) => f.pos) });
            });
        }
        if (s === "key") {
            await run(`cell=site&mount=open&cur=3&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                await page.evaluate(() => (window.__root ?? document).querySelector('[data-page="3"]').focus());
                await sleep(400);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.keyboard.press("ArrowRight");
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                rows.push({ tree, cell: `key-shadow${shadow}`, startFocused: r0.focused + 1, focused: r.focused + 1, endDelta: r.focused >= 0 ? r.off[r.focused] : null, snap: r.snap, warns: warns.length, ...motion(frames), posFrames: frames.slice(0, 14).map((f) => f.pos) });
            });
        }
        if (s === "noclock") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}&noclock=1`, async (page, o, warns) => {
                await sleep(1200);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.evaluate((i) => window.__setCur(i), mid);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                await page.evaluate((i) => window.__setCur(i), n);
                await sleep(900);
                const r2 = await read(page);
                rows.push({ tree, cell: `noclock-shadow${shadow}`, endDelta: r.off[r.cur], endDelta2: r2.off[r2.cur], warns: warns.length, warning: warns[0] ?? null, ...motion(frames) });
            });
        }
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
try {
    for (const name of contexts) {
        for (const s of SCENES) {
            const rows = [];
            for (const tree of TREES) {
                try {
                    await scene(browser, tree, name, s, rows);
                } catch (e) {
                    rows.push({ tree, cell: "error", error: String(e).slice(0, 400) });
                }
            }
            result.cells[`${name}|${s}`] = rows;
            process.stdout.write(`${name}|${s} done\n`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
