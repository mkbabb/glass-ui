// invite-read.mjs <engine> <out.json>: the invitation's preview (http://127.0.0.1:4180, the wedding session's server,
// loaded read-only and headless; its RSVP endpoints are blocked in the context), at 1440 with a mouse, light and dark.
// For each seat of the dock, the pointer goes onto it from 120 px above, rests 900 ms, and leaves. Every animation
// frame reads the dock root's, the plate's and each seat's box; the row's result is the largest change of any box
// from its rest box, in px, over the whole pass. One browser, one context per scheme, each closed in a finally.
import { chromium, webkit } from "playwright";
import { writeFile } from "node:fs/promises";

const [engineName = "chromium", outPath = "invite.json"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const URL_ = "http://127.0.0.1:4180/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const INIT = () => {
    const W = { frames: [], rec: false };
    window.__W = W;
    const r = (el) => {
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 100) / 100);
    };
    W.read = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return null;
        const boxes = { root: r(root) };
        const plate = root.querySelector(".dock-plate");
        if (plate) boxes.plate = r(plate);
        root.querySelectorAll("a, button").forEach((el, i) => {
            boxes[`${i}:${el.getAttribute("data-seat") || el.getAttribute("aria-label") || el.className}`] = r(el);
        });
        return { collapsed: root.classList.contains("collapsed"), boxes };
    };
    const loop = () => {
        if (W.rec) {
            const f = W.read();
            if (f) W.frames.push(f);
        }
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};

const browser = await engine.launch({ headless: true });
const rows = [];
try {
    for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: "no-preference" });
        try {
            await ctx.route(/formResponse|\/api\/rsvp/i, (route) => route.abort());
            await ctx.addInitScript(INIT);
            const page = await ctx.newPage();
            await page.goto(URL_, { waitUntil: "load", timeout: 45000 });
            await page.waitForSelector(".glass-dock", { timeout: 20000 });
            await sleep(2500);
            const rest = await page.evaluate(() => window.__W.read());
            const seats = await page.evaluate(() =>
                [...document.querySelectorAll(".glass-dock a, .glass-dock button")]
                    .map((el) => {
                        const b = el.getBoundingClientRect();
                        return { name: el.getAttribute("data-seat") || el.getAttribute("aria-label") || el.className, x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width };
                    })
                    .filter((s) => s.w > 0),
            );
            for (const s of seats) {
                await page.mouse.move(s.x, s.y - 120);
                await sleep(150);
                await page.evaluate(() => {
                    window.__W.frames = [];
                    window.__W.rec = true;
                });
                await page.mouse.move(s.x, s.y, { steps: 6 });
                await sleep(900);
                await page.mouse.move(s.x, s.y - 120, { steps: 6 });
                await sleep(500);
                const frames = await page.evaluate(() => {
                    window.__W.rec = false;
                    return window.__W.frames;
                });
                let maxDelta = 0;
                let worst = null;
                for (const f of frames) {
                    for (const [k, b] of Object.entries(f.boxes)) {
                        const b0 = rest.boxes[k];
                        if (!b0) continue;
                        const d = Math.max(...b.map((v, i) => Math.abs(v - b0[i])));
                        if (d > maxDelta) {
                            maxDelta = d;
                            worst = k;
                        }
                    }
                }
                const row = { engine: engineName, scheme, seat: s.name, frames: frames.length, maxBoxDeltaPx: maxDelta, worst, everFolded: frames.some((f) => f.collapsed) };
                rows.push(row);
                console.log(JSON.stringify(row));
            }
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
    console.log(`wrote ${outPath} (${rows.length} rows)`);
}
