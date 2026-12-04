// The demo site's dock section and capsule story, served by the dev server on :5471.
// One browser, one context; page, context and browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const [engine = "chromium", outPath] = process.argv.slice(2);
const out = {};
const browser = await pw[engine].launch({ headless: true });
try {
    for (const width of [1440, 390]) {
        const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 } });
        try {
            const page = await ctx.newPage();
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
            await page.goto("http://localhost:5471/dock", { waitUntil: "networkidle", timeout: 60000 });
            await page.waitForTimeout(1500);
            const section = await page.evaluate(() => [...document.querySelectorAll("a[href^='/dock/']")].map((a) => a.getAttribute("href")).slice(0, 6));
            await page.goto("http://localhost:5471/dock/capsule", { waitUntil: "networkidle", timeout: 60000 });
            await page.waitForTimeout(2000);
            const story = await page.evaluate(() => {
                const docks = [...document.querySelectorAll(".glass-dock")];
                const cap = docks.filter((d) => d.hasAttribute("data-capsule"));
                const first = cap[0];
                const b = first?.getBoundingClientRect();
                const main = document.querySelector("main") ?? document.body;
                const text = (main.innerText || "").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 12);
                return {
                    docks: docks.length,
                    capsuleDocks: cap.length,
                    capsuleBox: b && [b.left, b.top, b.width, b.height].map((v) => Math.round(v)),
                    cls: first?.className,
                    role: first?.getAttribute("role"),
                    name: first?.getAttribute("aria-label"),
                    firstLines: text,
                    h1: document.querySelector("h1")?.textContent?.trim(),
                };
            });
            out[width] = { section, story, errors };
            await page.close();
        } catch (e) {
            out[width] = { error: String(e).slice(0, 300) };
        } finally {
            await ctx.close().catch(() => {});
        }
        console.log(width, JSON.stringify(out[width]).slice(0, 1500));
    }
} finally {
    await browser.close().catch(() => {});
}
if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
