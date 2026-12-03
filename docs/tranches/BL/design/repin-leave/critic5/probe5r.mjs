// probe5r.mjs (the round-5 critic): the builder's probe5.mjs with SCROLL_N=<n> setting the relay cell's scroll frame (default 4; the re-lay is at 2).
// probe5.mjs (repin-leave round 5): the round-4 critic's probe4.mjs, its page booted with
// ?rl=1&c3=1 (harness/r5/app, the critic's page with three more layouts), and four suites:
//
//   glide    open from the focused trigger (Enter), Escape; the trigger re-laid 30 px in the
//            leave's second frame and the surface reopened from it in the eighth (Enter on
//            the trigger; a click for the popovers). The plate's largest one-frame step
//            while it paints, and where it ends against its trigger. Green: no step over
//            12 px, and it ends within 2 px of where it stood against the trigger.
//   ctx      a ContextMenu opened by a contextmenu event while its button has focus,
//            ArrowDown, Escape, Enter 60 ms later. Where focus is on every frame of the
//            leave, under aria-hidden or not; what was picked. Green: focus never on body
//            or under aria-hidden in the leave, nothing picked, focus ends on the button.
//   dlgsel   a Select inside a modal Dialog, opened from its focused trigger, ArrowDown,
//            Escape. Every frame: focus, the trigger under aria-hidden, the page's field
//            (outside the Dialog) under aria-hidden. Green: no frame with focus under
//            aria-hidden, the field hidden on every frame and after, the Dialog still open.
//   vbox     a Popover placed against a box pinned to the screen's top (the consumer's
//            own), Escape, the page scrolled 120 px in the leave's second frame. Green:
//            the plate moves no more than its own 8 px exit on the screen.
//
//   node probe5.mjs <chromium|webkit> <port> <out.jsonl> <suite>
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
            if (suite === "glide") each(["pop-modal", "pop", "select", "menu-modal", "menu"], (id, q, k) => ({ id: `glide-${id}`, q, k }));
            if (suite === "ctx") list.push({ ...base, id: "ctx", q: "s=ctx", k: "menu" });
            if (suite === "dlgsel") list.push({ ...base, id: "dlgsel", q: "s=dlgselect", k: "select" });
            if (suite === "vbox") list.push({ ...base, id: "vbox", q: "s=vpop&flow=1", k: "pop", lay: "flow" });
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
        async ({ sel, sn }) => {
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
                    if (n === sn) window.scrollBy(0, 120);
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
        { sel: SLOT[c.k], sn: Number(process.env.SCROLL_N ?? 4) },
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

async function openByKey(page, k) {
    await page.focus('[data-testid="trigger"]');
    await page.keyboard.press("Enter");
    await page.waitForSelector(`${SLOT[k]}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
}

async function glide(page, c) {
    await openByKey(page, c.k);
    const frames = await page.evaluate(
        async ({ sel, pop }) => {
            const plate = document.querySelector(sel);
            const trig = document.querySelector('[data-testid="trigger"]');
            const read = (t) => ({
                t: Math.round(t),
                plate: Math.round(plate.getBoundingClientRect().top * 10) / 10,
                trig: Math.round(trig.getBoundingClientRect().top),
                op: Number(getComputedStyle(plate).opacity).toFixed(3),
                state: plate.getAttribute("data-state"),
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
                    if (n === 8) {
                        if (pop) trig.click();
                        else trig.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
                    }
                    if (!plate.isConnected || n > 48) return done();
                    requestAnimationFrame(() => {
                        rows.push(read(performance.now() - t0));
                        step();
                    });
                };
                step();
            });
            return rows;
        },
        { sel: SLOT[c.k], pop: c.k === "pop" },
    );
    const lit = frames.filter((f) => f.on && Number(f.op) > 0.005);
    let maxStep = 0;
    for (let i = 1; i < lit.length; i++) maxStep = Math.max(maxStep, Math.abs(lit[i].plate - lit[i - 1].plate));
    const off = (f) => f.plate - f.trig;
    const last = frames[frames.length - 1];
    const endOff = Math.round(Math.abs(off(last) - off(frames[0])) * 10) / 10;
    const reopened = last.state === "open";
    return { maxStep: Math.round(maxStep * 10) / 10, endOff, reopened, frames: frames.length, green: reopened && maxStep <= 12 && endOff <= 2, sample: frames.slice(0, 24) };
}

async function ctxmenu(page, c) {
    await page.focus('[data-testid="trigger"]');
    await page.evaluate(() => {
        const t = document.querySelector('[data-testid="trigger"]');
        const r = t.getBoundingClientRect();
        t.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2, clientX: r.x + 20, clientY: r.y + 10 }));
    });
    await page.waitForSelector(`${SLOT.menu}[data-state="open"]`, { timeout: 5000 });
    await sleep(350);
    await page.keyboard.press("ArrowDown");
    await sleep(80);
    const opened = await page.evaluate(() => document.activeElement?.getAttribute("role"));
    const run = page.evaluate(sampleLeave, SLOT.menu);
    await page.keyboard.press("Escape");
    await sleep(60);
    await page.keyboard.press("Enter");
    const rows = await run;
    await sleep(200);
    const end = await page.evaluate(() => {
        const a = document.activeElement;
        return { focus: a?.getAttribute("data-testid") ?? (a === document.body ? "body" : a?.tagName), picks: window.__c2.picks };
    });
    const live = rows.filter((r) => r.on);
    const bad = live.filter((r) => r.focus === "body" || (r.focus === "trigger" && r.hidden));
    return {
        opened,
        frames: live.length,
        bodyFrames: live.filter((r) => r.focus === "body").length,
        hiddenFocusFrames: live.filter((r) => r.focus === "trigger" && r.hidden).length,
        focusTrace: [...new Set(live.map((r) => `${r.focus}${r.hidden ? "/hidden" : ""}`))],
        end,
        green: bad.length === 0 && end.picks.length === 0 && end.focus === "trigger",
    };
}

async function dlgsel(page, c) {
    await page.click('[data-testid="opendlg"]');
    await page.waitForSelector('[role="dialog"][data-state="open"]', { timeout: 5000 });
    await sleep(400);
    await openByKey(page, "select");
    await page.keyboard.press("ArrowDown");
    await sleep(80);
    const run = page.evaluate(sampleLeave, SLOT.select);
    await page.keyboard.press("Escape");
    const rows = await run;
    await sleep(300);
    const end = await page.evaluate(() => {
        const a = document.activeElement;
        return {
            focus: a?.getAttribute("data-testid") ?? (a === document.body ? "body" : a?.tagName),
            fieldHidden: !!document.querySelector('[data-testid="field"]').closest('[aria-hidden="true"]'),
            dialogOpen: !!document.querySelector('[role="dialog"][data-state="open"]'),
        };
    });
    const live = rows.filter((r) => r.on);
    const hiddenFocus = live.filter((r) => r.focus === "trigger" && r.hidden).length;
    const fieldShown = live.filter((r) => !r.fieldHidden).length;
    return {
        frames: live.length,
        hiddenFocusFrames: hiddenFocus,
        fieldShownFrames: fieldShown,
        focusTrace: [...new Set(live.map((r) => `${r.focus}${r.hidden ? "/hidden" : ""}`))],
        end,
        green: hiddenFocus === 0 && fieldShown === 0 && end.fieldHidden && end.dialogOpen && end.focus === "trigger",
    };
}

async function vbox(page, c) {
    await page.evaluate(() => {
        const t = document.querySelector('[data-testid="trigger"]');
        window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 380);
    });
    await sleep(150);
    await openByMouse(page, c.k);
    const frames = await page.evaluate(
        async ({ sel }) => {
            const plate = document.querySelector(sel);
            const read = (t) => ({ t: Math.round(t), plate: Math.round(plate.getBoundingClientRect().top), op: Number(getComputedStyle(plate).opacity).toFixed(3), y: Math.round(window.scrollY), on: plate.isConnected });
            const rows = [read(0)];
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
        },
        { sel: SLOT[c.k] },
    );
    const lit = frames.filter((f) => f.on && Number(f.op) > 0.005);
    const drift = Math.max(0, ...lit.map((f) => Math.abs(f.plate - frames[0].plate)));
    return { drift, top0: frames[0].plate, scrolled: frames[frames.length - 1].y - frames[0].y, frames: frames.length, sample: frames.slice(0, 12) };
}

// Each frame until the plate has gone: focus, the trigger under aria-hidden, the field.
function sampleLeave(sel) {
    return new Promise((done) => {
        const plate = document.querySelector(sel);
        const trig = document.querySelector('[data-testid="trigger"]');
        const field = document.querySelector('[data-testid="field"]');
        const t0 = performance.now();
        const rows = [];
        const step = () => {
            const a = document.activeElement;
            rows.push({
                t: Math.round(performance.now() - t0),
                on: plate.isConnected,
                focus: a === trig ? "trigger" : a === document.body ? "body" : plate.contains(a) ? "plate" : "other",
                hidden: !!trig.closest('[aria-hidden="true"]'),
                fieldHidden: !!field?.closest('[aria-hidden="true"]'),
            });
            if (!plate.isConnected || performance.now() - t0 > 1200) return done(rows);
            requestAnimationFrame(step);
        };
        step();
    });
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
                await page.goto(`http://127.0.0.1:${port}/?rl=1&c3=1&${c.q}`);
                await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 30000 });
                const SUITE = { relay, glide, ctx: ctxmenu, dlgsel, vbox };
                const work = SUITE[suite] ? SUITE[suite](page, c) : ariahid(page, c, cdp);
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
