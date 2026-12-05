// Opens one design's mock.html in headless Chromium and reads it: every console message,
// page error and request, a still at 1440 and 390 in light and dark, and the cells each
// mock names below. One browser per run, a new context per cell, all closed in `finally`.
//
//   ~/.claude/guard/guarded --timeout 10 -- node tools/probe.mjs <name>
//
// Stills go to shots/<name>-*.png and the readings to shots/<name>-check.json.
import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const name = process.argv[2];
if (!name) throw new Error("usage: probe.mjs <name>");
const page_url = (query = "") => pathToFileURL(join(root, name, "mock.html")).href + query;
const shots = join(root, "shots");
mkdirSync(shots, { recursive: true });

const CELLS = [
    { id: "1440-light", viewport: { width: 1440, height: 900 }, scale: 1, theme: "light" },
    { id: "1440-dark", viewport: { width: 1440, height: 900 }, scale: 1, theme: "dark" },
    { id: "390-light", viewport: { width: 390, height: 844 }, scale: 2, theme: "light", touch: true },
    { id: "390-dark", viewport: { width: 390, height: 844 }, scale: 2, theme: "dark", touch: true },
];

// Per-mock cells: each returns readings, and may write its own stills.
const EXTRA = {
    async "discrete-slider"(page, shot) {
        const out = {};
        out.geometry = await page.evaluate(() => [...document.querySelectorAll(".gs")].map((g) => {
            const box = g.getBoundingClientRect(), dot = g.querySelector(".gs-dots i");
            return {
                name: g.querySelector("input").getAttribute("aria-label"),
                discrete: g.dataset.discrete ?? null,
                stops: +getComputedStyle(g).getPropertyValue("--n"),
                band: box.height, length: box.width,
                dot: dot ? dot.getBoundingClientRect().width : null,
            };
        }));
        const hero = page.locator(".hero .gs");
        const box = await hero.boundingBox();
        const clip = { x: box.x - 40, y: box.y - 70, width: box.width + 80, height: box.height + 110 };
        await page.screenshot({ path: shot("hero-rest"), clip });
        // A press on the eighth stop, held: the ground at g, the fill travelling to it.
        const x = box.x + 14 + 7 * 20, y = box.y + box.height / 2;   // md: half a 28 px band, then seven 20 px stops
        await page.mouse.move(x, y);
        await page.mouse.down();
        const frames = [];
        for (let i = 0; i < 24; i++) {
            frames.push(await page.evaluate(() => {
                const g = document.querySelector(".hero .gs");
                const fill = g.querySelector(".gs-fill"), track = g.querySelector(".gs-track").getBoundingClientRect();
                // The fill's far end from the track's start: its cap's centre is half a band short of it.
                return { t: Math.round(performance.now()), end: +(fill.getBoundingClientRect().right - track.left).toFixed(2), clip: getComputedStyle(g.querySelector(".gs-ground")).clipPath };
            }));
            await page.waitForTimeout(16);
        }
        await page.waitForTimeout(250);
        await page.screenshot({ path: shot("hero-held"), clip });
        out.press = { value: await hero.locator("input").inputValue(), frames };
        await page.mouse.up();
        await page.waitForTimeout(350);
        out.afterRelease = await page.evaluate(() => getComputedStyle(document.querySelector(".hero .gs-ground")).clipPath);
        // Keys: the press left focus on the hero; away and back by Tab makes it keyboard focus,
        // then three arrows.
        await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Tab");
        const focused = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
        await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft");
        await page.waitForTimeout(450);
        await page.screenshot({ path: shot("hero-keys"), clip });
        out.keys = { focused, value: await page.evaluate(() => document.activeElement?.value), ring: await page.evaluate(() => getComputedStyle(document.querySelector(".hero .gs-track")).outlineColor), clip: await page.evaluate(() => getComputedStyle(document.querySelector(".hero .gs-ground")).clipPath) };
        // The stop count: three more, then five fewer.
        for (let i = 0; i < 3; i++) { await page.click("#more"); await page.waitForTimeout(260); }
        const grown = await page.evaluate(() => document.querySelector("#stops").getBoundingClientRect().width);
        for (let i = 0; i < 5; i++) { await page.click("#fewer"); await page.waitForTimeout(260); }
        const shrunk = await page.evaluate(() => document.querySelector("#stops").getBoundingClientRect().width);
        out.count = { grown, shrunk, label: await page.textContent("#stops-out") };
        return out;
    },
    async "discrete-slider:reduced"(page, shot) {
        const hero = page.locator(".hero .gs");
        const box = await hero.boundingBox();
        await page.mouse.move(box.x + 14 + 9 * 20, box.y + box.height / 2);
        await page.mouse.down();
        await page.waitForTimeout(300);
        const held = await page.evaluate(() => {
            const g = document.querySelector(".hero .gs");
            return { clip: getComputedStyle(g.querySelector(".gs-ground")).clipPath, ring: getComputedStyle(g.querySelector(".gs-track")).boxShadow, travel: getComputedStyle(g.querySelector(".gs-fill")).transitionDuration };
        });
        await page.screenshot({ path: shot("hero-held"), clip: { x: box.x - 40, y: box.y - 70, width: box.width + 80, height: box.height + 110 } });
        await page.mouse.up();
        return held;
    },
    async "blob-body"(page, shot) {
        const out = {};
        const panes = page.locator(".panes");
        out.fps = await page.evaluate(() => new Promise((done) => {
            let n = 0; const t0 = performance.now();
            const tick = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(tick); else done(Math.round(n / 2)); };
            requestAnimationFrame(tick);
        }));
        await page.screenshot({ path: shot("rest"), clip: await panes.boundingBox() });
        // A split asked for by hand waits for a bead with room, so wait for both panes to
        // start, then for the apex (0.56 of the 5.2 s beat), then for both to report.
        const readings = () => page.evaluate(() => [...document.querySelectorAll("[data-reading]")].map((e) => [e.dataset.reading, e.textContent]));
        await page.click("#split");
        await page.waitForFunction(() => [...document.querySelectorAll("[data-reading]")].every((e) => e.textContent === "Splitting."), null, { timeout: 30000 });
        await page.waitForTimeout(2900);
        await page.screenshot({ path: shot("split"), clip: await panes.boundingBox() });
        await page.waitForFunction(() => [...document.querySelectorAll("[data-reading]")].every((e) => e.textContent.startsWith("Last split")), null, { timeout: 30000 });
        out.readings = await readings();
        // The pointer over a pane: the mood changes on both.
        const box = await page.locator('[data-blob="color"]').boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(500);
        await page.screenshot({ path: shot("hover"), clip: await panes.boundingBox() });
        await page.mouse.move(5, 5);
        const stills = page.locator(".stills");
        await stills.scrollIntoViewIfNeeded();
        await page.screenshot({ path: shot("stills"), clip: await stills.boundingBox() });
        await page.click('.chip[data-seed="cream"]');
        await page.waitForTimeout(450);   // the palette eases in over 200 ms
        await page.screenshot({ path: shot("stills-cream"), clip: await stills.boundingBox() });
        return out;
    },
    async "spectrum-line"(page, shot) {
        const out = {};
        out.ends = await page.evaluate(() => [...document.querySelectorAll('.sp[data-mark="line"]')].map((s) => {
            const t = s.querySelector(".sp-track").getBoundingClientRect(), m = s.querySelector(".sp-mark").getBoundingClientRect();
            return { name: s.querySelector("input").getAttribute("aria-label"), value: s.querySelector("input").value, band: t.height, line: [+m.width.toFixed(2), m.height],
                fromStart: +(m.left + m.width / 2 - t.left).toFixed(2), fromEnd: +(t.right - m.left - m.width / 2).toFixed(2), inside: m.top >= t.top - 0.01 && m.bottom <= t.bottom + 0.01 };
        }));
        const plate = page.locator(".console");
        const clip = await plate.boundingBox();
        await page.screenshot({ path: shot("console-rest"), clip });
        const hue = await page.locator(".console .sp.hue").boundingBox();
        await page.mouse.move(hue.x + hue.width * 0.3, hue.y + hue.height / 2);
        await page.waitForTimeout(300);
        out.hover = await page.evaluate(() => { const m = document.querySelector(".console .sp.hue .sp-mark"); return { scale: getComputedStyle(m).scale, outline: getComputedStyle(m).outlineWidth }; });
        await page.mouse.down();
        await page.waitForTimeout(350);
        out.held = await page.evaluate(() => { const m = document.querySelector(".console .sp.hue .sp-mark"); const r = m.getBoundingClientRect(); return { scale: getComputedStyle(m).scale, box: [+r.width.toFixed(2), +r.height.toFixed(2)], outline: getComputedStyle(m).outlineWidth }; });
        await page.screenshot({ path: shot("console-held"), clip });
        await page.mouse.up();
        const starts = page.locator(".pair").first();
        await starts.scrollIntoViewIfNeeded();
        await page.screenshot({ path: shot("ends"), clip: await starts.boundingBox() });
        return out;
    },
    async "haptics"(page, shot) {
        const out = { said: [] };
        for (const name of ["selection", "detent", "impactLight", "impactMedium", "success", "warning"]) {
            await page.click(`.voice[data-fire="${name}"]`);
            out.said.push(await page.textContent("#said"));
            if (name === "success") { await page.waitForTimeout(110); await page.screenshot({ path: shot("score-success"), clip: await page.locator(".score").boundingBox() }); }
            await page.waitForTimeout(160);
        }
        out.can = await page.textContent("#can");
        await page.click("#sound");
        await page.click('.voice[data-fire="warning"]');
        await page.waitForTimeout(200);
        await page.click(".seg button:nth-child(3)");
        out.tab = await page.textContent("#said");
        await page.focus('.gs:not([data-wide]) input');
        await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(80);
        await page.keyboard.press("ArrowRight");
        out.slider = await page.textContent("#said");
        await page.click("#haptics");
        await page.click('.voice[data-fire="selection"]');
        out.off = await page.textContent("#said");
        await page.click("#haptics");
        await page.waitForTimeout(120);
        return out;
    },
    async "haptics:each"(page) {
        await page.locator('.voice[data-fire="success"]').click();
        await page.waitForTimeout(150);
        return { said: await page.textContent("#said"), can: await page.textContent("#can") };
    },
};

const result = { name, at: new Date().toISOString(), cells: {}, console: [], errors: [], requests: [] };
let browser;
try {
    browser = await chromium.launch();
    result.browser = browser.version();
    for (const cell of CELLS) {
        const context = await browser.newContext({
            viewport: cell.viewport, deviceScaleFactor: cell.scale,
            hasTouch: !!cell.touch, isMobile: !!cell.touch, colorScheme: cell.theme,
        });
        try {
            const page = await context.newPage();
            page.on("console", (m) => result.console.push({ cell: cell.id, type: m.type(), text: m.text() }));
            page.on("pageerror", (e) => result.errors.push({ cell: cell.id, text: String(e) }));
            page.on("request", (r) => { if (!r.url().startsWith("file:") && !r.url().startsWith("data:")) result.requests.push({ cell: cell.id, url: r.url() }); });
            await page.goto(page_url(`?theme=${cell.theme}`));
            await page.waitForTimeout(600);
            const shot = (label) => join(shots, `${name}-${cell.id}-${label}.png`);
            await page.screenshot({ path: join(shots, `${name}-${cell.id}.png`), fullPage: true });
            const reading = { title: await page.title(), scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth), width: cell.viewport.width };
            if (EXTRA[name] && cell.id === "1440-light") reading.extra = await EXTRA[name](page, shot);
            if (EXTRA[name + ":each"]) reading.each = await EXTRA[name + ":each"](page, shot, cell);
            result.cells[cell.id] = reading;
        } finally {
            await context.close();
        }
    }
    // Reduce Motion, as the system reports it.
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", colorScheme: "light" });
    try {
        const page = await context.newPage();
        page.on("console", (m) => result.console.push({ cell: "reduced", type: m.type(), text: m.text() }));
        page.on("pageerror", (e) => result.errors.push({ cell: "reduced", text: String(e) }));
        await page.goto(page_url("?theme=light"));
        await page.waitForTimeout(500);
        result.cells.reduced = { rm: await page.evaluate(() => "rm" in document.documentElement.dataset) };
        if (EXTRA[name + ":reduced"]) result.cells.reduced.extra = await EXTRA[name + ":reduced"](page, (label) => join(shots, `${name}-reduced-${label}.png`));
        await page.screenshot({ path: join(shots, `${name}-reduced.png`), fullPage: true });
    } finally {
        await context.close();
    }
} finally {
    await browser?.close();
}
const noisy = result.console.filter((m) => m.type !== "log" && m.type !== "info" && m.type !== "debug");
result.clean = noisy.length === 0 && result.errors.length === 0 && result.requests.length === 0;
writeFileSync(join(shots, `${name}-check.json`), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ name, browser: result.browser, clean: result.clean, console: result.console.length, noisy, errors: result.errors, requests: result.requests, overflow: Object.fromEntries(Object.entries(result.cells).map(([k, v]) => [k, v.scrollWidth > v.width ? v.scrollWidth : "ok"])) }, null, 2));
process.exit(result.clean ? 0 : 1);
