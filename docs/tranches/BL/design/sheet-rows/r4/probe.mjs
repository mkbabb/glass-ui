// probe.mjs <engine> <port> <out.json> <groups> <labels>: the round-3 critic's probe (critic3/probe.mjs)
// with one group added for round 4: sideref, the side sheet's refused drag three times.
// The round-3 critic's cells on
// critic3/app, served by serve.mjs. One browser per run, a context per cell, each closed in a
// finally. Groups:
//   freeze   a press that holds the open, then a second press before it is let go
//            (ctl: one press; two: a second pointer on Act; dbl: one pointer down, up, down,
//            up in one task; busy: the same by real input while the page's thread is held;
//            offdrag: a press on Clear moved 150 px up before it is let go)
//   select   a press on a native <select> in the body during the open
//   refuse   the sheet at rest, dragged from the grip to its edge and let go; the host
//            refuses (no), refuses and sets the lowest rung (park), or refuses and closes
//            150 ms later (later); bottom and side, modal and not; light, dark, Reduce Motion
//   rev      a close at rest reversed 8 frames in
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, groupsArg, labelsArg] = process.argv.slice(2);
const groups = new Set(groupsArg.split(","));
const labels = labelsArg.split(",");
const W = 390, H = 844;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];

async function cell(label, plan) {
    const ctx = await browser.newContext({
        viewport: { width: plan.s === "side" ? 1024 : W, height: H },
        hasTouch: true,
        reducedMotion: plan.rm ? "reduce" : "no-preference",
        colorScheme: plan.dark ? "dark" : "light",
    });
    const row = { label, engine, ...plan };
    try {
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        const qs = new URLSearchParams({ c: "1", s: plan.s ?? "bot" });
        if (plan.nm) qs.set("nm", "1");
        if (plan.dark) qs.set("dark", "1");
        if (plan.refuse) qs.set("refuse", plan.refuse);
        if (plan.group === "refuse" || plan.group === "rev") qs.set("open", "1");
        await page.goto(`http://127.0.0.1:${port}/${label}/?${qs}`, { timeout: 30000 });
        await page.waitForFunction(() => window.__cReady === true, null, { timeout: 30000 });
        await page.evaluate(() => {
            for (const type of ["pointerdown", "pointerup", "pointercancel", "click"])
                window.addEventListener(type, (e) => window.__c.rec.mark(`${type}:${e.pointerId ?? ""}:${e.target?.dataset?.c ?? e.target?.tagName}`), true);
        });
        if (plan.group === "freeze") await freeze(page, ctx, plan, row);
        else if (plan.group === "select") await select(page, plan, row);
        else if (plan.group === "refuse") await refuse(page, ctx, plan, row);
        else if (plan.group === "rev") await rev(page, plan, row);
        row.errors = errors;
    } catch (e) {
        row.error = String(e).slice(0, 400);
    } finally {
        await ctx.close();
    }
    results.push(row);
    console.log(JSON.stringify(summary(row)));
}

const center = (page, sel) =>
    page.evaluate((s) => {
        const r = document.querySelector(s)?.getBoundingClientRect();
        return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
    }, sel);

async function film(page, fn, ms) {
    await page.evaluate(() => window.__c.rec.start());
    await fn();
    await sleep(ms);
    return page.evaluate(() => window.__c.rec.stop());
}

async function freeze(page, ctx, plan, row) {
    const cdp = page.context().browser().browserType().name() === "chromium" ? await ctx.newCDPSession(page) : null;
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="clear"]');
            row.aim = c;
            if (plan.kind === "ctl") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                await sleep(120);
                await page.mouse.up();
            } else if (plan.kind === "two") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                await sleep(60);
                const a = await center(page, '[data-c="act"]');
                if (cdp) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: a.x, y: a.y, id: 5 }] });
                    await sleep(50);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                } else {
                    // WebKit: a second pointer by script (Playwright's WebKit tap sends no pointerdown).
                    await page.evaluate(() => {
                        const el = document.querySelector('[data-c="act"]');
                        const o = { bubbles: true, composed: true, cancelable: true, button: 0, pointerId: 7, pointerType: "touch", isPrimary: false };
                        el.dispatchEvent(new PointerEvent("pointerdown", { ...o, buttons: 1 }));
                        el.dispatchEvent(new PointerEvent("pointerup", { ...o, buttons: 0 }));
                    });
                    row.second = "script";
                }
                await sleep(80);
                await page.mouse.up();
            } else if (plan.kind === "dbl") {
                await page.evaluate(() => window.__c.doublePress());
            } else if (plan.kind === "busy") {
                await page.mouse.move(c.x, c.y);
                await page.evaluate(() => window.__c.busy(150));
                await Promise.all([page.mouse.down(), page.mouse.up(), page.mouse.down(), page.mouse.up()]);
            } else if (plan.kind === "offdrag") {
                await page.mouse.move(c.x, c.y);
                await page.mouse.down();
                for (let i = 1; i <= 10; i += 1) {
                    await page.mouse.move(c.x, c.y - 15 * i);
                    await sleep(20);
                }
                await sleep(60);
                await page.mouse.up();
            }
        },
        plan.tail ?? 1600,
    );
    row.counts = await page.evaluate(() => ({ ...window.__c.counts.value }));
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function select(page, plan, row) {
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => {
                window.__c.rec.mark("open");
                window.__c.open.value = true;
            });
            await sleep(plan.lead);
            const c = await center(page, '[data-c="select"]');
            row.aim = c;
            await page.mouse.move(c.x, c.y);
            await page.mouse.down();
            await sleep(80);
            await page.mouse.up();
            await sleep(900);
            await page.evaluate(() => window.__c.rec.mark("escape"));
            await page.keyboard.press("Escape");
            await sleep(300);
            await page.evaluate(() => window.__c.rec.mark("page-click"));
            await page.mouse.click(30, 20);
        },
        900,
    );
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function refuse(page, ctx, plan, row) {
    // Wait for rest: the plate's box still for 10 frames.
    await page.waitForTimeout(900);
    const grip = await center(page, '[data-slot="sheet-detent-handle"]');
    row.grip = grip;
    const side = plan.s === "side";
    const to = side ? { x: 1020, y: grip.y } : { x: grip.x, y: H - 2 };
    const cdp = plan.touch ? await ctx.newCDPSession(page) : null;
    const rec = await film(
        page,
        async () => {
            await page.evaluate(() => window.__c.rec.mark("press"));
            const steps = 8;
            if (cdp) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: grip.x, y: grip.y, id: 3 }] });
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(14);
                    const x = grip.x + ((to.x - grip.x) * i) / steps;
                    const y = grip.y + ((to.y - grip.y) * i) / steps;
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 3 }] });
                }
                await page.evaluate(() => window.__c.rec.mark("release"));
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } else {
                await page.mouse.move(grip.x, grip.y);
                await page.mouse.down();
                for (let i = 1; i <= steps; i += 1) {
                    await sleep(14);
                    await page.mouse.move(grip.x + ((to.x - grip.x) * i) / steps, grip.y + ((to.y - grip.y) * i) / steps);
                }
                await page.evaluate(() => window.__c.rec.mark("release"));
                await page.mouse.up();
            }
        },
        1300,
    );
    row.asks = await page.evaluate(() => window.__c.asks.value);
    row.open = await page.evaluate(() => window.__c.open.value);
    row.detent = await page.evaluate(() => window.__c.detent.value);
    row.marks = rec.marks;
    row.frames = rec.frames;
}

async function rev(page, plan, row) {
    await page.waitForTimeout(900);
    const rec = await film(
        page,
        async () => {
            // Set up in the page and returned at once: an evaluate held across frames lost its
            // context now and then in Chromium with no navigation (critic3/readings/diag-rev-*.log).
            await page.evaluate(() => {
                window.__c.rec.mark("close");
                window.__c.open.value = false;
                let n = 0;
                const tick = () => {
                    n += 1;
                    if (n === 8) {
                        window.__c.rec.mark("reopen");
                        window.__c.open.value = true;
                    } else requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
        },
        1200,
    );
    row.marks = rec.marks;
    row.frames = rec.frames;
}

function summary(row) {
    const f = row.frames ?? [];
    const last = f.at(-1) ?? {};
    let step = 0, dim = 0;
    for (let i = 1; i < f.length; i += 1) {
        if (f[i].top != null && f[i - 1].top != null) step = Math.max(step, Math.abs(f[i].top - f[i - 1].top), Math.abs((f[i].left ?? 0) - (f[i - 1].left ?? 0)));
        if (f[i].scrim != null && f[i - 1].scrim != null) dim = Math.max(dim, Math.abs(f[i].scrim - f[i - 1].scrim));
    }
    return {
        label: row.label, engine: row.engine, group: row.group, kind: row.kind, lead: row.lead,
        refuse: row.refuse, s: row.s, nm: row.nm, rm: row.rm, dark: row.dark, touch: row.touch,
        end: { top: last.top, left: last.left, h: last.h, w: last.w, scrim: last.scrim, present: last.present, play: last.play },
        frames: f.length, step: Math.round(step * 100) / 100, dim: Math.round(dim * 1000) / 1000,
        counts: row.counts, asks: row.asks, open: row.open, detent: row.detent, error: row.error,
        marks: (row.marks ?? []).filter((m) => !m.what.startsWith("click:") || true).map((m) => `${m.t}:${m.what}`).join(" "),
    };
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const label of labels) {
        if (groups.has("freeze"))
            for (const kind of ["ctl", "two", "dbl", "busy", "offdrag"])
                for (const lead of [150, 220]) await cell(label, { group: "freeze", kind, lead });
        if (groups.has("long")) for (const kind of ["dbl", "two"]) await cell(label, { group: "freeze", kind, lead: 220, tail: 6000 });
        if (groups.has("select")) for (const lead of [150]) await cell(label, { group: "select", kind: "select", lead });
        if (groups.has("refuse")) {
            const plans = [
                { refuse: "no" },
                { refuse: "no", dark: 1 },
                { refuse: "no", rm: 1 },
                { refuse: "park" },
                { refuse: "later" },
                { refuse: "later", rm: 1 },
                { refuse: "no", nm: 1 },
                { refuse: "no", s: "side" },
                { refuse: "park", s: "side", nm: 1 },
            ];
            if (engine === "chromium") plans.push({ refuse: "no", touch: 1 }, { refuse: "later", touch: 1 });
            for (const p of plans) await cell(label, { group: "refuse", kind: "refuse", ...p });
        }
        if (groups.has("sideref"))
            for (let i = 0; i < 3; i += 1) await cell(label, { group: "refuse", kind: "refuse", refuse: "no", s: "side", rep: i });
        if (groups.has("rev"))
            for (const p of [{}, { dark: 1 }, { rm: 1 }, { nm: 1 }, { s: "side" }])
                await cell(label, { group: "rev", kind: "rev", ...p });
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`wrote ${results.length} cells to ${out}`);

