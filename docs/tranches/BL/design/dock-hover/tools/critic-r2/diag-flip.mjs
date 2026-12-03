// diag-flip.mjs <engine> <out.json> <target>: why a click on the switch does not flip the scheme. On the tracker's
// page at 1440: (a) straight onto the switch from above, click; (b) onto the face, the dock opens, onto the switch,
// click; (c) as (b), then a second click. Records every change of <html>'s class and of the stored scheme, every
// click that reaches the toggle, and aria-pressed before and after. One browser, a context per case, closed in finally.
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const [engineName = "chromium", outPath = "diag.json", target = "cure", scheme = "light"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const HERE = new URL(".", import.meta.url).pathname;
const ROOT = join(HERE, "..", "..", "trees", `critic-r2-page-${target}`, "dist");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const INIT = () => {
    const D = { marks: [] };
    window.__D = D;
    const t = () => Math.round(performance.now());
    new MutationObserver(() => D.marks.push({ t: t(), dark: document.documentElement.classList.contains("dark"), stored: localStorage.getItem("vueuse-color-scheme") })).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    addEventListener("click", (e) => {
        const b = e.target instanceof Element ? e.target.closest(".dark-mode-toggle-button") : null;
        D.marks.push({ t: t(), click: !!b, pressed: b?.getAttribute("aria-pressed"), stored: localStorage.getItem("vueuse-color-scheme"), detail: e.detail, trusted: e.isTrusted });
    }, true);
    const origSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
        if (k === "vueuse-color-scheme") D.marks.push({ t: t(), setItem: v });
        return origSet.call(this, k, v);
    };
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await engine.launch({ headless: true });
const out = {};
try {
    for (const kase of ["a", "b", "c"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            await ctx.addInitScript(INIT);
            await ctx.route("http://p.dock.test/**", async (r) => {
                let p = normalize(decodeURIComponent(new URL(r.request().url()).pathname)).replace(/^\/+/, "");
                if (!p) p = "index.html";
                try { await r.fulfill({ status: 200, body: await readFile(join(ROOT, p)), contentType: TYPES[extname(p)] ?? "application/octet-stream" }); } catch { await r.fulfill({ status: 404 }); }
            });
            const page = await ctx.newPage();
            await page.goto("http://p.dock.test/?page=tracker", { waitUntil: "domcontentloaded" });
            await page.waitForSelector(".glass-dock");
            await sleep(500);
            const box = async (sel) => page.evaluate((s) => { const b = document.querySelector(s).getBoundingClientRect(); return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 }; }, sel);
            const sw0 = await box(".dark-mode-toggle-button");
            const f = await box(".dock-layer--summary");
            if (kase === "a") {
                await page.mouse.move(sw0.x, sw0.y - 160);
                for (let i = 1; i <= 8; i++) await page.mouse.move(sw0.x, sw0.y - 160 + 20 * i);
                await sleep(600);
            } else {
                await page.mouse.move(f.x, f.y - 160);
                for (let i = 1; i <= 8; i++) await page.mouse.move(f.x, f.y - 160 + 20 * i);
                await page.waitForFunction(() => document.querySelector(".glass-dock.expanded:not([data-morphing])"), null, { timeout: 5000 });
                await sleep(300);
                const sw = await box(".dark-mode-toggle-button");
                for (let i = 1; i <= 6; i++) await page.mouse.move(f.x + ((sw.x - f.x) * i) / 6, f.y + ((sw.y - f.y) * i) / 6);
                await sleep(400);
            }
            const t0 = await page.evaluate(() => performance.now());
            await page.mouse.down();
            await page.mouse.up();
            await sleep(600);
            if (kase === "c") {
                await page.mouse.down();
                await page.mouse.up();
                await sleep(600);
            }
            out[kase] = { t0: Math.round(t0), marks: await page.evaluate(() => window.__D.marks), darkNow: await page.evaluate(() => document.documentElement.classList.contains("dark")), stored: await page.evaluate(() => localStorage.getItem("vueuse-color-scheme")), systemDark: await page.evaluate(() => matchMedia("(prefers-color-scheme: dark)").matches) };
            console.log(kase, JSON.stringify(out[kase]));
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(out, null, 1));
}
