// c3-probe.mjs: round 3's critic's cells on its page (?c3=1).
//
//   node c3-probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell and variant, each closed in finally.
// Cells:
//   exit     M-12 (the brief's "held height through the exit"): the palette open with 40
//            rows, scrolled to its end, then Escape; per frame until it is gone, the plate's
//            laid-out height and top, the list's height, the rows and the opacity. GREEN:
//            the laid-out height and top hold within 1 px on every frame the plate exists.
//   nobound  M-12 (R2-B2's "whatever its bound is"): the list's own bound dropped by an
//            unlayered consumer rule. GREEN: the plate's top at 18dvh, its foot at least
//            15 px above the screen's bottom, and the last row inside the plate once the
//            list is scrolled to its end.
//   filter   M-12: type "District 1" a key at a time; after each key, four frames of the
//            search row's top and the plate's height. GREEN: the row's top holds within
//            1 px (the seat). The plate's height steps are recorded (G8, routed).
//   vfocus   M-25 (R2-B3 by the keyboard path): a vertical rail of long names at the right
//            edge; a key, then focus on the first dot, ArrowDown twice, read the name; then
//            ArrowUp, read it again. GREEN: each name covers no other dot and sits inside
//            the screen with the 16 px gutter (15 px allowed for rounding).
//   vmid     the same across the middle of a 390 phone (neither side has a long name's room).
// Run under the guard: guarded [--exclusive webkit] --timeout 30 -- node c3-probe.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["exit", "nobound", "filter", "vfocus", "vmid"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SIZES = {
    "1440x900": { width: 1440, height: 900, phone: false },
    "390x844": { width: 390, height: 844, phone: true },
    "844x390": { width: 844, height: 390, phone: true },
    "740x360": { width: 740, height: 360, phone: true },
};
function contextOptions(size, scheme, motion) {
    const s = SIZES[size];
    const base = { colorScheme: scheme, reducedMotion: motion, viewport: { width: s.width, height: s.height } };
    return s.phone ? { ...base, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA } : base;
}
async function open(page, query) {
    await page.goto(`http://127.0.0.1:${port}/?c3=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__c3Ready === true, null, { timeout: 20000 });
    await sleep(300);
}
async function frames(page, ms, fnSrc) {
    return page.evaluate(
        ({ ms, fnSrc }) =>
            new Promise((resolve) => {
                const f = new Function(`return (${fnSrc})`)();
                const outF = [];
                const t0 = performance.now();
                const tick = () => {
                    outF.push({ t: Math.round(performance.now() - t0), ...f() });
                    if (performance.now() - t0 < ms) requestAnimationFrame(tick);
                    else resolve(outF);
                };
                requestAnimationFrame(tick);
            }),
        { ms, fnSrc },
    );
}
const r1 = (v) => Math.round(v * 10) / 10;

const PLATE = `() => {
    const p = document.querySelector('[data-slot="dialog-content"]');
    if (!p) return { h: null };
    const l = p.querySelector('.command__list');
    const cs = getComputedStyle(p);
    return { h: p.offsetHeight, top: parseFloat(cs.top), listH: l ? l.offsetHeight : null,
             rows: p.querySelectorAll('[role="option"]').length, op: Number(cs.opacity).toFixed(3) };
}`;

const cells = {
    async exit(page) {
        await open(page, "s=palette&list=glass");
        await sleep(900);
        const pre = await page.evaluate(`(${PLATE})()`);
        await page.evaluate(async () => {
            const l = document.querySelector('[data-slot="dialog-content"] .command__list');
            l.scrollTop = l.scrollHeight;
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
        await page.keyboard.press("Escape");
        const fr = await frames(page, 700, PLATE);
        const live = fr.filter((f) => f.h !== null);
        const steps = live.filter((f) => Math.abs(f.h - pre.h) > 1 || Math.abs(f.top - pre.top) > 1);
        const res = { pre, frames: live.length, gone: fr.find((f) => f.h === null)?.t ?? null, steps: steps.slice(0, 8), sample: live.slice(0, 12) };
        res.verdict = live.length > 0 && steps.length === 0 ? "GREEN" : "RED";
        return res;
    },

    async nobound(page) {
        await open(page, "s=palette&list=none");
        await sleep(900);
        return page.evaluate(async () => {
            const r1 = (v) => Math.round(v * 10) / 10;
            const plate = document.querySelector('[data-slot="dialog-content"]');
            const list = plate?.querySelector(".command__list");
            if (!plate || !list) return { error: "no palette" };
            const vh = window.innerHeight;
            const items = list.querySelectorAll('[role="option"]');
            const rowH = items[0]?.getBoundingClientRect().height ?? 0;
            list.scrollTop = list.scrollHeight;
            await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
            const r = plate.getBoundingClientRect();
            const l = list.getBoundingClientRect();
            const last = items[items.length - 1]?.getBoundingClientRect();
            const out = {
                vh,
                seat: r1(0.18 * vh),
                plate: { top: r1(r.top), bottom: r1(r.bottom), h: r1(r.height) },
                list: { h: r1(l.height), maxBlock: getComputedStyle(list).maxBlockSize, rows: rowH ? r1(l.height / rowH) : null, scrolls: list.scrollHeight > list.clientHeight },
                lastRow: last ? { top: r1(last.top), bottom: r1(last.bottom) } : null,
                gapBelow: r1(vh - r.bottom),
            };
            out.verdict =
                Math.abs(r.top - 0.18 * vh) <= 1 && vh - r.bottom >= 15 && last && last.bottom <= r.bottom + 0.5 ? "GREEN" : "RED";
            return out;
        });
    },

    async filter(page) {
        await open(page, "s=palette&list=glass");
        await sleep(900);
        const input = page.locator('[data-slot="dialog-content"] [data-slot="command-input"]');
        await input.click();
        const read = `() => { const w = document.querySelector('[data-slot="dialog-content"] [data-slot="command-input-wrapper"]');
            const p = document.querySelector('[data-slot="dialog-content"]');
            return { rowTop: Math.round(w.getBoundingClientRect().top * 10) / 10, h: p.offsetHeight,
                     rows: p.querySelectorAll('[role="option"]').length }; }`;
        const samples = [await page.evaluate(`(${read})()`)];
        for (const ch of "District 1z") {
            await page.keyboard.type(ch);
            for (const f of await frames(page, 60, read)) samples.push({ key: ch, ...f });
        }
        const tops = [...new Set(samples.map((s) => s.rowTop))];
        const heights = samples.map((s) => s.h).filter((h, i, a) => h !== a[i - 1]);
        const res = { tops, heights, rowsEnd: samples.at(-1).rows };
        res.verdict = Math.max(...tops) - Math.min(...tops) <= 1 ? "GREEN" : "RED";
        return res;
    },

    async vfocus(page, v) {
        return railByKeyboard(page, v.pos ?? "right");
    },
    async vmid(page) {
        return railByKeyboard(page, "mid");
    },
};

async function railByKeyboard(page, pos) {
    await open(page, `s=vrail&pos=${pos}`);
    const readTip = () =>
        page.evaluate(() => {
            const tip = document.querySelector('[data-slot="tooltip-content"]');
            const dotEls = [...document.querySelectorAll('[data-slot="pager-dot"]')];
            const ds = dotEls.map((d) => d.getBoundingClientRect());
            const focused = dotEls.indexOf(document.activeElement);
            const box = (r) => r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
            const over = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            if (!tip) return { tip: null, focused, focusVisible: document.activeElement?.matches(":focus-visible") ?? null };
            const t = tip.getBoundingClientRect();
            const covered = ds.map((d, i) => ({ i, area: Math.round(over(t, d)) })).filter((c) => c.i !== focused && c.area > 0);
            const gutter = Math.min(t.left, t.top, window.innerWidth - t.right, window.innerHeight - t.bottom);
            return { text: tip.textContent.trim(), side: tip.getAttribute("data-side"), tip: box(t), dots: ds.map(box), focused, covered, gutter: Math.round(gutter * 10) / 10 };
        });
    await page.keyboard.press("Shift");
    await page.locator('[data-slot="pager-dot"]').nth(0).focus();
    await page.keyboard.press("ArrowDown");
    await sleep(150);
    await page.keyboard.press("ArrowDown");
    await sleep(1200);
    const third = await readTip();
    await page.keyboard.press("ArrowUp");
    await sleep(1200);
    const second = await readTip();
    const active = await page.evaluate(() => window.__c3.active);
    const ok = (r) => r.tip && r.covered.length === 0 && r.gutter >= 15;
    return { third, second, active, verdict: ok(third) && ok(second) ? "GREEN" : "RED" };
}

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const variants = {
            exit: [
                { size: "1440x900", scheme: "light" },
                { size: "1440x900", scheme: "dark" },
                { size: "844x390", scheme: "light" },
                { size: "740x360", scheme: "dark" },
                { size: "844x390", scheme: "light", motion: "reduce" },
            ],
            nobound: [
                { size: "1440x900", scheme: "light" },
                { size: "390x844", scheme: "light" },
                { size: "844x390", scheme: "dark" },
            ],
            filter: [
                { size: "1440x900", scheme: "light" },
                { size: "844x390", scheme: "light" },
            ],
            vfocus: [
                { size: "1440x900", scheme: "light", pos: "right" },
                { size: "1440x900", scheme: "dark", pos: "right" },
                { size: "390x844", scheme: "light", pos: "right" },
            ],
            vmid: [{ size: "390x844", scheme: "light" }],
        }[cell];
        for (const v of variants) {
            const key = [v.size, v.scheme, v.motion ?? "motion", v.pos].filter(Boolean).join("-");
            const context = await browser.newContext(contextOptions(v.size, v.scheme, v.motion ?? "no-preference"));
            try {
                const page = await context.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const res = await cells[cell](page, v);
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
