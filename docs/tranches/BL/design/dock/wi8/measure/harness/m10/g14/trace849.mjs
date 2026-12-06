// trace849.mjs <base> <engine> <out.json>: MEASURE-10 part H2 (RU-126). release-10-1-5.spec.ts:849's cell (h1 cockpit at
// 390, 2x: a run of twelve seats scrolled so S8, then S9, straddles its trailing clip, the seat hovered) traced frame by
// frame. From the frame before the scroll jump to 40 frames after it, each frame reads the plate's box and used radii,
// the run's box and its four used radii (its clip: overflow with border-radius), the run's clip tokens (--dock-cap-rest,
// --dock-cap-cut, --dock-run-inset, --dock-run-corner-rest, --dock-run-corner-cut, --dock-run-cross-half) and, per plate
// corner, the 0.25 px grid points that lie inside the seat's box and inside the run's clip but more than 0.75 px past the
// plate's arc (the test's geometry, without paint). At the end the test's own paint check runs twice: as built, and with
// the run's trailing corners held at their rest value (an override in the page, a diagnosis of the clip; nothing in src).
// One browser, a context per target, closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { loadavg } from "node:os";
const [base, engine, out] = process.argv.slice(2);
const WK = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;
const browser = await (engine === "webkit" ? webkit.launch({ executablePath: WK }) : chromium.launch({ args: ["--headless=new"] }));
const kinds = ["tab:Home", ...Array(6).fill("icon"), "tab:Settings", "tab:Library", "icon", "icon", "tab:Profile"];
const url = `${base}/tests-visual/release-10-1-5/harness.html?scene=seats&maxw=360&kinds=${encodeURIComponent(kinds.join(","))}&preset=cockpit`;
const res = { engine, load: loadavg()[0], url, targets: [] };
const settle = (page, ms) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))).then(() => page.waitForTimeout(ms));
async function paint(page, geo) {
    const [l, t, rr, bb] = geo.plate;
    const clip = { x: Math.floor(l) - 2, y: Math.floor(t) - 2, width: Math.ceil(rr - l) + 4, height: Math.ceil(bb - t) + 4 };
    const shown = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate(() => { for (const k of document.querySelector(".dock-run.is-active").children) k.style.visibility = "hidden"; });
    await settle(page, 100);
    const hidden = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate(() => { for (const k of document.querySelector(".dock-run.is-active").children) k.style.visibility = ""; });
    await settle(page, 100);
    return page.evaluate(async ({ shown, hidden, clip, geo }) => {
        const load = async (b64) => { const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode(); const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight; const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
        const a = await load(shown), z = await load(hidden);
        const dpr = a.width / clip.width; const [l, t, r, b] = geo.plate;
        const corners = [[l, t, 1, 1], [r, t, -1, 1], [r, b, -1, -1], [l, b, 1, -1]];
        const per = [0, 0, 0, 0]; const ink = [];
        for (let py = 0; py < a.height; py++) for (let px = 0; px < a.width; px++) {
            const x = clip.x + (px + 0.5) / dpr, y = clip.y + (py + 0.5) / dpr;
            corners.forEach(([x0, y0, sx, sy], i) => {
                const rad = geo.radii[i]; const dx = (x - x0) * sx, dy = (y - y0) * sy;
                if (dx < 0 || dy < 0 || dx > rad || dy > rad) return;
                if (Math.hypot(rad - dx, rad - dy) <= rad + 0.75) return;
                const o = (py * a.width + px) * 4;
                const d = Math.max(Math.abs(a.data[o] - z.data[o]), Math.abs(a.data[o + 1] - z.data[o + 1]), Math.abs(a.data[o + 2] - z.data[o + 2]));
                if (d > 6) { per[i]++; if (ink.length < 4) ink.push([+x.toFixed(2), +y.toFixed(2), d, i]); }
            });
        }
        return { count: per.reduce((s, v) => s + v, 0), perCorner: { tl: per[0], tr: per[1], br: per[2], bl: per[3] }, ink };
    }, { shown, hidden, clip, geo });
}
try {
    for (const target of ["S8", "S9"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 400 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
        try {
            // tests-visual/dock-paint.ts's __usedRadii, as the spec installs it
            await ctx.addInitScript(() => {
                const one = (v) => /^-?[\d.]+px$/.test(v.trim());
                window.__usedRadii = (el) => {
                    const cs = getComputedStyle(el);
                    const raw = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
                    if (!raw.every(one)) return raw;
                    const r = raw.map((v) => Number.parseFloat(v));
                    const b = el.getBoundingClientRect();
                    const w = el.offsetWidth || b.width, h = el.offsetHeight || b.height;
                    const f = Math.min(1, w / (r[0] + r[1] || Infinity), w / (r[3] + r[2] || Infinity), h / (r[0] + r[3] || Infinity), h / (r[1] + r[2] || Infinity));
                    return r.map((v) => `${Math.round(v * f * 1000) / 1000}px`);
                };
            });
            const page = await ctx.newPage();
            await page.goto(url);
            await page.waitForFunction(() => window.__ready);
            await page.evaluate(() => document.fonts.ready);
            await settle(page, 700);
            await page.mouse.move(1, 1); await settle(page, 200);
            const frames = await page.evaluate((target) => new Promise((done) => {
                const run = document.querySelector(".dock-run.is-active");
                const plate = document.querySelector(".glass-dock > .dock-plate");
                const dock = document.querySelector(".glass-dock");
                const seat = document.querySelector(`[data-witness="${target}"]`);
                run.style.scrollSnapType = "none";
                const px = (v) => Number.parseFloat(v);
                const radiiOf = (el) => { const cs = getComputedStyle(el); return ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map((k) => cs[k]); };
                const tok = (n) => getComputedStyle(run).getPropertyValue(n).trim();
                const rows = []; let n = 0;
                const read = (label) => {
                    const p = plate.getBoundingClientRect(), r = run.getBoundingClientRect(), s = seat.getBoundingClientRect();
                    const pr = window.__usedRadii ? window.__usedRadii(plate).map(Number.parseFloat) : radiiOf(plate).map(px);
                    const rr = radiiOf(run).map((v) => v.split(" ").map(px)).map((a) => [a[0], a[1] ?? a[0]]);
                    // the run's used radii, scaled as CSS does when a pair overflows its side
                    const W = r.width, H = r.height;
                    const f = Math.min(1, W / (rr[0][0] + rr[1][0] || 1), W / (rr[3][0] + rr[2][0] || 1), H / (rr[0][1] + rr[3][1] || 1), H / (rr[1][1] + rr[2][1] || 1));
                    const ur = rr.map(([a, b]) => [a * f, b * f]);
                    const inRun = (x, y) => {
                        if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
                        const cs = [[r.left, r.top, 1, 1, 0], [r.right, r.top, -1, 1, 1], [r.right, r.bottom, -1, -1, 2], [r.left, r.bottom, 1, -1, 3]];
                        for (const [x0, y0, sx, sy, i] of cs) {
                            const [ax, ay] = ur[i]; const dx = (x - x0) * sx, dy = (y - y0) * sy;
                            if (ax > 0 && ay > 0 && dx < ax && dy < ay) { const u = (ax - dx) / ax, v = (ay - dy) / ay; if (u * u + v * v > 1) return false; }
                        }
                        return true;
                    };
                    const corners = [[p.left, p.top, 1, 1], [p.right, p.top, -1, 1], [p.right, p.bottom, -1, -1], [p.left, p.bottom, 1, -1]];
                    const past = [0, 0, 0, 0]; let worst = 0;
                    corners.forEach(([x0, y0, sx, sy], i) => {
                        const rad = pr[i];
                        for (let dy = 0; dy <= rad; dy += 0.25) for (let dx = 0; dx <= rad; dx += 0.25) {
                            const x = x0 + dx * sx, y = y0 + dy * sy;
                            const d = Math.hypot(rad - dx, rad - dy) - rad;
                            if (d <= 0.75) continue;
                            if (x < s.left || x > s.right || y < s.top || y > s.bottom) continue;
                            if (!inRun(x, y)) continue;
                            past[i]++; worst = Math.max(worst, d);
                        }
                    });
                    rows.push({ label, frame: n, scroll: +run.scrollLeft.toFixed(2), plate: [p.left, p.top, p.right, p.bottom].map((v) => +v.toFixed(2)), plateRadii: pr, run: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)), runRadii: radiiOf(run), seat: [s.left, s.top, s.right, s.bottom].map((v) => +v.toFixed(2)), pastGrid: { tl: past[0], tr: past[1], br: past[2], bl: past[3] }, worstPx: +worst.toFixed(2), tokens: n === 0 || label === "jump" ? { capRest: tok("--dock-cap-rest"), capCut: tok("--dock-cap-cut"), runInset: tok("--dock-run-inset"), cornerRest: tok("--dock-run-corner-rest"), cornerCut: tok("--dock-run-corner-cut"), crossHalf: tok("--dock-run-cross-half"), cross: getComputedStyle(dock).getPropertyValue("--dock-cross").trim() } : undefined });
                };
                read("before");
                const r0 = run.getBoundingClientRect(), b0 = seat.getBoundingClientRect();
                run.scrollLeft += b0.left + b0.width / 2 - r0.right;
                read("jump");
                const tick = () => { n++; read("frame"); if (n < 40) requestAnimationFrame(tick); else done(rows); };
                requestAnimationFrame(tick);
            }), target);
            await settle(page, 300);
            const b = await page.locator(`[data-witness="${target}"]`).boundingBox();
            const r = await page.locator(".dock-run.is-active").boundingBox();
            await page.mouse.move(Math.min(b.x + 6, r.x + r.width - 6), b.y + b.height / 2);
            await settle(page, 450);
            const geo = await page.evaluate(() => { const p = document.querySelector(".glass-dock > .dock-plate").getBoundingClientRect(); return { plate: [p.left, p.top, p.right, p.bottom], radii: window.__usedRadii(document.querySelector(".glass-dock > .dock-plate")).map(Number.parseFloat), run: getComputedStyle(document.querySelector(".dock-run.is-active")).borderTopRightRadius, runAll: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map((k) => getComputedStyle(document.querySelector(".dock-run.is-active"))[k]), scroll: document.querySelector(".dock-run.is-active").scrollLeft }; });
            const built = await paint(page, geo);
            await page.addStyleTag({ content: ".glass-dock :where(.dock-layers) > .dock-run.is-active { animation: none !important; border-start-end-radius: var(--dock-run-corner-rest) var(--dock-run-cross-half) !important; border-end-end-radius: var(--dock-run-corner-rest) var(--dock-run-cross-half) !important; border-start-start-radius: var(--dock-run-corner-rest) var(--dock-run-cross-half) !important; border-end-start-radius: var(--dock-run-corner-rest) var(--dock-run-cross-half) !important; }" });
            await settle(page, 200);
            const restRadii = await page.evaluate(() => ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map((k) => getComputedStyle(document.querySelector(".dock-run.is-active"))[k]));
            const atRest = await paint(page, geo);
            const sum = frames.map((f) => `${f.label}${f.frame} s=${f.scroll} run ${f.runRadii[1]} past ${JSON.stringify(f.pastGrid)} worst ${f.worstPx}`);
            res.targets.push({ target, geo, paintBuilt: built, paintRunAtRest: { restRadii, ...atRest }, frames });
            console.log(`${engine} ${target}: settled ${JSON.stringify(geo)}\n  paint as built ${JSON.stringify(built)}\n  paint with the run's corners at rest ${JSON.stringify(restRadii)}: ${JSON.stringify(atRest)}\n  tokens ${JSON.stringify(frames[1].tokens)}`);
            for (const l of [sum[0], sum[1], sum[2], sum[3], sum[5], sum[10], sum[20], sum[40]]) if (l) console.log("  " + l);
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
