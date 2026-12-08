// demo-run.mjs <engine> <dist-demo dir> <out.json>
// Reads the landing ("/") and the Depth composition on one built demo, served from disk
// through page routing (an SPA: a miss gets index.html). One browser, a context per cell,
// every context and the browser closed in a finally.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, root, out] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const HOST = "http://demo.local";
const results = { engine, root, at: new Date().toISOString(), cells: {} };

async function cell(browser, key, path, opts, fn) {
    const ctx = await browser.newContext({ viewport: opts.viewport, deviceScaleFactor: 1, colorScheme: opts.theme, reducedMotion: opts.reduced ? "reduce" : "no-preference" });
    try {
        await ctx.route(HOST + "/**", (route) => {
            const url = new URL(route.request().url());
            let p = resolve(root, "." + decodeURIComponent(url.pathname));
            if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(root, "index.html");
            route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
        });
        await ctx.addInitScript((theme) => localStorage.setItem("vueuse-color-scheme", theme), opts.theme);
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await page.goto(HOST + path, { waitUntil: "load" });
        await page.waitForTimeout(1500);
        results.cells[key] = await fn(page);
        if (errors.length) results.cells[key].errors = errors;
    } catch (e) {
        results.cells[key] = { failed: String(e).slice(0, 300) };
    } finally {
        await ctx.close();
    }
}

const scene = (page) =>
    page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const fig = document.querySelector("[data-depth=figure]");
        const runs = [...document.querySelectorAll("h1 [data-depth], h2 [data-depth]")].slice(0, 2);
        const r = (el) => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
        const top = (el) => {
            if (!fig) return null;
            const a = el.getBoundingClientRect(), f = fig.getBoundingClientRect();
            const x = (Math.max(a.left, f.left) + Math.min(a.right, f.right)) / 2;
            const y = (Math.max(a.top, f.top) + Math.min(a.bottom, f.bottom)) / 2;
            if (Math.min(a.right, f.right) <= Math.max(a.left, f.left) || Math.min(a.bottom, f.bottom) <= Math.max(a.top, f.top)) return "no overlap";
            const hit = document.elementFromPoint(x, y);
            return hit ? (hit.closest("[data-depth=figure]") ? "figure" : hit.closest("[data-depth]")?.getAttribute("data-depth") ?? hit.tagName) : null;
        };
        return {
            dark: document.documentElement.classList.contains("dark"),
            h1: h1?.textContent?.replace(/\s+/g, " ").trim(),
            h1Name: h1 ? getComputedStyle(h1).viewTransitionName : null,
            figure: fig ? { tag: fig.tagName, box: r(fig), anims: fig.getAnimations().map((a) => a.timeline?.constructor?.name ?? null) } : null,
            runs: runs.map((el) => ({ depth: el.getAttribute("data-depth"), text: el.textContent, top: top(el) })),
        };
    });

async function trail(page) {
    const scroller = await page.evaluate(() => {
        const fig = document.querySelector("[data-depth=figure]");
        let s = fig?.parentElement;
        while (s && !/(auto|scroll)/.test(getComputedStyle(s).overflowY)) s = s.parentElement;
        return s ? (s.className || s.tagName) : "document";
    });
    const at = () => page.evaluate(() => {
        const f = document.querySelector("[data-depth=figure]").getBoundingClientRect().y;
        const t = document.querySelector("[data-depth=behind]").getBoundingClientRect().y;
        return { f, t };
    });
    const a = await at();
    const vp = page.viewportSize();
    await page.mouse.move(vp.width / 2, vp.height / 2);
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(500);
    const b = await at();
    return { scroller, text: a.t - b.t, figure: a.f - b.f };
}

const browser = await pw[engine].launch({ headless: true });
try {
    for (const [vw, vh] of [[1440, 900], [390, 844]]) {
        for (const theme of ["light", "dark"]) {
            for (const reduced of [false, true]) {
                if (reduced && vw !== 1440) continue;
                const tag = `${vw}·${theme}${reduced ? "·reduced" : ""}`;
                await cell(browser, `landing·${tag}`, "/", { viewport: { width: vw, height: vh }, theme, reduced }, async (page) => ({ ...(await scene(page)), scroll300: (await page.$("[data-depth=figure]")) ? await trail(page) : null }));
                if (vw === 1440 && !reduced) await cell(browser, `depth-story·${tag}`, "/compositions/depth", { viewport: { width: vw, height: vh }, theme }, async (page) => scene(page));
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out);
