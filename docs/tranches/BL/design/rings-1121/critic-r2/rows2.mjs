// rows2.mjs <engine> <out.json>: the rows cells again, naming each row by its words, so the row that had
// focus and the row that takes it are read apart (trees/crit2/w-{base,cure}, mount r2): the Select
// opened by a pointer, then ArrowDown; the DropdownMenu opened by Enter, then ArrowDown. Light and dark.
// One browser, a fresh context per tree and scheme; page, context and browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit2";
const [engine = "chromium", outPath] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(T, `w-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const FRAMES = `window.__frames = async (n) => {
    const alpha = (c, s) => {
        if (s === "none" || !c || c === "transparent") return 0;
        let m = c.match(/\\/\\s*([\\d.]+%?)\\s*\\)$/);
        if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
        m = c.match(/^rgba\\(([^)]*)\\)$/);
        if (m) return parseFloat(m[1].split(",")[3]);
        return 1;
    };
    const out = [];
    for (let i = 0; i < n; i++) {
        await new Promise((r) => requestAnimationFrame(() => r()));
        const el = document.activeElement;
        const cs = getComputedStyle(el);
        const row = { el: (el.textContent || "").trim().slice(0, 14), a: Math.round(alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, s: cs.outlineStyle, c: cs.outlineColor };
        if (window.__prev && window.__prev !== el) { const p = getComputedStyle(window.__prev); row.prev = { el: (window.__prev.textContent || "").trim().slice(0, 14), a: Math.round(alpha(p.outlineColor, p.outlineStyle) * 100) / 100, s: p.outlineStyle }; }
        if (i === n - 1) row.tp = cs.transitionProperty.slice(0, 200) + " | " + cs.transitionDuration.slice(0, 120);
        out.push(row);
    }
    return out;
};`;

const out = { engine, runs: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) {
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1, colorScheme: scheme });
            try {
                await route(ctx, tree);
                await ctx.addInitScript(FRAMES);
                const page = await ctx.newPage();
                await page.goto(`http://${tree}.test/w/?c=r2${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                const r = (out.runs[`${tree}-${scheme}`] = {});
                await page.click("#r-select");
                await sleep(500);
                await page.evaluate(() => { window.__prev = document.activeElement; });
                const p = page.evaluate(() => window.__frames(20));
                await page.keyboard.press("ArrowDown");
                r.selectKey = await p;
                await page.keyboard.press("Escape");
                await sleep(500);
                await page.focus("#r-grid .menu__trigger, [id^=reka-dropdown-menu-trigger]");
                await page.keyboard.press("Enter");
                await sleep(500);
                await page.evaluate(() => { window.__prev = document.activeElement; });
                const q = page.evaluate(() => window.__frames(20));
                await page.keyboard.press("ArrowDown");
                r.menuKey = await q;
                await page.keyboard.press("Escape");
                await sleep(300);
                await page.close();
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
for (const [k, r] of Object.entries(out.runs)) for (const cell of ["selectKey", "menuKey"]) {
    const f = r[cell];
    console.log(k, cell, f.map((x) => `${x.el}:${x.s === "none" ? "-" : x.a}` + (x.prev ? `(${x.prev.el}:${x.prev.s === "none" ? "-" : x.prev.a})` : "")).join(" "));
    console.log("   ", f[f.length - 1].tp);
}
