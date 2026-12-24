// A horizontal field stacks by its own width.
import { matrix, run } from "./lib.mjs";
await run("fields", matrix((o, id) => [
    [`fields ${id}`, { ...o, q: "s=fields" }, async (page) => {
        const d = await page.$$eval("section[data-w] .labeled-field", (all) => all.map((f) => { const w = +f.closest("section").dataset.w, c = f.querySelector(".labeled-field-copy").getBoundingClientRect(), k = f.querySelector(".labeled-field-control").getBoundingClientRect(), b = f.getBoundingClientRect(); return { w, f: +b.width.toFixed(0), stacked: k.top >= c.bottom - 0.5, side: k.left >= c.right && k.top < c.bottom, gap: +(k.top >= c.bottom - 0.5 ? k.top - c.bottom : k.left - c.right).toFixed(1), copy: +c.width.toFixed(1), full: Math.abs(k.right - b.right) < 1 }; }));
        return [d.length === 12 && d.every((x) => (x.w < 576 ? x.stacked : x.side) && x.full && x.f === x.w), d.filter((_, i) => i % 3 === 0)];
    }],
    [`shrink ${id}`, { ...o, q: "s=fields" }, async (page) => { const d = await page.evaluate(() => { const b = document.querySelector("[data-p=shrink]"); return { w: b.getBoundingClientRect().width, label: b.querySelector(".label").getBoundingClientRect().width }; }); return [d.w > 100 && d.label > 60, d]; }],
]));
