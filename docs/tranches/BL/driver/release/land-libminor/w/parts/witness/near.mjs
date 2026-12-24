// What a control paints is its own on touch, whatever stands beside it, and one with room round
// it keeps its whole 44px. Each control is read on a grid of points over its own box.
import { matrix, run } from "./lib.mjs";
const read = (page) => page.evaluate(async () => {
    const lost = {}, reach = {};
    for (const e of document.querySelectorAll("[data-near] [data-n], [data-near=marks] button, [data-n=alone], [data-n^=far]")) {
        // What a scroll brings into view is read 80ms after it ends.
        const from = scrollY; e.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, scrollY === from ? 20 : 180));
        const b = e.getBoundingClientRect(), id = e.dataset.n ?? `mark${[...e.closest("ul").querySelectorAll("button")].indexOf(e)}`;
        const at = (x, y) => { const t = document.elementFromPoint(x, y); return !!t && (t === e || e.contains(t) || (t.closest("button, a, input") === null && e.disabled)); };
        const F = [0.12, 0.3, 0.5, 0.7, 0.88], miss = [];
        for (const f of F) for (const g of F) if (!at(b.x + b.width * f, b.y + b.height * g)) miss.push(`${f},${g}`);
        for (const f of [0.03, 0.97]) { if (!at(b.x + b.width * f, b.y + b.height / 2)) miss.push(`${f},.5`); if (!at(b.x + b.width / 2, b.y + b.height * f)) miss.push(`.5,${f}`); }
        if (miss.length) lost[id] = miss;
        const x = b.x + b.width / 2, y = b.y + b.height / 2;
        reach[id] = [[0, -21], [21, 0], [0, 21], [-21, 0]].map(([p, q]) => (at(x + p, y + q) ? 1 : 0)).join("");
    }
    return { lost, reach };
});
await run("near", [...matrix((o, id) => o.touch ? [
    [`near ${id}`, { ...o, q: "s=near" }, async (page) => {
        const d = await read(page);
        const n = Object.keys(d.reach).length, whole = ["alone", "far1", "far2"].every((k) => d.reach[k] === "1111");
        // Outward the first and last keep their reach; inward they stop.
        const ends = d.reach.r1 === "1011" && d.reach.r3 === "1110" && d.reach.c1.startsWith("1") && d.reach.c3[2] === "1";
        return [n === 29 && Object.keys(d.lost).length === 0 && whole && ends, { n, ...d }];
    }],
    [`near rtl ${id}`, { ...o, q: "s=near&dir=rtl" }, async (page) => { const d = await read(page); return [Object.keys(d.lost).length === 0 && d.reach.alone === "1111", d]; }],
    [`taps ${id}`, { ...o, q: "s=near" }, async (page) => {
        const d = {}; for (const [k, f, g] of [["r1", 0.95, 0.5], ["r2", 0.05, 0.5], ["r2", 0.95, 0.5], ["c1", 0.5, 0.95], ["c2", 0.5, 0.05], ["w1", 0.95, 0.5], ["m3", 0.95, 0.5], ["alone", -0.2, 0.5]]) {
            const e = page.locator(`[data-n=${k}]`); await e.scrollIntoViewIfNeeded(); const b = await e.boundingBox(); await page.touchscreen.tap(b.x + b.width * f, b.y + b.height * g); await page.waitForTimeout(120); d[`${k} ${f},${g}`] = await page.$eval("[data-p=pressed]", (x) => x.textContent);
        }
        return [Object.entries(d).every(([k, v]) => k.split(" ")[0] === v), d];
    }],
    [`a neighbour that moves in ${id}`, { ...o, q: "s=near" }, async (page) => {
        const d = await page.evaluate(async () => {
            const [a, b] = ["far1", "far2"].map((k) => document.querySelector(`[data-n=${k}]`)); a.scrollIntoView({ block: "center" });
            const own = () => { const r = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(r.right - 1, r.y + r.height / 2)); };
            const before = own(); a.parentElement.style.gap = "2px"; await new Promise((r) => setTimeout(r, 300)); const after = own();
            b.remove(); a.parentElement.style.gap = ""; await new Promise((r) => setTimeout(r, 300)); return { before, after };
        }); return [d.before && d.after, d];
    }],
    // Nothing changes size, so only the touch itself is read: the press is the control's own by the click.
    [`a neighbour that slides over ${id}`, { ...o, q: "s=near" }, async (page) => {
        await page.evaluate(() => { const [a, b] = ["far1", "far2"].map((k) => document.querySelector(`[data-n=${k}]`)); a.scrollIntoView({ block: "center" }); window.down = ""; addEventListener("pointerdown", (e) => (window.down = e.target.closest("[data-n]")?.dataset.n ?? ""), true); b.style.transform = `translateX(${2 - (b.getBoundingClientRect().x - a.getBoundingClientRect().right)}px)`; });
        const b = await page.locator("[data-n=far1]").boundingBox(); await page.touchscreen.tap(b.x + b.width - 1.5, b.y + b.height / 2); await page.waitForTimeout(120);
        const d = { click: await page.$eval("[data-p=pressed]", (x) => x.textContent), pointerdown: await page.evaluate(() => window.down) }; return [d.click === "far1", d];
    }],
    [`below a scroller's cut rows ${id}`, { ...o, q: "s=cut" }, async (page) => {
        const d = await page.evaluate(() => { const e = document.querySelector("[data-n=foot]"), b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2; const under = [...document.querySelectorAll("[data-n^=l]")].filter((r) => { const q = r.getBoundingClientRect(); return q.top < b.bottom + 8 && q.bottom > b.top - 8; }).length; return { under, reach: [[0, -21], [21, 0], [0, 21], [-21, 0]].map(([p, q]) => (e.contains(document.elementFromPoint(x + p, y + q)) ? 1 : 0)).join("") }; });
        return [d.under > 0 && d.reach === "1111", d];
    }],
    // A crowd further down is read as it comes into view, with no touch.
    [`a crowd scrolled to ${id}`, { ...o, q: "s=crowd&n=300" }, async (page) => {
        const d = await page.evaluate(async () => { const e = document.querySelector("[data-n=x60]"); const g = () => e.querySelector("glass-hit")?.style.getPropertyValue("--_hit-right") ?? ""; const before = g(); e.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 500)); const b = e.getBoundingClientRect(); return { before, after: g(), own: e.contains(document.elementFromPoint(b.right - 1, b.y + b.height / 2)) }; });
        return [d.own && d.before === "" && d.after !== "", d];
    }],
] : []), ...matrix((o, id) => [[`heights ${id}`, { ...o, q: "s=heights" }, async (page) => {
    const d = await page.$$eval("[data-h]", (e) => Object.fromEntries(e.map((x) => [x.dataset.h, +x.getBoundingClientRect().height.toFixed(1)])));
    const want = o.touch ? { plain: 50, h8: 50, "sm-h8": 45, min: 32, select: 32 } : { plain: 40, h8: 40, "sm-h8": 36, min: 32, select: 32 };
    return [Object.entries(want).every(([k, v]) => Math.abs(d[k] - v) < 0.6), { want, d }];
}]])]);
