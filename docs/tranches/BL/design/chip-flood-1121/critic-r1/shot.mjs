// shot.mjs: pictures of the `words` mount's page ground at 390 in Chromium, for the eye: light and
// forced colours (light), on each tree named. One browser; a context per picture; all closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../trees/c1");
const OUT = join(HERE, "readings/shots");
mkdirSync(OUT, { recursive: true });
const trees = (process.argv[2] ?? "base,cure,rcure").split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2" };
const browser = await pw.chromium.launch({ headless: true });
try {
    for (const tree of trees) for (const mode of ["light", "forced", "dark"]) {
        const scheme = mode === "dark" ? "dark" : "light";
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme, ...(mode === "forced" ? { forcedColors: "active" } : {}) });
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `w-dist-${tree}`, p);
                return existsSync(f) ? rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } }) : rt.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            try {
                await page.goto(`http://${tree}.test/w/?c=words&scheme=${scheme}`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                await new Promise((r) => setTimeout(r, 900));
                await page.locator('[data-g="page"]').screenshot({ path: join(OUT, `words-${mode}-390-${tree}.png`) });
            } finally { await page.close(); }
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
}
console.log("shots done");
