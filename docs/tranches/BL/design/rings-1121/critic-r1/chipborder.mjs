// chipborder.mjs <out.json>: the pill Chip's border width and colour, resting and selected, on the
// lane's own cure build of the chips page (trees/cure/w-dist, the same tree as cure.patch). Chromium.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const DIST = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/cure/w-dist";
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
const out = {};
const browser = await pw.chromium.launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 600 } });
        try {
            await ctx.route("http://cure.test/**", (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(DIST, p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            await page.goto(`http://cure.test/w/?c=chips${scheme === "dark" ? "&scheme=dark" : ""}`);
            await page.waitForFunction(() => window.__ready === true || window.__error);
            out[scheme] = await page.evaluate(() =>
                ["#k-off", "#k-on", "#k-static"].map((s) => {
                    const cs = getComputedStyle(document.querySelector(s));
                    return { s, bw: cs.borderTopWidth, bs: cs.borderTopStyle, bc: cs.borderTopColor, shadow: cs.boxShadow.slice(0, 90) };
                }),
            );
            await page.close();
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
