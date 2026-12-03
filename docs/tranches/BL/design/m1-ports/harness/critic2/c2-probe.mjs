// c2-probe.mjs: critic round 2's own cells on its page (?c2=1).
//
//   node c2-probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell and variant, each closed in finally.
// Cells:
//   palette  M-12: a CommandDialog with 40 rows (the list at its bound), at desktop, phone
//            and short screens: the plate's box against the screen's height, and the last
//            row's box once the list is scrolled to its end
//   vrail    M-25 (1440): a vertical named rail at the right edge; a hover on the middle
//            dot; the name's box against the dots above and below it
//   close    M-11: atlas's VizPlate.st-p2 P2A-04 read here: the sizes the panel takes on
//            the close and the time until the layer is gone (atlas asks >= 10 and 150 to 450 ms)
//   reverse  M-11: a close 120 ms into the open, and a reopen 50 ms into the close: per
//            frame the panel's opacity against 1 - p, its box, and the settles
// Run under the guard: guarded [--exclusive webkit] --timeout 30 -- node c2-probe.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["palette", "vrail", "reverse", "close"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SIZES = {
    "1440x900": { width: 1440, height: 900, phone: false },
    "1280x600": { width: 1280, height: 600, phone: false },
    "1024x480": { width: 1024, height: 480, phone: false },
    "390x844": { width: 390, height: 844, phone: true },
    "844x390": { width: 844, height: 390, phone: true },
    "740x360": { width: 740, height: 360, phone: true },
};
function contextOptions(size, scheme, motion) {
    const s = SIZES[size];
    const base = { colorScheme: scheme, reducedMotion: motion, viewport: { width: s.width, height: s.height } };
    return s.phone ? { ...base, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA } : base;
}
async function open(page, s) {
    await page.goto(`http://127.0.0.1:${port}/?c2=1&s=${s}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__c2Ready === true, null, { timeout: 20000 });
    await sleep(300);
}
async function sampleFrames(page, ms, fnSrc, at) {
    return page.evaluate(({ ms, fnSrc, at }) => new Promise((resolve) => {
        const fn = new Function(`return (${fnSrc})()`);
        const frames = [];
        const t0 = performance.now();
        let fired = false;
        const tick = () => {
            const t = performance.now() - t0;
            if (at && !fired && t >= at.ms) {
                fired = true;
                window.__c2.setOpen(at.open);
            }
            frames.push({ t: Math.round(t), ...fn() });
            if (t < ms) requestAnimationFrame(tick); else resolve(frames);
        };
        requestAnimationFrame(tick);
    }), { ms, fnSrc, at });
}
const PANEL = `() => {
    const root = document.querySelector('.expandable-container');
    const panel = root && root.querySelector(':scope > [data-part="panel"]');
    const frame = document.querySelector('[data-k="frame"]');
    if (!panel) return { state: null };
    const cs = getComputedStyle(panel);
    const m = cs.transform === 'none' ? null : new DOMMatrixReadOnly(cs.transform);
    const r = panel.getBoundingClientRect();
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
    };
}`;
const gap = (frames) => frames.reduce((g, f) => (f.origin && (Math.abs(f.p) > 0.001 || f.op < 0.999) ? Math.max(g, Math.abs(f.op - Math.min(1, Math.max(0, 1 - f.p)))) : g), 0);
// The largest change of the panel's width between two frames, as a share of its rest width.
const widthStep = (frames, rest) => frames.reduce((g, f, i) => (i && f.state === "expanded" && frames[i - 1].state === "expanded" ? Math.max(g, Math.abs(f.panel[2] - frames[i - 1].panel[2]) / rest) : g), 0);

const cells = {
    async palette(page) {
        await open(page, "palette");
        await sleep(900);
        return page.evaluate(async () => {
            const plate = document.querySelector('[data-slot="dialog-content"]');
            const list = plate?.querySelector(".command__list");
            if (!plate || !list) return { error: "no palette" };
            const r = plate.getBoundingClientRect();
            const vh = window.innerHeight;
            list.scrollTop = list.scrollHeight;
            await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
            const items = list.querySelectorAll('[data-slot="command-item"], [role="option"]');
            const last = items[items.length - 1]?.getBoundingClientRect();
            const l = list.getBoundingClientRect();
            const out = {
                vh,
                plate: { top: Math.round(r.top * 10) / 10, bottom: Math.round(r.bottom * 10) / 10, h: Math.round(r.height) },
                list: { h: Math.round(l.height), bottom: Math.round(l.bottom * 10) / 10 },
                lastRow: last ? { top: Math.round(last.top * 10) / 10, bottom: Math.round(last.bottom * 10) / 10 } : null,
                overflowBelow: Math.round(Math.max(0, r.bottom - vh) * 10) / 10,
                lastRowHidden: last ? Math.round(Math.max(0, last.bottom - vh) * 10) / 10 : null,
            };
            out.verdict = r.bottom <= vh && (!last || last.bottom <= vh) ? "GREEN" : "RED";
            return out;
        });
    },

    async vrail(page) {
        await open(page, "vrail");
        const dots = page.locator('[data-slot="pager-dot"]');
        const mid = await dots.nth(2).boundingBox();
        await page.mouse.move(mid.x + mid.width / 2, mid.y + mid.height / 2, { steps: 4 });
        await sleep(1200);
        const read = await page.evaluate(() => {
            const tip = document.querySelector('[data-slot="tooltip-content"]');
            const ds = [...document.querySelectorAll('[data-slot="pager-dot"]')].map((d) => d.getBoundingClientRect());
            const box = (r) => r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
            const over = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            // What a pointer finds at the centre of the dot above the hovered one.
            const n = ds[1];
            const at = n && document.elementFromPoint(n.left + n.width / 2, n.top + n.height / 2);
            const neighbourTop = at ? (at.closest('[data-slot="pager-dot"]') === document.querySelectorAll('[data-slot="pager-dot"]')[1] ? "dot" : (at.closest('[data-slot="tooltip-content"], [role="tooltip"]') ? "tooltip" : at.tagName.toLowerCase())) : null;
            if (!tip) return { tip: null, dots: ds.map(box), neighbourTop };
            const t = tip.getBoundingClientRect();
            const covered = ds.map((d, i) => ({ i, area: Math.round(over(t, d)) })).filter((c) => c.i !== 2 && c.area > 0);
            return { text: tip.textContent.trim(), side: tip.getAttribute("data-side"), tip: box(t), dots: ds.map(box), covered, neighbourTop };
        });
        // Move up onto that dot and press it, as a reader stepping up the rail would.
        const up = await dots.nth(1).boundingBox();
        await page.mouse.move(up.x + up.width / 2, up.y + up.height / 2, { steps: 4 });
        await sleep(150);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(300);
        const active = await page.evaluate(() => window.__c2.active);
        const out = { ...read, activeAfterClickAbove: active };
        out.verdict = read.tip && !read.covered.length && active === 1 ? "GREEN" : "RED";
        return out;
    },

    async reverse(page, { motion }) {
        await open(page, "expand");
        // A close 120 ms into the open.
        await page.evaluate(() => window.__c2.setOpen(true));
        const turned = await sampleFrames(page, 700, PANEL, { ms: 120, open: false });
        await sleep(300);
        const s1 = await page.evaluate(() => [...window.__c2.settles]);
        // Open, settle, then a reopen 50 ms into the close.
        await page.evaluate(() => window.__c2.setOpen(true));
        await sleep(900);
        const rest = await page.evaluate(`(${PANEL})()`);
        await page.evaluate(() => window.__c2.setOpen(false));
        const back = await sampleFrames(page, 800, PANEL, { ms: 50, open: true });
        await sleep(200);
        const s2 = await page.evaluate(() => [...window.__c2.settles]);
        const restW = rest.panel?.[2] || 1;
        const g1 = gap(turned);
        const g2 = gap(back);
        const w1 = widthStep(turned, restW);
        const w2 = widthStep(back, restW);
        const reduce = motion === "reduce";
        // The turned open ends on one "closed" (under reduced motion the 120 ms fade may
        // finish first, so an "open" may come before it). The second leg adds the full
        // open's "open", then the reopen's "open": a close turned round emits nothing.
        const turnedOk = s1.at(-1) === "closed" && s1.filter((s) => s === "closed").length === 1;
        const backOk = JSON.stringify(s2.slice(s1.length)) === JSON.stringify(["open", "open"]);
        const green = g1 <= 0.05 && g2 <= 0.05 && w1 <= 0.25 && w2 <= 0.25 && turnedOk && backOk &&
            back[back.length - 1].phase === "open" && back[back.length - 1].op >= 0.999;
        return {
            reduce, settlesTurned: s1, settlesBack: s2, gapTurned: g1, gapBack: g2, widthStepTurned: Math.round(w1 * 1000) / 1000, widthStepBack: Math.round(w2 * 1000) / 1000,
            turned: turned.filter((f) => f.state === "expanded").slice(0, 16),
            back: back.filter((f) => f.state === "expanded").slice(0, 16),
            end: back[back.length - 1],
            verdict: green ? "GREEN" : "RED",
        };
    },

    // atlas's VizPlate.st-p2 spec, P2A-04, read on this page: the close shrinks through at
    // least 10 sizes, and the layer is gone 150 to 450 ms after the key.
    async close(page) {
        await open(page, "expand");
        await page.evaluate(() => window.__c2.setOpen(true));
        await sleep(1000);
        return page.evaluate(() => new Promise((resolve) => {
            const layer = document.querySelector('.expandable-container[data-state="expanded"]');
            const panel = layer.querySelector('[data-part="panel"]');
            const sizes = new Set();
            const frames = [];
            const start = performance.now();
            window.__c2.setOpen(false);
            let i = 0;
            const tick = () => {
                const t = performance.now() - start;
                if (!layer.isConnected || layer.getAttribute("data-phase") === "collapsed" || layer.getAttribute("data-state") !== "expanded") {
                    const out = { sizes: sizes.size, gone: Math.round(t), frames };
                    out.verdict = sizes.size >= 10 && t >= 150 && t <= 450 ? "GREEN" : "RED";
                    return resolve(out);
                }
                const b = panel.getBoundingClientRect();
                const key = `${Math.round(b.width)}x${Math.round(b.height)}`;
                sizes.add(key);
                frames.push({ t: Math.round(t), size: key, op: Math.round(Number(getComputedStyle(panel).opacity) * 1000) / 1000 });
                if (++i > 60) return resolve({ sizes: sizes.size, gone: null, frames, verdict: "RED" });
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }));
    },
};

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const variants =
            cell === "palette" ? Object.keys(SIZES).flatMap((s) => (s === "1440x900" || s === "390x844" ? [[s, "light", "no-preference"], [s, "dark", "no-preference"]] : [[s, "light", "no-preference"]]))
            : cell === "vrail" ? [["1440x900", "light", "no-preference"], ["1440x900", "dark", "no-preference"]]
            : cell === "close" ? [["1440x900", "light", "no-preference"], ["1440x900", "dark", "no-preference"], ["390x844", "light", "no-preference"], ["390x844", "dark", "no-preference"]]
            : [["1440x900", "light", "no-preference"], ["1440x900", "dark", "no-preference"], ["390x844", "light", "no-preference"], ["390x844", "dark", "reduce"]];
        for (const [size, scheme, motion] of variants) {
            const key = `${size}-${scheme}${motion === "reduce" ? "-reduce" : ""}`;
            const context = await browser.newContext(contextOptions(size, scheme, motion));
            try {
                const page = await context.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const res = await cells[cell](page, { size, scheme, motion });
                record.cells[cell][key] = { ...res, errors };
                console.log(`${cell} ${key}: ${res.verdict ?? res.error ?? "done"}`);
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
