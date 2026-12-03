// probe-r2.mjs: round 2's cells on the round 2 page (?r2=1), for the critic's five items.
//
//   node probe-r2.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell and variant, each closed in finally.
// Cells:
//   ink       M-8: in three hosts (StoryGround's `color` only, Atmosphere's two tokens, bare),
//             the still field's computed node and edge strokes and its edge weights, against
//             a reference drawn with atlas's line's two stroke rules in the same host
//   expand    M-11: per frame through the open and the close, the label's painted box, the
//             panel's opacity and its frame's p (from the computed scale and the two boxes);
//             the open's first frame, the close's last frame in the layer and the frame
//             after; the largest gap between the opacity and 1 - p; the same for a Dialog
//             opened from a button when the tree's Dialog travels from its opener
//   rmswitch  M-11: open with motion, Reduce Motion switched on once open, then the close:
//             the panel's box and opacity per frame
//   pagerkey  M-25 (390): a long press on the last dot (CDP touch in Chromium; pointer
//             events and no click in WebKit, as Safari on iOS sends), then Enter on the
//             second dot
//   field     M-12: the inline field's and the Select trigger's rings on a keyboard focus
// Run under the guard: guarded [--exclusive webkit] --timeout 30 -- node probe-r2.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["ink", "expand", "rmswitch", "pagerkey", "field"];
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
    await page.goto(`http://127.0.0.1:${port}/?r2=1&s=${s}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__r2Ready === true, null, { timeout: 20000 });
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
// p from the computed transform: the frame scales the resting width w to the origin's
// width wa by 1 - p + (wa / w) p, so p = (1 - a) / (1 - wa / w). No transform is p = 0.
const PANEL = `() => {
    const root = document.querySelector('.expandable-container');
    const panel = root && root.querySelector(':scope > [data-part="panel"]');
    const label = document.querySelector('[data-k="label"]');
    const frame = document.querySelector('[data-k="frame"]');
    if (!panel) return { state: null };
    const cs = getComputedStyle(panel);
    const m = cs.transform === 'none' ? null : new DOMMatrixReadOnly(cs.transform);
    const r = panel.getBoundingClientRect();
    const l = label.getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    const ratio = f.width / panel.offsetWidth;
    const p = m && root.hasAttribute('data-origin') && Math.abs(1 - ratio) > 1e-3 ? (1 - m.a) / (1 - ratio) : 0;
    return {
        state: root.getAttribute('data-state'),
        phase: root.getAttribute('data-phase'),
        origin: root.hasAttribute('data-origin'),
        op: Math.round(Number(cs.opacity) * 1000) / 1000,
        p: Math.round(p * 1000) / 1000,
        panel: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
        label: [Math.round(l.x), Math.round(l.y), Math.round(l.width * 10) / 10, Math.round(l.height * 10) / 10],
    };
}`;
const DIALOG = `() => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    const opener = document.querySelector('[data-k="opener"]');
    if (!el) return { x: null };
    const cs = getComputedStyle(el);
    const m = cs.transform === 'none' ? null : new DOMMatrixReadOnly(cs.transform);
    const o = opener.getBoundingClientRect();
    const w = el.offsetWidth;
    const ratio = o.width / w;
    const p = m && Math.abs(1 - ratio) > 1e-3 ? (1 - m.a) / (1 - ratio) : 0;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), op: Math.round(Number(cs.opacity) * 1000) / 1000, p: Math.round(p * 1000) / 1000, framed: !!m };
}`;
const gap = (frames) => frames.reduce((g, f) => (Math.abs(f.p) > 0.001 || f.op < 0.999 ? Math.max(g, Math.abs(f.op - Math.min(1, Math.max(0, 1 - f.p)))) : g), 0);

const cells = {
    async ink(page) {
        await open(page, "ink");
        await sleep(400);
        return page.evaluate(() => {
            const out = { hasStill: window.__r2.hasStill, hosts: {} };
            let same = true;
            for (const k of ["current", "tokens", "bare"]) {
                const host = document.querySelector(`[data-k="${k}"]`);
                const svg = host.querySelector("svg.still-constellation");
                const ref = host.querySelector("svg.line-ref");
                const rn = getComputedStyle(ref.querySelector(".line-nodes")).stroke;
                const re = getComputedStyle(ref.querySelector(".line-edges")).stroke;
                const rw = [...ref.querySelectorAll(".line-edges")].map((p) => Number(p.getAttribute("stroke-opacity")).toFixed(3));
                if (!svg) { out.hosts[k] = { cure: null, line: { node: rn, edge: re, weights: rw } }; same = false; continue; }
                const n = getComputedStyle(svg.querySelector(".still-constellation__nodes")).stroke;
                const es = [...svg.querySelectorAll(".still-constellation__edges")];
                const e = getComputedStyle(es[0]).stroke;
                const w = es.map((p) => Number(p.getAttribute("stroke-opacity")).toFixed(3));
                const eq = n === rn && e === re && JSON.stringify(w) === JSON.stringify(rw);
                same = same && eq;
                out.hosts[k] = { host: getComputedStyle(host).color, cure: { node: n, edge: e, weights: w }, line: { node: rn, edge: re, weights: rw }, same: eq };
            }
            out.verdict = same ? "GREEN" : "RED";
            return out;
        });
    },

    async expand(page, { motion }) {
        await open(page, "expand");
        const before = await page.evaluate(`(${PANEL})()`);
        await page.evaluate(() => window.__r2.setOpen(true));
        const opening = await sampleFrames(page, 800, PANEL);
        await sleep(200);
        await page.evaluate(() => window.__r2.setOpen(false));
        const closing = await sampleFrames(page, 600, PANEL);
        await sleep(200);
        const firstIn = opening.find((f) => f.state === "expanded");
        const rest = opening[opening.length - 1];
        const inLayer = closing.filter((f) => f.state === "expanded");
        const lastIn = inLayer[inLayer.length - 1];
        const firstBack = closing.find((f, i) => i > 0 && f.state === "collapsed" && closing[i - 1].state === "expanded");
        const ratio = (a, b) => (a && b ? Math.round((b.label[3] / a.label[3]) * 1000) / 1000 : null);
        const settles = await page.evaluate(() => [...window.__r2.settles]);
        const reduce = motion === "reduce";
        const originFrames = [...opening, ...closing].filter((f) => f.origin);
        const opGap = gap(originFrames);
        // The Dialog from its opener, when the tree's Dialog travels.
        await page.evaluate(() => window.__r2.setDialog(true));
        const dOpen = await sampleFrames(page, 500, DIALOG);
        await page.keyboard.press("Escape");
        const dClose = await sampleFrames(page, 400, DIALOG);
        await sleep(200);
        const dFramed = [...dOpen, ...dClose].filter((f) => f.framed);
        const dialog = dFramed.length
            ? { first: dOpen.find((f) => f.x !== null), opGap: gap(dFramed), frames: dFramed.length }
            : { travels: false, first: dOpen.find((f) => f.x !== null) };
        const restBox = rest && rest.panel;
        const sameBox = (f) => restBox && f.panel.every((v, i) => Math.abs(v - restBox[i]) <= 1);
        const green = reduce
            ? !!firstIn && !firstIn.origin && opening.filter((f) => f.state === "expanded").every(sameBox) && inLayer.every(sameBox)
            : !!firstIn && firstIn.origin && firstIn.op <= 0.15 && !!lastIn && lastIn.op <= 0.15 && opGap <= 0.05 &&
              JSON.stringify(settles) === JSON.stringify(["open", "closed"]);
        return {
            before, firstIn, openStep: ratio(before, firstIn), lastIn, firstBack, closeStep: ratio(lastIn, firstBack), opGap, settles,
            dialog,
            opening: opening.filter((f) => f.state === "expanded").slice(0, 10),
            closingTail: inLayer.slice(-5).concat(firstBack ? [firstBack] : []),
            verdict: green ? "GREEN" : "RED",
        };
    },

    async rmswitch(page) {
        await open(page, "expand");
        await page.evaluate(() => window.__r2.setOpen(true));
        await sleep(900);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await sleep(150);
        const rest = await page.evaluate(`(${PANEL})()`);
        await page.evaluate(() => window.__r2.setOpen(false));
        const closing = await sampleFrames(page, 500, PANEL);
        const inLayer = closing.filter((f) => f.state === "expanded");
        const sameBox = (f) => f.panel.every((v, i) => Math.abs(v - rest.panel[i]) <= 1);
        const falls = inLayer.every((f, i) => i === 0 || f.op <= inLayer[i - 1].op + 0.001);
        const green = inLayer.length > 1 && inLayer.every(sameBox) && falls && inLayer[0].op >= 0.8;
        return { rest, frames: inLayer.length, closing: inLayer.slice(0, 12), settles: await page.evaluate(() => window.__r2.settles), verdict: green ? "GREEN" : "RED" };
    },

    async pagerkey(page, { vp, cdp }) {
        if (vp !== "390") return { skipped: "a long press is a touch" };
        await open(page, "pager");
        await page.evaluate(() => {
            window.__r2.clicks = 0;
            document.querySelector('[data-k="pager"]').addEventListener("click", () => (window.__r2.clicks += 1), true);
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
            by = "dispatched pointer events (touch), no click";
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
        const afterPress = await page.evaluate(() => ({ active: window.__r2.active, clicks: window.__r2.clicks }));
        await page.evaluate(() => document.querySelectorAll('[data-slot="pager-dot"]')[1].focus());
        await page.keyboard.press("Enter");
        await sleep(300);
        const afterEnter = await page.evaluate(() => ({ active: window.__r2.active, focused: document.activeElement?.getAttribute("aria-label") }));
        // A tap afterwards still selects.
        const third = await dots.nth(2).boundingBox();
        if (cdp) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: third.x + third.width / 2, y: third.y + third.height / 2 }] });
            await sleep(80);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        } else {
            await dots.nth(2).click();
        }
        await sleep(400);
        const afterTap = await page.evaluate(() => ({ active: window.__r2.active }));
        const green = afterPress.active === 0 && afterEnter.active === 1 && afterTap.active === 2;
        return { by, afterPress, afterEnter, afterTap, verdict: green ? "GREEN" : "RED" };
    },

    async field(page) {
        await open(page, "field");
        // A key first, so the focus that follows counts as the keyboard's in both engines
        // (WebKit's Tab skips buttons unless the system asks it not to).
        await page.keyboard.press("Shift");
        await page.evaluate(() => document.querySelector('[data-k="select"]').focus());
        await sleep(150);
        const trigger = await page.evaluate(() => {
            const el = document.activeElement;
            const cs = getComputedStyle(el);
            return { slot: el.getAttribute("data-slot") || el.tagName, outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, offset: cs.outlineOffset };
        });
        await page.keyboard.press("Shift");
        await page.evaluate(() => document.querySelector('[data-k="finder"] input').focus());
        await sleep(150);
        const field = await page.evaluate(() => {
            const input = document.activeElement;
            const row = input.closest(".command__input-wrapper");
            const cs = getComputedStyle(row);
            const r = row.getBoundingClientRect();
            return { input: input.tagName, register: row.getAttribute("data-register"), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, offset: cs.outlineOffset, radius: cs.borderTopLeftRadius, h: Math.round(r.height) };
        });
        const green = field.input === "INPUT" && field.outline === trigger.outline && field.offset === trigger.offset && !field.outline.startsWith("none");
        return { trigger, field, verdict: green ? "GREEN" : "RED" };
    },
};

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const variants =
            cell === "ink" ? [["1440", "light", "no-preference"], ["1440", "dark", "no-preference"]]
            : cell === "expand" ? [["1440", "light", "no-preference"], ["1440", "dark", "no-preference"], ["390", "light", "no-preference"], ["390", "dark", "no-preference"], ["1440", "light", "reduce"], ["390", "dark", "reduce"]]
            : cell === "rmswitch" ? [["1440", "light", "no-preference"], ["390", "dark", "no-preference"]]
            : cell === "field" ? [["1440", "light", "no-preference"], ["1440", "dark", "no-preference"]]
            : [["390", "light", "no-preference"], ["390", "dark", "no-preference"]];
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
                console.log(`${cell} ${key}: ${res.verdict ?? res.skipped ?? "done"}`);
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
