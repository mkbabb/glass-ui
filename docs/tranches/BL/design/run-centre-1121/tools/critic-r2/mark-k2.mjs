// mark.mjs <chromium|webkit> <out.json> [context,...]: where the run's selected plate
// (`.dock-run-mark`) rests against the seat with `aria-current`, on the lane's page built over
// each tree (TREES, default base2). Cells: a run that fits, a scrolling run with the first, a
// middle and the last page current, one opened from folded, an `aria-current` move, right to
// left, vertical, and a resize that makes the run fit and scroll again. Each reads the plate's
// centre and length against the seat's border box once the dock has settled. Served through
// route; one browser per run, a context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k2";
const TREES = (process.env.TREES ?? "base2").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-1440-fine-full,dark-390-coarse-full").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

const READ = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const run = d.querySelector(".dock-run");
    const v = d.classList.contains("vertical");
    const mark = run.querySelector(":scope > .dock-run-mark");
    const seat = run.querySelector('[aria-current]:not([aria-current="false"])');
    if (!seat) return { none: "no current seat" };
    if (!mark || getComputedStyle(mark).display === "none") return { none: "no mark" };
    const m = mark.getBoundingClientRect();
    const s = seat.getBoundingClientRect();
    const c = (b) => (v ? b.top + b.height / 2 : b.left + b.width / 2);
    const l = (b) => (v ? b.height : b.width);
    return {
        fits: d.hasAttribute("data-run-fits"),
        centre: +(c(m) - c(s)).toFixed(2),
        length: +(l(m) - l(s)).toFixed(2),
        cross: +((v ? m.left + m.width / 2 - s.left - s.width / 2 : m.top + m.height / 2 - s.top - s.height / 2)).toFixed(2),
        mark: [m.left, m.top, m.width, m.height].map((n) => +n.toFixed(1)),
        seat: [s.left, s.top, s.width, s.height].map((n) => +n.toFixed(1)),
    };
};

async function cell(browser, tree, name, query, act) {
    const o = optionsOf(name);
    query = `n=${name.includes("-1440-") ? 12 : 10}&${query}`;
    const dist = join(TREE, `kpage-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e.message ?? e)));
        await page.goto(`http://page.local/page/?scheme=${o.scheme}&${query}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.evaluate(() => window.__dock.keepOpen());
        if (act) await act(page);
        await sleep(1200);
        const r = await page.evaluate(READ);
        await sleep(400);
        const again = await page.evaluate(READ);
        return { ...r, still: JSON.stringify(r) === JSON.stringify(again), errors };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const rows = [];
try {
    for (const tree of TREES) {
        for (const name of contexts) {
            const wide = name.includes("-1440-");
            const n = wide ? 12 : 10;
            const mid = Math.ceil(n / 2);
            const cells = [
                ["fit", `cell=fit&mount=open&cur=1&fitn=${wide ? 3 : 1}`],
                ["first", "cell=site&mount=open&cur=1"],
                ["middle", `cell=site&mount=open&cur=${mid}`],
                ["last", `cell=site&mount=open&cur=${n}`],
                ["folded", `cell=site&mount=closed&cur=${mid}`, (p) => p.evaluate(() => window.__dock.expand())],
                ["move", "cell=site&mount=open&cur=2", async (p) => { await sleep(900); await p.evaluate((k) => window.__setCur(k), mid + 2); }],
                ["rtl", `cell=rtl&mount=open&cur=${mid}`],
                ["vert", `cell=vert&mount=open&cur=${mid}`],
                ["fit-to-scroll", `cell=site&mount=open&cur=${mid}`, async (p) => {
                    await sleep(900);
                    await p.setViewportSize({ width: 1300, height: 900 });
                    await sleep(900);
                    await p.setViewportSize({ width: wide ? 1440 : 390, height: wide ? 900 : 844 });
                }],
            ];
            for (const [label, query, act] of cells) {
                const r = await cell(browser, tree, name, query, act);
                rows.push({ tree, context: name, cell: label, ...r });
                console.log(tree, name, label, JSON.stringify(r));
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version: browser.version?.() ?? "", rows }, null, 1));
