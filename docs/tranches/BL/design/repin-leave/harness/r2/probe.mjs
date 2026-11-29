// probe.mjs (round 2): the critic's copy of the round-1 probe (its `edge` suite and the
// right-side lazy sheet in `lf`), plus round 2's cells: `kbd` (the keyboard twin of the
// trigger tap at 60, 130 and 180 ms, the modal menu included), the page hidden from
// assistive tech per frame (`ah`), the frame the hide lifts at the close (`focus`), a
// Select opened from the modal popover's plate (`inner`), and a Dialog with motion off.
//
// probe.mjs — the repin-leave witnesses, read on every painted frame.
//
//   node probe.mjs <chromium|webkit> <port> <out.jsonl> <suite> [filter,...]
//
//   over   the same menus, tapped where the leaving menu's second item stood, at the
//          same delays. Read: the tap reaches the page and picks nothing.
//
// Suites:
//   tap    a Select (its sheet form at 390), a DropdownMenu (modal and not) and a modal
//          Popover: open by a tap on the trigger, close (Escape, or a tap above the
//          surface), then tap the trigger's place 60, 130 and 180 ms after the close. Read:
//          whether the surface reopened, whether the value (or a pick, or a page press)
//          changed, and what the tap's point hit.
//   press  a modal Popover: close, then tap the page's Press button 60, 130 and 180 ms
//          later; read whether the page took it.
//   move   a DropdownMenu whose trigger moves 30 px two frames into its fade; read the
//          plate's box on every frame of the fade.
//   lf     leave-finished on every surface: close (Escape, or a tap outside), read the
//          frame the event lands in against the last frame the content paints.
//   halo   a detented Sheet a site fades whole on its own clock; read the halo's painted
//          opacity against the plate's on every frame, and the plate's opacity across a
//          reduced-motion arrival the site layers a fade over.
//
// Every cell runs light and dark, normal and reduced motion. One browser per run, a new
// context per cell, each closed in finally. The frame sampler reads after each paint (a
// message posted from requestAnimationFrame), so a value a script writes in that frame's
// callbacks and a value a CSS transition computes for that frame are read alike.
//
// Under the guard: guarded [--exclusive webkit] --timeout 40 -- node probe.mjs ...
import { chromium, webkit, devices } from "playwright";
import { appendFileSync, writeFileSync } from "node:fs";

const [engine, port, out, suite, filter] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: engine !== "webkit" ? true : undefined, hasTouch: true, userAgent: UA };
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
// SCHEMES=dark MOTIONS=reduce reads one corner again (a run stopped part way).
const SCHEMES = process.env.SCHEMES ? process.env.SCHEMES.split(",") : ["light", "dark"];
const MOTIONS = process.env.MOTIONS ? process.env.MOTIONS.split(",") : ["no-preference", "reduce"];
const DELAYS = [60, 130, 180];

const SLOT = {
    select: '[data-slot="select-content"]',
    menu: '[data-slot="menu-content"]',
    mmenu: '[data-slot="menu-content"]',
    pop: '[data-slot="popover-content"]',
    dialog: '[data-slot="dialog-content"]',
    sheet: '[data-slot="sheet-content"]',
    dsheet: '[data-slot="sheet-content"]',
    halo: '[data-slot="sheet-content"]',
    tooltip: '[data-slot="tooltip-content"]',
    toast: '[data-slot="toast"]',
};

function cells() {
    const list = [];
    for (const scheme of SCHEMES)
        for (const motion of MOTIONS) {
            const base = { scheme, motion };
            if (suite === "tap") {
                for (const [s, q] of [["select", "s=select"], ["menu", "s=menu"], ["mmenu", "s=menu&modal=1"], ["pop", "s=pop"]])
                    for (const close of ["esc", "above"])
                        for (const delay of DELAYS) list.push({ ...base, id: `${s}-${close}-${delay}`, s, q, close, delay, device: "phone" });
            } else if (suite === "over") {
                // A tap on the leaving menu's own place, where its second item stood.
                for (const [s, q] of [["menu", "s=menu"], ["mmenu", "s=menu&modal=1"]])
                    for (const close of ["esc", "above"])
                        for (const delay of DELAYS) list.push({ ...base, id: `${s}-over-${close}-${delay}`, s, q, close, delay, device: "phone" });
            } else if (suite === "press") {
                for (const delay of DELAYS) list.push({ ...base, id: `pop-press-${delay}`, s: "pop", q: "s=pop", close: "esc", delay, device: "phone" });
            } else if (suite === "move") {
                list.push({ ...base, id: "move-esc", s: "menu", q: "s=menu&move=30", close: "esc", device: "phone" });
                list.push({ ...base, id: "move-pick", s: "menu", q: "s=menu&move=30", close: "pick", device: "phone" });
                list.push({ ...base, id: "move-desk", s: "menu", q: "s=menu&move=30", close: "esc", device: "desk" });
            } else if (suite === "lf") {
                for (const s of ["dialog", "sheet", "dsheet", "pop", "menu", "select"])
                    for (const close of ["esc", "tap"]) list.push({ ...base, id: `lf-${s}-${close}`, s, q: `s=${s}`, close, device: "phone" });
                for (const s of ["dialog", "sheet", "dsheet"])
                    for (const close of ["esc", "tap"]) list.push({ ...base, id: `lf-lazy${s}-${close}`, s, q: `s=${s}&lazy=1`, close, device: "phone" });
                list.push({ ...base, id: "lf-rsheet-esc", s: "sheet", q: "s=sheet&lazy=1&side=right", close: "esc", device: "phone" });
                list.push({ ...base, id: "lf-offsheet-esc", s: "sheet", q: "s=sheet&smotion=off", close: "esc", device: "phone" });
                list.push({ ...base, id: "lf-offsheet-tap", s: "sheet", q: "s=sheet&smotion=off", close: "tap", device: "phone" });
                list.push({ ...base, id: "lf-offdialog-esc", s: "dialog", q: "s=dialog&smotion=off", close: "esc", device: "phone" });
                list.push({ ...base, id: "lf-tooltip-esc", s: "tooltip", q: "s=tooltip", close: "esc", device: "desk" });
                list.push({ ...base, id: "lf-tooltip-leave", s: "tooltip", q: "s=tooltip", close: "leave", device: "desk" });
                list.push({ ...base, id: "lf-toast-dismiss", s: "toast", q: "s=toast", close: "dismiss", device: "desk" });
            } else if (suite === "edge") {
                const E = [
                    ["clickthru-pop-desk", "pop", "s=pop", "desk"],
                    ["clickthru-npop-desk", "pop", "s=pop&modal=0", "desk"],
                    ["clickthru-select-desk", "select", "s=select", "desk"],
                    ["clickthru-dialog-desk", "dialog", "s=dialog", "desk"],
                    ["clickthru-pop-phone", "pop", "s=pop", "phone"],
                    ["move-select-desk", "select", "s=select&move=30", "desk"],
                    ["move-pop-desk", "pop", "s=pop&move=30", "desk"],
                    ["move-pop-phone", "pop", "s=pop&move=30", "phone"],
                    ["move-npop-phone", "pop", "s=pop&modal=0&move=30", "phone"],
                    ["reopen-menu-phone", "menu", "s=menu&move=30", "phone"],
                    ["focus-pop-desk", "pop", "s=pop", "desk"],
                    ["scroll-pop-desk", "pop", "s=pop&tall=1", "desk"],
                    ["halobox-dsheet", "dsheet", "s=dsheet", "phone"],
                    ["halobox-sheet", "sheet", "s=sheet", "phone"],
                    ["halobox-rsheet", "sheet", "s=sheet&side=right", "desk"],
                    ["kbd-select-desk", "select", "s=select", "desk"],
                    ["kbd-menu-desk", "menu", "s=menu", "desk"],
                    ["kbd-pop-desk", "pop", "s=pop", "desk"],
                    ["inner-pop-desk", "pop", "s=pop&inner=1", "desk"],
                ];
                for (const [id, s, q, device] of E) list.push({ ...base, id, s, q, device, edge: id.split("-")[0] });
            } else if (suite === "kbd") {
                for (const [s, q] of [["select", "s=select"], ["menu", "s=menu"], ["mmenu", "s=menu&modal=1"], ["pop", "s=pop"]])
                    for (const delay of DELAYS) list.push({ ...base, id: `kbd-${s}-${delay}`, s, q, delay, device: "desk", kbd: true });
            } else if (suite === "kbdpick") {
                for (const [s, q] of [["select", "s=select"], ["menu", "s=menu"], ["mmenu", "s=menu&modal=1"]])
                    for (const key of ["Enter", "Space"]) list.push({ ...base, id: `kbdpick-${s}-${key}`, s, q, key, device: "desk", kbdpick: true });
            } else if (suite === "halo") {
                for (const fade of ["opacity", "prop"]) list.push({ ...base, id: `halo-${fade}`, s: "halo", q: `s=halo&fade=${fade}`, fade, device: "phone" });
            }
        }
    // A filter is one or more id fragments, comma separated; a cell runs when its id holds one.
    const parts = filter ? filter.split(",") : [];
    return parts.length ? list.filter((c) => parts.some((f) => c.id.includes(f))) : list;
}

/** Installed in the page: the post-paint frame sampler and the input log. */
function samplerInit(slot) {
    const w = window;
    w.__s = { frames: [], inputs: [], t0: 0, on: true };
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
        return o;
    };
    const box = (el) => {
        const r = el.getBoundingClientRect();
        const vw = innerWidth, vh = innerHeight;
        const vis = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        return { x: +r.left.toFixed(1), y: +r.top.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), vis: Math.round(vis) };
    };
    const ch = new MessageChannel();
    let frameT = 0;
    ch.port1.onmessage = () => {
        const el = document.querySelector(slot);
        const halo = document.querySelector('[data-slot="glass-graded-halo"]');
        const scrim = document.querySelector(".bg-overlay-scrim");
        const f = { t: +frameT.toFixed(1), n: w.__s.frames.length };
        if (el) {
            f.state = el.getAttribute("data-state");
            f.op = +eff(el).toFixed(4);
            Object.assign(f, box(el));
            f.pe = getComputedStyle(el).pointerEvents;
            const wrap = el.parentElement?.hasAttribute("data-reka-popper-content-wrapper") ? el.parentElement : null;
            if (wrap) f.wpe = getComputedStyle(wrap).pointerEvents;
        }
        if (halo) f.halo = +eff(halo).toFixed(4);
        if (scrim) f.scrim = +eff(scrim).toFixed(4);
        f.bodyPe = document.body.style.pointerEvents || "";
        const pg = document.querySelector(".rl-page");
        f.ah = pg ? !!pg.closest('[aria-hidden="true"]') : null;
        const a = document.activeElement;
        f.foc = a?.closest?.(slot) ? "plate" : a?.getAttribute?.("data-testid") ?? a?.tagName ?? "?";
        w.__s.frames.push(f);
        if (w.__s.on) requestAnimationFrame(raf);
    };
    const raf = (t) => {
        frameT = t;
        ch.port2.postMessage(0);
    };
    requestAnimationFrame(raf);
    const log = (kind) => (e) =>
        w.__s.inputs.push({ kind, t: +performance.now().toFixed(1), n: w.__s.frames.length, target: e.target?.closest?.("[data-slot]")?.getAttribute("data-slot") ?? e.target?.tagName ?? "?", pt: e.pointerType ?? "" });
    addEventListener("keydown", log("keydown"), true);
    addEventListener("pointerdown", log("pointerdown"), true);
    addEventListener("click", log("click"), true);
    document.addEventListener("leave-finished", (e) => w.__s.inputs.push({ kind: "leave-finished", detail: e.detail?.kind, t: +performance.now().toFixed(1), n: w.__s.frames.length }), true);
    document.addEventListener("after-leave", (e) => w.__s.inputs.push({ kind: "after-leave", on: e.target?.getAttribute?.("data-slot") ?? "?", t: +performance.now().toFixed(1), n: w.__s.frames.length, stack: w.__debugStack ? new Error().stack.split("\n").slice(2, 9).join(" | ") : undefined }), true);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** Wait in the page until `ms` have passed since the close was sent. */
const untilSince = (page, ms) =>
    page.evaluate((d) => new Promise((r) => { const go = () => (performance.now() - window.__s.t0 >= d ? r() : requestAnimationFrame(go)); go(); }), ms);

async function center(page, sel) {
    const b = await page.locator(sel).first().boundingBox();
    return b ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null;
}

async function openSurface(page, cell) {
    const trig = await center(page, '[data-testid="trigger"]');
    if (cell.s === "tooltip") {
        await page.mouse.move(trig.x, trig.y);
    } else if (cell.s === "toast") {
        await page.mouse.click(trig.x, trig.y);
    } else if (cell.device === "phone") await page.touchscreen.tap(trig.x, trig.y);
    else await page.mouse.click(trig.x, trig.y);
    await page.waitForSelector(`${SLOT[cell.s]}[data-state$="open"]`, { timeout: 4000 });
    await sleep(900);
    return trig;
}

async function closeSurface(page, cell) {
    await page.evaluate(() => (window.__s.t0 = performance.now()));
    const tap = (x, y) => (cell.device === "phone" ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    if (cell.close === "esc") return page.keyboard.press("Escape");
    if (cell.close === "leave") return page.mouse.move(700, 120);
    if (cell.close === "dismiss") return page.evaluate(() => window.__rl.dismiss());
    if (cell.close === "pick") {
        const item = await center(page, `${SLOT[cell.s]} [role="menuitem"]`);
        return tap(item.x, item.y);
    }
    // A tap above the surface (or, for a centred dialog, beside it on the scrim).
    const b = await page.locator(SLOT[cell.s]).first().boundingBox();
    const y = Math.max(6, b.y - 24);
    return tap(cell.device === "phone" ? 195 : 700, y);
}

async function runCell(browser, cell) {
    const ctx = await browser.newContext({ ...(cell.device === "phone" ? PHONE : DESK), colorScheme: cell.scheme, reducedMotion: cell.motion });
    try {
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?rl=1&${cell.q}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__rlReady === true, null, { timeout: 15000 });
        if (cell.scheme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
        await page.evaluate(samplerInit, SLOT[cell.s]);
        const res = { ...cell, engine };
        if (cell.edge) {
            Object.assign(res, await runEdge(page, cell), { errors });
            return res;
        }
        if (cell.kbd) {
            Object.assign(res, await runKbd(page, cell), { errors });
            return res;
        }
        if (cell.kbdpick) {
            Object.assign(res, await runKbdPick(page, cell), { errors });
            return res;
        }

        if (cell.s === "halo") {
            await openSurface(page, cell);
            await page.evaluate(() => (window.__s.t0 = performance.now()));
            await page.evaluate(() => window.__rl.siteFade(0, 240));
            await sleep(300);
            // The reduced-motion arrival a site layers its own short fade over.
            await page.keyboard.press("Escape");
            await sleep(1400);
            await page.evaluate(() => (window.__s.mark2 = window.__s.frames.length));
            const trig = await center(page, '[data-testid="trigger"]');
            await page.evaluate(() => (window.__rl.arrive = 140));
            await page.touchscreen.tap(trig.x, trig.y);
            await sleep(600);
        } else {
            const trig = await openSurface(page, cell);
            const item = suite === "over" ? await page.locator(`${SLOT[cell.s]} [role="menuitem"]`).nth(1).boundingBox() : null;
            await closeSurface(page, cell);
            if (cell.delay) {
                await untilSince(page, cell.delay);
                const p = suite === "press" ? await center(page, '[data-testid="press"]') : item ? { x: item.x + item.width / 2, y: item.y + item.height / 2 } : trig;
                res.hit = await page.evaluate(({ x, y }) => {
                    const el = document.elementFromPoint(x, y);
                    if (!el) return null;
                    if (el.hasAttribute("data-reka-popper-content-wrapper")) return "popper-wrapper";
                    return el.closest("[data-slot]")?.getAttribute("data-slot") ?? el.closest("[data-testid]")?.getAttribute("data-testid") ?? el.tagName;
                }, p);
                await page.touchscreen.tap(p.x, p.y);
                await sleep(900);
            } else await sleep(1600);
        }
        await page.evaluate(() => (window.__s.on = false));
        const data = await page.evaluate(() => ({ frames: window.__s.frames, inputs: window.__s.inputs, t0: window.__s.t0, mark2: window.__s.mark2, rl: window.__rl, value: document.querySelector('[data-testid="status"]')?.getAttribute("data-value") }));
        Object.assign(res, summarize(cell, data), { errors });
        res.raw = { inputs: data.inputs, frames: data.frames.filter((f) => f.t >= data.t0 - 50) };
        return res;
    } finally {
        await ctx.close();
    }
}

/** The reading per cell. */
function summarize(cell, d) {
    const close = d.inputs.find((i) => i.t >= d.t0 - 1 && ["keydown", "pointerdown"].includes(i.kind));
    const closeT = close ? close.t : d.t0;
    const after = d.frames.filter((f) => f.t >= closeT - 20);
    const out = {};
    const painted = (f) => f.op !== undefined && f.op > 0.005 && f.vis > 0;
    if (cell.delay) {
        const tap = d.inputs.filter((i) => i.kind === "pointerdown" && i.t > closeT + 5).pop();
        out.tapAt = tap ? +(tap.t - closeT).toFixed(0) : null;
        out.tapTarget = tap?.target;
        const last = d.frames[d.frames.length - 1];
        out.reopened = !!last && last.state === "open";
        out.value = d.value;
        out.picks = d.rl.picks.length;
        out.presses = d.rl.presses;
        out.bodyPeAtTap = tap ? (d.frames.find((f) => f.n >= tap.n) ?? {}).bodyPe : null;
        // Whether the close took: the surface's state in the last frame before the tap.
        out.stateAtTap = tap ? ([...d.frames].reverse().find((f) => f.n < tap.n) ?? {}).state ?? "gone" : null;
    }
    if (cell.suite === "move" || suite === "move") {
        const leaving = after.filter((f) => f.state === "closed" && painted(f));
        const xs = leaving.map((f) => f.x), ys = leaving.map((f) => f.y);
        out.leaveFrames = leaving.length;
        out.dx = xs.length ? +(Math.max(...xs) - Math.min(...xs)).toFixed(1) : null;
        out.dy = ys.length ? +(Math.max(...ys) - Math.min(...ys)).toFixed(1) : null;
    }
    if (suite === "lf") {
        const lf = d.inputs.find((i) => i.kind === "leave-finished" && i.t >= closeT);
        let lastPainted = null;
        for (const f of after) if (painted(f) && f.state !== "open" ) lastPainted = f;
        const gone = after.find((f) => f.op === undefined && f.t > closeT);
        out.lfAt = lf ? +(lf.t - closeT).toFixed(0) : null;
        out.lastPaintedAt = lastPainted ? +(lastPainted.t - closeT).toFixed(0) : null;
        out.lastPaintedOp = lastPainted ? lastPainted.op : null;
        out.goneAt = gone ? +(gone.t - closeT).toFixed(0) : null;
        // The frame the event lands in is the first frame sampled after it.
        out.lfFrameMinusLast = lf && lastPainted ? lf.n - lastPainted.n : null;
        // With motion off the last painted frame is still the open one.
        let lastAny = null;
        for (const f of after) if (painted(f)) lastAny = f;
        out.lfFrameMinusLastAny = lf && lastAny ? lf.n - lastAny.n : null;
        const lfFrame = lf ? d.frames.find((f) => f.n === lf.n) : null;
        out.opAtLf = lfFrame ? lfFrame.op ?? 0 : null;
        out.afterLeaveAt = d.inputs.filter((i) => i.kind === "after-leave" && i.t >= closeT).map((i) => `${+(i.t - closeT).toFixed(0)}:${i.on}`);
    }
    if (suite === "halo") {
        const fadeFrames = d.frames.filter((f) => f.t >= d.t0 && f.halo !== undefined && f.op !== undefined).slice(0, 30);
        out.maxHaloMinusPlate = fadeFrames.length ? +Math.max(...fadeFrames.map((f) => Math.abs(f.halo - f.op))).toFixed(3) : null;
        out.endPlate = fadeFrames.length ? fadeFrames[fadeFrames.length - 1].op : null;
        out.endHalo = fadeFrames.length ? fadeFrames[fadeFrames.length - 1].halo : null;
        const arr = d.frames.slice(d.mark2 ?? 0).filter((f) => f.op !== undefined).map((f) => f.op);
        let dip = 0, peak = 0;
        for (const o of arr) {
            peak = Math.max(peak, o);
            dip = Math.max(dip, peak - o);
        }
        out.arrivalDip = +dip.toFixed(3);
        out.arrival = arr.slice(0, 24);
    }
    return out;
}


/** The critic's edge cells: one flow per kind, each returning its own reading. */
async function runEdge(page, cell) {
    const out = {};
    const click = (x, y) => (cell.device === "phone" ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    const frames = () => page.evaluate(() => window.__s.frames);
    const stateOf = (sel) => page.evaluate((q) => document.querySelector(q)?.getAttribute("data-state") ?? "gone", sel);
    if (cell.edge === "clickthru") {
        // A press on the page while the surface is open: the dismissal takes it (fourier's
        // Filters popover: "the outside press is taken by the dismissal").
        await openSurface(page, cell);
        const p = await center(page, '[data-testid="press"]');
        out.hitOpen = await page.evaluate(({ x, y }) => {
            const el = document.elementFromPoint(x, y);
            return el?.closest("[data-slot]")?.getAttribute("data-slot") ?? el?.closest("[data-testid]")?.getAttribute("data-testid") ?? el?.tagName;
        }, p);
        await page.evaluate(() => (window.__s.t0 = performance.now()));
        await click(p.x, p.y);
        await sleep(1000);
        out.presses = await page.evaluate(() => window.__rl.presses);
        out.picks = await page.evaluate(() => window.__rl.picks.length);
        out.after = await stateOf(SLOTQ[cell.s]);
        return out;
    }
    if (cell.edge === "move") {
        await openSurface(page, cell);
        await closeSurface(page, { ...cell, close: "esc" });
        await sleep(1400);
        const fr = (await frames()).filter((f) => f.t >= (0));
        const leaving = fr.filter((f) => f.state === "closed" && f.op > 0.005 && f.vis > 0);
        const xs = leaving.map((f) => f.x);
        out.leaveFrames = leaving.length;
        out.dx = xs.length ? +(Math.max(...xs) - Math.min(...xs)).toFixed(1) : null;
        out.shifted = await page.evaluate(() => getComputedStyle(document.querySelector(".rl-stage")).translate);
        return out;
    }
    if (cell.edge === "reopen") {
        // The trigger moves 30 px two frames into the fade; a tap on its new place 130 ms
        // after the close reopens the menu. Read the plate's largest step between two
        // painted frames from the close on.
        await openSurface(page, cell);
        await closeSurface(page, { ...cell, close: "esc" });
        await untilSince(page, 130);
        const trig = await center(page, '[data-testid="trigger"]');
        await page.touchscreen.tap(trig.x, trig.y);
        await sleep(1200);
        const fr = (await frames()).filter((f) => f.op !== undefined && f.op > 0.005 && f.vis > 0);
        let step = 0, at = null;
        for (let i = 1; i < fr.length; i++) {
            if (fr[i].n !== fr[i - 1].n + 1) continue;
            const d = Math.abs(fr[i].x - fr[i - 1].x);
            if (d > step) { step = d; at = { n: fr[i].n, state: fr[i].state, op: fr[i].op, from: fr[i - 1].x, to: fr[i].x }; }
        }
        out.maxStep = +step.toFixed(1);
        out.stepAt = at;
        out.reopened = (await stateOf(SLOTQ.menu)) === "open";
        return out;
    }
    if (cell.edge === "focus") {
        // Keyboard: open from the focused trigger, Tab and Shift+Tab around, read where
        // focus is each time; read whether the page is hidden from assistive tech; Escape
        // and read where focus lands.
        await page.locator('[data-testid="trigger"]').focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOTQ.pop}[data-state="open"]`, { timeout: 4000 });
        await sleep(700);
        const inside = () => page.evaluate((q) => !!document.querySelector(q)?.contains(document.activeElement), SLOTQ.pop);
        out.atOpen = await inside();
        out.pageHidden = await page.evaluate(() => {
            const pg = document.querySelector(".rl-page");
            return !!pg?.closest('[aria-hidden="true"], [inert]');
        });
        const tabs = [];
        for (let i = 0; i < 5; i++) { await page.keyboard.press("Tab"); tabs.push(await inside()); }
        for (let i = 0; i < 5; i++) { await page.keyboard.press("Shift+Tab"); tabs.push(await inside()); }
        out.tabsInside = tabs.filter(Boolean).length + "/" + tabs.length;
        // A focus moved by script to the page: it goes back into the plate.
        await page.evaluate(() => document.querySelector('[data-testid="press"]').focus());
        await sleep(50);
        out.scriptFocusHeld = await inside();
        const n0 = await page.evaluate(() => window.__s.frames.length);
        await page.keyboard.press("Escape");
        await sleep(80);
        out.focusAfterClose = await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.tagName);
        out.pageHiddenAfterClose = await page.evaluate(() => !!document.querySelector(".rl-page")?.closest('[aria-hidden="true"], [inert]'));
        await sleep(600);
        const fr = (await frames()).filter((f) => f.n >= n0);
        const off = fr.find((f) => f.ah === false);
        // 1 is the first frame painted after the Escape.
        out.ahOffFrame = off ? off.n - n0 : null;
        out.ahWhileLeaving = fr.filter((f) => f.state === "closed" && f.ah).length;
        return out;
    }
    if (cell.edge === "inner") {
        // A Select opened from the modal popover's plate, by the keyboard: it is not hidden,
        // focus goes into it, its pick lands, and the page is shown again at the close.
        await page.locator('[data-testid="trigger"]').focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOTQ.pop}[data-state="open"]`, { timeout: 4000 });
        await sleep(600);
        await page.locator('[data-testid="inner-trigger"]').focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector('[data-slot="select-content"][data-state="open"]', { timeout: 4000 });
        await sleep(600);
        Object.assign(out, await page.evaluate(() => {
            const list = document.querySelector('[data-slot="select-content"]');
            return {
                listHidden: !!list?.closest('[aria-hidden="true"], [inert]'),
                focusInList: !!list?.contains(document.activeElement),
                pageHidden: !!document.querySelector(".rl-page")?.closest('[aria-hidden="true"]'),
            };
        }));
        await page.keyboard.press("ArrowDown");
        await sleep(120);
        await page.keyboard.press("Enter");
        await sleep(700);
        out.innerValue = await page.evaluate(() => document.querySelector('[data-testid="inner-trigger"]')?.textContent?.trim());
        out.popAfterPick = await stateOf(SLOTQ.pop);
        out.focusAfterPick = await page.evaluate((q) => (document.querySelector(q)?.contains(document.activeElement) ? "in-plate" : document.activeElement?.tagName), SLOTQ.pop);
        await page.keyboard.press("Escape");
        await sleep(700);
        out.popAfterEsc = await stateOf(SLOTQ.pop);
        out.pageHiddenAfter = await page.evaluate(() => !!document.querySelector(".rl-page")?.closest('[aria-hidden="true"]'));
        out.anyHiddenAfter = await page.evaluate(() => [...document.body.children].filter((n) => n.getAttribute("aria-hidden") === "true").map((n) => n.getAttribute("data-slot") ?? n.id ?? n.tagName));
        return out;
    }
    if (cell.edge === "scroll") {
        await openSurface(page, cell);
        await page.mouse.move(700, 300);
        await page.mouse.wheel(0, 400);
        await sleep(300);
        out.scrollOpen = await page.evaluate(() => scrollY);
        await page.keyboard.press("Escape");
        await sleep(40);
        await page.mouse.wheel(0, 400);
        await sleep(120);
        out.scrollLeaving = await page.evaluate(() => scrollY);
        out.stateWhileScrolling = await stateOf(SLOTQ.pop);
        await sleep(900);
        out.rootOverflowAfter = await page.evaluate(() => document.documentElement.style.overflow);
        return out;
    }
    if (cell.edge === "halobox") {
        await openSurface(page, cell);
        await sleep(400);
        Object.assign(out, await page.evaluate(() => {
            const plate = document.querySelector('[data-slot="sheet-content"]');
            const halo = document.querySelector('[data-slot="glass-graded-halo"]');
            if (!plate || !halo) return { missing: !plate ? "plate" : "halo" };
            const a = plate.getBoundingClientRect(), b = halo.getBoundingClientRect();
            const d = Math.max(Math.abs(a.left - b.left), Math.abs(a.top - b.top), Math.abs(a.right - b.right), Math.abs(a.bottom - b.bottom));
            return {
                plate: [a.left, a.top, a.width, a.height].map((v) => +v.toFixed(1)),
                halo: [b.left, b.top, b.width, b.height].map((v) => +v.toFixed(1)),
                boxDiff: +d.toFixed(1),
                haloBackdrop: getComputedStyle(halo).backdropFilter,
                parent: plate.parentElement?.getAttribute("data-slot") ?? plate.parentElement?.tagName,
                plateOp: getComputedStyle(plate).opacity,
                haloOp: getComputedStyle(halo).opacity,
            };
        }));
        return out;
    }
    if (cell.edge === "kbd") {
        // The keyboard twin of the trigger tap: open from the focused trigger, move the
        // highlight one row, Escape, then Enter 60 ms later. Read where focus sits during
        // the leave and whether the Enter picked a row or reopened the surface.
        await page.locator('[data-testid="trigger"]').focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${SLOTQ[cell.s]}[data-state="open"]`, { timeout: 4000 });
        await sleep(700);
        await page.keyboard.press("ArrowDown");
        await sleep(150);
        await page.evaluate(() => (window.__s.t0 = performance.now()));
        await page.keyboard.press("Escape");
        await untilSince(page, 30);
        out.focusLeaving = await page.evaluate((q) => {
            const a = document.activeElement;
            const inPlate = !!document.querySelector(q)?.contains(a);
            return (inPlate ? "in-plate:" : "") + (a?.getAttribute("data-testid") ?? a?.getAttribute("role") ?? a?.tagName);
        }, SLOTQ[cell.s]);
        await untilSince(page, 60);
        await page.keyboard.press("Enter");
        await sleep(900);
        out.value = await page.evaluate(() => document.querySelector('[data-testid="status"]')?.getAttribute("data-value"));
        out.picks = await page.evaluate(() => window.__rl.picks.slice());
        out.after = await stateOf(SLOTQ[cell.s]);
        return out;
    }
    return { error: "unknown edge " + cell.edge };
}
const SLOTQ = SLOT;

/** A pick from the keyboard: open from the focused trigger, move one row, pick it with
 *  Enter or Space. Read that it picked once, that the surface did not open again under the
 *  key that picked, and where focus went. */
async function runKbdPick(page, cell) {
    const out = {};
    const q = SLOT[cell.s];
    await page.locator('[data-testid="trigger"]').focus();
    await page.keyboard.press("Enter");
    await page.waitForSelector(`${q}[data-state="open"]`, { timeout: 4000 });
    await sleep(700);
    await page.keyboard.press("ArrowDown");
    await sleep(150);
    await page.evaluate(() => (window.__s.t0 = performance.now()));
    await page.keyboard.press(cell.key === "Space" ? " " : "Enter");
    await sleep(900);
    const fr = await page.evaluate(() => window.__s.frames.filter((f) => f.t >= window.__s.t0));
    const closedAt = fr.findIndex((f) => f.state !== "open");
    out.closedFrame = closedAt;
    out.reopenedAny = closedAt >= 0 && fr.slice(closedAt).some((f) => f.state === "open");
    out.after = await page.evaluate((sel) => document.querySelector(sel)?.getAttribute("data-state") ?? "gone", q);
    out.value = await page.evaluate(() => document.querySelector('[data-testid="status"]')?.getAttribute("data-value"));
    out.picks = await page.evaluate(() => window.__rl.picks.slice());
    out.focus = await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.tagName);
    return out;
}

/** Round 2's keyboard twin of the trigger tap: open from the focused trigger, move the
 *  highlight one row, Escape, then Enter `delay` ms after the Escape. Read where focus sits
 *  during the leave, whether the content is inert, what the Enter did, and where focus is
 *  once the surface reopened. */
async function runKbd(page, cell) {
    const out = {};
    const q = SLOT[cell.s];
    const where = () => page.evaluate((sel) => {
        const a = document.activeElement;
        if (document.querySelector(sel)?.contains(a)) return "in-plate:" + (a.getAttribute("role") ?? a.tagName);
        return a?.getAttribute("data-testid") ?? a?.tagName;
    }, q);
    await page.locator('[data-testid="trigger"]').focus();
    await page.keyboard.press("Enter");
    await page.waitForSelector(`${q}[data-state="open"]`, { timeout: 4000 });
    await sleep(700);
    await page.keyboard.press("ArrowDown");
    await sleep(150);
    out.focusOpen = await where();
    await page.evaluate(() => (window.__s.t0 = performance.now()));
    await page.keyboard.press("Escape");
    await untilSince(page, 30);
    out.focusLeaving = await where();
    out.inertLeaving = await page.evaluate((sel) => document.querySelector(sel)?.hasAttribute("inert") ?? null, q);
    await untilSince(page, cell.delay);
    out.stateAtKey = await page.evaluate((sel) => document.querySelector(sel)?.getAttribute("data-state") ?? "gone", q);
    out.keyAt = await page.evaluate(() => Math.round(performance.now() - window.__s.t0));
    await page.keyboard.press("Enter");
    await sleep(150);
    out.reopened = (await page.evaluate((sel) => document.querySelector(sel)?.getAttribute("data-state"), q)) === "open";
    out.focusReopen = await where();
    await sleep(700);
    out.value = await page.evaluate(() => document.querySelector('[data-testid="status"]')?.getAttribute("data-value"));
    out.picks = await page.evaluate(() => window.__rl.picks.slice());
    out.after = await page.evaluate((sel) => document.querySelector(sel)?.getAttribute("data-state") ?? "gone", q);
    return out;
}

const browserType = engine === "webkit" ? webkit : chromium;
const browser = await browserType.launch({ headless: true });
writeFileSync(out, "");
try {
    for (const cell of cells()) {
        let res;
        const began = Date.now();
        try {
            // A cell that hangs (WebKit under load) is recorded and the run goes on.
            let timer;
            const bound = Number(process.env.HANG_MS ?? 60000);
            const hang = new Promise((_, no) => (timer = setTimeout(() => no(new Error(`the cell hung past ${bound / 1000} s`)), bound)));
            res = await Promise.race([runCell(browser, cell), hang]).finally(() => clearTimeout(timer));
        } catch (e) {
            res = { ...cell, engine, error: String(e).slice(0, 300) };
        }
        res.ms = Date.now() - began;
        appendFileSync(out, JSON.stringify(res) + "\n");
        const { raw, ...brief } = res;
        console.log(JSON.stringify(brief));
    }
} finally {
    await browser.close();
}
