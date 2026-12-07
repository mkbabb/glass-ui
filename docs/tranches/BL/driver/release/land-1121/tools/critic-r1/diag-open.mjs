// diag-open.mjs <engine> <tree>: what moves while a phone Select sheet opens with motion on (per frame,
// the list's and its plate's computed clip-path, transform, scale, translate, opacity and the plate's
// box). One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/critic-r1";
const [engine = "chromium", tree = "head", motion = "no-preference"] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const browser = await pw[engine].launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: motion });
    try {
        await ctx.route(`http://${tree}.test/**`, (rt) => {
            let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(T, `w-dist-${tree}`, p);
            if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
            return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
        });
        const page = await ctx.newPage();
        await page.goto(`http://${tree}.test/w/?c=selx&n=40&top=120`);
        await page.waitForFunction(() => window.__ready === true);
        await page.evaluate(() => {
            window.__f = [];
            const t0 = performance.now();
            const tick = () => {
                const c = document.querySelector('[data-slot="select-content"]');
                if (c) {
                    const rec = (el) => { if (!el) return null; const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return { cls: (el.className || "").toString().slice(0, 40), op: s.opacity, clip: s.clipPath.slice(0, 50), tf: s.transform.slice(0, 40), sc: s.scale, tr: s.translate, top: +r.top.toFixed(1), h: +r.height.toFixed(1), anim: el.getAnimations().map((a) => a.animationName || a.id || a.constructor.name).join(",") }; };
                    window.__f.push({ t: +(performance.now() - t0).toFixed(1), c: rec(c), parent: rec(c.parentElement), kid: rec(c.firstElementChild) });
                }
                if (performance.now() - t0 < 600) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        const box = await page.locator("[data-t]").boundingBox();
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(700);
        const f = await page.evaluate(() => window.__f);
        for (const x of f.slice(0, 8).concat(f.slice(-1))) console.log(JSON.stringify(x));
        console.log("frames", f.length);
        await page.close();
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
