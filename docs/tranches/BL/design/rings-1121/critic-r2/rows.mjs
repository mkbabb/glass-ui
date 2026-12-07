// rows.mjs <engine> <out.json>: a list row's ring as the keyboard takes over (trees/crit2/w-{base,cure},
// mount r2). (a) The Select opened by a pointer, then ArrowDown; (b) the DropdownMenu opened by Enter,
// then ArrowDown. Each reads the focused row's outline per frame after the key, light and dark.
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
        out.push({ el: el.className.slice(0, 40), a: Math.round(alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, s: cs.outlineStyle, c: cs.outlineColor });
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
                r.tones = await page.evaluate(() => {
                    const q = document.querySelector("#r-quiet-on"), cs = getComputedStyle(q), rs = getComputedStyle(document.documentElement);
                    return { tone: cs.getPropertyValue("--button-tone"), color: cs.color, bg: cs.backgroundColor, fg: rs.getPropertyValue("--foreground"), body: getComputedStyle(document.body).backgroundColor, dark: document.documentElement.classList.contains("dark") };
                });
                // (a) the Select, opened by a pointer
                await page.click("#r-select");
                await sleep(500);
                r.selectOpen = await page.evaluate(() => window.__frames(1));
                const p = page.evaluate(() => window.__frames(14));
                await page.keyboard.press("ArrowDown");
                r.selectKey = await p;
                await page.keyboard.press("Escape");
                await sleep(500);
                // (c) the Select, opened by a pointer, then Shift: the input flips, focus stays
                await page.click("#r-select");
                await sleep(500);
                r.shiftOpen = await page.evaluate(() => window.__frames(1));
                const ps = page.evaluate(() => window.__frames(14));
                await page.keyboard.press("Shift");
                r.shiftKey = await ps;
                await page.keyboard.press("Escape");
                await sleep(500);
                // (b) the DropdownMenu, opened by Enter
                await page.focus("#r-grid .menu__trigger, [id^=reka-dropdown-menu-trigger]");
                await page.keyboard.press("Enter");
                await sleep(500);
                r.menuOpen = await page.evaluate(() => window.__frames(1));
                const q = page.evaluate(() => window.__frames(14));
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
for (const [k, r] of Object.entries(out.runs)) {
    console.log(k, JSON.stringify(r.tones));
    for (const cell of ["selectKey", "shiftKey", "menuKey"]) {
        console.log(k, cell, (r[cell.replace("Key", "Open")] ?? [])[0]?.el, "->", r[cell][0]?.el, r[cell].map((x) => (x.s === "none" ? "-" : x.a + "/" + x.c.slice(0, 22))).join(" "));
    }
}
