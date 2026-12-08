// critic-probe.mjs <engine> <out.json>
// The critic's round-1 browser probes. One browser per run, a context per cell, every
// context and the browser closed in a finally. Builds are served from disk by routing.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, out] = process.argv.slice(2);
const OUT = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/tools/out";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const HOST = "http://probe.local";
const results = { engine, at: new Date().toISOString(), cells: {} };

async function cell(browser, key, root, path, opts, fn) {
    const ctx = await browser.newContext({ viewport: opts.viewport ?? { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: opts.theme ?? "light", reducedMotion: opts.reduced ? "reduce" : "no-preference" });
    try {
        await ctx.route(HOST + "/**", (route) => {
            const url = new URL(route.request().url());
            let p = resolve(root, "." + decodeURIComponent(url.pathname));
            if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(root, "index.html");
            route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
        });
        if (opts.theme) await ctx.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), opts.theme);
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await page.goto(HOST + path, { waitUntil: "load" });
        results.cells[key] = await fn(page);
        if (errors.length) results.cells[key].errors = errors;
    } catch (e) {
        results.cells[key] = { failed: String(e).slice(0, 300) };
    } finally {
        await ctx.close();
    }
}

const browser = await pw[engine].launch({ headless: true });
try {
    // A. An element that is not in any depth scene but carries a data-depth attribute
    //    (a table of contents' nesting level, say), and a picture marked to trail outside a scene.
    for (const build of ["base", "cure"]) {
        for (const theme of ["light", "dark"]) {
            await cell(browser, `leak·${build}·${theme}`, resolve(OUT, build), `/?cell=mark&theme=${theme}`, { theme }, async (page) => {
                await page.waitForSelector("main[data-loaded=true]");
                return page.evaluate(() => {
                    const host = document.createElement("nav");
                    host.innerHTML = '<ol class="toc-list" data-depth="0"><li><a data-depth="1" href="#a">a</a></li></ol><div data-depth-lag="within">p</div>';
                    document.body.appendChild(host);
                    const ol = host.querySelector("ol"), a = host.querySelector("a"), lag = host.querySelector("[data-depth-lag]");
                    return { olPosition: getComputedStyle(ol).position, linkPosition: getComputedStyle(a).position, lagPosition: getComputedStyle(lag).position, inScene: !!ol.closest(".depth") };
                });
            });
        }
    }
    // B. The draw's curve: does each window's timing read the present spring?
    for (const theme of ["light", "dark"]) {
        await cell(browser, `draw-curve·${theme}`, resolve(OUT, "cure"), `/?cell=mark&theme=${theme}`, { theme }, async (page) => {
            await page.waitForSelector("main[data-loaded=true]");
            return page.evaluate(async () => {
                const el = document.getElementById("u-draw");
                for (let i = 0; i < 60 && el.dataset.ink !== "draw"; i++) await new Promise((r) => requestAnimationFrame(r));
                const spring = getComputedStyle(el).getPropertyValue("--spring-present").trim();
                const lines = [...el.querySelectorAll(".mark-line, .mark-slide")];
                const tf = lines.map((l) => getComputedStyle(l).animationTimingFunction);
                const kf = el.getAnimations({ subtree: true }).map((a) => a.effect.getKeyframes().map((k) => k.easing));
                return { ink: el.dataset.ink, springHead: spring.slice(0, 60), springIsLinearFn: spring.startsWith("linear("), timingHeads: tf.map((t) => t.slice(0, 60)), timingEqualsSpring: tf.map((t) => t.replace(/\s+/g, "") === spring.replace(/\s+/g, "")), keyframeEasingHeads: kf.map((e) => e.map((x) => String(x).slice(0, 30))) };
            });
        });
    }
    // C. The Depth composition: the title scene's height as set, after "Still", and under
    //    reduced motion (the form "Still" is said to show).
    const sceneHeights = (page) => page.evaluate(() => [...document.querySelectorAll(".depth")].map((s) => ({ scene: s.dataset.depthScene, h: Math.round(s.getBoundingClientRect().height * 10) / 10, pad: getComputedStyle(s).paddingBlockStart })));
    for (const theme of ["light", "dark"]) {
        await cell(browser, `depth-still·${theme}`, resolve(OUT, "demo-cure2"), "/compositions/depth", { theme }, async (page) => {
            await page.waitForSelector(".depth", { timeout: 8000 });
            await page.waitForTimeout(800);
            const set = await sceneHeights(page);
            const still = page.getByText("Still", { exact: true }).first();
            await still.click();
            await page.waitForTimeout(400);
            const afterStill = await sceneHeights(page);
            return { set, afterStill };
        });
        await cell(browser, `depth-reduced·${theme}`, resolve(OUT, "demo-cure2"), "/compositions/depth", { theme, reduced: true }, async (page) => {
            await page.waitForSelector(".depth", { timeout: 8000 });
            await page.waitForTimeout(800);
            return { reduced: await sceneHeights(page) };
        });
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out);
