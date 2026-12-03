// crit-probe.mjs: critic round 1's own cells on the critic page (?crit=1).
//
//   node crit-probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell and variant, each closed in finally.
// Cells:
//   ink       M-8: the still field's computed node and edge strokes in a host that sets
//             `color` (atlas's StoryGround) and in a bare host, and the live lattice's
//             edge alpha token
//   expand    M-11: the label's painted box (its rect through the panel's transform) and
//             the panel's opacity in the frame before the open and on the open's first
//             frames; on the close's last frames in the layer and the first frame after
//   rmswitch  M-11: open with motion, switch Reduce Motion on while open, then close: the
//             panel's box and opacity per frame
//   swipe     M-9 (Chromium 390, CDP touch): a vertical swipe that starts on each dock's
//             run, and how far the page scrolled
//   fold      M-9: every element in the plain dock whose computed overflow makes a scroll
//             container, in the folded posture
//   pagerkey  M-25 (390): a long press on the last dot (CDP touch in Chromium; pointer
//             events with no click in WebKit, as iOS sends none after a long press), then
//             Enter on the second dot
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["ink", "expand", "rmswitch", "swipe", "fold", "pagerkey"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function contextOptions(vp, scheme, motion) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 } };
    return { ...base, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA };
}
async function open(page, s) {
    await page.goto(`http://127.0.0.1:${port}/?crit=1&s=${s}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__critReady === true, null, { timeout: 20000 });
    await sleep(300);
}
async function sampleFrames(page, ms, fnSrc) {
    return page.evaluate(({ ms, fnSrc }) => new Promise((resolve) => {
        const fn = new Function(`return (${fnSrc})()`);
        const frames = [];
        const t0 = performance.now();
        const tick = () => {
            const t = performance.now() - t0;
            frames.push({ t: Math.round(t), ...fn() });
            if (t < ms) requestAnimationFrame(tick); else resolve(frames);
        };
        requestAnimationFrame(tick);
    }), { ms, fnSrc });
}
const PANEL = `() => {
    const root = document.querySelector('.expandable-container');
    const panel = root && root.querySelector(':scope > [data-part="panel"]');
    const label = document.querySelector('[data-k="label"]');
    const r = panel ? panel.getBoundingClientRect() : null;
    const l = label ? label.getBoundingClientRect() : null;
    return {
        state: root ? root.getAttribute('data-state') : null,
        phase: root ? root.getAttribute('data-phase') : null,
        op: panel ? Number(getComputedStyle(panel).opacity).toFixed(2) : null,
        panel: r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
        label: l && [Math.round(l.x), Math.round(l.y), Math.round(l.width * 10) / 10, Math.round(l.height * 10) / 10],
    };
}`;
const scrollers = `() => {
    const dock = document.querySelector('[data-k="plain"] .glass-dock');
    if (!dock) return { dock: false };
    const list = [];
    for (const el of [dock, ...dock.querySelectorAll('*')]) {
        const cs = getComputedStyle(el);
        const sc = (v) => v === 'auto' || v === 'scroll' || v === 'hidden';
        if (!(sc(cs.overflowX) || sc(cs.overflowY))) continue;
        const r = el.getBoundingClientRect();
        list.push(((el.className && el.className.baseVal === undefined ? el.className : el.tagName) + ' ' + cs.overflowX + '/' + cs.overflowY + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)).slice(0, 110));
    }
    return { dock: true, expanded: dock.classList.contains('expanded'), collapsed: dock.classList.contains('collapsed'), dataRun: dock.getAttribute('data-run'), scrollers: list };
}`;

const cells = {
    async ink(page) {
        await open(page, "ink");
        await sleep(400);
        return page.evaluate(() => {
            const read = (k) => {
                const host = document.querySelector(`[data-k="${k}"]`);
                const svg = host && host.querySelector("svg");
                if (!svg) return null;
                const n = svg.querySelector(".still-constellation__nodes");
                const e = [...svg.querySelectorAll(".still-constellation__edges")];
                return {
                    hostColor: getComputedStyle(host).color,
                    nodeStroke: getComputedStyle(n).stroke,
                    edgeStroke: getComputedStyle(e[0]).stroke,
                    edgeOpacity: e.map((p) => Number(p.getAttribute("stroke-opacity")).toFixed(3)),
                };
            };
            const root = getComputedStyle(document.documentElement);
            const current = read("current");
            return {
                hasStill: window.__crit.hasStill,
                current,
                bare: read("bare"),
                tokens: {
                    node: root.getPropertyValue("--constellation-node").trim(),
                    line: root.getPropertyValue("--constellation-line").trim(),
                    edgeAlpha: root.getPropertyValue("--constellation-edge-alpha").trim(),
                },
                inkFollowsHost: current ? current.nodeStroke === current.hostColor && current.edgeStroke === current.hostColor : null,
            };
        });
    },

    async expand(page) {
        await open(page, "expand");
        const before = await page.evaluate(`(${PANEL})()`);
        await page.evaluate(() => window.__crit.setOpen(true));
        const opening = await sampleFrames(page, 700, PANEL);
        await sleep(300);
        await page.evaluate(() => window.__crit.setOpen(false));
        const closing = await sampleFrames(page, 700, PANEL);
        await sleep(200);
        const firstIn = opening.find((f) => f.state === "expanded");
        const lastIn = [...closing].reverse().find((f) => f.state === "expanded");
        const firstBack = closing.find((f, i) => i > 0 && f.state === "collapsed" && closing[i - 1].state === "expanded");
        const ratio = (a, b) => (a && b && a.label && b.label ? Math.round((b.label[3] / a.label[3]) * 1000) / 1000 : null);
        return {
            before,
            firstIn,
            openStep: ratio(before, firstIn),
            lastIn,
            firstBack,
            closeStep: ratio(lastIn, firstBack),
            settles: await page.evaluate(() => window.__crit.settles),
            opening: opening.slice(0, 8),
            closingTail: closing.filter((f) => f.state === "expanded").slice(-4).concat(firstBack ? [firstBack] : []),
        };
    },

    async rmswitch(page) {
        await open(page, "expand");
        await page.evaluate(() => window.__crit.setOpen(true));
        await sleep(900);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await sleep(100);
        const rest = await page.evaluate(`(${PANEL})()`);
        await page.evaluate(() => window.__crit.setOpen(false));
        const closing = await sampleFrames(page, 500, PANEL);
        const inLayer = closing.filter((f) => f.state === "expanded");
        return { rest, closing: inLayer.slice(0, 10), frames: inLayer.length, settles: await page.evaluate(() => window.__crit.settles) };
    },

    async swipe(page, { vp, cdp }) {
        if (vp !== "390" || !cdp) return { skipped: "CDP touch at 390 only" };
        await open(page, "swipe");
        await sleep(800);
        const out = {};
        for (const k of ["plain", "scroll"]) {
            await page.evaluate(() => window.scrollTo(0, 0));
            await sleep(300);
            const r = await page.evaluate((k) => {
                const run = document.querySelector(`[data-k="${k}"] .dock-run`);
                const b = run.getBoundingClientRect();
                const cs = getComputedStyle(run);
                return { x: b.x + b.width / 2, y: b.y + b.height / 2, touchAction: cs.touchAction, overflow: cs.overflowX + "/" + cs.overflowY, fits: run.closest(".glass-dock").hasAttribute("data-run-fits") };
            }, k);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: r.x, y: r.y }] });
            for (let i = 1; i <= 10; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: r.x, y: r.y - 20 * i }] });
                await sleep(16);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(700);
            out[k] = { ...r, scrolledY: await page.evaluate(() => Math.round(window.scrollY)) };
        }
        return out;
    },

    async fold(page) {
        await open(page, "fold");
        await sleep(800);
        return page.evaluate(`(${scrollers})()`);
    },

    async pagerkey(page, { vp, cdp }) {
        if (vp !== "390") return { skipped: "a long press is a touch" };
        await open(page, "pager");
        await page.evaluate(() => {
            window.__crit.clicks = 0;
            document.querySelector('[data-k="pager"]').addEventListener("click", () => (window.__crit.clicks += 1), true);
        });
        const dots = page.locator('[data-slot="pager-dot"]');
        const last = await dots.nth(4).boundingBox();
        const lx = last.x + last.width / 2;
        const ly = last.y + last.height / 2;
        let by;
        if (cdp) {
            by = "cdp-touch";
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: lx, y: ly }] });
            await sleep(800);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            by = "dispatched-pointer-touch, no click";
            await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch", isPrimary: true, clientX: x, clientY: y, button: 0, buttons: 1 }));
            }, { x: lx, y: ly });
            await sleep(800);
            await page.evaluate(({ x, y }) => {
                const el = document.elementFromPoint(x, y);
                el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerType: "touch", isPrimary: true, clientX: x, clientY: y, button: 0 }));
            }, { x: lx, y: ly });
        }
        await sleep(400);
        const afterPress = await page.evaluate(() => ({ active: window.__crit.active, clicks: window.__crit.clicks }));
        await page.evaluate(() => document.querySelectorAll('[data-slot="pager-dot"]')[1].focus());
        await page.keyboard.press("Enter");
        await sleep(300);
        const afterEnter = await page.evaluate(() => ({ active: window.__crit.active, focused: document.activeElement?.getAttribute("aria-label") }));
        return { by, afterPress, afterEnter, enterSelected: afterEnter.active === 1 };
    },
};

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const variants =
            cell === "ink" ? [["1440", "light", "no-preference"], ["1440", "dark", "no-preference"]]
            : cell === "expand" ? [["1440", "light", "no-preference"], ["1440", "dark", "no-preference"], ["390", "light", "no-preference"], ["1440", "light", "reduce"]]
            : cell === "rmswitch" ? [["1440", "light", "no-preference"]]
            : cell === "fold" ? [["1440", "light", "no-preference"], ["390", "dark", "no-preference"]]
            : [["390", "light", "no-preference"]];
        for (const [vp, scheme, motion] of variants) {
            const key = `${vp}-${scheme}${motion === "reduce" ? "-reduce" : ""}`;
            const context = await browser.newContext(contextOptions(vp, scheme, motion));
            try {
                const page = await context.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const cdp = engine === "chromium" ? await context.newCDPSession(page) : null;
                const res = await cells[cell](page, { vp, scheme, motion, cdp });
                record.cells[cell][key] = { ...res, errors };
                console.log(`${cell} ${key}: done`);
            } catch (e) {
                record.cells[cell][key] = { error: String(e).slice(0, 400) };
                console.log(`${cell} ${key}: ERROR ${String(e).slice(0, 160)}`);
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(record, null, 1));
}
