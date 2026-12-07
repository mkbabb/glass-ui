// fold-rate-diag.mjs <engine> <out.json> <tree@dist>,... [<ms>,...]: the dwell fold's `rateesc` steps (dock-linger
// tools/critic-r8/probe.mjs) on the fold page, dark, under Reduce Motion, with a log of what happens after the
// Escape: each focusin and focusout (target, relatedTarget), the Escape's target, the dock's `expanded` class,
// and the Select content's `data-state` and removal, each at its time from the Escape. <ms> is the time from the
// leave to the Escape (the probe's 500 by default), one run per tree and time. One browser per run; a fresh
// context per run, each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = req("playwright");
const [engine = "chromium", out, treesArg, waitsArg = "500"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const spec of treesArg.split(",")) for (const wait of waitsArg.split(",").map(Number)) {
        const [tree, distName] = spec.split("@");
        const dist = join(tree, distName ?? "slim-dist");
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 640 }, colorScheme: "dark", reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            await page.route("http://slim.local/**", (route) => {
                const p = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
                const file = join(dist, p);
                if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
                return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
            });
            await page.goto("http://slim.local/slim/index.html?scheme=dark");
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
            await page.evaluate(() => {
                const name = (el) => !el ? "null" : el === document.body ? "body" : (el.getAttribute?.("aria-label") || el.getAttribute?.("data-testid") || el.textContent?.trim().slice(0, 12) || el.tagName) + (el.closest?.("[data-testid=dock]") ? "@dock" : "");
                const L = (window.__diag = []);
                const t = () => performance.now();
                document.addEventListener("focusin", (e) => L.push({ t: t(), k: "focusin", el: name(e.target), from: name(e.relatedTarget) }), true);
                document.addEventListener("focusout", (e) => L.push({ t: t(), k: "focusout", el: name(e.target), to: name(e.relatedTarget) }), true);
                window.addEventListener("keydown", (e) => { if (e.key === "Escape") L.push({ t: t(), k: "Escape", el: name(e.target) }); }, true);
                const dock = document.querySelector("[data-testid=dock]");
                let exp = dock.classList.contains("expanded");
                new MutationObserver(() => {
                    const now = dock.classList.contains("expanded");
                    if (now !== exp) { exp = now; L.push({ t: t(), k: now ? "dock-open" : "dock-fold" }); }
                    const c = document.querySelector("[data-testid=rate]");
                    const st = c ? c.getAttribute("data-state") ?? "present" : "gone";
                    if (st !== window.__rs) { window.__rs = st; L.push({ t: t(), k: "rate-content", st }); }
                }).observe(document.body, { subtree: true, attributes: true, childList: true });
            });
            const dock = page.getByTestId("dock");
            const b0 = await dock.boundingBox();
            const cx = b0.x + b0.width / 2, cy = b0.y + b0.height / 2;
            await page.mouse.move(5, 5);
            await page.mouse.move(cx, cy, { steps: 4 });
            await page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
            await sleep(1000);
            const tb = await page.getByRole("combobox", { name: "Rate" }).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 4 });
            await page.mouse.down(); await page.mouse.up();
            await page.getByTestId("rate").waitFor({ state: "visible", timeout: 3000 });
            await sleep(300);
            const b = await dock.boundingBox();
            await page.mouse.move(cx, b.y + b.height + 160, { steps: 2 });
            await sleep(wait);
            await page.evaluate(() => { window.__t0 = performance.now(); window.__diag.push({ t: window.__t0, k: "-- before Escape" }); });
            await page.keyboard.press("Escape");
            await sleep(1500);
            const log = await page.evaluate(() => window.__diag.filter((x) => x.t >= window.__t0 - 1).map((x) => ({ ...x, t: Math.round(x.t - window.__t0) })));
            results.push({ tree: spec.split("/").pop(), wait, log });
            console.log(spec.split("/").pop(), "leave to Escape", wait);
            for (const x of log) console.log("  " + JSON.stringify(x));
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, results }, null, 1));
}
