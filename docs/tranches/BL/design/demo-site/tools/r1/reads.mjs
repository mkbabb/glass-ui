// reads.mjs <engine> <origin> <out.json>: row 166's reads on the built demo. One browser
// per run, a context per cell, both closed in finally. Each read is caught on its own.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";

const [engine, origin, out] = process.argv.slice(2);
const rows = [];
const browser = await (engine === "webkit" ? webkit : chromium).launch();

const ONLY = process.env.READS ? new RegExp(process.env.READS) : null;
async function cell(name, opts, fn) {
    if (ONLY && !ONLY.test(name)) return;
    const context = await browser.newContext({ deviceScaleFactor: 1, ...opts });
    try {
        const page = await context.newPage();
        try {
            const r = await fn(page);
            rows.push({ engine, read: name, ...r });
        } catch (e) {
            rows.push({ engine, read: name, error: String(e).slice(0, 300) });
        }
    } finally {
        await context.close();
    }
}
const go = async (page, path) => {
    await page.goto(origin + path, { waitUntil: "load" });
    await page.waitForTimeout(1200);
};
// per-frame samples of fn() for ms, in the page
const frames = (page, expr, ms) =>
    page.evaluate(
        ([expr, ms]) =>
            new Promise((done) => {
                const f = new Function(`return (${expr})`);
                const out = [];
                const t0 = performance.now();
                const tick = () => {
                    out.push([Math.round(performance.now() - t0), f()]);
                    if (performance.now() - t0 < ms) requestAnimationFrame(tick);
                    else done(out);
                };
                requestAnimationFrame(tick);
            }),
        [expr, ms],
    );
const largestStep = (series) => {
    const v = series.map(([, x]) => x);
    const total = Math.abs(v.at(-1) - v[0]);
    let step = 0;
    for (let i = 1; i < v.length; i++) step = Math.max(step, Math.abs(v[i] - v[i - 1]));
    return { from: v[0], to: v.at(-1), total: +total.toFixed(2), largestStep: +step.toFixed(2), share: total ? +(step / total).toFixed(3) : null, frames: v.length };
};

try {
    // F2: the scroll-chrome recipe's shadow at rest (t = 0) and fully collapsed (t = 1).
    for (const scheme of ["light", "dark"]) {
        await cell(`F2 scroll-chrome ${scheme}`, { viewport: { width: 1440, height: 900 }, colorScheme: scheme }, async (page) => {
            await go(page, "/");
            return page.evaluate(() => {
                const read = (t) => {
                    const el = document.createElement("div");
                    el.className = "scroll-chrome";
                    el.style.cssText = `--chrome-collapse-t:${t};width:200px;height:40px;position:fixed;top:0;left:0`;
                    document.body.append(el);
                    const s = getComputedStyle(el).boxShadow;
                    el.remove();
                    return s;
                };
                return { rest: read(0), half: read(0.5), collapsed: read(1) };
            });
        });
    }

    // O-390 (f): the inline Command palette's corners, by pixels along each diagonal.
    for (const scheme of ["light", "dark"]) {
        await cell(`O-390f command corners ${scheme}`, { viewport: { width: 1440, height: 900 }, colorScheme: scheme }, async (page) => {
            await go(page, "/containers/command");
            const el = page.locator('[data-slot="command"]').first();
            await el.waitFor({ state: "visible", timeout: 10000 });
            await page.mouse.move(2, 2);
            await page.waitForTimeout(400);
            const box = await el.boundingBox();
            const pad = 6;
            const png = PNG.sync.read(await page.screenshot({ clip: { x: Math.round(box.x) - pad, y: Math.round(box.y) - pad, width: Math.round(box.width) + 2 * pad, height: Math.round(box.height) + 2 * pad } }));
            const px = (x, y) => { const i = (png.width * y + x) << 2; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
            const w = png.width - 2 * pad, h = png.height - 2 * pad;
            const k = {};
            for (const [key, [x0, y0, dx, dy]] of Object.entries({ tl: [pad, pad, 1, 1], tr: [pad + w - 1, pad, -1, 1], bl: [pad, pad + h - 1, 1, -1], br: [pad + w - 1, pad + h - 1, -1, -1] })) {
                const g = px(x0 - 3 * dx, y0 - 3 * dy);
                let i = 0;
                for (; i < 16; i++) { const p = px(x0 + i * dx, y0 + i * dy); if (Math.max(...p.map((c, j) => Math.abs(c - g[j]))) > 12) break; }
                k[key] = i;
            }
            writeFileSync(out.replace(/\.json$/, `-command-${scheme}.png`), PNG.sync.write(png));
            const radii = await el.evaluate((n) => { const s = getComputedStyle(n); return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].join(" "); });
            return { box: { w: Math.round(box.width), h: Math.round(box.height) }, radii, diagonal: k };
        });
    }

    // O-390 (d): the inline palette's height, per frame, as focus moves to a link outside
    // it, as a press lands outside it, and as the page's switch takes the stage to the dialog.
    for (const how of ["focus-link", "press-outside", "switch"]) {
        await cell(`O-390d command ${how} 320`, { viewport: { width: 320, height: 720 }, colorScheme: "light", hasTouch: how !== "switch" }, async (page) => {
            await go(page, "/containers/command");
            const input = page.locator('[data-slot="command"] input').first();
            await input.click();
            await page.waitForTimeout(500);
            const expr = "(document.querySelector('[data-slot=\"command\"]')?.getBoundingClientRect().height ?? -1)";
            const act =
                how === "focus-link"
                    ? page.evaluate(() => {
                          const cmd = document.querySelector('[data-slot="command"]');
                          [...document.querySelectorAll("a[href]")].find((a) => !cmd.contains(a) && a.getBoundingClientRect().height > 0).focus();
                      })
                    : how === "press-outside"
                      ? page.mouse.click(4, 360)
                      : page.getByText("In a dialog", { exact: true }).click();
            const [series] = await Promise.all([frames(page, expr, 700), act]);
            const live = series.filter(([, v]) => v >= 0);
            return { ...largestStep(live), unmountedAtFrame: series.findIndex(([, v]) => v < 0) };
        });
    }

    // O-390 (g): the toggle row's items, before and after a press on another item.
    for (const width of [1440, 390]) {
        await cell(`O-390g toggle nudge ${width}`, { viewport: { width, height: 900 }, colorScheme: "light" }, async (page) => {
            await go(page, "/forms/toggle");
            const items = page.locator('[data-slot="toggle-group-item"]');
            await items.first().waitFor({ state: "visible", timeout: 10000 });
            const xs = () => items.evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +r.width.toFixed(2)]; }));
            const before = await xs();
            const n = before.length;
            const pressed = await items.evaluateAll((els) => els.findIndex((e) => e.getAttribute("data-state") === "on"));
            const target = pressed === 0 ? 1 : 0;
            await items.nth(target).click();
            await page.mouse.move(2, 2);
            await page.waitForTimeout(800);
            const after = await xs();
            const moved = before.map(([x, w], i) => ({ i, dx: +(after[i][0] - x).toFixed(2), dw: +(after[i][1] - w).toFixed(2) }));
            return { items: n, pressedBefore: pressed, target, maxNeighbourDx: Math.max(...moved.filter((m) => m.i !== target).map((m) => Math.abs(m.dx))), moved };
        });
    }

    // O-390 (i): the loading Button's width, per frame, from the press through the end of
    // the work 2.4 s later: the largest one-frame step on the way in and on the way out,
    // each as a share of the 24 px the mark and its gap add.
    for (const motion of ["no-preference", "reduce"]) {
        await cell(`O-390i button loading 1440 ${motion}`, { viewport: { width: 1440, height: 900 }, colorScheme: "light", reducedMotion: motion }, async (page) => {
            await go(page, "/display/buttons");
            const b = page.locator('[data-scenario="button-loading"]');
            await b.scrollIntoViewIfNeeded();
            const expr = "document.querySelector('[data-scenario=\"button-loading\"]').getBoundingClientRect().width";
            const [series] = await Promise.all([frames(page, expr, 3300), b.click()]);
            const leg = (from, to) => {
                const part = series.filter(([t]) => t >= from && t < to);
                let step = 0;
                for (let i = 1; i < part.length; i++) step = Math.max(step, Math.abs(part[i][1] - part[i - 1][1]));
                return +step.toFixed(2);
            };
            const w = series.map(([, x]) => x);
            const total = Math.max(...w) - w[0];
            const inStep = leg(0, 1500), outStep = leg(2000, 3300);
            return { from: +w[0].toFixed(2), peak: +Math.max(...w).toFixed(2), end: +w.at(-1).toFixed(2), total: +total.toFixed(2), inStep, outStep, inShare: total ? +(inStep / total).toFixed(3) : null, outShare: total ? +(outStep / total).toFixed(3) : null, frames: series.length };
        });
    }

    // F5: the Configurator's stage, editor and gallery boxes.
    for (const [w, h] of [[390, 844], [1440, 900]]) {
        for (const path of ["/containers/configurator", "/substrates/aurora"]) {
            await cell(`F5 configurator ${w} ${path}`, { viewport: { width: w, height: h }, colorScheme: "light" }, async (page) => {
                await go(page, path);
                await page.locator('[data-slot="configurator"]').first().waitFor({ state: "visible", timeout: 10000 });
                return page.evaluate(() => {
                    const root = document.querySelector('[data-slot="configurator"]');
                    const size = (sel) => { const e = root.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; };
                    return { shell: size(":scope"), stage: size(":scope > .configurator-stage"), aside: size(":scope > .configurator-aside"), gallery: size(":scope > [data-gallery-dock]") };
                });
            });
        }
    }

    // O-388 (f): the toast's close mark against its plate.
    await cell("O-388f toast close 1440", { viewport: { width: 1440, height: 900 }, colorScheme: "light" }, async (page) => {
        await go(page, "/feedback/toast");
        await page.getByRole("button", { name: "Archive" }).click();
        await page.waitForTimeout(900);
        return page.evaluate(() => {
            const t = document.querySelector('[data-slot="toast"]');
            const c = t?.querySelector('button[aria-label]');
            if (!t || !c) return { found: false };
            const a = t.getBoundingClientRect(), b = c.getBoundingClientRect();
            const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
            const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            return { found: true, close: `${Math.round(b.width)}x${Math.round(b.height)}`, outside: +(1 - (ix * iy) / (b.width * b.height)).toFixed(2), corner: t.getAttribute("data-corner") };
        });
    });

    // O-390 (h): the page below the Timeline, from a hover on its first mark.
    await cell("O-390h timeline hover 1440", { viewport: { width: 1440, height: 900 }, colorScheme: "light" }, async (page) => {
        await go(page, "/data/timeline");
        const mark = page.locator(".tl__marks button").first();
        await mark.waitFor({ state: "visible", timeout: 10000 });
        const probe = () => page.evaluate(() => {
            const d = document.querySelector(".tl__detail");
            const r = d?.getBoundingClientRect();
            const all = [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().top > (r?.bottom ?? 0) + 1);
            const next = all[0]?.getBoundingClientRect();
            return { detail: r ? Math.round(r.height) : null, below: next ? +next.top.toFixed(1) : null };
        });
        const before = await probe();
        await mark.hover();
        await page.waitForTimeout(700);
        const after = await probe();
        return { before, after };
    });
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
