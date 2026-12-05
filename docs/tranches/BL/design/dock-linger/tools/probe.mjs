// probe.mjs <chromium|webkit> <out.json> <tree,...> [cell,...] [scheme,...] [motion,...]
// The dock linger in a real engine. One browser per run, one context per cell, each
// closed in a finally. The page is served from <tree>/slim-dist through page.route (no
// server). Cells:
//   sweep    hover open, leave as soon as it is open: the fold's time after the leave
//   d4800    hover open, rest 4.8 s inside, leave
//   d60000   hover open, rest 60 s inside, leave
//   rest     hover open, rest 8 s inside: still open
//   focus    Tab onto the folded face (opens at once), 3 s inside, Shift+Tab out
//   escape   Tab in, 1 s, Escape: the fold's time after the key
//   outside  hover open, 1 s, leave, press the page 100 ms after the leave
// Every time is the page's own performance.now() at the event and at the class change.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engine, out, treesArg, cellsArg, schemesArg, motionsArg] = process.argv.slice(2);
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/trees";
const trees = treesArg.split(",");
const cells = (cellsArg || "sweep,d4800,rest,focus,escape,outside").split(",");
const schemes = (schemesArg || "light,dark").split(",");
const motions = (motionsArg || "full,reduce").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cell(browser, tree, name, scheme, motion) {
    const dist = join(L, tree, "slim-dist");
    const ctx = await browser.newContext({
        viewport: { width: 1280, height: 600 },
        colorScheme: scheme,
        reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
    });
    try {
        const page = await ctx.newPage();
        await page.route("http://slim.local/**", (route) => {
            const path = new URL(route.request().url()).pathname.replace(/^\/slim\//, "") || "index.html";
            const file = join(dist, path);
            if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
        });
        await page.goto(`http://slim.local/slim/index.html${scheme === "dark" ? "?scheme=dark" : ""}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        const err = await page.evaluate(() => window.__error ?? null);
        if (err) throw new Error(err);
        const dock = page.getByTestId("dock");
        const box = await dock.boundingBox();
        const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
        const isOpen = () => dock.evaluate((el) => el.classList.contains("expanded"));
        await page.mouse.move(5, 5);
        const hoverOpen = async () => {
            await page.mouse.move(cx, cy, { steps: 4 });
            await page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
        };
        const leave = async () => page.mouse.move(cx, box.y + box.height + 160, { steps: 2 });
        const foldAfter = async (kind, cap) => {
            const t0 = Date.now();
            while (Date.now() - t0 < cap) {
                const m = await page.evaluate(() => window.__log.marks);
                const a = [...m].reverse().find((x) => x.kind === kind);
                const f = a && m.find((x) => x.kind === "fold" && x.t >= a.t);
                if (f) return { ms: +(f.t - a.t).toFixed(1) };
                await sleep(50);
            }
            return { ms: null, note: `no fold within ${cap} ms` };
        };
        const morph = async () => {
            await sleep(1300);
            const w = await page.evaluate(() => window.__log.widths);
            if (!w.length) return null;
            const from = w[0], to = w[w.length - 1];
            const mid = w.filter((x) => Math.abs(x - from) > 0.5 && Math.abs(x - to) > 0.5).length;
            return { frames: w.length, fromW: +from.toFixed(1), toW: +to.toFixed(1), between: mid };
        };
        const r = { tree, cell: name, scheme, motion };
        if (name === "sweep" || name === "d4800" || name === "d60000") {
            await hoverOpen();
            const dwell = name === "sweep" ? 0 : Number(name.slice(1));
            if (dwell) await sleep(dwell);
            r.openBeforeLeave = await isOpen();
            await leave();
            Object.assign(r, await foldAfter("leave", 9000));
            r.morph = await morph();
        } else if (name === "rest") {
            await hoverOpen();
            await sleep(8000);
            r.openAfter8s = await isOpen();
        } else if (name === "focus") {
            await page.focus("#before");
            await page.keyboard.press("Tab");
            await page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
            r.focusIn = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? document.activeElement?.tagName);
            await sleep(3000);
            await page.keyboard.press("Shift+Tab");
            r.focusOut = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
            Object.assign(r, await foldAfter("focusout", 9000));
        } else if (name === "escape") {
            await page.focus("#before");
            await page.keyboard.press("Tab");
            await page.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("expanded"), null, { timeout: 3000 });
            await sleep(1000);
            await page.keyboard.press("Escape");
            Object.assign(r, await foldAfter("escape", 9000));
            r.morph = await morph();
        } else if (name === "outside") {
            await hoverOpen();
            await sleep(1000);
            await leave();
            await sleep(100);
            await page.mouse.down();
            await page.mouse.up();
            Object.assign(r, await foldAfter("outside", 9000));
            r.leaveToPress = await page.evaluate(() => {
                const m = window.__log.marks;
                const l = [...m].reverse().find((x) => x.kind === "leave");
                const o = [...m].reverse().find((x) => x.kind === "outside");
                return l && o ? +(o.t - l.t).toFixed(1) : null;
            });
            r.morph = await morph();
        }
        return r;
    } finally {
        await ctx.close();
    }
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const version = browser.version();
const rows = [];
try {
    for (const tree of trees)
        for (const scheme of schemes)
            for (const motion of motions)
                for (const name of cells) {
                    try {
                        const r = await cell(browser, tree, name, scheme, motion);
                        rows.push(r);
                        console.log(JSON.stringify(r));
                    } catch (e) {
                        const r = { tree, cell: name, scheme, motion, error: String(e).slice(0, 300) };
                        rows.push(r);
                        console.log(JSON.stringify(r));
                    }
                }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, when: new Date().toISOString(), rows }, null, 1));
