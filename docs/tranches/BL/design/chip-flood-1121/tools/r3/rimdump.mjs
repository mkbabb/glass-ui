// r3/rimdump.mjs <tree> <scheme> <e> [width]: one Chip of the `edge` mount, words hidden: per device
// row of its left and right ends the darkest pixel's mean channel and the ground's, and per device
// column of its top and bottom edges the same. A check on probe3's rim cell. One browser, one
// context, all closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../../trees/t");
const [tree, scheme, e, w = "390"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright"); const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const width = Number(w), dpr = width <= 500 ? 2 : 1;
const browser = await pw.chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width, height: Number(process.env.VH ?? 900) }, deviceScaleFactor: dpr, colorScheme: scheme });
    try {
        await ctx.route(`http://${tree}.test/**`, (rt) => { let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, ""); if (!p || p.endsWith("/")) p += "index.html"; const f = join(TREE, `w-dist-${tree}`, p); return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" }); });
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.test/w/?c=edge&scheme=${scheme}`);
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            if (process.env.INJECT) await page.addStyleTag({ content: process.env.INJECT });
            await page.evaluate(() => document.documentElement.setAttribute("data-blank", ""));
            await new Promise((r) => setTimeout(r, 900));
            const b = await page.evaluate((e) => { const el = document.querySelector(`[data-e="${e}"]`); const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, rad: parseFloat(getComputedStyle(el).borderTopLeftRadius) }; }, e);
            const buf = await page.screenshot({ fullPage: true }); if (process.env.SAVE) (await import("node:fs")).writeFileSync(process.env.SAVE, buf);
            const png = PNG.sync.read(buf);
            const m = (x, y) => { const i = (Math.round(y) * png.width + Math.round(x)) * 4; return Math.round((png.data[i] + png.data[i + 1] + png.data[i + 2]) / 3); };
            const X0 = Math.round(b.x * dpr), X1 = Math.round((b.x + b.w) * dpr), Y0 = Math.round(b.y * dpr), Y1 = Math.round((b.y + b.h) * dpr), r = Math.min(b.rad, b.h / 2, b.w / 2) * dpr;
            console.log(JSON.stringify(b), "device", X0, X1, Y0, Y1, "r", r);
            const rows = [];
            for (let y = Y0 - 1; y <= Y1; y++) { let lo = 999; for (let x = X0 - 1; x <= X0 + r + 2; x++) lo = Math.min(lo, m(x, y)); rows.push(`${y - Y0}:${lo}/${m(X0 - 5 * dpr, y)}`); }
            console.log("left rows (darkest/ground):", rows.join(" "));
            const cols = [];
            for (let x = X0 + Math.ceil(r); x < X1 - Math.ceil(r); x += Math.max(1, Math.floor((X1 - X0 - 2 * r) / 12))) { const col = []; for (let y = Y1 - 4 * dpr; y <= Y1 + 6 * dpr; y++) col.push(m(x, y)); cols.push(`${x - X0}: ${col.join(",")}`); }
            console.log("bottom columns, from 4px inside to 6px below:\n" + cols.slice(0, 3).join("\n"));
            const cx = Math.round((X0 + X1) / 2);
            const top = [], bot = [];
            for (let y = Y0 - 3; y <= Y0 + 6; y++) top.push(`${y}:${m(cx, y)}`);
            for (let y = Y1 - 8; y <= Y1 + 3; y++) bot.push(`${y}:${m(cx, y)}`);
            console.log("centre column top:", top.join(" "), "\ncentre column bottom:", bot.join(" "));
        } finally { await page.close(); }
    } finally { await ctx.close(); }
} finally { await browser.close(); }
