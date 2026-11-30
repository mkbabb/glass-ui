// probe4.mjs (round-4 critic): two suites the record does not read.
//
//   node probe4.mjs <chromium|webkit> <port> <out.jsonl> <suite>
//
//   relay    a trigger re-laid 30 px in the leave's second frame, then the page scrolled
//            120 px in its fourth: the plate must not take the re-lay.
//              relay-dock-*: the trigger in a fixed bar (a dock); the plate's travel on the
//                            screen, against its first frame.
//              relay-flow-*: the trigger in the page; the plate's travel against the page
//                            (its top plus the page's scroll), against its first frame.
//            The popovers' own exit is 8 px.
//   ariahid  open from the focused trigger (Enter), ArrowDown, Escape (or, -pick, open with
//            the mouse and click the second row); on every frame until the plate has gone,
//            whether focus is on the trigger and the trigger sits under aria-hidden="true".
//            In Chromium, 50 ms after the close, the focused node's accessibility record
//            (CDP Accessibility.getPartialAXTree): ignored or not, and why.
//
// SKIP=<id,...> leaves cells out; ONLY=<fragment,...> keeps the matching ones.
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite] = process.argv.slice(2);
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true };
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

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS) {
            const base = { scheme, motion };
            const each = (ids, f) => SURF.filter(([i]) => ids.includes(i)).forEach(([id, q, k]) => list.push({ ...base, ...f(id, q, k) }));
            if (suite === "relay") {
                each(["pop-modal", "pop", "select", "menu"], (id, q, k) => ({ id: `relay-dock-${id}`, q: q + "&flow=1&dock=1", k, lay: "dock" }));
                each(["pop-modal", "pop", "select", "menu"], (id, q, k) => ({ id: `relay-flow-${id}`, q: q + "&flow=1", k, lay: "flow" }));
            }
            if (suite === "ariahid") {
                each(["select", "menu-modal", "pop-modal", "menu"], (id, q, k) => ({ id: `ariahid-${id}`, q, k }));
                list.push({ ...base, id: "ariahid-select-phone", q: "s=select&phone=1", k: "select", phone: true });
                list.push({ ...base, id: "ariahid-pick-menu-modal", q: "s=menu&modal=1", k: "menu", pick: true });
            }
        }
    const SKIP = process.env.SKIP ? process.env.SKIP.split(",") : [];
    return list.filter((c) => (!ONLY || ONLY.some((o) => c.id.includes(o))) && !SKIP.includes(c.id));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openByMouse(page, k) {
    const tb = await page.locator('[data-testid="trigger"]').boundingBox();
    await page.mouse.click(tb.x + tb.width / 2, tb.y + tb.height / 2);
    await page.waitForSelector(`${SLOT[k]}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
}

async function relay(page, c) {
    if (c.lay === "dock") await page.evaluate(() => window.scrollTo(0, 300));
    else
        await page.evaluate(() => {
            const t = document.querySelector('[data-testid="trigger"]');
            window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 380);
        });
    await sleep(150);
    await openByMouse(page, c.k);
    const frames = await page.evaluate(
        async ({ sel }) => {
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
            const rows = [read(0)];
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
            const t0 = performance.now();
            let n = 0;
            await new Promise((done) => {
                const step = () => {
                    n += 1;
                    if (n === 2) trig.style.translate = "0 30px";
                    if (n === 4) window.scrollBy(0, 120);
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
        { sel: SLOT[c.k] },
    );
    const lit = frames.filter((f) => f.on && Number(f.op) > 0.005);
    const f0 = frames[0];
    // dock: on the screen; flow: against the page.
    const at = (f) => (c.lay === "dock" ? f.plate : f.plate + f.y);
    const drift = Math.max(0, ...lit.map((f) => Math.abs(at(f) - at(f0))));
    const trigMoved = Math.max(0, ...frames.map((f) => Math.abs(f.trig - f0.trig)));
    const scrolled = frames[frames.length - 1].y - f0.y;
    return { drift, trigMoved, scrolled, frames: frames.length, lit: lit.length, sample: frames.slice(0, 12) };
}

async function ariahid(page, c, cdp) {
    if (c.pick) await openByMouse(page, c.k);
    else {
        await page.focus('[data-testid="trigger"]');
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOT[c.k]}[data-state="open"]`, { timeout: 5000 });
        await sleep(350);
        await page.keyboard.press("ArrowDown");
        await sleep(80);
    }
    const sampler = (sel) =>
        new Promise((done) => {
            const plate = document.querySelector(sel);
            const trig = document.querySelector('[data-testid="trigger"]');
            const t0 = performance.now();
            const rows = [];
            const step = () => {
                const a = document.activeElement;
                rows.push({
                    t: Math.round(performance.now() - t0),
                    on: plate.isConnected,
                    focus: a === trig ? "trigger" : a === document.body ? "body" : plate.contains(a) ? "plate" : "other",
                    hidden: !!trig.closest('[aria-hidden="true"]'),
                    inertTrig: !!trig.closest("[inert]"),
                });
                if (!plate.isConnected || performance.now() - t0 > 1200) return done(rows);
                requestAnimationFrame(step);
            };
            step();
        });
    let closeAt;
    if (c.pick) {
        const rb = await page.locator(`${SLOT[c.k]} [role="menuitem"]`).nth(1).boundingBox();
        const run = page.evaluate(sampler, SLOT[c.k]);
        await page.mouse.click(rb.x + rb.width / 2, rb.y + rb.height / 2);
        closeAt = run;
    } else {
        await page.keyboard.press("Escape");
        closeAt = page.evaluate(sampler, SLOT[c.k]);
    }
    let ax = null;
    if (cdp) {
        await sleep(50);
        try {
            const { result } = await cdp.send("Runtime.evaluate", { expression: "document.activeElement" });
            const who = await cdp.send("Runtime.callFunctionOn", {
                objectId: result.objectId,
                functionDeclaration: "function(){return this.getAttribute('data-testid') || this.tagName + ':' + (this.getAttribute('role')||'')}",
                returnByValue: true,
            });
            const tree = await cdp.send("Accessibility.getPartialAXTree", { objectId: result.objectId, fetchRelatives: false });
            const n = tree.nodes[0] ?? {};
            ax = {
                who: who.result.value,
                ignored: n.ignored ?? null,
                reasons: (n.ignoredReasons ?? []).map((r) => r.name),
                role: n.role?.value ?? null,
                name: n.name?.value ?? null,
            };
        } catch (e) {
            ax = { error: String(e).slice(0, 200) };
        }
    }
    const rows = await closeAt;
    const live = rows.filter((r) => r.on);
    const hiddenFocus = live.filter((r) => r.focus === "trigger" && r.hidden);
    return {
        frames: live.length,
        hiddenFocusFrames: hiddenFocus.length,
        hiddenFocusMs: hiddenFocus.length ? hiddenFocus[hiddenFocus.length - 1].t - hiddenFocus[0].t : 0,
        focusTrace: [...new Set(live.map((r) => `${r.focus}${r.hidden ? "/hidden" : ""}`))],
        endFocus: rows[rows.length - 1]?.focus,
        ax,
        green: hiddenFocus.length === 0,
    };
}

async function main() {
    const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
    writeFileSync(out, "");
    try {
        for (const c of cells()) {
            const dev = c.phone ? { ...PHONE, isMobile: engine !== "webkit" ? true : undefined } : DESK;
            const ctx = await browser.newContext({ ...dev, colorScheme: c.scheme, reducedMotion: c.motion });
            try {
                const page = await ctx.newPage();
                page.setDefaultTimeout(12000);
                let cdp = null;
                if (engine === "chromium" && suite === "ariahid") {
                    cdp = await ctx.newCDPSession(page);
                    await cdp.send("Accessibility.enable");
                }
                await page.goto(`http://127.0.0.1:${port}/?rl=1&${c.q}`);
                await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 30000 });
                const work = suite === "relay" ? relay(page, c) : ariahid(page, c, cdp);
                const r = await Promise.race([work, sleep(30000).then(() => ({ hung: true }))]);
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
