// probe.mjs (round-2 critic): where focus ends after the reader moves it during a leave,
// the leaving plate against its trigger while the page scrolls, and a menu item that
// opens a Dialog.
//
//   node probe.mjs <chromium|webkit> <port> <out.jsonl> <suite>
//
//   steal   open (mouse, 1440), Escape, click the page's text field 100 ms later, read
//           where focus is 900 ms later, then type "e" and read the field and the value.
//   tab     open from the focused trigger (Enter), ArrowDown, Escape, Tab 60 ms later;
//           read the focus trace and where focus is 900 ms later.
//   scroll  a page that scrolls: open, Escape, scroll the page 120 px in the next frame;
//           read the plate's top against the trigger's on every frame of the leave.
//   mdlg    a menu item that opens a Dialog: where focus is with the Dialog up, and after
//           the Dialog closes on Escape.
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite] = process.argv.slice(2);
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const SCHEMES = process.env.SCHEMES ? process.env.SCHEMES.split(",") : ["light", "dark"];
const MOTIONS = process.env.MOTIONS ? process.env.MOTIONS.split(",") : ["no-preference", "reduce"];
const SLOT = { select: '[data-slot="select-content"]', menu: '[data-slot="menu-content"]', pop: '[data-slot="popover-content"]' };
const SURF = [
    ["pop-modal", "s=pop&modal=1", "pop"],
    ["pop", "s=pop&modal=0", "pop"],
    ["select", "s=select", "select"],
    ["menu-modal", "s=menu&modal=1", "menu"],
    ["menu", "s=menu&modal=0", "menu"],
];

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS) {
            const base = { scheme, motion };
            if (suite === "steal") for (const [id, q, k] of SURF) list.push({ ...base, id: `steal-${id}`, q, k });
            if (suite === "tab") for (const [id, q, k] of SURF) list.push({ ...base, id: `tab-${id}`, q, k });
            if (suite === "scroll")
                for (const [id, q, k] of SURF.filter(([i]) => ["select", "menu", "pop"].includes(i)))
                    list.push({ ...base, id: `scroll-${id}`, q: q + "&flow=1", k });
            if (suite === "steal2") for (const [id, q, k] of SURF) list.push({ ...base, id: `steal2-${id}`, q, k });
            if (suite === "sheetsteal") list.push({ ...base, id: "sheetsteal-select", q: "s=select&phone=1", k: "select", phone: true });
            if (suite === "mdlg") list.push({ ...base, id: "mdlg", q: "s=menudialog", k: "menu" });
        }
    return list;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const active = (page) =>
    page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "body";
        return el.getAttribute("data-testid") ?? `${el.tagName.toLowerCase()}:${el.getAttribute("role") ?? ""}`;
    });

async function openByMouse(page, k) {
    await page.click('[data-testid="trigger"]');
    await page.waitForSelector(`${SLOT[k]}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
}

async function run(page, c) {
    if (c.id.startsWith("steal")) {
        await openByMouse(page, c.k);
        await page.keyboard.press("Escape");
        const t0 = await page.evaluate(() => performance.now());
        await sleep(100);
        await page.click('[data-testid="field"]');
        const at = await active(page);
        await sleep(900);
        const end = await active(page);
        await page.keyboard.type("e");
        const r = await page.evaluate(() => ({
            field: document.querySelector('[data-testid="field"]').value,
            value: document.querySelector('[data-testid="status"]').dataset.value,
            focus: window.__c2.focus.map((f) => [Math.round(f.t), f.who]),
        }));
        return { t0: Math.round(t0), atClick: at, end, ...r, green: end === "field" && r.field === "e" };
    }
    if (c.id.startsWith("steal2") || c.id.startsWith("sheetsteal")) {
        const box = await page.locator('[data-testid="field"]').boundingBox();
        const tb = await page.locator('[data-testid="trigger"]').boundingBox();
        if (c.phone) await page.touchscreen.tap(tb.x + tb.width / 2, tb.y + tb.height / 2);
        else await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        await page.keyboard.press("Escape");
        await sleep(c.phone ? 130 : 100);
        if (c.phone) await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
        else await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        const at = await active(page);
        await sleep(900);
        const end = await active(page);
        await page.keyboard.type("e");
        const r = await page.evaluate(() => ({
            field: document.querySelector('[data-testid="field"]').value,
            value: document.querySelector('[data-testid="status"]').dataset.value,
            focus: window.__c2.focus.map((f) => [Math.round(f.t), f.who]),
        }));
        return { atClick: at, end, ...r, green: end === "field" && r.field === "e" };
    }
    if (c.id.startsWith("tab")) {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        await page.keyboard.press("ArrowDown");
        await sleep(80);
        await page.evaluate(() => (window.__c2.focus = []));
        await page.keyboard.press("Escape");
        const t0 = await page.evaluate(() => performance.now());
        await sleep(60);
        await page.keyboard.press("Tab");
        const after = await active(page);
        await sleep(900);
        const end = await active(page);
        const focus = await page.evaluate((t0) => window.__c2.focus.map((f) => [Math.round(f.t - t0), f.who]), t0);
        const value = await page.evaluate(() => document.querySelector('[data-testid="status"]').dataset.value);
        return { afterTab: after, end, focus, value };
    }
    if (c.id.startsWith("scroll")) {
        await page.evaluate(() => {
            const t = document.querySelector('[data-testid="trigger"]');
            window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 380);
        });
        await sleep(150);
        await openByMouse(page, c.k);
        const sel = SLOT[c.k];
        const frames = await page.evaluate(async (sel) => {
            const plate = document.querySelector(sel);
            const trig = document.querySelector('[data-testid="trigger"]');
            const read = (t) => ({
                t: Math.round(t),
                plate: Math.round(plate.getBoundingClientRect().top),
                trig: Math.round(trig.getBoundingClientRect().top),
                op: Number(getComputedStyle(plate).opacity).toFixed(3),
                y: Math.round(window.scrollY),
                on: plate.isConnected,
            });
            const rows = [read(performance.now())];
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
            const t0 = performance.now();
            let n = 0;
            await new Promise((done) => {
                const step = () => {
                    n += 1;
                    if (n === 2) window.scrollBy(0, 120);
                    if (!plate.isConnected || performance.now() - t0 > 900) return done();
                    requestAnimationFrame(() => {
                        rows.push(read(performance.now() - t0));
                        step();
                    });
                };
                step();
            });
            return rows;
        }, sel);
        const off0 = frames[0].plate - frames[0].trig;
        const lit = frames.filter((f) => f.on && Number(f.op) > 0.005);
        const drift = Math.max(0, ...lit.map((f) => Math.abs(f.plate - f.trig - off0)));
        const scrolled = frames[frames.length - 1].y - frames[0].y;
        return { drift, scrolled, frames: frames.length, lit: lit.length, sample: frames.slice(0, 12) };
    }
    if (c.id === "mdlg") {
        await openByMouse(page, "menu");
        await page.click('[data-testid="delete"]');
        await sleep(800);
        const withDialog = await active(page);
        const inDialog = await page.evaluate(() => !!document.activeElement?.closest('[data-slot="dialog-content"]'));
        await page.keyboard.press("Escape");
        await sleep(1000);
        const end = await active(page);
        const focus = await page.evaluate(() => window.__c2.focus.map((f) => [Math.round(f.t), f.who]));
        return { withDialog, inDialog, end, focus };
    }
}

async function main() {
    const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
    writeFileSync(out, "");
    try {
        for (const c of cells()) {
            const dev = c.phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: engine !== "webkit" ? true : undefined } : DESK;
            const ctx = await browser.newContext({ ...dev, colorScheme: c.scheme, reducedMotion: c.motion });
            try {
                const page = await ctx.newPage();
                page.setDefaultTimeout(15000);
                await page.goto(`http://127.0.0.1:${port}/?rl=1&${c.q}`);
                await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 30000 });
                const r = await Promise.race([run(page, c), sleep(40000).then(() => ({ hung: true }))]);
                appendFileSync(out, JSON.stringify({ ...c, ...r }) + "\n");
            } catch (e) {
                appendFileSync(out, JSON.stringify({ ...c, error: String(e).slice(0, 300) }) + "\n");
            } finally {
                await ctx.close();
            }
        }
    } finally {
        await browser.close();
    }
}
main();
