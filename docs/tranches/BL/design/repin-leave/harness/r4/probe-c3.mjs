// probe-c3.mjs (round 4): the round-3 critic's probe3.mjs, its page booted with ?rl=1&c3=1
// on a round-4 build (harness/r4/build.sh), and one suite more, `tapout` (below).
//
// probe3.mjs (round-3 critic): round 2's focus and scroll cells, a trigger in a sticky
// bar, the move cell, the keyboard twin, a keyboard pick that opens a Dialog, and a modal
// Popover inside a Sheet, and a non-modal menu's second close after a press outside
// (stale). SKIP=<id,...> leaves cells out; ONLY=<fragment,...> keeps the matching ones.
//
//   node probe.mjs <chromium|webkit> <port> <out.jsonl> <suite>
//
//   tab      open from the focused trigger (Enter), ArrowDown, Escape, Tab 60 ms later
//            (tabopt: Alt+Tab, which reaches buttons in WebKit); where focus ends.
//   steal2   open (mouse, 1440), Escape, a raw click on the text field 100 ms later; then
//            type "e": the field must end focused and hold it.
//   sheetsteal  the same at 390 with taps, on the Select's sheet form.
//   scroll   a page that scrolls: open, Escape, scroll 120 px in the second frame; the
//            plate's top against the trigger's on every frame that paints.
//   sticky   the same with the trigger in a sticky bar, already stuck at the top.
//   sbox     the same with the trigger in a sticky bar inside a scroll box; the box scrolls.
//   move     open, Escape, translate the trigger 30 px in the second frame; the plate's
//            travel on every frame that paints.
//   kbd      open from the trigger (Enter), ArrowDown, Escape, Enter 130 ms later: the
//            surface reopens, the value holds and nothing is picked.
//   mdlgk    a menu item that opens a Dialog, picked with Enter; where focus is with the
//            Dialog up and after it closes.
//   sheetpop a modal Popover in a Sheet: a click on the sheet's own button beside it, then
//            Escape with the popover open.
//   tapout   at 390 with touch: open by a tap, close by a tap on the bare page above the
//            surface; where focus is 40 ms after the tap, and where it ends.
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite] = process.argv.slice(2);
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const SCHEMES = process.env.SCHEMES ? process.env.SCHEMES.split(",") : ["light", "dark"];
const MOTIONS = process.env.MOTIONS ? process.env.MOTIONS.split(",") : ["no-preference", "reduce"];
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
const SLOT = { select: '[data-slot="select-content"]', menu: '[data-slot="menu-content"]', pop: '[data-slot="popover-content"]' };
const SURF = [
    ["pop-modal", "s=pop&modal=1", "pop"],
    ["pop", "s=pop&modal=0", "pop"],
    ["select", "s=select", "select"],
    ["menu-modal", "s=menu&modal=1", "menu"],
    ["menu", "s=menu&modal=0", "menu"],
];
const PLACED = ["pop-modal", "pop", "select", "menu"];

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS) {
            const base = { scheme, motion };
            const each = (ids, f) => SURF.filter(([i]) => ids.includes(i)).forEach(([id, q, k]) => list.push({ ...base, ...f(id, q, k) }));
            const all = SURF.map(([i]) => i);
            if (suite === "tab" || suite === "tabopt") each(all, (id, q, k) => ({ id: `${suite}-${id}`, q, k }));
            if (suite === "steal2") each(all, (id, q, k) => ({ id: `steal2-${id}`, q, k }));
            if (suite === "sheetsteal") list.push({ ...base, id: "sheetsteal-select", q: "s=select&phone=1", k: "select", phone: true });
            if (suite === "scroll") each(PLACED, (id, q, k) => ({ id: `scroll-${id}`, q: q + "&flow=1", k }));
            if (suite === "sticky") each(PLACED, (id, q, k) => ({ id: `sticky-${id}`, q: q + "&flow=1&sticky=1", k }));
            if (suite === "sbox") each(PLACED, (id, q, k) => ({ id: `sbox-${id}`, q: q + "&sbox=1", k }));
            if (suite === "move") each(["select", "menu-modal", "menu", "pop"], (id, q, k) => ({ id: `move-${id}`, q, k }));
            if (suite === "kbd") each(["pop-modal", "select", "menu-modal", "menu"], (id, q, k) => ({ id: `kbd-${id}`, q, k }));
            if (suite === "mdlgk") list.push({ ...base, id: "mdlgk", q: "s=menudialog", k: "menu" });
            if (suite === "sheetpop") list.push({ ...base, id: "sheetpop", q: "s=sheetpop", k: "pop" });
            if (suite === "tapout") each(["pop-modal", "pop", "select", "menu"], (id, q, k) => ({ id: `tapout-${id}`, q: q + "&phone=1", k, phone: true }));
            if (suite === "stale")
                for (const close of ["pick", "esc"]) {
                    list.push({ ...base, id: `stale-menu-${close}`, q: "s=menu&modal=0", k: "menu", close });
                    list.push({ ...base, id: `stale-pop-${close}`, q: "s=pop&modal=0", k: "pop", close });
                }
        }
    const SKIP = process.env.SKIP ? process.env.SKIP.split(",") : [];
    return list.filter((c) => (!ONLY || ONLY.some((o) => c.id.includes(o))) && !SKIP.includes(c.id));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const active = (page) =>
    page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "body";
        return el.getAttribute("data-testid") ?? `${el.tagName.toLowerCase()}:${el.getAttribute("role") ?? ""}`;
    });

async function openByMouse(page, k) {
    const tb = await page.locator('[data-testid="trigger"]').boundingBox();
    await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
    await page.waitForSelector(`${SLOT[k]}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
}

// The plate against the trigger, frame by frame, from an Escape; `act` runs in frame 2.
async function track(page, sel, act) {
    return page.evaluate(
        async ({ sel, act }) => {
            const plate = document.querySelector(sel);
            const trig = document.querySelector('[data-testid="trigger"]');
            const box = document.querySelector('[data-testid="box"]');
            const read = (t) => ({
                t: Math.round(t),
                plate: Math.round(plate.getBoundingClientRect().top),
                trig: Math.round(trig.getBoundingClientRect().top),
                op: Number(getComputedStyle(plate).opacity).toFixed(3),
                y: Math.round(window.scrollY),
                by: Math.round(box?.scrollTop ?? 0),
                on: plate.isConnected,
            });
            const rows = [read(performance.now())];
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
            const t0 = performance.now();
            let n = 0;
            await new Promise((done) => {
                const step = () => {
                    n += 1;
                    if (n === 2) {
                        if (act === "page") window.scrollBy(0, 120);
                        if (act === "box") box.scrollBy(0, 120);
                        if (act === "move") trig.style.translate = "0 30px";
                    }
                    if (!plate.isConnected || performance.now() - t0 > 900) return done();
                    requestAnimationFrame(() => {
                        rows.push(read(performance.now() - t0));
                        step();
                    });
                };
                step();
            });
            return rows;
        },
        { sel, act },
    );
}

async function run(page, c) {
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
        await page.keyboard.press(c.id.startsWith("tabopt") ? "Alt+Tab" : "Tab");
        const after = await active(page);
        await sleep(900);
        const end = await active(page);
        const focus = await page.evaluate((t0) => window.__c2.focus.map((f) => [Math.round(f.t - t0), f.who]), t0);
        const value = await page.evaluate(() => document.querySelector('[data-testid="status"]').dataset.value);
        return { afterTab: after, end, focus, value, green: end === "next" && value === "Linear" };
    }
    if (c.id.startsWith("scroll") || c.id.startsWith("sticky") || c.id.startsWith("sbox") || c.id.startsWith("move")) {
        if (c.id.startsWith("scroll"))
            await page.evaluate(() => {
                const t = document.querySelector('[data-testid="trigger"]');
                window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 380);
            });
        if (c.id.startsWith("sticky")) await page.evaluate(() => window.scrollTo(0, 600));
        if (c.id.startsWith("sbox")) await page.evaluate(() => (document.querySelector('[data-testid="box"]').scrollTop = 600));
        await sleep(150);
        await openByMouse(page, c.k);
        const act = c.id.startsWith("scroll") || c.id.startsWith("sticky") ? "page" : c.id.startsWith("sbox") ? "box" : "move";
        const frames = await track(page, SLOT[c.k], act);
        const lit = frames.filter((f) => f.on && Number(f.op) > 0.005);
        const off0 = frames[0].plate - frames[0].trig;
        // Against the trigger for a scroll; against the plate's own start for a re-lay.
        const drift =
            act === "move"
                ? Math.max(0, ...lit.map((f) => Math.abs(f.plate - frames[0].plate)))
                : Math.max(0, ...lit.map((f) => Math.abs(f.plate - f.trig - off0)));
        const trigMoved = Math.max(0, ...frames.map((f) => Math.abs(f.trig - frames[0].trig)));
        const scrolled = act === "box" ? frames[frames.length - 1].by - frames[0].by : frames[frames.length - 1].y - frames[0].y;
        return { act, drift, trigMoved, scrolled, frames: frames.length, lit: lit.length, sample: frames.slice(0, 14) };
    }
    if (c.id.startsWith("kbd")) {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        await page.keyboard.press("ArrowDown");
        await sleep(80);
        await page.keyboard.press("Escape");
        await sleep(130);
        const during = await active(page);
        await page.keyboard.press("Enter");
        await sleep(450);
        const r = await page.evaluate((sel) => {
            const open = [...document.querySelectorAll(sel)].some((el) => el.getAttribute("data-state") === "open");
            return { open, value: document.querySelector('[data-testid="status"]').dataset.value, picks: window.__c2.picks.slice() };
        }, SLOT[c.k]);
        return { during, ...r, green: r.open && r.value === "Linear" && r.picks.length === 0 };
    }
    if (c.id === "mdlgk") {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOT.menu}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        const first = await active(page);
        await page.keyboard.press("Enter");
        await sleep(800);
        const withDialog = await active(page);
        const inDialog = await page.evaluate(() => !!document.activeElement?.closest('[data-slot="dialog-content"]'));
        await page.keyboard.press("Escape");
        await sleep(1000);
        const end = await active(page);
        const picks = await page.evaluate(() => window.__c2.picks.slice());
        const focus = await page.evaluate(() => window.__c2.focus.map((f) => [Math.round(f.t), f.who]));
        return { first, withDialog, inDialog, end, picks, focus };
    }
    if (c.id.startsWith("stale")) {
        // A close by a press on the field, then a reopen closed by a mouse pick (or Escape):
        // where focus ends after the second leave.
        const fb = await page.locator('[data-testid="field"]').boundingBox();
        await openByMouse(page, c.k);
        await page.mouse.click(fb.x + fb.width / 2, fb.y + fb.height / 2);
        await sleep(900);
        const afterFirst = await active(page);
        await openByMouse(page, c.k);
        if (c.close === "pick") {
            const row = c.k === "menu" ? `${SLOT.menu} [role="menuitem"]` : `${SLOT.pop} button`;
            const rb = await page.locator(row).nth(1).boundingBox();
            await page.mouse.click(rb.x + rb.width / 2, rb.y + rb.height / 2);
            if (c.k === "pop") await page.keyboard.press("Escape");
        } else await page.keyboard.press("Escape");
        await sleep(900);
        const end = await active(page);
        const picks = await page.evaluate(() => window.__c2.picks.slice());
        return { afterFirst, end, picks, green: end === "trigger" };
    }
    if (c.id.startsWith("tapout")) {
        const tb = await page.locator('[data-testid="trigger"]').boundingBox();
        await page.touchscreen.tap(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        await page.evaluate(() => (window.__c2.focus = []));
        await page.touchscreen.tap(200, 120);
        await sleep(40);
        const atClose = await active(page);
        await sleep(900);
        const end = await active(page);
        const closed = await page.evaluate((sel) => !document.querySelector(`${sel}[data-state="open"]`), SLOT[c.k]);
        const focus = await page.evaluate(() => window.__c2.focus.map((f) => f.who));
        return { atClose, end, closed, focus };
    }
    if (c.id === "sheetpop") {
        await page.click('[data-testid="opensheet"]');
        await page.waitForSelector('[data-slot="sheet-content"][data-state="open"]', { timeout: 5000 });
        await sleep(700);
        await openByMouse(page, "pop");
        const sb = await page.locator('[data-testid="sheetaction"]').boundingBox();
        await page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2);
        await sleep(600);
        const a = await page.evaluate(() => ({
            pop: document.querySelector('[data-slot="popover-content"]')?.getAttribute("data-state") ?? "gone",
            sheet: document.querySelector('[data-slot="sheet-content"]')?.getAttribute("data-state") ?? "gone",
            presses: window.__c2.sheetPresses(),
        }));
        await openByMouse(page, "pop");
        await page.keyboard.press("Escape");
        await sleep(700);
        const b = await page.evaluate(() => ({
            pop: document.querySelector('[data-slot="popover-content"]')?.getAttribute("data-state") ?? "gone",
            sheet: document.querySelector('[data-slot="sheet-content"]')?.getAttribute("data-state") ?? "gone",
            inertSheet: !!document.querySelector('[data-slot="sheet-content"]')?.closest("[inert]"),
        }));
        const endFocus = await active(page);
        return { click: a, esc: b, endFocus };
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
                page.setDefaultTimeout(12000);
                await page.goto(`http://127.0.0.1:${port}/?rl=1&c3=1&${c.q}`);
                await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 30000 });
                const r = await Promise.race([run(page, c), sleep(30000).then(() => ({ hung: true }))]);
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
