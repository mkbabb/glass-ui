// inks2.mjs <engine> <out.json>: a selected Chip's words against their painted ground
// (trees/crit2/w-{base,cure}4, mount crit4), light and dark. The ground is the painted pixel 7 px
// inside the Chip's left edge at its middle; the words' colour is the computed colour, resolved
// through a canvas. One browser, a fresh context per tree and scheme; all closed in finally.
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
    const dist = join(T, `w-${tree}4`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

/* The ground: the pixel 3 px inside the element's left edge at its middle, from a screenshot. */
async function read(page, sel) {
    const el = await page.$(sel);
    const b = await el.boundingBox();
    const shot = await page.screenshot({ clip: { x: b.x + 7, y: b.y + b.height / 2, width: 1, height: 1 } });
    return page.evaluate(async ([s, png]) => {
        const im = new Image();
        await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + png; });
        const cv = document.createElement("canvas");
        cv.width = 1; cv.height = 1;
        const g = cv.getContext("2d");
        g.drawImage(im, 0, 0);
        const bg = [...g.getImageData(0, 0, 1, 1).data].slice(0, 3);
        const cs = getComputedStyle(document.querySelector(s));
        g.clearRect(0, 0, 1, 1);
        g.fillStyle = `rgb(${bg.join(" ")})`;
        g.fillRect(0, 0, 1, 1);
        g.fillStyle = cs.color;
        g.fillRect(0, 0, 1, 1);
        const fg = [...g.getImageData(0, 0, 1, 1).data].slice(0, 3);
        const lum = (c) => {
            const [r, gg, bb] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
            return 0.2126 * r + 0.7152 * gg + 0.0722 * bb;
        };
        const [L1, L2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
        return { color: cs.color, img: cs.backgroundImage.slice(0, 90), bgc: cs.backgroundColor, fg, bg, ratio: Math.round(((L1 + 0.05) / (L2 + 0.05)) * 100) / 100 };
    }, [sel, shot.toString("base64")]);
}

const out = { engine, cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) {
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 600 }, deviceScaleFactor: 1, colorScheme: scheme });
            try {
                await route(ctx, tree);
                const page = await ctx.newPage();
                await page.goto(`http://${tree}.test/w/?c=crit4${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                const err = await page.evaluate(() => window.__error);
                if (err) throw new Error(err);
                await page.mouse.move(2, 2);
                await sleep(600);
                const c = (out.cells[`${tree}-${scheme}`] = {});
                for (const id of ["z-green-page", "z-amber-page", "z-plain-page", "z-green-card", "z-amber-card", "z-plain-card"]) c[id] = await read(page, "#" + id);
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
for (const [k, c] of Object.entries(out.cells)) console.log(k, Object.entries(c).map(([id, r]) => `${id.slice(2)} ${r.ratio}`).join("  "));
