// The review seat's readings of the four mocks, beside the design seat's probe.mjs. It reads
// what a still cannot: whether a change is tweened or cut. One browser per run, a new
// context per cell, all closed in `finally`.
//
//   ~/.claude/guard/guarded --timeout 10 -- node tools/review-probe.mjs <label>
//
// Readings go to shots/review-<label>.json and stills to shots/review-<label>-*.png.
import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const label = process.argv[2] || "run";
const shots = join(root, "shots");
mkdirSync(shots, { recursive: true });
const url = (name, query = "") => pathToFileURL(join(root, name, "mock.html")).href + query;
const shot = (name) => join(shots, `review-${label}-${name}.png`);

// Sample a reading on every animation frame for `ms`, in the page.
const film = (page, ms, fnSource) => page.evaluate(([ms, src]) => new Promise((done) => {
    const read = new Function(`return (${src})()`), out = [], t0 = performance.now();
    const tick = () => { out.push([Math.round(performance.now() - t0), read()]); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else done(out); };
    requestAnimationFrame(tick);
}), [ms, fnSource]);
// The distinct values a film passed through, in order.
const run = (frames) => frames.map((f) => f[1]).filter((v, i, a) => i === 0 || JSON.stringify(v) !== JSON.stringify(a[i - 1]));
const largestStep = (frames) => frames.reduce((m, f, i, a) => (i ? Math.max(m, Math.abs(f[1] - a[i - 1][1])) : 0), 0);

const CELLS = {
    async "discrete-slider"(page, out) {
        // The fill's end through a change of stop count: it should not move at all.
        const end = `() => { const g = document.querySelector("#stops"); return +(g.querySelector(".gs-fill").getBoundingClientRect().right - g.querySelector(".gs-track").getBoundingClientRect().left).toFixed(2); }`;
        await page.locator("#stops").scrollIntoViewIfNeeded();
        let f = film(page, 450, end); await page.click("#more"); f = await f;
        out.countMore = { fillEnd: run(f), largestStep: largestStep(f) };
        await page.waitForTimeout(300);
        f = film(page, 450, end); await page.click("#fewer"); f = await f;
        out.countFewer = { fillEnd: run(f), largestStep: largestStep(f) };
        await page.waitForTimeout(300);
        // A drag from the cap across three stops, slowly: the end's largest step in a frame.
        const hero = page.locator(".hero .gs");
        await hero.scrollIntoViewIfNeeded();
        const box = await hero.boundingBox();
        const heroEnd = `() => { const g = document.querySelector(".hero .gs"); return +(g.querySelector(".gs-fill").getBoundingClientRect().right - g.querySelector(".gs-track").getBoundingClientRect().left).toFixed(2); }`;
        const y = box.y + box.height / 2, x0 = box.x + 14 + 4 * 20;
        await page.mouse.move(x0, y); await page.mouse.down();
        f = film(page, 900, heroEnd);
        for (let i = 1; i <= 30; i++) { await page.mouse.move(x0 + i * 2, y); await page.waitForTimeout(16); }
        f = await f;
        out.drag = { value: await hero.locator("input").inputValue(), largestStep: largestStep(f), ends: run(f).length };
        await page.screenshot({ path: shot("discrete-hero-held"), clip: { x: box.x - 40, y: box.y - 70, width: box.width + 80, height: box.height + 110 } });
        await page.mouse.up();
        await page.waitForTimeout(300);
        // The hero's dots, as drawn at rest: how many show, and their paint.
        out.heroDots = await page.evaluate(() => [...document.querySelectorAll(".hero .gs-dots i")].map((d) => { const c = getComputedStyle(d); return [d.dataset.k, c.opacity, c.backgroundColor]; }));
        // The theme: does every painted ground tween, or do some cut?
        const paints = `() => [".plate", ".hero .gs-ground", ".note", "h1"].map((s) => { const c = getComputedStyle(document.querySelector(s)); return s === ".note" || s === "h1" ? c.color : c.backgroundColor; })`;
        f = film(page, 400, paints); await page.click("#theme"); f = await f;
        const seen = run(f);
        out.theme = { steps: seen.length, plate: new Set(seen.map((v) => v[0])).size, ground: new Set(seen.map((v) => v[1])).size, note: new Set(seen.map((v) => v[2])).size, h1: new Set(seen.map((v) => v[3])).size };
        await page.click("#theme"); await page.waitForTimeout(300);
        const choice = page.locator("h2", { hasText: /choice|Every stop|stops/ }).first();
        await choice.scrollIntoViewIfNeeded();
        await page.screenshot({ path: shot("discrete-page"), fullPage: true });
    },
    async "spectrum-line"(page, out) {
        const hue = page.locator(".console .sp.hue");
        const box = await hue.boundingBox();
        const left = `() => +document.querySelector(".console .sp.hue .sp-mark").getBoundingClientRect().left.toFixed(2)`;
        // A press on the ramp well away from the line: does the line travel, or cut?
        let f = film(page, 500, left);
        await page.mouse.move(box.x + box.width * 0.15, box.y + box.height / 2); await page.mouse.down();
        f = await f;
        out.press = { lefts: run(f).length, largestStep: +largestStep(f).toFixed(2), from: f[0][1], to: f.at(-1)[1] };
        // Then a drag: the line keeps the pointer.
        f = film(page, 500, left);
        for (let i = 1; i <= 20; i++) { await page.mouse.move(box.x + box.width * 0.15 + i * 6, box.y + box.height / 2); await page.waitForTimeout(16); }
        f = await f;
        const pointerAt = box.x + box.width * 0.15 + 120;
        out.drag = { largestStep: +largestStep(f).toFixed(2), lineCentre: +(f.at(-1)[1] + 1.5).toFixed(1), pointer: +pointerAt.toFixed(1) };
        await page.mouse.up();
        await page.waitForTimeout(300);
        // A key's step: Home takes the value to its start.
        await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Tab");
        const before = await page.evaluate(() => document.activeElement?.value);
        f = film(page, 500, left); await page.keyboard.press("Home"); f = await f;
        out.key = { focused: await page.evaluate(() => document.activeElement?.getAttribute("aria-label")), before, after: await page.evaluate(() => document.activeElement?.value), lefts: run(f).length, largestStep: +largestStep(f).toFixed(2) };
        // A site's ink changing as the value crosses: tweened or cut?
        const ink = `() => getComputedStyle(document.querySelector(".console .sp.light .sp-mark")).backgroundColor`;
        const light = await page.locator(".console .sp.light").boundingBox();
        await page.mouse.move(light.x + light.width * 0.5, light.y + light.height / 2); await page.mouse.down();
        await page.waitForTimeout(350);
        f = film(page, 450, ink);
        await page.mouse.move(light.x + light.width * 0.8, light.y + light.height / 2, { steps: 4 });
        f = await f;
        out.ink = { colours: run(f).length };
        await page.mouse.up();
        await page.waitForTimeout(250);
        await page.screenshot({ path: shot("spectrum-console"), clip: await page.locator(".console").boundingBox() });
        // Under Reduce Motion a key's step dips: the line's opacity and place through it.
        await page.click("#rm");
        await page.focus(".console .sp.hue input");
        const dipped = `() => { const m = document.querySelector(".console .sp.hue .sp-mark"); return [+(+getComputedStyle(m).opacity).toFixed(2), +m.getBoundingClientRect().left.toFixed(1)]; }`;
        f = film(page, 450, dipped); await page.keyboard.press("End"); f = await f;
        out.reducedKey = { value: await page.evaluate(() => document.activeElement?.value), leastOpacity: Math.min(...f.map((x) => x[1][0])), places: new Set(f.map((x) => x[1][1])).size, opacityWhereItMoved: f.find((x, i, a) => i && x[1][1] !== a[i - 1][1][1])?.[1][0] ?? null };
        await page.click("#rm");
    },
    async "haptics"(page, out) {
        out.tab = await page.evaluate(() => getComputedStyle(document.querySelector(".seg"), "::before").transitionDuration);
        await page.click("#rm");
        out.reduced = await page.evaluate(() => ({
            tabMark: getComputedStyle(document.querySelector(".seg"), "::before").transition,
            switchThumb: getComputedStyle(document.querySelector("#switch"), "::before").transition,
        }));
        // Under Reduce Motion, a tab chosen: the mark's place and opacity through the change.
        const mark = `() => { const c = getComputedStyle(document.querySelector(".seg"), "::before"); return [c.translate, (+c.opacity).toFixed(2)]; }`;
        let f = film(page, 400, mark); await page.click(".seg button:nth-child(3)"); f = await f;
        out.reducedTab = { states: run(f).length, first: f[0][1], last: f.at(-1)[1], leastOpacity: Math.min(...f.map((x) => +x[1][1])) };
        // The switch under Reduce Motion, then back.
        const thumb = `() => { const c = getComputedStyle(document.querySelector("#switch"), "::before"); return [c.translate, (+c.opacity).toFixed(2)]; }`;
        f = film(page, 400, thumb); await page.click("#switch"); f = await f;
        out.reducedSwitch = { native: await page.evaluate(() => "native" in document.querySelector("#switch").dataset), first: f[0][1], last: f.at(-1)[1], leastOpacity: Math.min(...f.map((x) => +x[1][1])) };
        await page.click("#rm");
        await page.click('label[for="borrowed"]');
        out.borrowed = { said: await page.textContent("#said"), checked: await page.evaluate(() => document.getElementById("borrowed").checked) };
        const solid = page.locator(".solid");
        out.solid = (await solid.evaluate((b) => getComputedStyle(b).transition)).replace(/linear\([^)]*\)/g, "spring");
        await page.waitForTimeout(900);
        out.atEnd = await page.evaluate(() => ({ reduced: "rm" in document.documentElement.dataset, pressed: document.getElementById("rm").getAttribute("aria-pressed"), lit: document.querySelectorAll(".voice[data-lit]").length }));
        await page.screenshot({ path: shot("haptics-page"), fullPage: true });
    },
    async "blob-body"(page, out) {
        // The pointer over a pane with the page five minutes old: each pane's largest area
        // change in a frame over the next two seconds, by the page's own measure.
        await page.click("#aged");
        await page.waitForTimeout(400);
        const box = await page.locator('[data-blob="color"]').boundingBox();
        const areas = `() => window.blobMock.panes.map((p) => +BlobSim.measure(p.blob, 72).area.toFixed(5))`;
        let f = film(page, 2000, areas);
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        f = await f;
        const worst = (i) => f.reduce((m, x, k, a) => (k ? Math.max(m, Math.abs(x[1][i] - a[k - 1][1][i]) / a[k - 1][1][i] * 100) : 0), 0);
        out.hoverAtFiveMinutes = { frames: f.length, todayLargestStepPct: +worst(0).toFixed(2), designLargestStepPct: +worst(1).toFixed(2) };
        await page.mouse.move(5, 5);
        await page.click("#aged");
        await page.waitForTimeout(400);
        // A new seed: the ramp bar's middle sample and a still's centre pixel through the change.
        // The pixel is copied to a one-pixel canvas made for reading, so the page's own canvas is never read back.
        const paint = `() => { const c = document.querySelector('[data-still="design"] canvas'); const x = (window.__px ||= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })); x.clearRect(0, 0, 1, 1); x.drawImage(c, c.width >> 1, c.height >> 1, 1, 1, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [getComputedStyle(document.getElementById("ramp-design")).getPropertyValue("--r3"), d[0] + "," + d[1] + "," + d[2]]; }`;
        f = film(page, 450, paint); await page.click('.chip[data-seed="magenta"]'); f = await f;
        out.seed = { rampColours: new Set(f.map((x) => x[1][0])).size, stillColours: new Set(f.map((x) => x[1][1])).size, last: f.at(-1)[1] };
        await page.click('.chip[data-seed="green"]');
        await page.waitForTimeout(400);
        await page.screenshot({ path: shot("blob-page"), fullPage: true });
    },
};

const result = { label, at: new Date().toISOString(), mocks: {}, console: [], errors: [], requests: [] };
let browser;
try {
    browser = await chromium.launch();
    result.browser = browser.version();
    for (const name of Object.keys(CELLS)) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "light" });
        try {
            const page = await context.newPage();
            page.on("console", (m) => result.console.push({ mock: name, type: m.type(), text: m.text() }));
            page.on("pageerror", (e) => result.errors.push({ mock: name, text: String(e) }));
            page.on("request", (r) => { if (!r.url().startsWith("file:") && !r.url().startsWith("data:")) result.requests.push({ mock: name, url: r.url() }); });
            await page.goto(url(name, "?theme=light"));
            await page.waitForTimeout(500);
            const out = {};
            try { await CELLS[name](page, out); } catch (e) { out.failed = String(e).slice(0, 400); }
            result.mocks[name] = out;
        } finally {
            await context.close();
        }
    }
} finally {
    await browser?.close();
}
writeFileSync(join(shots, `review-${label}.json`), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 1));
