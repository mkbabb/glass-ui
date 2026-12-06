// film.mjs <engine> <origin> <outdir>: stills of the loading Button's mark on /display/buttons at 1440,
// device scale 2, light and dark, with motion and under Reduce Motion. Each leg (the enter after a
// press, the leave after the work ends) is held at a third and two thirds of its own clock: once the
// slot's transitions start, every animation in the Button is paused and set to that point, and Vue's
// end timer is held so the leg cannot resolve while the still is taken. A still of the open mark too.
// One browser, one context per cell, both closed in finally.
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";

const [engine, origin, outdir] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const log = [];
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    for (const scheme of ["light", "dark"]) {
        for (const reduce of [false, true]) {
            const context = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                deviceScaleFactor: 2,
                colorScheme: scheme,
                reducedMotion: reduce ? "reduce" : "no-preference",
            });
            try {
                await context.addInitScript(() => {
                    const st = window.setTimeout.bind(window);
                    window.__held = [];
                    window.setTimeout = (fn, ms, ...a) => {
                        if (ms === 2400) return (window.__endWork = fn), 0;
                        if (window.__hold && ms > 0 && ms < 1000) return window.__held.push(() => fn(...a)), 0;
                        return st(fn, ms, ...a);
                    };
                });
                const page = await context.newPage();
                await page.goto(origin + "/display/buttons", { waitUntil: "load" });
                await page.waitForTimeout(1500);
                const btn = page.locator('[data-scenario="button-loading"]');
                await btn.scrollIntoViewIfNeeded();
                await page.waitForTimeout(300);
                const box = await btn.boundingBox();
                const clip = { x: box.x - 16, y: box.y - 12, width: box.width + 64, height: box.height + 24 };
                const tag = `${scheme}-${reduce ? "reduced" : "motion"}`;
                // Hold a leg at fraction f: start it with `act`, wait for the slot's transitions, pause all.
                const hold = (act, f) =>
                    page.evaluate(
                        ({ act, f }) =>
                            new Promise((done) => {
                                const b = document.querySelector('[data-scenario="button-loading"]');
                                window.__hold = true;
                                if (act === "press") b.click();
                                else window.__endWork();
                                const t0 = performance.now();
                                const poll = () => {
                                    const slot = b.querySelector(".button-mark");
                                    const tr = slot ? slot.getAnimations().filter((a) => a.transitionProperty) : [];
                                    if (tr.length === 0 && performance.now() - t0 < 1000) return requestAnimationFrame(poll);
                                    const all = b.getAnimations({ subtree: true });
                                    const out = [];
                                    for (const a of all) {
                                        a.pause();
                                        const d = a.effect.getTiming().duration;
                                        if (a.transitionProperty) a.currentTime = f * d;
                                        else a.currentTime = 250;
                                        out.push(`${a.transitionProperty ?? a.animationName}@${Math.round(a.currentTime)}/${Math.round(d)}`);
                                    }
                                    const cs = slot ? getComputedStyle(slot) : null;
                                    done({ anims: out, slotW: slot ? +slot.getBoundingClientRect().width.toFixed(2) : null, op: cs ? cs.opacity : null, w: +b.getBoundingClientRect().width.toFixed(2) });
                                };
                                requestAnimationFrame(poll);
                            }),
                        { act, f },
                    );
                const release = () =>
                    page.evaluate(() => {
                        const b = document.querySelector('[data-scenario="button-loading"]');
                        for (const a of b.getAnimations({ subtree: true })) a.play();
                        window.__hold = false;
                        const h = window.__held.splice(0);
                        for (const fn of h) fn();
                    });
                for (const f of [0.33, 0.66]) {
                    const enter = await hold("press", f);
                    await page.screenshot({ path: `${outdir}/${engine}-${tag}-enter-${f}.png`, clip });
                    log.push({ engine, tag, leg: "enter", f, ...enter });
                    await release();
                    await page.waitForTimeout(700);
                    if (f === 0.66) {
                        await page.screenshot({ path: `${outdir}/${engine}-${tag}-open.png`, clip });
                    }
                    const leave = await hold("end", f);
                    await page.screenshot({ path: `${outdir}/${engine}-${tag}-leave-${f}.png`, clip });
                    log.push({ engine, tag, leg: "leave", f, ...leave });
                    await release();
                    await page.waitForTimeout(700);
                }
                await page.screenshot({ path: `${outdir}/${engine}-${tag}-rest.png`, clip });
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
for (const l of log) console.log(`${l.engine} ${l.tag} ${l.leg} ${l.f}: button ${l.w}, slot ${l.slotW} at opacity ${l.op}; ${l.anims.join(", ")}`);
writeFileSync(`${outdir}/${engine}-log.json`, JSON.stringify(log, null, 1));
