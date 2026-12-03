// r3-probe.mjs: build round 3's cells on its page (?r3=1).
//
//   node r3-probe.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell and variant, each closed in finally.
// Cells:
//   palette  M-12: a CommandDialog with 40 rows, with glass's list bound and with daraksha's
//            0.618 bound, at desktop, phone and short screens: the plate's box against the
//            screen, its seat (18dvh), the header's box, the list's height, and the last row
//            once the list is scrolled to its end. GREEN: the plate's top at 18dvh, its foot
//            inside the screen, the last row inside the plate, the list at least two rows tall.
//   vrail    M-25 (1440): a vertical named rail at the right edge and at the left edge;
//            hover the third dot, read the name's side and box against the dots and the
//            screen; move up to the second dot and press it. GREEN: the name covers no
//            other dot, stays inside the screen, and the press selects the second dot.
// Run under the guard: guarded [--exclusive webkit] --timeout 30 -- node r3-probe.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["palette", "vrail"];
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
function contextOptions(size, scheme) {
    const s = SIZES[size];
    const base = { colorScheme: scheme, viewport: { width: s.width, height: s.height } };
    return s.phone ? { ...base, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA } : base;
}
async function open(page, query) {
    await page.goto(`http://127.0.0.1:${port}/?r3=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__r3Ready === true, null, { timeout: 20000 });
    await sleep(300);
}


const cells = {
    async palette(page, { list }) {
        await open(page, `s=palette&list=${list}`);
        await sleep(900);
        return page.evaluate(async () => {
            const r1 = (v) => Math.round(v * 10) / 10;
            const plate = document.querySelector('[data-slot="dialog-content"]');
            const list = plate?.querySelector(".command__list");
            const head = plate?.querySelector('[data-slot="command-input-wrapper"]');
            if (!plate || !list || !head) return { error: "no palette" };
            const vh = window.innerHeight;
            const r = plate.getBoundingClientRect();
            const h = head.getBoundingClientRect();
            const items = list.querySelectorAll('[data-slot="command-item"], [role="option"]');
            const rowH = items[0]?.getBoundingClientRect().height ?? 0;
            list.scrollTop = list.scrollHeight;
            await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
            const last = items[items.length - 1]?.getBoundingClientRect();
            const l = list.getBoundingClientRect();
            const cs = getComputedStyle(list);
            const out = {
                vh,
                seat: r1(0.18 * vh),
                plate: { top: r1(r.top), bottom: r1(r.bottom), h: r1(r.height) },
                head: { top: r1(h.top), bottom: r1(h.bottom) },
                list: { h: r1(l.height), bottom: r1(l.bottom), maxBlock: cs.maxHeight, rows: rowH ? r1(l.height / rowH) : null },
                lastRow: last ? { top: r1(last.top), bottom: r1(last.bottom) } : null,
                gapBelow: r1(vh - r.bottom),
                overflowBelow: r1(Math.max(0, r.bottom - vh)),
            };
            out.verdict =
                Math.abs(r.top - 0.18 * vh) <= 1 &&
                r.bottom <= vh &&
                last && last.bottom <= r.bottom + 0.5 &&
                rowH && l.height >= 2 * rowH
                    ? "GREEN"
                    : "RED";
            return out;
        });
    },

    async vrail(page, { edge }) {
        await open(page, `s=vrail&edge=${edge}`);
        const dots = page.locator('[data-slot="pager-dot"]');
        const mid = await dots.nth(2).boundingBox();
        await page.mouse.move(mid.x + mid.width / 2, mid.y + mid.height / 2, { steps: 4 });
        await sleep(1200);
        const read = await page.evaluate(() => {
            const tip = document.querySelector('[data-slot="tooltip-content"]');
            const dotEls = [...document.querySelectorAll('[data-slot="pager-dot"]')];
            const ds = dotEls.map((d) => d.getBoundingClientRect());
            const box = (r) => r && [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
            const over = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            const n = ds[1];
            const at = document.elementFromPoint(n.left + n.width / 2, n.top + n.height / 2);
            const neighbourTop = at ? (at.closest('[data-slot="pager-dot"]') === dotEls[1] ? "dot" : at.closest('[data-slot="tooltip-content"], [role="tooltip"]') ? "tooltip" : at.tagName.toLowerCase()) : null;
            if (!tip) return { tip: null, dots: ds.map(box), neighbourTop };
            const t = tip.getBoundingClientRect();
            const covered = ds.map((d, i) => ({ i, area: Math.round(over(t, d)) })).filter((c) => c.i !== 2 && c.area > 0);
            const inside = t.left >= 0 && t.top >= 0 && t.right <= window.innerWidth && t.bottom <= window.innerHeight;
            return { text: tip.textContent.trim(), side: tip.getAttribute("data-side"), tip: box(t), dots: ds.map(box), covered, inside, neighbourTop };
        });
        const up = await dots.nth(1).boundingBox();
        await page.mouse.move(up.x + up.width / 2, up.y + up.height / 2, { steps: 4 });
        await sleep(150);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(300);
        const active = await page.evaluate(() => window.__r3.active);
        const res = { ...read, activeAfterPressAbove: active };
        res.verdict = read.tip && !read.covered.length && read.inside && active === 1 ? "GREEN" : "RED";
        return res;
    },
};

const record = { engine, port: Number(port), at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    for (const cell of CELLS) {
        record.cells[cell] = {};
        const variants =
            cell === "palette"
                ? Object.keys(SIZES).flatMap((s) =>
                      ["glass", "0618"].flatMap((list) =>
                          (s === "1440x900" || s === "390x844") && list === "glass"
                              ? [{ size: s, scheme: "light", list }, { size: s, scheme: "dark", list }]
                              : [{ size: s, scheme: "light", list }],
                      ),
                  )
                : [
                      { size: "1440x900", scheme: "light", edge: "right" },
                      { size: "1440x900", scheme: "dark", edge: "right" },
                      { size: "1440x900", scheme: "light", edge: "left" },
                  ];
        for (const v of variants) {
            const key = [v.size, v.scheme, v.list ?? v.edge].join("-");
            const context = await browser.newContext(contextOptions(v.size, v.scheme));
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
