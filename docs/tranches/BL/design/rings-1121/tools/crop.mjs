// crop.mjs <engine> <trees> <ground> <scheme> <atom,...>: focused crops (x3 scale) of named atoms
// into readings/png/<tree>-<ground>-<scheme>-<atom>.png. One browser; contexts closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const [engine, treeArg, g, scheme, atomArg, mount = "atoms"] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const T = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2" };
const SEL = { spectrum: "#a-spectrum [role=slider]", timeline: "#a-timeline .tl__mark", fading: "#a-fading", range: "#a-range [role=slider]", slider: "#a-slider [role=slider]", tabs: "#a-tabs .segmented-tab[tabindex='0']", pager: "#a-pager button" };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const tree of treeArg.split(",")) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: Number(process.env.DSF ?? 3), colorScheme: scheme, ...(process.env.FORCED ? { forcedColors: "active" } : {}) });
        try {
            const dist = join(HERE, "../trees", tree, "w-dist");
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "") || "index.html";
                const f = join(dist, p);
                return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": T[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            await page.goto(`http://${tree}.test/w/?c=${mount}&g=${g}${scheme === "dark" ? "&scheme=dark" : ""}`);
            await page.waitForFunction(() => window.__ready === true);
            if (process.env.INJECT) await page.addStyleTag({ content: process.env.INJECT });
            const tag = process.env.TAG ? "-" + process.env.TAG : "";
            await page.mouse.move(2, 2);
            for (const a of atomArg.split(",")) {
                const s = SEL[a] ?? a;
                await page.keyboard.press("Shift");
                if (!process.env.NOFOCUS) await page.evaluate((s) => document.querySelector(s).focus(), s);
                await new Promise((r) => setTimeout(r, 500));
                const b = await page.locator(s).first().boundingBox();
                const pad = 16;
                writeFileSync(join(HERE, `../readings/png/${tree}-${g}-${scheme}-${a.replace(/[^a-z]/g, "")}${tag}.png`), await page.screenshot({ clip: { x: b.x - pad, y: b.y - pad, width: b.width + 2 * pad, height: b.height + 2 * pad } }));
            }
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
